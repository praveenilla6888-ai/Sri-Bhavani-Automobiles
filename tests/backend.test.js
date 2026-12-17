const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { StoreBackend } = require('../backend/store');
const { createAppServer } = require('../server');

let server;
let baseUrl;
let tempStorePath;

test.before(async () => {
  tempStorePath = path.join(os.tmpdir(), `sba-test-store-${Date.now()}.json`);
  const store = new StoreBackend({ storeFile: tempStorePath });
  const app = createAppServer({ store });
  server = app.server;
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  baseUrl = `http://127.0.0.1:${port}`;
});

test.after(async () => {
  if (server) {
    await new Promise(resolve => server.close(resolve));
  }
  if (tempStorePath && fs.existsSync(tempStorePath)) {
    fs.unlinkSync(tempStorePath);
  }
});

test('GET /api/health returns healthy service & 138 seeded products', async () => {
  const res = await fetch(`${baseUrl}/api/health`);
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.equal(data.status, 'ok');
  assert.equal(data.counts.products, 138);
  assert.ok(data.counts.orders >= 5);
  assert.ok(data.counts.mechanics >= 2);
});

test('GET /api/products supports filtering by category and search query', async () => {
  const resAll = await fetch(`${baseUrl}/api/products`);
  assert.equal(resAll.status, 200);
  const all = await resAll.json();
  assert.equal(all.products.length, 138);

  const resFiltered = await fetch(`${baseUrl}/api/products?q=Motul`);
  const filtered = await resFiltered.json();
  assert.ok(filtered.products.length >= 2);
  assert.ok(filtered.products.every(p => JSON.stringify(p).toLowerCase().includes('motul')));
});

test('POST, PATCH, and DELETE /api/products manage spare inventory cleanly', async () => {
  const createRes = await fetch(`${baseUrl}/api/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Bajaj Pulsar N160 Genuine Air Filter',
      brand: 'Bajaj',
      category: 'Engine Parts',
      compatibleModels: ['Pulsar N160'],
      price: 290,
      mrp: 350,
      stock: 12
    })
  });
  assert.equal(createRes.status, 201);
  const created = await createRes.json();
  assert.equal(created.product.name, 'Bajaj Pulsar N160 Genuine Air Filter');
  const id = created.product.id;

  const patchRes = await fetch(`${baseUrl}/api/products/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ delta: 5 })
  });
  assert.equal(patchRes.status, 200);
  const patched = await patchRes.json();
  assert.equal(patched.product.stock, 17);

  const delRes = await fetch(`${baseUrl}/api/products/${encodeURIComponent(id)}`, {
    method: 'DELETE'
  });
  assert.equal(delRes.status, 200);

  const badPatch = await fetch(`${baseUrl}/api/products/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ delta: 1 })
  });
  assert.equal(badPatch.status, 404);
});

test('POST /api/orders computes server totals, deducts stock, and tracks by Order ID & phone', async () => {
  const prodList = await (await fetch(`${baseUrl}/api/products`)).json();
  const sparkPlug = prodList.products.find(p => p.id === 'sba-ele-002');
  assert.ok(sparkPlug);
  const initialStock = sparkPlug.stock;

  const orderRes = await fetch(`${baseUrl}/api/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      customer: {
        name: 'Praveen Test',
        phone: '+91 94941 37079',
        address: 'Main Road Mummidivaram',
        city: 'Mummidivaram',
        pincode: '533216',
        bikeInfo: 'Yamaha R15 V4'
      },
      items: [{ id: 'sba-ele-002', qty: 2 }],
      paymentMethod: 'UPI',
      couponCode: 'GENUINE10'
    })
  });
  assert.equal(orderRes.status, 201);
  const { order } = await orderRes.json();
  assert.match(order.orderId, /^SBA-\d{6}$/);
  assert.equal(order.calculations.subtotal, sparkPlug.price * 2);
  assert.equal(order.calculations.discount, Math.round((sparkPlug.price * 2 * 10) / 100));

  // Verify stock was deducted
  const afterProdList = await (await fetch(`${baseUrl}/api/products`)).json();
  const updatedPlug = afterProdList.products.find(p => p.id === 'sba-ele-002');
  assert.equal(updatedPlug.stock, initialStock - 2);

  // Track by Order ID
  const trackIdRes = await fetch(`${baseUrl}/api/orders/track?ref=${encodeURIComponent(order.orderId)}`);
  assert.equal(trackIdRes.status, 200);
  const trackedById = await trackIdRes.json();
  assert.equal(trackedById.order.orderId, order.orderId);

  // Track by 10-digit phone
  const trackPhoneRes = await fetch(`${baseUrl}/api/orders/track?ref=9494137079`);
  assert.equal(trackPhoneRes.status, 200);
  const trackedByPhone = await trackPhoneRes.json();
  assert.equal(trackedByPhone.order.orderId, order.orderId);

  // Advance status
  const statusRes = await fetch(`${baseUrl}/api/orders/${encodeURIComponent(order.orderId)}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: 'Dispatched' })
  });
  assert.equal(statusRes.status, 200);
  const statusJson = await statusRes.json();
  assert.equal(statusJson.order.status, 'Dispatched');

  // Unknown order returns 404
  const missingOrder = await fetch(`${baseUrl}/api/orders/track?ref=SBA-000000`);
  assert.equal(missingOrder.status, 404);
});

test('POST/GET /api/inquiries, /api/mechanics & /api/dashboard/summary work end-to-end', async () => {
  const inqRes = await fetch(`${baseUrl}/api/inquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      type: 'contact',
      customerType: 'Individual Bike Owner',
      name: 'Raju Konaseema',
      phone: '9876543210',
      bikeModel: 'Royal Enfield Classic 350',
      message: 'Need front brake pads and oil filter'
    })
  });
  assert.equal(inqRes.status, 201);
  const inqJson = await inqRes.json();
  assert.match(inqJson.inquiry.inquiryId, /^INQ-\d{6}$/);

  const mechRes = await fetch(`${baseUrl}/api/mechanics`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      garageName: 'Godavari Two Wheeler Garage',
      ownerName: 'Nagesh',
      phone: '9848011223',
      location: 'Amalapuram',
      discountTier: '20% Wholesale'
    })
  });
  assert.equal(mechRes.status, 201);
  const mechJson = await mechRes.json();
  assert.equal(mechJson.mechanic.garageName, 'Godavari Two Wheeler Garage');

  const summaryRes = await fetch(`${baseUrl}/api/dashboard/summary`);
  assert.equal(summaryRes.status, 200);
  const summary = await summaryRes.json();
  assert.equal(summary.totalSkus, 138);
  assert.ok(summary.inquiriesCount >= 1);
  assert.ok(summary.mechanicsCount >= 3);
});

test('Static file serving works and blocks internal backend source files', async () => {
  const htmlRes = await fetch(`${baseUrl}/index.html`);
  assert.equal(htmlRes.status, 200);

  const blockedServer = await fetch(`${baseUrl}/server.js`);
  assert.equal(blockedServer.status, 404);

  const blockedStore = await fetch(`${baseUrl}/backend/store.js`);
  assert.equal(blockedStore.status, 404);
});
