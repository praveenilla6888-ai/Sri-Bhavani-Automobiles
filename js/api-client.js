// Sri Bhavani Automobiles — Shared Frontend API Client
// Connects storefront, tracking, contact & dashboard to Node.js / Vercel /api/* endpoints
// Falls back cleanly if opened purely via static GitHub Pages or file://

(function (global) {
  function isStaticOnlyOrigin() {
    if (typeof window === 'undefined') return true;
    const { protocol, hostname } = window.location;
    if (protocol === 'file:') return true;
    if (hostname && hostname.endsWith('.github.io')) return true;
    return false;
  }

  async function request(path, options = {}) {
    if (isStaticOnlyOrigin()) {
      throw new Error('Static host: API backend not active');
    }

    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), options.timeoutMs || 5000) : null;

    try {
      const headers = { ...(options.headers || {}) };
      if (options.body && !headers['Content-Type']) {
        headers['Content-Type'] = 'application/json';
      }

      const res = await fetch(path, {
        method: options.method || 'GET',
        headers,
        body: options.body ? JSON.stringify(options.body) : undefined,
        signal: controller ? controller.signal : undefined
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const err = new Error(data.error || `Request failed (${res.status})`);
        err.status = res.status;
        throw err;
      }
      return data;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  global.SbaApi = {
    isStaticOnly: isStaticOnlyOrigin,
    getHealth: () => request('/api/health'),
    getProducts: (params = {}) => {
      const qs = new URLSearchParams(params).toString();
      return request('/api/products' + (qs ? `?${qs}` : ''));
    },
    addProduct: (payload) => request('/api/products', { method: 'POST', body: payload }),
    updateProduct: (id, patch) => request(`/api/products/${encodeURIComponent(id)}`, { method: 'PATCH', body: patch }),
    deleteProduct: (id) => request(`/api/products/${encodeURIComponent(id)}`, { method: 'DELETE' }),
    getOrders: () => request('/api/orders'),
    createOrder: (payload) => request('/api/orders', { method: 'POST', body: payload }),
    updateOrderStatus: (orderId, status) => request(`/api/orders/${encodeURIComponent(orderId)}/status`, { method: 'PATCH', body: { status } }),
    trackOrder: (ref) => request(`/api/orders/track?ref=${encodeURIComponent(ref)}`),
    getInquiries: () => request('/api/inquiries'),
    submitInquiry: (payload) => request('/api/inquiries', { method: 'POST', body: payload }),
    getMechanics: () => request('/api/mechanics'),
    createMechanic: (payload) => request('/api/mechanics', { method: 'POST', body: payload }),
    getDashboardSummary: () => request('/api/dashboard/summary')
  };
})(window);
