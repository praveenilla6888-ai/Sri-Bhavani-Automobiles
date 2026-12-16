const fs = require('fs');
const path = require('path');
const os = require('os');
const vm = require('vm');
const crypto = require('crypto');

const ROOT_DIR = path.resolve(__dirname, '..');
const PRODUCTS_SEED_FILE = path.join(ROOT_DIR, 'js', 'products-data.js');

const COUPON_RULES = {
  GENUINE10: { code: 'GENUINE10', type: 'percent', value: 10 },
  MECHANIC: { code: 'MECHANIC', type: 'percent', value: 15 },
  FREESHIP: { code: 'FREESHIP', type: 'shipping', value: 0 }
};

const ORDER_STATUS_FLOW = ['Confirmed', 'Packed', 'Ready for Pickup', 'In Transit', 'Dispatched', 'Delivered', 'Completed'];

function loadSeedCatalog() {
  const code = fs.readFileSync(PRODUCTS_SEED_FILE, 'utf8');
  const sandbox = {};
  vm.runInNewContext(`${code}\nthis.__seed = { PRODUCTS_DATA, CATEGORIES, BIKE_CATALOG };`, sandbox);
  return sandbox.__seed;
}

function createTimelineForStatus(status, timestampIso, courierNote) {
  const tsLabel = new Date(timestampIso).toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  });

  const normalized = (status || '').toLowerCase();
  const isPacked = ['packed', 'ready for pickup', 'in transit', 'dispatched', 'delivered', 'completed'].includes(normalized);
  const isDispatched = ['in transit', 'dispatched', 'delivered', 'completed'].includes(normalized);
  const isDelivered = ['delivered', 'completed'].includes(normalized);

  return [
    {
      title: 'Order Placed & Confirmed',
      detail: 'Sri Bhavani Automobiles Main Counter, Mummidivaram',
      time: tsLabel,
      state: 'done'
    },
    {
      title: 'Quality Checked & Sealed',
      detail: 'OEM hologram & fitment verified by store technician',
      time: isPacked ? tsLabel : 'Pending',
      state: isPacked ? 'done' : 'pending'
    },
    {
      title: 'Dispatched via Express Courier / Counter',
      detail: courierNote || 'Express Parcel / Local Counter Pickup',
      time: isDispatched ? tsLabel : 'Pending',
      state: isDispatched ? 'done' : (isPacked ? 'active' : 'pending')
    },
    {
      title: isDelivered ? 'Delivered to Customer' : 'Out for Final Delivery',
      detail: isDelivered ? 'Signed & handed over' : 'Courier executive will call before arrival',
      time: isDelivered ? tsLabel : 'Expected 24-48 hrs',
      state: isDelivered ? 'done' : (isDispatched ? 'active' : 'pending')
    }
  ];
}

