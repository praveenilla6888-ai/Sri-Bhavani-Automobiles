$port = 8080
$root = $PSScriptRoot

$localIP = (Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.InterfaceAlias -notlike "*Loopback*" -and $_.IPAddress -notlike "169.254*" } | Select-Object -First 1).IPAddress
if (-not $localIP) { $localIP = "127.0.0.1" }

$mimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".htm"  = "text/html; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".js"   = "application/javascript; charset=utf-8"
    ".json" = "application/json; charset=utf-8"
    ".png"  = "image/png"
    ".jpg"  = "image/jpeg"
    ".jpeg" = "image/jpeg"
    ".webp" = "image/webp"
    ".svg"  = "image/svg+xml"
    ".ico"  = "image/x-icon"
    ".woff" = "font/woff"
    ".woff2"= "font/woff2"
    ".ttf"  = "font/ttf"
}

$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Any, $port)

try {
    $listener.Start()
    Write-Host "=========================================================="
    Write-Host " Sri Bhavani Automobiles - Local & Network Web Server Live!" -ForegroundColor Green
    Write-Host " On this PC:       http://localhost:$port/" -ForegroundColor Cyan
    Write-Host " On other devices: http://$($localIP):$port/" -ForegroundColor Yellow
    Write-Host "=========================================================="
} catch {
    Write-Error "Failed to start listener: $_"
    exit 1
}

while ($true) {
    $client = $null
    try {
        $client = $listener.AcceptTcpClient()
        $client.ReceiveTimeout = 3000
        $stream = $client.GetStream()
        
        $reqBuffer = New-Object byte[] 4096
        $readCount = $stream.Read($reqBuffer, 0, $reqBuffer.Length)
        if ($readCount -le 0) {
            $client.Close()
            continue
        }
        
        $reqText = [System.Text.Encoding]::UTF8.GetString($reqBuffer, 0, $readCount)
        $firstLine = $reqText.Split([string[]]@("`r`n", "`n"), [System.StringSplitOptions]::None)[0]
        $parts = $firstLine.Split(' ')
        if ($parts.Length -lt 2) {
            $client.Close()
            continue
        }
        
        $method = $parts[0]
        $rawUrl = $parts[1]
        
        $path = $rawUrl.Split('?')[0].TrimStart('/')
        if ([string]::IsNullOrWhiteSpace($path) -or $path.EndsWith('/')) {
            $path = [System.IO.Path]::Combine($path, "index.html")
        }
        
        $decodedPath = [System.Uri]::UnescapeDataString($path).Replace('/', [System.IO.Path]::DirectorySeparatorChar)
        $fullPath = [System.IO.Path]::GetFullPath([System.IO.Path]::Combine($root, $decodedPath))
        
        if (-not $fullPath.StartsWith($root, [System.StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path $fullPath -PathType Leaf)) {
            $body = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
            $header = "HTTP/1.1 404 Not Found`r`nContent-Type: text/plain; charset=utf-8`r`nContent-Length: $($body.Length)`r`nConnection: close`r`n`r`n"
            $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($header)
            $stream.Write($headerBytes, 0, $headerBytes.Length)
            $stream.Write($body, 0, $body.Length)
            $stream.Flush()
            $client.Close()
            continue
        }
        
        $ext = [System.IO.Path]::GetExtension($fullPath).ToLowerInvariant()
        $mime = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
        $fileBytes = [System.IO.File]::ReadAllBytes($fullPath)
        
        $header = "HTTP/1.1 200 OK`r`nContent-Type: $mime`r`nContent-Length: $($fileBytes.Length)`r`nAccess-Control-Allow-Origin: *`r`nConnection: close`r`n`r`n"
        $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($header)
        $stream.Write($headerBytes, 0, $headerBytes.Length)
        if ($method -ne "HEAD") {
            $stream.Write($fileBytes, 0, $fileBytes.Length)
        }
        $stream.Flush()
        $client.Close()
    } catch {
        if ($client) {
            try { $client.Close() } catch {}
        }
    }
}
