const { URL } = require('url');

const MAX_BODY_BYTES = 1024 * 1024;

function sendJson(res, statusCode, data) {
  const payload = JSON.stringify(data);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
  });
  res.end(payload);
}

function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') {
    return Promise.resolve(req.body);
  }
  return new Promise((resolve, reject) => {
    let raw = '';
    let size = 0;
    req.on('data', chunk => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error('Request body exceeds 1MB limit'));
        req.destroy();
        return;
      }
      raw += chunk.toString('utf8');
    });
    req.on('end', () => {
      if (!raw.trim()) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON request body'));
      }
    });
    req.on('error', reject);
  });
}

/**
 * Shared API router consumed by both standalone server.js and Vercel serverless api/index.js.
 */
async function handleApiRequest(req, res, store) {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PATCH, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    });
    res.end();
    return true;
  }

  const parsedUrl = new URL(req.url || '/', 'http://localhost');
  const pathname = parsedUrl.pathname.replace(/\/+$/, '') || '/';
  const method = (req.method || 'GET').toUpperCase();

  try {
    // Health
    if (pathname === '/api/health' && method === 'GET') {
      return sendJson(res, 200, store.getHealth()), true;
    }

    // Dashboard Summary
    if (pathname === '/api/dashboard/summary' && method === 'GET') {
      return sendJson(res, 200, store.getDashboardSummary()), true;
    }

    // Products collection
    if (pathname === '/api/products' && method === 'GET') {
      const filters = {
        category: parsedUrl.searchParams.get('category'),
        brand: parsedUrl.searchParams.get('brand'),
        model: parsedUrl.searchParams.get('model'),
        q: parsedUrl.searchParams.get('q')
      };
      return sendJson(res, 200, store.listProducts(filters)), true;
    }

    if (pathname === '/api/products' && method === 'POST') {
      const body = await readJsonBody(req);
      const result = store.addProduct(body);
      if (result.error) return sendJson(res, result.status, { error: result.error }), true;
      return sendJson(res, 201, result), true;
    }

    // Single Product PATCH/DELETE
    const productMatch = pathname.match(/^\/api\/products\/([^/]+)$/);
    if (productMatch) {
      const id = decodeURIComponent(productMatch[1]);
      if (method === 'PATCH' || method === 'PUT') {
        const body = await readJsonBody(req);
        const result = store.updateProduct(id, body);
        if (result.error) return sendJson(res, result.status, { error: result.error }), true;
        return sendJson(res, 200, result), true;
      }
      if (method === 'DELETE') {
        const result = store.deleteProduct(id);
        if (result.error) return sendJson(res, result.status, { error: result.error }), true;
        return sendJson(res, 200, result), true;
      }
    }

    // Order tracking
    if (pathname === '/api/orders/track' && method === 'GET') {
      const ref = parsedUrl.searchParams.get('ref');
      const result = store.trackOrder(ref);
      if (result.error) return sendJson(res, result.status, { error: result.error }), true;
      return sendJson(res, 200, result), true;
    }

    // Orders collection
    if (pathname === '/api/orders' && method === 'GET') {
      return sendJson(res, 200, store.listOrders()), true;
    }

    if (pathname === '/api/orders' && method === 'POST') {
      const body = await readJsonBody(req);
      const result = store.createOrder(body);
      if (result.error) return sendJson(res, result.status, { error: result.error }), true;
      return sendJson(res, 201, result), true;
    }

    // Order status update
    const orderStatusMatch = pathname.match(/^\/api\/orders\/([^/]+)\/status$/);
    if (orderStatusMatch && (method === 'PATCH' || method === 'PUT')) {
      const orderId = decodeURIComponent(orderStatusMatch[1]);
      const body = await readJsonBody(req);
      const result = store.updateOrderStatus(orderId, body.status);
      if (result.error) return sendJson(res, result.status, { error: result.error }), true;
      return sendJson(res, 200, result), true;
    }

    // Inquiries
    if (pathname === '/api/inquiries' && method === 'GET') {
      return sendJson(res, 200, store.listInquiries()), true;
    }

    if (pathname === '/api/inquiries' && method === 'POST') {
      const body = await readJsonBody(req);
      const result = store.createInquiry(body);
      if (result.error) return sendJson(res, result.status, { error: result.error }), true;
      return sendJson(res, 201, result), true;
    }

    // Mechanics B2B
    if (pathname === '/api/mechanics' && method === 'GET') {
      return sendJson(res, 200, store.listMechanics()), true;
    }

    if (pathname === '/api/mechanics' && method === 'POST') {
      const body = await readJsonBody(req);
      const result = store.createMechanic(body);
      if (result.error) return sendJson(res, result.status, { error: result.error }), true;
      return sendJson(res, 201, result), true;
    }

    return sendJson(res, 404, { error: `API endpoint not found: ${method} ${pathname}` }), true;
  } catch (err) {
    const code = err.message && err.message.includes('JSON') ? 400 : 500;
    return sendJson(res, code, { error: err.message || 'Internal Server Error' }), true;
  }
}

module.exports = { handleApiRequest, sendJson };