function getSeedOrders() {
  const now = new Date();
  const earlierToday = new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString();
  const afternoonToday = new Date(now.getTime() - 4 * 60 * 60 * 1000).toISOString();
  const morningToday = new Date(now.getTime() - 6 * 60 * 60 * 1000).toISOString();
  const yesterday = new Date(now.getTime() - 26 * 60 * 60 * 1000).toISOString();

  return [
    {
      orderId: 'SBA-ORD-2026-9042',
      createdAt: earlierToday,
      date: new Date(earlierToday).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      customer: { name: 'K. Ramesh Raju', phone: '9848122341', address: 'Main Bazar Road', city: 'Mummidivaram', pincode: '533216', bikeInfo: 'Hero Splendor Plus' },
      items: [
        { id: 'sba-eng-001', name: 'Hero Genuine Cylinder Piston Kit (100cc)', qty: 1, price: 1490 },
        { id: 'sba-lub-002', name: 'Castrol Activ 4T 20W-40 Actibond Engine Oil (900 ml)', qty: 1, price: 350 }
      ],
      paymentMethod: 'UPI Paid',
      calculations: { subtotal: 1840, discount: 0, shippingFee: 0, grandTotal: 1840 },
      status: 'Dispatched',
      courierRef: 'DTDC-94820194',
      timeline: createTimelineForStatus('Dispatched', earlierToday, 'AWB #DTDC-94820194 | Express Dispatch')
    },
    {
      orderId: 'SBA-ORD-2026-9041',
      createdAt: afternoonToday,
      date: new Date(afternoonToday).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      customer: { name: 'M. Venkatesh', phone: '9440188123', address: 'Clock Tower Center', city: 'Amalapuram', pincode: '533201', bikeInfo: 'Royal Enfield Classic 350' },
      items: [
        { id: 'sba-eng-002', name: 'Royal Enfield Classic 350 Clutch Plate Set (5 Plates)', qty: 1, price: 1199 }
      ],
      paymentMethod: 'Counter Pickup',
      calculations: { subtotal: 1199, discount: 0, shippingFee: 0, grandTotal: 1199 },
      status: 'Ready for Pickup',
      courierRef: 'COUNTER-PICKUP',
      timeline: createTimelineForStatus('Ready for Pickup', afternoonToday, 'Ready at Mummidivaram Store Counter')
    },
    {
      orderId: 'SBA-ORD-2026-9040',
      createdAt: morningToday,
      date: new Date(morningToday).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      customer: { name: 'P. Suresh Kumar', phone: '9989055412', address: 'Bhanugudi Junction', city: 'Kakinada', pincode: '533003', bikeInfo: 'Yamaha R15 V3' },
      items: [
        { id: 'sba-brk-001', name: 'Yamaha R15 V3 / V4 Front Sintered Disc Brake Pads', qty: 1, price: 595 },
        { id: 'sba-lub-001', name: 'Motul 7100 4T 10W-50 100% Synthetic Engine Oil (1 Litre)', qty: 1, price: 650 }
      ],
      paymentMethod: 'COD',
      calculations: { subtotal: 1245, discount: 0, shippingFee: 0, grandTotal: 1245 },
      status: 'In Transit',
      courierRef: 'DTDC-88492018',
      timeline: createTimelineForStatus('In Transit', morningToday, 'AWB #DTDC-88492018 | Expected 24-48 hrs')
    },
    {
      orderId: 'SBA-ORD-2026-9039',
      createdAt: yesterday,
      date: new Date(yesterday).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      customer: { name: 'B. Appa Rao', phone: '9849233145', address: 'Bypass Road', city: 'Yanam', pincode: '533464', bikeInfo: 'Bajaj Pulsar 150' },
      items: [
        { id: 'sba-chn-001', name: 'Rolon Brass Coated Chain Sprocket Kit for Pulsar 150 UG4/UG5', qty: 1, price: 1180 }
      ],
      paymentMethod: 'Delivered',
      calculations: { subtotal: 1180, discount: 0, shippingFee: 0, grandTotal: 1180 },
      status: 'Completed',
      courierRef: 'DTDC-88491005',
      timeline: createTimelineForStatus('Completed', yesterday, 'AWB #DTDC-88491005 | Delivered & Signed')
    },
    {
      orderId: 'SBA-582914',
      createdAt: morningToday,
      date: new Date(morningToday).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      customer: { name: 'V. Satyanarayana', phone: '9494137072', address: 'Bus Stand Road', city: 'Mummidivaram', pincode: '533216', bikeInfo: 'Honda Activa 6G' },
      items: [
        { id: 'sba-tyr-002', name: 'CEAT Milaze 90/100-10 Scooter Rear/Front Tubeless Tyre', qty: 1, price: 1150 }
      ],
      paymentMethod: 'UPI Paid',
      calculations: { subtotal: 1150, discount: 0, shippingFee: 0, grandTotal: 1150 },
      status: 'In Transit',
      courierRef: 'DTDC-94820999',
      timeline: createTimelineForStatus('In Transit', morningToday, 'AWB #DTDC-94820999 | Local Express Courier')
    }
  ];
}

