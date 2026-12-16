const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { URL } = require('url');
const { StoreBackend } = require('./backend/store');
const { handleApiRequest } = require('./backend/router');

const ROOT_DIR = __dirname;
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8'
};

const BLOCKED_PREFIXES = ['/backend/', '/api/', '/data/', '/tests/', '/.git/', '/node_modules/'];
const BLOCKED_EXACT = new Set(['/server.js', '/package.json', '/package-lock.json', '/vercel.json', '/serve.ps1', '/start-server.bat']);

function serveStaticFile(req, res) {
  const parsedUrl = new URL(req.url || '/', 'http://localhost');
  let reqPath = decodeURIComponent(parsedUrl.pathname);
  if (reqPath === '/') reqPath = '/index.html';

  const normalized = path.posix.normalize(reqPath);
  if (
    normalized.includes('..') ||
    BLOCKED_EXACT.has(normalized.toLowerCase()) ||
    BLOCKED_PREFIXES.some(prefix => normalized.toLowerCase().startsWith(prefix))
  ) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('404 Not Found');
    return;
  }

  const filePath = path.join(ROOT_DIR, normalized);
  if (!filePath.startsWith(ROOT_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('403 Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const mime = MIME_TYPES[ext] || 'application/octet-stream';
    const isMedia = ['.png', '.jpg', '.jpeg', '.webp', '.avif', '.svg', '.ico'].includes(ext);

    res.writeHead(200, {
      'Content-Type': mime,
      'Content-Length': stats.size,
      'Cache-Control': isMedia ? 'public, max-age=86400' : 'no-cache'
    });

    if ((req.method || 'GET').toUpperCase() === 'HEAD') {
      res.end();
      return;
    }
    fs.createReadStream(filePath).pipe(res);
  });
}

function createAppServer(options = {}) {
  const store = options.store || new StoreBackend();
  const server = http.createServer(async (req, res) => {
    const pathname = new URL(req.url || '/', 'http://localhost').pathname;
    if (pathname.startsWith('/api/') || pathname === '/api') {
      await handleApiRequest(req, res, store);
      return;
    }
    serveStaticFile(req, res);
  });
  return { server, store };
}

function getLanAddresses() {
  const nets = os.networkInterfaces();
  const ips = [];
  for (const name of Object.keys(nets)) {
    for (const iface of nets[name] || []) {
      if (iface.family === 'IPv4' && !iface.internal) {
        ips.push(iface.address);
      }
    }
  }
  return ips;
}

if (require.main === module) {
  const PORT = Number(process.env.PORT) || 8080;
  const HOST = process.env.HOST || '0.0.0.0';
  const { server } = createAppServer();

  server.listen(PORT, HOST, () => {
    console.log('==========================================================');
    console.log(' Sri Bhavani Automobiles - Full-Stack Server Active');
    console.log(` Local URL : http://localhost:${PORT}/`);
    for (const ip of getLanAddresses()) {
      console.log(` Network   : http://${ip}:${PORT}/`);
    }
    console.log(` API Health: http://localhost:${PORT}/api/health`);
    console.log('==========================================================');
  });
}

module.exports = { createAppServer };
