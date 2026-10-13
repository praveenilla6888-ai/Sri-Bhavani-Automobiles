# Sri Bhavani Automobiles - Modern 2-Wheeler Spares Website

A modern, high-performance, and responsive e-commerce website designed specifically for **Sri Bhavani Automobiles** (2-Wheeler Spare Parts & Accessories). Inspired by industry platforms like [2Wheelerspares.com](https://2wheelerspares.com/), but crafted with a modern, high-conversion UI, instant vehicle fitment filter, and 1-click WhatsApp commerce.

---

## 🚀 Key Features

1. **Interactive "Select Your Bike" (Vehicle Part Finder)**
   - 2-Step interactive vehicle selector: **Brand (Hero, Honda, Bajaj, TVS, Royal Enfield, Yamaha, Suzuki, KTM)** &rarr; **Model** &rarr; Instant matched parts.
   - Live compatibility verification banner.

2. **Instant Live Search & Dynamic Filtering**
   - Live search matching product names, OEM part numbers / SKUs, and bike models.
   - Quick Brand filter strip (Hero, Honda, Bajaj, TVS, Royal Enfield, Yamaha, Suzuki, KTM).
   - Category chips (Engine Parts, Brakes & Discs, Chains & Sprockets, Electricals, Tyres, Cables, Suspension, Accessories, Oils & Lubricants).
   - Sort by Featured, Price (Low to High), Price (High to Low), Top Ratings, and Name.

3. **High-Converting Product Cards**
   - 100% Genuine OEM badge tags.
   - Verified vehicle compatibility snippet.
   - MRP strike-through and discount percentage badges.
   - Star ratings and review counts.
   - Stock availability indicators.
   - Direct action buttons: **Add to Cart**, **Quick View Modal**, and **Direct WhatsApp Buy**.

4. **1-Click WhatsApp Ordering**
   - Seamless ordering via WhatsApp (`+91 94941 37072`).
   - Automatically pre-formats an itemized bill with product name, SKU, quantity, customer address, and total price.

5. **Slide-over Cart & Checkout Flow**
   - Interactive cart drawer with quantity adjustment and instant total calculation.
   - Free shipping progress bar (Free delivery above ₹999).
   - Coupon code support (`SBA10` for 10% off, `RIDE50` for flat ₹50 off, `MECHANIC` for 15% off).
   - Complete checkout modal with delivery address, vehicle model verification, and payment options (COD, UPI / GPay / QR code, Store Pickup).
   - Order confirmation modal with invoice generation and printable bill receipt.

6. **Order Tracking Simulator**
   - Dedicated tracking page (`track-order.html`) and quick tracking modal.
   - Live milestone progress: Order Confirmed &rarr; Quality Tested &rarr; Handed to Courier (DTDC / BlueDart) &rarr; Out for Delivery.

7. **Workshop & Mechanic B2B Partner Portal**
   - Dedicated wholesale trade section for garage owners and mechanics.
   - Mechanic rate inquiry form connected to WhatsApp.

8. **Dedicated Multi-Page Architecture**
   - `index.html` - Homepage, Hero Vehicle Finder, Flash Deals, Catalog, and Trust Features.
   - `about.html` - Sri Bhavani Automobiles history, genuine parts guarantee, and workshop values.
   - `contact.html` - Store address, phone numbers, Google Maps location, and FAQs.
   - `track-order.html` - Dedicated tracking portal.

---

## 📂 Project Structure

```
Sri Bhavani Automobiles/
├── index.html              # Main Storefront & Interactive App
├── about.html              # About Sri Bhavani Automobiles
├── contact.html            # Contact & Store Location Page
├── track-order.html        # Consignment Tracking Page
├── README.md               # Documentation & Setup Guide
├── css/
│   └── styles.css          # Executive light automotive styling, clean layout & badges
└── js/
    ├── products-data.js    # 2-Wheeler spare parts catalog & bike compatibility data
    └── app.js              # State management, cart, search, fitment & WhatsApp logic
```

---

## 💻 How to Open & Run

Because the project is built with standard web technologies and CDNs (Tailwind CSS, Lucide Icons, Google Fonts):

1. **Directly in Browser (Zero Setup Required)**:
   - Double-click `index.html` to open it in Google Chrome, Microsoft Edge, Firefox, or Safari.
   - Everything runs instantly without requiring Node.js, Python, or local servers!

2. **Using any local server (Optional)**:
   ```bash
   npx serve .
   # OR
   python -m http.server 8000
   ```

---

## 📞 Business Configuration

To update the business WhatsApp phone number, address, or store timings:
- Open `js/app.js` and edit:
  ```javascript
  const BUSINESS_PHONE = "919494137072"; // Update to your WhatsApp phone number
  const BUSINESS_NAME = "Sri Bhavani Automobiles";
  const BUSINESS_ADDRESS = "Mummidivaram - 533216, Dr. B.R. Ambedkar Konaseema District, Andhra Pradesh, India";
  ```