function getSeedMechanics() {
  return [
    {
      id: 'mech-001',
      garageName: 'Sri Sai Multi-Brand Auto Garage',
      ownerName: 'Master Ramana',
      location: 'Mummidivaram Bus Stand Road',
      phone: '9440512890',
      monthlyPartsSpend: 24800,
      discountTier: '20% Wholesale',
      balanceDue: 0,
      status: 'Active Dealer',
      createdAt: '2026-01-15T10:00:00.000Z'
    },
    {
      id: 'mech-002',
      garageName: 'Konaseema Bike Service Point',
      ownerName: 'Siva Kumar',
      location: 'Main Road, Amalapuram',
      phone: '9848155620',
      monthlyPartsSpend: 36400,
      discountTier: '22% Wholesale',
      balanceDue: 3200,
      status: 'Active Dealer',
      createdAt: '2026-02-10T10:00:00.000Z'
    }
  ];
}

function normalizePhone(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  return digits.length > 10 ? digits.slice(-10) : digits;
}

class StoreBackend {
  constructor(options = {}) {
    this.startedAt = Date.now();
    this.seed = loadSeedCatalog();
    this.storeFile = options.storeFile || this.resolveWritableStorePath();
    this.memoryFallback = null;
    this.ensureInitialized();
  }

  resolveWritableStorePath() {
    const localDir = path.join(ROOT_DIR, 'data');
    try {
      fs.mkdirSync(localDir, { recursive: true });
      fs.accessSync(localDir, fs.constants.W_OK);
      return path.join(localDir, 'store.json');
    } catch {
      return path.join(os.tmpdir(), 'sba-mmd-store.json');
    }
  }

  createInitialState() {
    return {
      products: JSON.parse(JSON.stringify(this.seed.PRODUCTS_DATA)),
      orders: getSeedOrders(),
      inquiries: [],
      mechanics: getSeedMechanics(),
      updatedAt: new Date().toISOString()
    };
  }

  ensureInitialized() {
    try {
      if (fs.existsSync(this.storeFile)) {
        const parsed = JSON.parse(fs.readFileSync(this.storeFile, 'utf8'));
        if (parsed && Array.isArray(parsed.products)) {
          this.memoryFallback = parsed;
          return;
        }
      }
      const initial = this.createInitialState();
      this.writeState(initial);
    } catch {
      if (!this.memoryFallback) {
        this.memoryFallback = this.createInitialState();
      }
    }
  }

  readState() {
    if (fs.existsSync(this.storeFile)) {
      try {
        return JSON.parse(fs.readFileSync(this.storeFile, 'utf8'));
      } catch {
        // Fallback to in-memory copy if file read fails mid-flight
      }
    }
    if (!this.memoryFallback) {
      this.memoryFallback = this.createInitialState();
    }
    return this.memoryFallback;
  }

  writeState(state) {
    state.updatedAt = new Date().toISOString();
    this.memoryFallback = state;
    try {
      fs.mkdirSync(path.dirname(this.storeFile), { recursive: true });
      fs.writeFileSync(this.storeFile, JSON.stringify(state, null, 2));
    } catch {
      // Keep running in memory if ephemeral disk write fails
    }
  }

  getHealth() {
    const state = this.readState();
    return {
      status: 'ok',
      service: 'Sri Bhavani Automobiles API',
      uptimeSeconds: Math.round((Date.now() - this.startedAt) / 1000),
      counts: {
        products: state.products.length,
        orders: state.orders.length,
        inquiries: state.inquiries.length,
        mechanics: state.mechanics.length
      },
      timestamp: new Date().toISOString()
    };
  }

  listProducts(filters = {}) {
    const state = this.readState();
    let list = [...state.products];

    if (filters.category && filters.category !== 'all') {
      list = list.filter(p => p.category === filters.category);
    }
    if (filters.brand && filters.brand !== 'all') {
      list = list.filter(p => p.brand === filters.brand || p.brand === 'Universal');
    }
    if (filters.model) {
      const mLower = String(filters.model).toLowerCase();
      list = list.filter(p =>
        Array.isArray(p.compatibleModels) &&
        p.compatibleModels.some(m => m.toLowerCase().includes(mLower) || m === 'All Bikes' || m.toLowerCase().includes('all'))
      );
    }
    if (filters.q) {
      const q = String(filters.q).toLowerCase().trim();
      list = list.filter(p =>
        (p.name && p.name.toLowerCase().includes(q)) ||
        (p.brand && p.brand.toLowerCase().includes(q)) ||
        (p.category && p.category.toLowerCase().includes(q)) ||
        (p.oemNumber && p.oemNumber.toLowerCase().includes(q)) ||
        (Array.isArray(p.compatibleModels) && p.compatibleModels.some(m => m.toLowerCase().includes(q)))
      );
    }

    return {
      products: list,
      total: list.length,
      categories: this.seed.CATEGORIES,
      bikeCatalog: this.seed.BIKE_CATALOG
    };
  }

  addProduct(payload) {
    const name = String(payload?.name || '').trim();
    const brand = String(payload?.brand || '').trim() || 'Universal';
    const category = String(payload?.category || '').trim() || 'Engine Parts';
    const price = Number(payload?.price);
    const mrp = Number(payload?.mrp || price);
    const stock = Math.max(0, Number(payload?.stock ?? 10) || 0);

    if (!name || !Number.isFinite(price) || price <= 0) {
      return { error: 'Valid spare part name and positive selling price are required', status: 400 };
    }

    const compatibleModels = Array.isArray(payload.compatibleModels)
      ? payload.compatibleModels.map(m => String(m).trim()).filter(Boolean)
      : String(payload.compatibleModels || 'All Bikes').split(',').map(m => m.trim()).filter(Boolean);

    const newPart = {
      id: payload.id || `sba-custom-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
      name,
      brand,
      category,
      compatibleModels: compatibleModels.length ? compatibleModels : ['All Bikes'],
      oemNumber: String(payload.oemNumber || '').trim() || `OEM-${Date.now().toString().slice(-6)}`,
      price: Math.round(price),
      mrp: Math.round(mrp >= price ? mrp : price),
      stock: Math.round(stock),
      rating: 5.0,
      reviewsCount: 1,
      image: String(payload.image || '').trim() || 'images/logo.png',
      description: String(payload.description || '').trim() || `${name} genuine spare part sourced by Sri Bhavani Automobiles, Mummidivaram.`
    };

    const state = this.readState();
    state.products.unshift(newPart);
    this.writeState(state);
    return { status: 201, product: newPart };
  }

  updateProduct(id, patch = {}) {
    const state = this.readState();
    const idx = state.products.findIndex(p => p.id === id);
    if (idx === -1) {
      return { error: 'Product not found', status: 404 };
    }

    const current = state.products[idx];
    if (patch.stock !== undefined) {
      const nextStock = Number(patch.stock);
      if (!Number.isFinite(nextStock) || nextStock < 0) {
        return { error: 'Stock must be a non-negative number', status: 400 };
      }
      current.stock = Math.round(nextStock);
    }
    if (patch.delta !== undefined) {
      const delta = Number(patch.delta);
      if (!Number.isFinite(delta)) {
        return { error: 'Invalid stock delta', status: 400 };
      }
      current.stock = Math.max(0, Math.round((Number(current.stock) || 0) + delta));
    }
    if (patch.price !== undefined) {
      const nextPrice = Number(patch.price);
      if (!Number.isFinite(nextPrice) || nextPrice <= 0) {
        return { error: 'Price must be greater than zero', status: 400 };
      }
      current.price = Math.round(nextPrice);
    }
    if (patch.mrp !== undefined && Number(patch.mrp) > 0) {
      current.mrp = Math.round(Number(patch.mrp));
    }

    state.products[idx] = current;
    this.writeState(state);
    return { status: 200, product: current };
  }

  deleteProduct(id) {
    const state = this.readState();
    const idx = state.products.findIndex(p => p.id === id);
    if (idx === -1) {
      return { error: 'Product not found', status: 404 };
    }
    const [removed] = state.products.splice(idx, 1);
    this.writeState(state);
    return { status: 200, removed };
  }

  listOrders() {
    const state = this.readState();
    return {
      orders: state.orders,
      total: state.orders.length
    };
  }

  createOrder(payload = {}) {
    const customer = payload.customer || {};
    const name = String(customer.name || '').trim();
    const phone = normalizePhone(customer.phone);
    const address = String(customer.address || '').trim();
    const city = String(customer.city || '').trim() || 'Mummidivaram';
    const pincode = String(customer.pincode || '').trim();
    const bikeInfo = String(customer.bikeInfo || '').trim();
    const paymentMethod = String(payload.paymentMethod || 'COD').trim();
    const couponCode = String(payload.couponCode || '').trim().toUpperCase();
    const reqItems = Array.isArray(payload.items) ? payload.items : [];

    if (!name || phone.length < 10 || !address || !pincode) {
      return { error: 'Customer name, valid 10-digit mobile number, address, and pincode are required', status: 400 };
    }
    if (!reqItems.length) {
      return { error: 'Order must include at least one spare part', status: 400 };
    }

    const state = this.readState();
    const verifiedItems = [];
    let subtotal = 0;

    for (const rawItem of reqItems) {
      const qty = Math.max(1, Math.min(99, Math.round(Number(rawItem.qty) || 1)));
      const catalogPart = state.products.find(p => p.id === rawItem.id);
      if (!catalogPart) {
        return { error: `Unknown product ID: ${rawItem.id}`, status: 400 };
      }
      if ((Number(catalogPart.stock) || 0) < qty) {
        return { error: `Insufficient stock for ${catalogPart.name} (${catalogPart.stock} available)`, status: 400 };
      }
      subtotal += Number(catalogPart.price) * qty;
      verifiedItems.push({
        id: catalogPart.id,
        name: catalogPart.name,
        brand: catalogPart.brand,
        oemNumber: catalogPart.oemNumber,
        image: catalogPart.image,
        price: Number(catalogPart.price),
        mrp: Number(catalogPart.mrp),
        qty
      });
    }

    let discount = 0;
    let shippingFee = subtotal >= 999 ? 0 : 60;
    const rule = COUPON_RULES[couponCode];
    if (rule) {
      if (rule.type === 'percent') {
        discount = Math.round((subtotal * rule.value) / 100);
      } else if (rule.type === 'shipping') {
        shippingFee = 0;
      }
    }
    const grandTotal = Math.max(0, subtotal - discount + shippingFee);

    // Deduct stock
    for (const line of verifiedItems) {
      const target = state.products.find(p => p.id === line.id);
      if (target) {
        target.stock = Math.max(0, (Number(target.stock) || 0) - line.qty);
      }
    }

    const nowIso = new Date().toISOString();
    const orderId = 'SBA-' + Math.floor(100000 + Math.random() * 900000);
    const courierRef = 'DTDC-' + Math.floor(10000000 + Math.random() * 90000000);

    const newOrder = {
      orderId,
      createdAt: nowIso,
      date: new Date(nowIso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      customer: { name, phone, address, city, pincode, bikeInfo },
      items: verifiedItems,
      paymentMethod,
      couponCode: rule ? rule.code : null,
      calculations: { subtotal, discount, shippingFee, grandTotal },
      status: 'Confirmed',
      courierRef,
      timeline: createTimelineForStatus('Confirmed', nowIso, `AWB #${courierRef} assigned upon dispatch`)
    };

    state.orders.unshift(newOrder);
    this.writeState(state);
    return { status: 201, order: newOrder };
  }

  updateOrderStatus(orderId, nextStatus) {
    const cleanStatus = String(nextStatus || '').trim();
    if (!cleanStatus) {
      return { error: 'Status value is required', status: 400 };
    }
    const state = this.readState();
    const order = state.orders.find(o => o.orderId.toUpperCase() === String(orderId || '').toUpperCase());
    if (!order) {
      return { error: 'Order not found', status: 404 };
    }
    order.status = cleanStatus;
    order.timeline = createTimelineForStatus(cleanStatus, new Date().toISOString(), `AWB #${order.courierRef || 'COUNTER'}`);
    this.writeState(state);
    return { status: 200, order };
  }

  trackOrder(ref) {
    const query = String(ref || '').trim();
    if (!query) {
      return { error: 'Please provide an Order ID or Mobile Number', status: 400 };
    }
    const upperRef = query.toUpperCase();
    const phoneDigits = normalizePhone(query);
    const state = this.readState();

    const matched = state.orders.find(o =>
      o.orderId.toUpperCase() === upperRef ||
      (phoneDigits.length >= 10 && normalizePhone(o.customer?.phone) === phoneDigits)
    );

    if (!matched) {
      return { error: `No order found matching "${query}". Double-check your Order ID or 10-digit mobile number.`, status: 404 };
    }

    return { status: 200, order: matched };
  }

  listInquiries() {
    const state = this.readState();
    return { inquiries: state.inquiries, total: state.inquiries.length };
  }

  createInquiry(payload = {}) {
    const name = String(payload.name || '').trim();
    const phone = normalizePhone(payload.phone);
    if (!name || phone.length < 10) {
      return { error: 'Name and valid 10-digit WhatsApp/mobile number are required', status: 400 };
    }

    const inquiry = {
      inquiryId: 'INQ-' + Math.floor(100000 + Math.random() * 900000),
      type: String(payload.type || 'contact').trim(),
      customerType: String(payload.customerType || 'Individual Bike Owner').trim(),
      name,
      phone,
      garageName: String(payload.garageName || '').trim(),
      city: String(payload.city || '').trim(),
      bikeModel: String(payload.bikeModel || '').trim(),
      message: String(payload.message || '').trim(),
      status: 'Open',
      createdAt: new Date().toISOString()
    };

    const state = this.readState();
    state.inquiries.unshift(inquiry);
    this.writeState(state);
    return { status: 201, inquiry };
  }

  listMechanics() {
    const state = this.readState();
    return { mechanics: state.mechanics, total: state.mechanics.length };
  }

  createMechanic(payload = {}) {
    const garageName = String(payload.garageName || '').trim();
    const ownerName = String(payload.ownerName || '').trim();
    const phone = normalizePhone(payload.phone);
    const location = String(payload.location || '').trim() || 'Mummidivaram / Konaseema';
    const discountTier = String(payload.discountTier || '20% Wholesale').trim();

    if (!garageName || !ownerName || phone.length < 10) {
      return { error: 'Garage name, mechanic name, and valid 10-digit phone are required', status: 400 };
    }

    const mechanic = {
      id: `mech-${Date.now()}`,
      garageName,
      ownerName,
      location,
      phone,
      monthlyPartsSpend: Math.max(0, Number(payload.monthlyPartsSpend) || 0),
      discountTier,
      balanceDue: Math.max(0, Number(payload.balanceDue) || 0),
      status: 'Active Dealer',
      createdAt: new Date().toISOString()
    };

    const state = this.readState();
    state.mechanics.unshift(mechanic);
    this.writeState(state);
    return { status: 201, mechanic };
  }

  getDashboardSummary() {
    const state = this.readState();
    const totalSkus = state.products.length;
    const totalUnits = state.products.reduce((sum, p) => sum + (Number(p.stock) || 0), 0);
    const inventoryValue = state.products.reduce((sum, p) => sum + (Number(p.price) || 0) * (Number(p.stock) || 0), 0);
    const mrpValue = state.products.reduce((sum, p) => sum + (Number(p.mrp) || 0) * (Number(p.stock) || 0), 0);
    const lowStockCount = state.products.filter(p => (Number(p.stock) || 0) < 10).length;

    return {
      totalSkus,
      totalUnits,
      inventoryValue,
      mrpValue,
      lowStockCount,
      ordersCount: state.orders.length,
      inquiriesCount: state.inquiries.length,
      mechanicsCount: state.mechanics.length,
      orderStatusOptions: ORDER_STATUS_FLOW
    };
  }
}

module.exports = {
  StoreBackend,
  ORDER_STATUS_FLOW,
  COUPON_RULES
};
