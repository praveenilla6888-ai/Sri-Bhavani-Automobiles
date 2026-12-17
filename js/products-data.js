// Sri Bhavani Automobiles - Comprehensive Spare Parts Catalog
// Authentic 2-wheeler spare parts for Indian motorcycles and scooters

const PRODUCTS_DATA = [
  // --- ENGINE & TRANSMISSION ---
  {
    id: "sba-eng-001",
    name: "Hero Genuine Cylinder Piston Kit (100cc)",
    category: "Engine Parts",
    brand: "Hero",
    compatibleModels: ["Splendor Plus", "HF Deluxe", "Passion Pro", "CD 100"],
    oemNumber: "12100-KCC-900",
    price: 1450,
    mrp: 1850,
    rating: 4.8,
    reviewsCount: 142,
    stock: 24,
    badge: "Best Seller",
    isGenuine: true,
    image: "images/products/sba-eng-001.jpg",
    description: "Original Hero MotoCorp OEM cylinder piston assembly kit. Includes bore cylinder, piston, piston rings, gudgeon pin, and circlips for optimal compression and engine longevity.",
    specs: {
      "Displacement": "97.2 cc",
      "Material": "Cast Iron Bore with Aluminium Alloy Piston",
      "Kit Contains": "Cylinder, Piston, Rings, Pin, Clips",
      "Warranty": "6 Months Manufacturer Warranty",
      "Origin": "Hero MotoCorp Genuine Parts"
    }
  },
  {
    id: "sba-eng-002",
    name: "Royal Enfield Classic 350 Clutch Plate Set (5 Plates)",
    category: "Engine Parts",
    brand: "Royal Enfield",
    compatibleModels: ["Classic 350", "Bullet 350", "Electra 350", "Meteor 350"],
    oemNumber: "570220/C",
    price: 1199,
    mrp: 1550,
    rating: 4.9,
    reviewsCount: 98,
    stock: 18,
    badge: "OEM Quality",
    isGenuine: true,
    image: "images/products/sba-eng-002.jpg",
    description: "Heavy-duty clutch friction plates engineered specifically for UCE and J-Series Royal Enfield 350cc engines. Delivers smooth gear shifts, zero clutch slippage, and high thermal resistance.",
    specs: {
      "No. of Plates": "5 Friction Plates",
      "Friction Material": "Kevlar & Paper Composite",
      "Fitment": "Wet Multiplate Clutch Assembly",
      "Warranty": "3 Months Replacement Warranty"
    }
  },
  {
    id: "sba-eng-003",
    name: "Bajaj Pulsar 150/180 Inlet & Exhaust Valve Kit",
    category: "Engine Parts",
    brand: "Bajaj",
    compatibleModels: ["Pulsar 150", "Pulsar 180", "Avenger 160"],
    oemNumber: "DH-101-050",
    price: 480,
    mrp: 650,
    rating: 4.7,
    reviewsCount: 64,
    stock: 35,
    badge: "Hot Deal",
    isGenuine: true,
    image: "images/products/sba-eng-003.jpg",
    description: "Precision-machined inlet and exhaust engine valve set by Shriram / Bajaj Genuine. Built to endure extreme combustion temperatures and ensure perfect cylinder sealing.",
    specs: {
      "Valve Type": "Bi-metallic Hardened Stem",
      "Quantity": "1 Inlet Valve + 1 Exhaust Valve + 2 Oil Seals",
      "Engine": "DTS-i 150cc/180cc",
      "Warranty": "Standard OEM"
    }
  },
  {
    id: "sba-eng-004",
    name: "Honda Activa 6G / 5G Variator Assembly with Rollers",
    category: "Engine Parts",
    brand: "Honda",
    compatibleModels: ["Activa 6G", "Activa 5G", "Activa 125", "Dio"],
    oemNumber: "22110-KWP-D00",
    price: 890,
    mrp: 1150,
    rating: 4.6,
    reviewsCount: 88,
    stock: 15,
    badge: "Top Pick",
    isGenuine: true,
    image: "images/products/sba-eng-004.jpg",
    description: "Complete front variator drive face assembly with high-precision roller weights. Eliminates scooter shuddering during initial acceleration and restores pickup.",
    specs: {
      "Kit Components": "Drive Face, Movable Face, 6 Roller Weights, Ramp Plate",
      "Vehicle": "Honda Automatic CVT Scooters",
      "Material": "Die-cast High Tensile Aluminium"
    }
  },

  // --- BRAKES & SAFETY ---
  {
    id: "sba-brk-001",
    name: "Yamaha R15 V3 / V4 Front Sintered Disc Brake Pads",
    category: "Brakes & Discs",
    brand: "Yamaha",
    compatibleModels: ["R15 V3", "R15 V4", "MT-15", "FZ-25"],
    oemNumber: "B97-F5805-00",
    price: 650,
    mrp: 890,
    rating: 4.9,
    reviewsCount: 175,
    stock: 40,
    badge: "Performance",
    isGenuine: true,
    image: "images/products/sba-brk-001.jpg",
    description: "High-friction sintered metallic disc brake pads for aggressive bite, zero fade even in wet rains, and extended disc rotor protection.",
    specs: {
      "Type": "Semi-metallic Sintered Compound",
      "Position": "Front Brake Caliper (Bybre)",
      "Heat Tolerance": "Up to 550°C",
      "Warranty": "6 Months Performance Guarantee"
    }
  },
  {
    id: "sba-brk-002",
    name: "TVS Apache RTR 160/200 Rear Disc Brake Caliper Pad Kit",
    category: "Brakes & Discs",
    brand: "TVS",
    compatibleModels: ["Apache RTR 160 4V", "Apache RTR 200 4V", "Apache 180"],
    oemNumber: "N9111320",
    price: 420,
    mrp: 580,
    rating: 4.7,
    reviewsCount: 52,
    stock: 22,
    badge: "Popular",
    isGenuine: true,
    image: "images/products/sba-brk-002.jpg",
    description: "Original TVS Genuine rear disc brake pads with noise-reduction shims. Offers smooth, progressive stopping power without squeaks.",
    specs: {
      "Compound": "Non-asbestos Organic",
      "Position": "Rear Caliper",
      "Compatibility": "All Dual-Channel ABS / Non-ABS Apache variants"
    }
  },
  {
    id: "sba-brk-003",
    name: "Honda Activa / Hero Splendor Genuine Rear Brake Shoe (Pair)",
    category: "Brakes & Discs",
    brand: "Honda",
    compatibleModels: ["Activa 6G", "Activa 5G", "Splendor Plus", "HF Deluxe", "Passion Pro"],
    oemNumber: "06430-GCC-B50",
    price: 240,
    mrp: 350,
    rating: 4.8,
    reviewsCount: 230,
    stock: 80,
    badge: "Best Seller",
    isGenuine: true,
    image: "images/products/sba-brk-003.jpg",
    description: "Original asbestos-free drum brake shoes with heavy-duty return springs. Delivers predictable braking feel and high wear life.",
    specs: {
      "Drum Diameter": "130 mm",
      "Package Includes": "2 Brake Shoes + 2 Heavy Duty Springs",
      "Certification": "ISI & OEM Standard"
    }
  },

  // --- CHAINS & SPROCKETS ---
  {
    id: "sba-chn-001",
    name: "Rolon Brass Coated Chain Sprocket Kit for Pulsar 150 UG4/UG5",
    category: "Chains & Sprockets",
    brand: "Bajaj",
    compatibleModels: ["Pulsar 150", "Pulsar 150 Twin Disc"],
    oemNumber: "RLN-BJ-P150-B",
    price: 1380,
    mrp: 1750,
    rating: 4.9,
    reviewsCount: 110,
    stock: 25,
    badge: "Heavy Duty",
    isGenuine: true,
    image: "images/products/sba-chn-001.jpg",
    description: "Premium gold-brass coated drive chain and hardened steel sprockets from Rolon. Engineered to prevent rust and give up to 30,000+ km service life.",
    specs: {
      "Chain Pitch": "428H Heavy Duty",
      "Links": "124 Links (Brass Plated)",
      "Front Sprocket": "14 Teeth",
      "Rear Sprocket": "42 Teeth Induction Hardened",
      "Brand": "Rolon Genuine"
    }
  },
  {
    id: "sba-chn-002",
    name: "Rolon X-Ring Chain Sprocket Kit for Yamaha R15 V3 / MT-15",
    category: "Chains & Sprockets",
    brand: "Yamaha",
    compatibleModels: ["R15 V3", "R15 V4", "MT-15"],
    oemNumber: "RLN-YM-R15V3",
    price: 2150,
    mrp: 2600,
    rating: 5.0,
    reviewsCount: 89,
    stock: 14,
    badge: "Racing Grade",
    isGenuine: true,
    image: "images/products/sba-chn-002.jpg",
    description: "Ultra-low friction sealed X-Ring drive chain kit. Retains internal lubrication, reduces rolling power loss, and extends chain life under high revs.",
    specs: {
      "Chain Type": "428 Sealed X-Ring",
      "Front Sprocket": "14T Case Hardened",
      "Rear Sprocket": "48T High Carbon Steel",
      "Life Expectancy": "35,000 km+"
    }
  },
  {
    id: "sba-chn-003",
    name: "Hero Splendor / Passion Chain Sprocket Kit (Rolon)",
    category: "Chains & Sprockets",
    brand: "Hero",
    compatibleModels: ["Splendor Plus", "HF Deluxe", "Passion Pro"],
    oemNumber: "RLN-HR-SPL",
    price: 790,
    mrp: 990,
    rating: 4.8,
    reviewsCount: 310,
    stock: 60,
    badge: "Value Pack",
    isGenuine: true,
    image: "images/products/sba-chn-003.jpg",
    description: "The most trusted chain sprocket kit for everyday commuters. High tensile links, factory pre-stretched for minimal initial slack.",
    specs: {
      "Chain": "428 - 108 Links",
      "Front Sprocket": "14T",
      "Rear Sprocket": "44T",
      "Warranty": "1 Year / 15,000 km"
    }
  },

  // --- ELECTRICALS & LIGHTING ---
  {
    id: "sba-ele-001",
    name: "Bosch Ultra White H4 LED Headlight Bulb (6000K, 45W)",
    category: "Electricals",
    brand: "Universal",
    compatibleModels: ["Classic 350", "Pulsar 150", "Apache RTR 160 4V", "Splendor Plus", "Shine 125", "Unicorn 160"],
    oemNumber: "BSH-LED-H4-45",
    price: 850,
    mrp: 1299,
    rating: 4.8,
    reviewsCount: 165,
    stock: 30,
    badge: "Hot Deal",
    isGenuine: true,
    image: "images/products/sba-ele-001.jpg",
    description: "Plug-and-play H4 LED bulb with focused cut-off line. Produces 300% more illumination than halogen without blinding oncoming traffic. Built-in active fan cooling.",
    specs: {
      "Socket": "HS1 / H4 P43t",
      "Lumens": "4800 Lumens Output",
      "Color Temperature": "6000K Pure Diamond White",
      "Voltage": "9V - 32V DC",
      "Warranty": "1 Year Replacement Warranty"
    }
  },
  {
    id: "sba-ele-002",
    name: "NGK Iridium Spark Plug CR8EIX for KTM / R15 / Apache",
    category: "Electricals",
    brand: "Universal",
    compatibleModels: ["Duke 200", "Duke 390", "R15 V3", "R15 V4", "Apache RTR 200 4V"],
    oemNumber: "NGK-CR8EIX",
    price: 680,
    mrp: 850,
    rating: 4.9,
    reviewsCount: 205,
    stock: 45,
    badge: "Performance",
    isGenuine: true,
    image: "images/products/sba-ele-002.jpg",
    description: "0.6mm ultra-fine laser welded Iridium center tip. Provides faster throttle response, cleaner combustion, improved fuel mileage, and instant cold starts.",
    specs: {
      "Electrode Material": "Pure Iridium",
      "Thread Diameter": "10 mm",
      "Hex Size": "16 mm",
      "Made in": "Japan"
    }
  },
  {
    id: "sba-ele-003",
    name: "Exide Xplore 12V 5Ah VRLA Maintenance-Free Bike Battery (FXL0-12XL5L-B)",
    category: "Electricals",
    brand: "Universal",
    compatibleModels: ["Classic 350", "Pulsar 150", "Apache RTR 160 4V", "Unicorn 160", "FZ-S V3"],
    oemNumber: "EXD-12XL5L-B",
    price: 1390,
    mrp: 1750,
    rating: 4.9,
    reviewsCount: 312,
    stock: 20,
    badge: "48M Warranty",
    isGenuine: true,
    image: "images/products/sba-ele-003.jpg",
    description: "India's highest rated motorcycle battery with Valve Regulated Lead Acid technology. Factory activated, zero acid spillage, with 48 months warranty.",
    specs: {
      "Capacity": "5 Ah",
      "Voltage": "12 Volts",
      "Warranty": "48 Months (24 Free + 24 Pro-rata)",
      "Terminal Layout": "Standard Motorcycle"
    }
  },

  // --- TYRES & TUBES ---
  {
    id: "sba-tyr-001",
    name: "MRF Nylogrip Zapper-FS 90/90-17 Front Tubeless Tyre",
    category: "Tyres & Tubes",
    brand: "Universal",
    compatibleModels: ["Pulsar 150", "Apache RTR 160 4V", "FZ-S V3", "Shine 125"],
    oemNumber: "MRF-ZAP-909017",
    price: 1850,
    mrp: 2250,
    rating: 4.8,
    reviewsCount: 184,
    stock: 16,
    badge: "Top Seller",
    isGenuine: true,
    image: "images/products/sba-tyr-001.jpg",
    description: "Specially directional center-grooved front tyre providing unmatched wet grip, high straight-line braking stability, and long highway tread life.",
    specs: {
      "Size": "90/90 - 17 M/C 49P",
      "Type": "Tubeless",
      "Position": "Front",
      "Speed Rating": "P (Up to 150 km/h)",
      "Warranty": "6 Years MRF Manufacturer Warranty"
    }
  },
  {
    id: "sba-tyr-002",
    name: "CEAT Milaze 90/100-10 Scooter Rear/Front Tubeless Tyre",
    category: "Tyres & Tubes",
    brand: "Universal",
    compatibleModels: ["Activa 6G", "Activa 5G", "Jupiter 110", "Access 125", "Pleasure Plus"],
    oemNumber: "CET-MLZ-9010010",
    price: 1250,
    mrp: 1550,
    rating: 4.9,
    reviewsCount: 260,
    stock: 35,
    badge: "High Mileage",
    isGenuine: true,
    image: "images/products/sba-tyr-002.jpg",
    description: "Engineered with high rubber content and deep tread blocks to give exceptional mileage and puncture resistance for city commuting.",
    specs: {
      "Size": "90/100 - 10 53J",
      "Type": "Tubeless",
      "Fits": "All 10-inch Scooter Rims",
      "Warranty": "5 Years CEAT Warranty"
    }
  },
  {
    id: "sba-tyr-003",
    name: "Maxxis M6310 110/90-10 Rugged Scooter Tubeless Tyre",
    category: "Tyres & Tubes",
    brand: "Universal",
    compatibleModels: ["Activa 125", "Jupiter 125", "Burgman Street 125", "Ntorq 125"],
    oemNumber: "MXS-M6310-110",
    price: 1390,
    mrp: 1720,
    rating: 4.7,
    reviewsCount: 78,
    stock: 19,
    badge: "All-Terrain",
    isGenuine: true,
    image: "images/products/sba-tyr-003.jpg",
    description: "Dual-purpose tread pattern with extra shoulder sipes for great traction on both paved roads and unpaved gravel surfaces.",
    specs: {
      "Size": "110/90 - 10 61J",
      "Compound": "Silica Enhanced All-Weather",
      "Warranty": "5 Years Warranty"
    }
  },

  // --- CABLES & CONTROLS ---
  {
    id: "sba-cbl-001",
    name: "Hero Splendor Plus Genuine Teflon Clutch Cable",
    category: "Cables",
    brand: "Hero",
    compatibleModels: ["Splendor Plus", "HF Deluxe", "Passion Pro"],
    oemNumber: "22870-KCC-900",
    price: 140,
    mrp: 195,
    rating: 4.7,
    reviewsCount: 145,
    stock: 75,
    badge: "Essential",
    isGenuine: true,
    image: "images/products/sba-cbl-001.jpg",
    description: "Teflon-lined inner cable wire for feather-light clutch lever feel and high tensile strength to prevent sudden snapping.",
    specs: {
      "Lining": "Low Friction PTFE Teflon",
      "Wire": "Galvanized High Tensile Steel",
      "Length": "Factory Standard Hero Commuter"
    }
  },
  {
    id: "sba-cbl-002",
    name: "Bajaj Pulsar 150/180 Accelerator Cable Set (A & B)",
    category: "Cables",
    brand: "Bajaj",
    compatibleModels: ["Pulsar 150", "Pulsar 180"],
    oemNumber: "DJ-191-081",
    price: 195,
    mrp: 270,
    rating: 4.8,
    reviewsCount: 88,
    stock: 40,
    badge: "OEM Genuine",
    isGenuine: true,
    image: "images/products/sba-cbl-002.png",
    description: "Genuine push-pull dual throttle cable set ensuring crisp throttle snapback and zero sticking.",
    specs: {
      "Type": "Dual Throttle (Pull + Push)",
      "Protective Sleeve": "Heavy Duty Weatherproof Rubber"
    }
  },

  // --- ACCESSORIES & BODY PARTS ---
  {
    id: "sba-acc-001",
    name: "Royal Enfield Headlight Grill & Die-cast Metal Cap Set (Matt Black)",
    category: "Accessories",
    brand: "Royal Enfield",
    compatibleModels: ["Classic 350", "Bullet 350", "Hunter 350", "Meteor 350"],
    oemNumber: "ACC-RE-GRL-07",
    price: 799,
    mrp: 1200,
    rating: 4.9,
    reviewsCount: 220,
    stock: 28,
    badge: "Trending",
    isGenuine: false,
    image: "images/products/sba-acc-001.jpg",
    description: "Heavy CNC die-cast aluminium headlight grill guard set with powder-coated matte black finish. Protects glass headlight lens from highway flying stones.",
    specs: {
      "Material": "Heavy Die-Cast Cast Iron & Aluminium",
      "Color": "Matte Powder Coated Black",
      "Kit": "1 Headlight Grill + 4 Indicator Grills + 1 Tail Lamp Grill",
      "Installation": "Direct Bolt-on, No Drilling Required"
    }
  },
  {
    id: "sba-acc-002",
    name: "Steelbird SBA-7 7Wings Full Face ISI Certified Helmet",
    category: "Accessories",
    brand: "Universal",
    compatibleModels: ["Universal For All Riders"],
    oemNumber: "SB-SBA7-BLK",
    price: 1699,
    mrp: 2399,
    rating: 4.8,
    reviewsCount: 390,
    stock: 25,
    badge: "15% Off",
    isGenuine: true,
    image: "images/products/sba-acc-002.jpg",
    description: "DOT & ISI certified aerodynamic motorcycle helmet with anti-scratch quick-release visor, breathable multi-density EPS padding, and dynamic ventilation channels.",
    specs: {
      "Safety Certification": "ISI (IS 4151) Certified",
      "Visor": "Polycarbonate Clear Optical Grade",
      "Sizes Available": "M (580mm), L (600mm)",
      "Closure": "Micrometric Quick-Release Buckle"
    }
  },
  {
    id: "sba-acc-003",
    name: "Universal Heavy Duty All-Metal Mobile Holder with 15W Fast USB Charger",
    category: "Accessories",
    brand: "Universal",
    compatibleModels: ["Splendor Plus", "Classic 350", "Pulsar 150", "Apache RTR 160 4V", "Activa 6G", "R15 V4"],
    oemNumber: "ACC-MBL-QC3",
    price: 549,
    mrp: 999,
    rating: 4.7,
    reviewsCount: 194,
    stock: 50,
    badge: "Hot Deal",
    isGenuine: false,
    image: "images/products/sba-acc-003.jpg",
    description: "360-degree rotatable claw mount made from aero-grade aluminium with anti-vibration silicon dampers. Integrated QuickCharge 3.0 USB port with waterproof cap.",
    specs: {
      "Phone Fit": "Screen sizes 4.7 to 7.0 inches",
      "Charging": "15W QC 3.0 Quick Charging with On/Off switch",
      "Material": "Aluminium Alloy & Stainless Steel Screws",
      "Mounting": "Handlebar & Rearview Mirror Mount Included"
    }
  },

  // --- SUSPENSION & CHASSIS ---
  {
    id: "sba-sus-001",
    name: "Endurance Front Fork Oil Seal & Dust Cap Pair (31mm / 33mm)",
    category: "Suspension",
    brand: "Bajaj",
    compatibleModels: ["Pulsar 150", "Pulsar 180", "Apache RTR 160 4V", "Unicorn 160"],
    oemNumber: "END-FOS-33MM",
    price: 180,
    mrp: 260,
    rating: 4.8,
    reviewsCount: 115,
    stock: 45,
    badge: "OEM Quality",
    isGenuine: true,
    image: "images/products/sba-sus-001.jpg",
    description: "Double-lip oil seals manufactured by Endurance (OEM supplier to Bajaj and TVS). Prevents fork oil leakage and protects front suspension inner tubes from grit.",
    specs: {
      "Seal Type": "Dual-lip Nitrile Rubber with Stainless Garter Spring",
      "Contents": "2 Fork Oil Seals + 2 Dust Caps",
      "Fit": "31mm / 33mm Stanchions"
    }
  },
  {
    id: "sba-sus-002",
    name: "Gabriel Hydraulic Rear Shock Absorber (Pair) for Hero Splendor",
    category: "Suspension",
    brand: "Hero",
    compatibleModels: ["Splendor Plus", "HF Deluxe", "Passion Pro"],
    oemNumber: "GBR-HR-SPL-RS",
    price: 1480,
    mrp: 1890,
    rating: 4.9,
    reviewsCount: 88,
    stock: 12,
    badge: "Heavy Duty",
    isGenuine: true,
    image: "images/products/sba-sus-002.jpg",
    description: "5-step adjustable rear shock absorbers by Gabriel. Provides plush ride comfort even on potholed rural roads with heavy load capacity.",
    specs: {
      "Adjustment": "5-step Preload Cam Adjuster",
      "Color": "Chrome Spring with Gloss Black Body",
      "Package": "Set of 2 Rear Shocks (Left + Right)"
    }
  },

  // --- LUBRICANTS & MAINTENANCE ---
  {
    id: "sba-lub-001",
    name: "Motul 7100 4T 10W-50 100% Synthetic Engine Oil (1 Litre)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["Classic 350", "Duke 200", "Duke 390", "R15 V4", "Apache RTR 200 4V", "Dominar 400"],
    oemNumber: "MTL-7100-10W50",
    price: 890,
    mrp: 1050,
    rating: 5.0,
    reviewsCount: 420,
    stock: 36,
    badge: "100% Synthetic",
    isGenuine: true,
    image: "images/products/sba-lub-001.jpg",
    description: "Ester core technology 100% synthetic racing motorcycle engine oil. Extreme shear resistance, lower engine heat, and silky smooth gear shifts.",
    specs: {
      "Grade": "10W-50 API SN / JASO MA2",
      "Base Oil": "100% Synthetic with Ester",
      "Volume": "1.0 Litre Bottle",
      "Recommended Interval": "6,000 - 8,000 km"
    }
  },
  {
    id: "sba-lub-002",
    name: "Castrol Activ 4T 20W-40 Actibond Engine Oil (900 ml)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["Splendor Plus", "HF Deluxe", "Passion Pro", "Activa 6G", "Shine 125"],
    oemNumber: "CST-ACT-20W40",
    price: 365,
    mrp: 440,
    rating: 4.8,
    reviewsCount: 512,
    stock: 90,
    badge: "Top Seller",
    isGenuine: true,
    image: "images/products/sba-lub-002.jpg",
    description: "Features Actibond molecules that cling to engine parts during shut-off, providing continuous 3-stage protection during start-up, warm-up, and running.",
    specs: {
      "Grade": "20W-40 API SL / JASO MA2",
      "Volume": "900 ml",
      "Suitable For": "All 100cc - 125cc commuter bikes and scooters"
    }
  },
  {
    id: "sba-lub-003",
    name: "Motul Chain Clean & Chain Lube Combo Pack (400ml + 400ml)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["Universal For All Chain Bikes"],
    oemNumber: "MTL-C1-C2-CMB",
    price: 980,
    mrp: 1290,
    rating: 4.9,
    reviewsCount: 380,
    stock: 24,
    badge: "Combo Offer",
    isGenuine: true,
    image: "images/products/sba-lub-003.jpg",
    description: "Complete professional chain care combo. C1 Chain Clean dissolves all road grime and old grease; C2 Chain Lube leaves a tacky, non-fling water-repellent barrier.",
    specs: {
      "Pack Contents": "1x Motul C1 Clean (400ml) + 1x Motul C2 Lube (400ml) + Free Chain Grunge Brush",
      "Compatibility": "O-Ring, X-Ring, Z-Ring & Non O-Ring Chains"
    }
  },

  // --- EXPANDED ENGINE & FILTERS ---
  {
    id: "sba-eng-005",
    name: "Honda Shine 125 / SP 125 Genuine Clutch Plate & Friction Assembly",
    category: "Engine Parts",
    brand: "Honda",
    compatibleModels: ["Shine 125", "SP 125", "Unicorn 160", "Livo 110"],
    oemNumber: "22201-KTE-910",
    price: 740,
    mrp: 980,
    rating: 4.8,
    reviewsCount: 118,
    stock: 28,
    badge: "OEM Genuine",
    isGenuine: true,
    image: "images/products/sba-eng-005.jpg",
    description: "Original Honda 2Wheelers 4-plate clutch friction kit engineered for smooth commuter gear transitions, high pickup, and long mileage life.",
    specs: {
      "Plates Included": "4 Friction Plates + 3 Pressure Steel Plates",
      "Engine Family": "Honda 125cc / 160cc eSP",
      "Warranty": "6 Months OEM Guarantee"
    }
  },
  {
    id: "sba-eng-006",
    name: "TVS Apache RTR 160 / 180 Timing Chain & Tensioner Kit",
    category: "Engine Parts",
    brand: "TVS",
    compatibleModels: ["Apache RTR 160 4V", "Apache RTR 200 4V", "Raider 125", "Ronin 225"],
    oemNumber: "N9011050",
    price: 620,
    mrp: 820,
    rating: 4.7,
    reviewsCount: 74,
    stock: 20,
    badge: "Silent Drive",
    isGenuine: true,
    image: "images/products/sba-eng-006.jpg",
    description: "Complete silent cam timing chain, auto tensioner, and chain guide pad kit. Eliminates engine tappet rattle and ensures accurate valve timing.",
    specs: {
      "Kit Includes": "Cam Chain, Auto Tensioner, 2 Nylon Guides",
      "Material": "Heat-treated Alloy Steel",
      "Origin": "TVS Genuine Parts"
    }
  },
  {
    id: "sba-eng-007",
    name: "Suzuki Access 125 / Burgman Genuine Cylinder Piston Block Kit",
    category: "Engine Parts",
    brand: "Suzuki",
    compatibleModels: ["Access 125", "Burgman Street 125", "Avenis 125"],
    oemNumber: "11210-33G60-000",
    price: 2450,
    mrp: 2990,
    rating: 4.9,
    reviewsCount: 92,
    stock: 9,
    badge: "OEM Quality",
    isGenuine: true,
    image: "images/products/sba-eng-007.jpg",
    description: "Genuine Suzuki SEP (Suzuki Eco Performance) 124cc cylinder block assembly with precision-fitted piston, rings, and wrist pin for smoking or low-compression scooters.",
    specs: {
      "Displacement": "124 cc",
      "Technology": "SEP High-Efficiency Coating",
      "Kit Contents": "Cylinder Block, Piston, Rings, Pin, Base & Head Gasket"
    }
  },
  {
    id: "sba-eng-008",
    name: "KTM Duke 200 / RC 200 Mahle Oil Filter, Air Filter & Gasket Service Kit",
    category: "Engine Parts",
    brand: "KTM",
    compatibleModels: ["Duke 200", "Duke 250", "RC 200", "Duke 125", "Adventure 250"],
    oemNumber: "JG-571-014-KIT",
    price: 780,
    mrp: 990,
    rating: 4.9,
    reviewsCount: 156,
    stock: 32,
    badge: "Service Kit",
    isGenuine: true,
    image: "images/products/sba-eng-008.jpg",
    description: "All-in-one KTM periodic service kit featuring high-flow air filter element, Mahle genuine oil filter cartridge, O-ring seal, and magnetic drain strainer mesh.",
    specs: {
      "Filter Media": "Pleated Micro-Fiber Synthetic",
      "Compatibility": "KTM LC4c / 125-250cc Liquid Cooled",
      "Recommended Interval": "Every 5,000 km"
    }
  },
  {
    id: "sba-eng-009",
    name: "Royal Enfield J-Series Classic 350 / Hunter 350 Air & Oil Filter Combo",
    category: "Engine Parts",
    brand: "Royal Enfield",
    compatibleModels: ["Classic 350", "Hunter 350", "Meteor 350", "Bullet 350"],
    oemNumber: "RLA00239-COMBO",
    price: 495,
    mrp: 650,
    rating: 4.9,
    reviewsCount: 210,
    stock: 44,
    badge: "Best Seller",
    isGenuine: true,
    image: "images/products/sba-eng-009.jpg",
    description: "Genuine Royal Enfield J-Series maintenance filter pack. Keeps your 349cc engine breathing dust-free air and ensures clean oil circulation.",
    specs: {
      "Engine": "349cc J-Series Single Cylinder",
      "Contents": "1 Air Filter + 1 Oil Filter + 2 Sump O-Rings",
      "Origin": "Royal Enfield Genuine Accessories & Spares"
    }
  },
  {
    id: "sba-eng-010",
    name: "Bajaj Pulsar NS200 / Dominar 400 Genuine Clutch Hub & Plate Kit",
    category: "Engine Parts",
    brand: "Bajaj",
    compatibleModels: ["Pulsar NS200", "Pulsar N250", "Dominar 400", "Pulsar 220F"],
    oemNumber: "JL-551-409",
    price: 1650,
    mrp: 2050,
    rating: 4.8,
    reviewsCount: 68,
    stock: 11,
    badge: "Heavy Duty",
    isGenuine: true,
    image: "images/products/sba-eng-010.jpg",
    description: "Complete slip-assist clutch friction and pressure plate assembly designed for high-torque liquid-cooled Bajaj motorcycles.",
    specs: {
      "Torque Rating": "Up to 35 Nm",
      "Fitment": "6-Speed Slipper Clutch / Standard 200cc",
      "Warranty": "6 Months Genuine Guarantee"
    }
  },

  // --- EXPANDED BRAKES & DISCS ---
  {
    id: "sba-brk-004",
    name: "Royal Enfield Classic 350 / Hunter 350 ByBre Front & Rear Brake Pad Set",
    category: "Brakes & Discs",
    brand: "Royal Enfield",
    compatibleModels: ["Classic 350", "Hunter 350", "Meteor 350", "Himalayan 411/450", "Bullet 350"],
    oemNumber: "RE-BYB-PAD-CMB",
    price: 940,
    mrp: 1250,
    rating: 4.9,
    reviewsCount: 164,
    stock: 26,
    badge: "Combo Offer",
    isGenuine: true,
    image: "images/products/sba-brk-004.jpg",
    description: "Genuine ByBre (Brembo India) front and rear organic-ceramic disc brake pad combo for Royal Enfield Dual-Channel ABS motorcycles.",
    specs: {
      "Manufacturer": "ByBre (Brembo Group)",
      "Package": "Front Caliper Pair + Rear Caliper Pair",
      "Noise": "Anti-Squeal Chamfered Edge"
    }
  },
  {
    id: "sba-brk-005",
    name: "Bajaj Pulsar 150 / N160 / NS200 Front Petal Disc Rotor Plate (260mm)",
    category: "Brakes & Discs",
    brand: "Bajaj",
    compatibleModels: ["Pulsar 150", "Pulsar N160", "Pulsar NS200", "Pulsar 180", "Pulsar 220F"],
    oemNumber: "DK-151-045",
    price: 1150,
    mrp: 1490,
    rating: 4.8,
    reviewsCount: 83,
    stock: 14,
    badge: "OEM Quality",
    isGenuine: true,
    image: "images/products/sba-brk-005.jpg",
    description: "Precision-ground stainless steel petal front brake disc rotor with cross-drilled cooling vents for warp-free high-speed braking.",
    specs: {
      "Outer Diameter": "260 mm",
      "Mounting": "6-Bolt Pattern",
      "Thickness": "4.0 mm Heat-Treated Steel"
    }
  },
  {
    id: "sba-brk-006",
    name: "Suzuki Access 125 / Gixxer Front Disc Brake Pad Kit",
    category: "Brakes & Discs",
    brand: "Suzuki",
    compatibleModels: ["Access 125", "Burgman Street 125", "Avenis 125", "Gixxer 150", "Gixxer SF 250"],
    oemNumber: "59300-33850-000",
    price: 390,
    mrp: 520,
    rating: 4.7,
    reviewsCount: 95,
    stock: 34,
    badge: "Popular",
    isGenuine: true,
    image: "images/products/sba-brk-006.jpg",
    description: "Original Nissin-spec brake pads for Suzuki scooters and motorcycles. Smooth modulation in heavy city traffic with minimal rotor wear.",
    specs: {
      "Caliper Spec": "Nissin 2-Piston",
      "Material": "Semi-Metallic Low Dust"
    }
  },
  {
    id: "sba-brk-007",
    name: "Hero Xpulse 200 / Xtreme 125R / Glamour Front Nissin Brake Pads",
    category: "Brakes & Discs",
    brand: "Hero",
    compatibleModels: ["Xpulse 200", "Xtreme 125R", "Glamour 125", "Karizma XMR"],
    oemNumber: "06455-KTR-901",
    price: 340,
    mrp: 450,
    rating: 4.8,
    reviewsCount: 61,
    stock: 30,
    badge: "Genuine",
    isGenuine: true,
    image: "images/products/sba-brk-007.jpg",
    description: "Genuine Hero OEM front disc pads engineered for wet trails and daily highway commuting.",
    specs: {
      "Position": "Front Wheel Disc",
      "Fits": "240mm / 276mm Petal Discs"
    }
  },

  // --- EXPANDED CHAINS & SPROCKETS ---
  {
    id: "sba-chn-004",
    name: "Royal Enfield Classic 350 / Meteor 350 Heavy Duty O-Ring Chain Sprocket Kit",
    category: "Chains & Sprockets",
    brand: "Royal Enfield",
    compatibleModels: ["Classic 350", "Meteor 350", "Hunter 350", "Bullet 350"],
    oemNumber: "RLN-RE-350-OR",
    price: 2290,
    mrp: 2790,
    rating: 4.9,
    reviewsCount: 185,
    stock: 16,
    badge: "Heavy Duty",
    isGenuine: true,
    image: "images/products/sba-chn-004.jpg",
    description: "520-pitch heavy-duty sealed O-Ring drive chain with 15T front & 42T rear hardened sprockets designed for high-torque 350cc thumpers.",
    specs: {
      "Pitch": "520 O-Ring Sealed",
      "Sprockets": "15T Front / 42T Rear",
      "Brand": "Rolon / Royal Enfield Spec"
    }
  },
  {
    id: "sba-chn-005",
    name: "KTM Duke 200 / RC 200 / Duke 250 Rolon Brass O-Ring Chain Kit",
    category: "Chains & Sprockets",
    brand: "KTM",
    compatibleModels: ["Duke 200", "Duke 250", "Duke 390", "RC 200", "RC 390"],
    oemNumber: "RLN-KTM-520BR",
    price: 2490,
    mrp: 3100,
    rating: 4.9,
    reviewsCount: 132,
    stock: 12,
    badge: "Racing Grade",
    isGenuine: true,
    image: "images/products/sba-chn-005.jpg",
    description: "High-tensile brass plated 520 ORH chain kit for aggressive acceleration and zero stretch on KTM Duke and RC series.",
    specs: {
      "Chain Pitch": "520 Sealed Brass O-Ring",
      "Tensile Strength": "34 kN",
      "Sprocket Teeth": "14T / 42T"
    }
  },
  {
    id: "sba-chn-006",
    name: "TVS Apache RTR 160 4V / 200 4V Genuine Chain Sprocket Kit",
    category: "Chains & Sprockets",
    brand: "TVS",
    compatibleModels: ["Apache RTR 160 4V", "Apache RTR 200 4V", "Raider 125", "Ronin 225"],
    oemNumber: "N9320450",
    price: 1290,
    mrp: 1620,
    rating: 4.8,
    reviewsCount: 97,
    stock: 22,
    badge: "OEM Genuine",
    isGenuine: true,
    image: "images/products/sba-chn-006.jpg",
    description: "Original TVS racing-tuned chain & sprocket set delivering crisp throttle delivery and quiet chain travel.",
    specs: {
      "Chain Spec": "428H O-Ring 130 Links",
      "Rear Sprocket": "45T High-Carbon Steel"
    }
  },

  // --- EXPANDED ELECTRICALS & IGNITION ---
  {
    id: "sba-ele-004",
    name: "Hero Splendor / HF Deluxe Genuine RR Voltage Regulator & Ignition Coil",
    category: "Electricals",
    brand: "Hero",
    compatibleModels: ["Splendor Plus", "HF Deluxe", "Passion Pro", "Glamour 125"],
    oemNumber: "31600-KCC-900",
    price: 460,
    mrp: 620,
    rating: 4.8,
    reviewsCount: 138,
    stock: 38,
    badge: "OEM Quality",
    isGenuine: true,
    image: "images/products/sba-ele-004.jpg",
    description: "Original Hero Regulator-Rectifier (RR Unit) + HT Ignition Coil pack. Protects your battery from overcharging and prevents headlight flickering.",
    specs: {
      "Output Voltage": "14.2V Regulated DC",
      "Connector": "4-Pin Waterproof OEM Plug",
      "Warranty": "6 Months"
    }
  },
  {
    id: "sba-ele-005",
    name: "Amaron Pro Bike Rider 12V 4Ah MF Battery (AP-BTZ4L) for Scooters & 125cc",
    category: "Electricals",
    brand: "Universal",
    compatibleModels: ["Activa 6G", "Activa 5G", "Jupiter 110", "Access 125", "Splendor Plus", "Shine 125", "SP 125"],
    oemNumber: "AMR-AP-BTZ4L",
    price: 1090,
    mrp: 1390,
    rating: 4.9,
    reviewsCount: 410,
    stock: 28,
    badge: "48M Warranty",
    isGenuine: true,
    image: "images/products/sba-ele-005.png",
    description: "High-cranking power VRLA sealed battery ideal for self-start scooters and 100cc-125cc commuter bikes. Zero maintenance required.",
    specs: {
      "Voltage / Capacity": "12V / 4Ah",
      "Technology": "AGM Valve Regulated",
      "Warranty": "48 Months (24 Free + 24 Pro-rata)"
    }
  },
  {
    id: "sba-ele-006",
    name: "Bajaj Pulsar 150 / 180 / 220F Genuine Stator Magneto Coil Plate Assembly",
    category: "Electricals",
    brand: "Bajaj",
    compatibleModels: ["Pulsar 150", "Pulsar 180", "Pulsar 220F", "Avenger 160"],
    oemNumber: "DH-111-015",
    price: 1180,
    mrp: 1490,
    rating: 4.7,
    reviewsCount: 54,
    stock: 15,
    badge: "OEM Genuine",
    isGenuine: true,
    image: "images/products/sba-ele-006.jpg",
    description: "12-pole copper-wound stator coil with integrated pick-up pulsar sensor coil. Restores battery charging and strong spark ignition.",
    specs: {
      "Winding": "100% Pure Copper Enamel Wire",
      "Poles": "12-Pole Full DC Charging"
    }
  },
  {
    id: "sba-ele-007",
    name: "TVS Jupiter / Ntorq 125 Digital Speedometer Sensor & Starter Relay Kit",
    category: "Electricals",
    brand: "TVS",
    compatibleModels: ["Jupiter 110", "Jupiter 125", "Ntorq 125", "Raider 125"],
    oemNumber: "K6160890",
    price: 540,
    mrp: 720,
    rating: 4.8,
    reviewsCount: 66,
    stock: 24,
    badge: "Genuine",
    isGenuine: true,
    image: "images/products/sba-ele-007.jpg",
    description: "Genuine TVS wheel speed hall sensor and heavy-duty starter solenoid relay for instant self-start and accurate odometer reading.",
    specs: {
      "Kit Includes": "Speed Sensor + Starter Relay Solenoid",
      "Voltage": "12V DC"
    }
  },

  // --- EXPANDED TYRES & TUBES ---
  {
    id: "sba-tyr-004",
    name: "MRF Zapper-C1 120/80-17 Rear Tubeless Tyre for Pulsar / Apache / FZ",
    category: "Tyres & Tubes",
    brand: "Universal",
    compatibleModels: ["Pulsar 150", "Pulsar 180", "Apache RTR 160 4V", "FZ-S V3", "Gixxer 150"],
    oemNumber: "MRF-ZPC1-1208017",
    price: 2350,
    mrp: 2850,
    rating: 4.9,
    reviewsCount: 242,
    stock: 14,
    badge: "Best Seller",
    isGenuine: true,
    image: "images/products/sba-tyr-004.jpg",
    description: "Wide-profile rear tubeless tyre designed for confident cornering lean angles, quick water drainage, and superior highway stability.",
    specs: {
      "Size": "120/80 - 17 M/C 61P",
      "Type": "Tubeless",
      "Warranty": "6 Years MRF Standard"
    }
  },
  {
    id: "sba-tyr-005",
    name: "Michelin Pilot Street 2 140/70-17 Radial Rear Tyre for R15 / MT-15 / Duke",
    category: "Tyres & Tubes",
    brand: "Universal",
    compatibleModels: ["R15 V3", "R15 V4", "MT-15", "Duke 200", "Duke 250", "RC 200", "FZ-S V4"],
    oemNumber: "MCH-PS2-1407017",
    price: 3890,
    mrp: 4590,
    rating: 5.0,
    reviewsCount: 178,
    stock: 8,
    badge: "Racing Grade",
    isGenuine: true,
    image: "images/products/sba-tyr-005.jpg",
    description: "Sports radial compound with progressive lateral grooves inspired by MotoGP wet tyres. Exceptional wet & dry cornering grip.",
    specs: {
      "Size": "140/70 - 17 66S",
      "Construction": "Steel Radial Tubeless",
      "Position": "Rear Sport"
    }
  },
  {
    id: "sba-tyr-006",
    name: "CEAT Zoom Plus / Gripp 120/80-18 Royal Enfield Classic Rear Tyre",
    category: "Tyres & Tubes",
    brand: "Royal Enfield",
    compatibleModels: ["Classic 350", "Bullet 350", "Meteor 350", "CB350 H'ness"],
    oemNumber: "CET-RE-1208018",
    price: 2650,
    mrp: 3200,
    rating: 4.8,
    reviewsCount: 112,
    stock: 10,
    badge: "Cruiser Spec",
    isGenuine: true,
    image: "images/products/sba-tyr-006.png",
    description: "Heavy cruiser tread block tyre engineered for Royal Enfield 350cc rear wheels. Absorbs bad tarmac shocks and gives steady straight-line tracking.",
    specs: {
      "Size": "120/80 - 18 62P",
      "Position": "Rear Wheel",
      "Warranty": "5 Years CEAT Warranty"
    }
  },

  // --- EXPANDED CABLES & CONTROLS ---
  {
    id: "sba-cbl-003",
    name: "Royal Enfield Classic 350 / Hunter 350 Clutch & Throttle Cable Kit",
    category: "Cables",
    brand: "Royal Enfield",
    compatibleModels: ["Classic 350", "Hunter 350", "Bullet 350", "Meteor 350"],
    oemNumber: "594570-CBL-SET",
    price: 380,
    mrp: 510,
    rating: 4.8,
    reviewsCount: 128,
    stock: 32,
    badge: "Touring Must-Have",
    isGenuine: true,
    image: "images/products/sba-cbl-003.jpg",
    description: "Genuine heavy-gauge nylon-lined clutch and accelerator cable kit. Essential touring spare kit for every Royal Enfield rider.",
    specs: {
      "Includes": "1 Clutch Cable + 1 Throttle Cable",
      "Inner Wire": "Multi-strand Braided Steel"
    }
  },
  {
    id: "sba-cbl-004",
    name: "Honda Activa 6G / 5G Genuine Front & Rear Combi-Brake Cable Set",
    category: "Cables",
    brand: "Honda",
    compatibleModels: ["Activa 6G", "Activa 5G", "Activa 125", "Dio"],
    oemNumber: "43450-K0L-D01",
    price: 310,
    mrp: 420,
    rating: 4.7,
    reviewsCount: 114,
    stock: 42,
    badge: "OEM Genuine",
    isGenuine: true,
    image: "images/products/sba-cbl-004.jpg",
    description: "Original Honda Combi-Brake System (CBS) front and rear brake cable pair with factory equalizer adjustment ends.",
    specs: {
      "System": "Honda CBS (Combi Brake)",
      "Package": "Front Brake Cable + Rear Brake Cable"
    }
  },
  {
    id: "sba-cbl-005",
    name: "Yamaha R15 V3 / V4 / MT-15 Genuine Low-Friction Clutch Cable",
    category: "Cables",
    brand: "Yamaha",
    compatibleModels: ["R15 V3", "R15 V4", "MT-15", "FZ-S V3", "FZ-S V4"],
    oemNumber: "BK7-F6335-00",
    price: 260,
    mrp: 340,
    rating: 4.9,
    reviewsCount: 77,
    stock: 29,
    badge: "Feather Pull",
    isGenuine: true,
    image: "images/products/sba-cbl-005.jpg",
    description: "Genuine Yamaha PTFE-sleeved clutch cable designed for slipper-clutch smoothness and high-RPM aggressive shifting.",
    specs: {
      "Coating": "Pre-Lubricated PTFE Sleeve",
      "Fitment": "Direct OEM Clip-on Routing"
    }
  },

  // --- EXPANDED SUSPENSION & CHASSIS ---
  {
    id: "sba-sus-003",
    name: "Gabriel / Endurance Rear Monoshock Absorber for Pulsar NS200 / R15 / MT-15",
    category: "Suspension",
    brand: "Universal",
    compatibleModels: ["Pulsar NS200", "R15 V3", "R15 V4", "MT-15", "Apache RTR 160 4V", "Gixxer 150"],
    oemNumber: "END-MONO-305",
    price: 2890,
    mrp: 3550,
    rating: 4.8,
    reviewsCount: 69,
    stock: 9,
    badge: "Nitrox Charged",
    isGenuine: true,
    image: "images/products/sba-sus-003.jpg",
    description: "High-pressure nitrogen gas-charged hydraulic rear monoshock absorber with 7-step preload adjustment for sporty handling and pillion comfort.",
    specs: {
      "Damping": "Gas-Charged Hydraulic Monotube",
      "Adjustability": "7-Step Spring Preload",
      "Spring Color": "Metallic Crimson / Black"
    }
  },
  {
    id: "sba-sus-004",
    name: "Honda Activa 6G / Dio Telescopic Front Fork Leg Pair (Left & Right)",
    category: "Suspension",
    brand: "Honda",
    compatibleModels: ["Activa 6G", "Activa 125", "Activa H-Smart", "Dio"],
    oemNumber: "51400-K0L-D01",
    price: 2650,
    mrp: 3250,
    rating: 4.8,
    reviewsCount: 53,
    stock: 10,
    badge: "OEM Complete Pair",
    isGenuine: true,
    image: "images/products/sba-sus-004.jpg",
    description: "Complete factory-filled telescopic front fork damper legs ready for bolt-on replacement on Activa 6G and 125 scooters.",
    specs: {
      "Type": "Telescopic Hydraulic Fork",
      "Includes": "Left Fork Assembly + Right Fork Assembly"
    }
  },

  // --- EXPANDED ACCESSORIES & BODY PROTECTION ---
  {
    id: "sba-acc-004",
    name: "Honda Activa 6G / 125 Complete Stainless Steel Body Guard Kit (Chrome)",
    category: "Accessories",
    brand: "Honda",
    compatibleModels: ["Activa 6G", "Activa 5G", "Activa 125", "Activa H-Smart"],
    oemNumber: "ACC-ACT6G-SSG",
    price: 1190,
    mrp: 1599,
    rating: 4.8,
    reviewsCount: 189,
    stock: 22,
    badge: "Rust Proof 304",
    isGenuine: true,
    image: "images/products/sba-acc-004.jpg",
    description: "Heavy-gauge rust-free 304 stainless steel 360 perimeter guard kit protecting your scooter's front mudguard, side panels, and tail from parking scratches.",
    specs: {
      "Material": "304 Grade Polished Stainless Steel",
      "Kit Pieces": "Front Guard + Side Body Guard + Front Fender Bumper + Nuts & Clamps"
    }
  },
  {
    id: "sba-acc-005",
    name: "Royal Enfield Classic 350 / Meteor Heavy Airfly Leg Guard Crash Bar",
    category: "Accessories",
    brand: "Royal Enfield",
    compatibleModels: ["Classic 350", "Bullet 350", "Meteor 350", "Hunter 350"],
    oemNumber: "KXA00001-AF",
    price: 1750,
    mrp: 2350,
    rating: 4.9,
    reviewsCount: 176,
    stock: 15,
    badge: "Best Seller",
    isGenuine: true,
    image: "images/products/sba-acc-005.jpg",
    description: "32mm thick seamless steel pipe Airfly crash guard with dual slider pads. Protects engine casing, fuel tank, and rider legs in accidental falls.",
    specs: {
      "Pipe Diameter": "32 mm Heavy Duty Seamless Steel",
      "Finish": "Triple Layer Gloss / Matte Black Powder Coat",
      "Weight": "3.8 kg"
    }
  },

  // --- EXPANDED LUBRICANTS & MAINTENANCE ---
  {
    id: "sba-lub-004",
    name: "Honda Genuine Pro 4-Stroke Scooter Oil 10W-30 (800ml) + Gear Oil Combo",
    category: "Oils & Lubricants",
    brand: "Honda",
    compatibleModels: ["Activa 6G", "Activa 5G", "Activa 125", "Dio", "Jupiter 110", "Access 125"],
    oemNumber: "HND-10W30-CMB",
    price: 395,
    mrp: 485,
    rating: 4.9,
    reviewsCount: 340,
    stock: 65,
    badge: "Scooter Service Combo",
    isGenuine: true,
    image: "images/products/sba-lub-004.jpg",
    description: "Official Honda JASO MB low-friction 10W-30 automatic scooter engine oil paired with 120ml transmission gear oil tube for complete scooter oil service.",
    specs: {
      "Engine Oil": "800 ml 10W-30 JASO MB",
      "Gear Oil": "120 ml SAE 80W-90 Squeeze Tube",
      "Benefit": "Higher Scooter Mileage & Smooth Pick-up"
    }
  },
  {
    id: "sba-lub-005",
    name: "Shell Advance AX7 10W-40 Semi-Synthetic Motorcycle Engine Oil (1 Litre)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["Pulsar 150", "Pulsar N160", "Apache RTR 160 4V", "Shine 125", "SP 125", "FZ-S V3", "Gixxer 150"],
    oemNumber: "SHL-AX7-10W40",
    price: 465,
    mrp: 560,
    rating: 4.9,
    reviewsCount: 295,
    stock: 48,
    badge: "Active Cleansing",
    isGenuine: true,
    image: "images/products/sba-lub-005.jpg",
    description: "Shell Active Cleansing Technology semi-synthetic 10W-40 oil prevents sludge deposit build-up and dampens engine vibration at highway speeds.",
    specs: {
      "Grade": "10W-40 API SM / JASO MA2",
      "Volume": "1.0 Litre",
      "Suitable For": "125cc to 200cc Geared Motorcycles"
    }
  },
  {
    id: "sba-lub-006",
    name: "Motul 300V Factory Line Road Racing 4T 10W-40 100% Ester Oil (1 Litre)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["KTM Duke 390", "KTM RC 390", "Yamaha R15 V4", "Ninja 300", "BMW G310R", "Dominar 400", "Apache RR 310"],
    oemNumber: "MOT-300V-10W40",
    price: 1349,
    mrp: 1499,
    rating: 5.0,
    reviewsCount: 184,
    stock: 22,
    badge: "Ester Core Racing",
    isGenuine: true,
    image: "images/products/sba-lub-006.jpg",
    description: "Motul flagship 100% synthetic double-ester racing 4T oil for maximum horsepower output, shear stability and track-grade gearbox protection.",
    specs: {
      "Grade": "10W-40 Ester Core",
      "Volume": "1.0 Litre",
      "Type": "100% Synthetic Racing"
    }
  },
  {
    id: "sba-lub-007",
    name: "Motul 7100 4T 10W-40 100% Synthetic Ester Engine Oil (1 Litre)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["Yamaha R15 V4", "MT-15", "FZ 25", "Gixxer SF 250", "Pulsar NS200", "Pulsar RS200", "KTM Duke 250", "All Bikes"],
    oemNumber: "MOT-7100-10W40",
    price: 1029,
    mrp: 1150,
    rating: 4.9,
    reviewsCount: 312,
    stock: 40,
    badge: "100% Synthetic",
    isGenuine: true,
    image: "images/products/sba-lub-007.jpg",
    description: "High-protection 100% synthetic ester 10W-40 oil engineered for high-revving liquid & oil-cooled motorcycles with smooth JASO MA2 clutch response.",
    specs: {
      "Grade": "10W-40 API SP / JASO MA2",
      "Volume": "1.0 Litre",
      "Type": "100% Synthetic Ester"
    }
  },
  {
    id: "sba-lub-008",
    name: "Motul 5100 4T 15W-50 Ester Technosynthese Engine Oil (1 Litre)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["Classic 350", "Bullet 350", "Meteor 350", "Hunter 350", "Himalayan 411", "Dominar 400", "Avenger 220", "All Bikes"],
    oemNumber: "MOT-5100-15W50",
    price: 668,
    mrp: 765,
    rating: 4.8,
    reviewsCount: 276,
    stock: 52,
    badge: "Semi-Synthetic",
    isGenuine: true,
    image: "images/products/sba-lub-008.jpg",
    description: "Ester-fortified semi-synthetic 15W-50 oil delivering smooth gear shifts and high-temperature thermal film strength for cruiser & thumper engines.",
    specs: {
      "Grade": "15W-50 API SM / JASO MA2",
      "Volume": "1.0 Litre",
      "Type": "Technosynthese Ester"
    }
  },
  {
    id: "sba-lub-009",
    name: "Motul 3100 Gold 4T 15W-50 Technosynthese Cruiser Oil (2.5 Litres)",
    category: "Oils & Lubricants",
    brand: "Royal Enfield",
    compatibleModels: ["Classic 350", "Classic 350 Signals", "Bullet 350", "Bullet 500", "Thunderbird 350", "Electra 350", "Himalayan 411"],
    oemNumber: "MOT-3100-15W50-25",
    price: 1495,
    mrp: 1720,
    rating: 4.8,
    reviewsCount: 164,
    stock: 18,
    badge: "RE Service Pack 2.5L",
    isGenuine: true,
    image: "images/products/sba-lub-009.jpg",
    description: "Complete 2.5-litre Royal Enfield UCE & cruiser service pack formulated to control tappet noise, prevent clutch slippage and resist oil oxidation.",
    specs: {
      "Grade": "15W-50 API SN / JASO MA2",
      "Volume": "2.5 Litres",
      "Type": "Technosynthese Semi-Synthetic"
    }
  },
  {
    id: "sba-lub-010",
    name: "Motul 3000 4T Plus 20W-40 HC-Tech Mineral Bike Oil (900 ml)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["Splendor Plus", "HF Deluxe", "Passion Pro", "Platina 100", "CT 100", "Shine 125", "Unicorn 150", "All Bikes"],
    oemNumber: "MOT-3000-20W40",
    price: 435,
    mrp: 505,
    rating: 4.7,
    reviewsCount: 220,
    stock: 80,
    badge: "Commuter Value",
    isGenuine: true,
    image: "images/products/sba-lub-010.jpg",
    description: "HC-Tech refined mineral 20W-40 oil offering superior piston cleanliness, wet-clutch grip and daily heat protection for commuter bikes.",
    specs: {
      "Grade": "20W-40 API SN / JASO MA2",
      "Volume": "900 ml",
      "Type": "HC-Tech Mineral"
    }
  },
  {
    id: "sba-lub-011",
    name: "Motul Scooter LE 4T 10W-30 JASO MB Engine Oil (800 ml)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["Activa 6G", "Activa 125", "Dio", "Jupiter 110", "Jupiter 125", "Ntorq 125", "Access 125", "Burgman Street"],
    oemNumber: "MOT-SCT-10W30",
    price: 362,
    mrp: 425,
    rating: 4.8,
    reviewsCount: 265,
    stock: 72,
    badge: "Gearless Scooters",
    isGenuine: true,
    image: "images/products/sba-lub-011.jpg",
    description: "Low-emission JASO MB scooter engine oil formulated for dry-clutch CVT transmissions, crisp throttle response and city stop-go mileage.",
    specs: {
      "Grade": "10W-30 API SN / JASO MB",
      "Volume": "800 ml",
      "Type": "HC-Tech Scooter Oil"
    }
  },
  {
    id: "sba-lub-012",
    name: "Castrol POWER1 ULTIMATE 4T 10W-40 5-in-1 Full Synthetic Oil (1 Litre)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["Pulsar N160", "Pulsar N250", "Apache RTR 160 4V", "Apache RTR 200 4V", "Yamaha R15 V4", "FZ-S V3", "Gixxer SF", "All Bikes"],
    oemNumber: "CST-P1U-10W40",
    price: 720,
    mrp: 869,
    rating: 4.9,
    reviewsCount: 248,
    stock: 46,
    badge: "5-in-1 Full Synthetic",
    isGenuine: true,
    image: "images/products/sba-lub-012.jpg",
    description: "Full synthetic 10W-40 5-in-1 formula engineered for rapid acceleration, high-RPM thermal endurance and silky gear engagement.",
    specs: {
      "Grade": "10W-40 BS-VI / JASO MA2",
      "Volume": "1.0 Litre",
      "Type": "100% Full Synthetic"
    }
  },
  {
    id: "sba-lub-013",
    name: "Castrol POWER1 ULTIMATE 4T 10W-50 Sports Bike Oil (1 Litre)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["KTM Duke 200", "KTM Duke 390", "KTM RC 200", "Dominar 400", "Dominar 250", "Interceptor 650", "Continental GT 650"],
    oemNumber: "CST-P1U-10W50",
    price: 845,
    mrp: 995,
    rating: 4.9,
    reviewsCount: 152,
    stock: 30,
    badge: "Sports Bike Synthetic",
    isGenuine: true,
    image: "images/products/sba-lub-013.jpg",
    description: "Full synthetic technology 10W-50 sports bike engine oil guarding high-output liquid-cooled engines against thermal breakdown on highways.",
    specs: {
      "Grade": "10W-50 BS-VI / JASO MA2",
      "Volume": "1.0 Litre",
      "Type": "Full Synthetic Technology"
    }
  },
  {
    id: "sba-lub-014",
    name: "Castrol POWER1 CRUISE 4T 15W-50 Synthetic Oil (2.5 Litres)",
    category: "Oils & Lubricants",
    brand: "Royal Enfield",
    compatibleModels: ["Classic 350", "Bullet 350", "Meteor 350", "Thunderbird 350", "Avenger Cruise 220", "Avenger Street 160", "Cruiser Bikes"],
    oemNumber: "CST-CRS-15W50-25",
    price: 1450,
    mrp: 1720,
    rating: 4.8,
    reviewsCount: 194,
    stock: 20,
    badge: "Power Sustain 2.5L",
    isGenuine: true,
    image: "images/products/sba-lub-014.jpg",
    description: "Power Sustain Technology 15W-50 oil in a full 2.5L cruiser service jar resisting high oil temperatures during long-distance touring.",
    specs: {
      "Grade": "15W-50 JASO MA2",
      "Volume": "2.5 Litres",
      "Type": "Synthetic Technology"
    }
  },
  {
    id: "sba-lub-015",
    name: "Castrol Activ Scooter 4-AT 10W-30 Actibond Oil (800 ml)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["Activa 6G", "Activa 125", "Dio", "Jupiter 110", "Ntorq 125", "Access 125", "Pleasure Plus", "All Scooters"],
    oemNumber: "CST-ACTSCT-10W30",
    price: 355,
    mrp: 430,
    rating: 4.8,
    reviewsCount: 410,
    stock: 85,
    badge: "3X Actibond",
    isGenuine: true,
    image: "images/products/sba-lub-015.jpg",
    description: "Specially formulated for hot-running gearless scooters with Actibond molecules clinging to engine parts for 3X wear protection in traffic.",
    specs: {
      "Grade": "10W-30 4-AT JASO MB",
      "Volume": "800 ml",
      "Type": "Synthetic Technology"
    }
  },
  {
    id: "sba-lub-016",
    name: "Shell Advance Ultra 4T 10W-40 PurePlus 100% Synthetic Oil (1 Litre)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["Yamaha R15 V4", "MT-15", "Pulsar NS200", "Apache RTR 200 4V", "Gixxer 250", "CB350", "CB350RS", "All Bikes"],
    oemNumber: "SHL-ULT-10W40",
    price: 849,
    mrp: 990,
    rating: 4.9,
    reviewsCount: 238,
    stock: 36,
    badge: "PurePlus GTL",
    isGenuine: true,
    image: "images/products/sba-lub-016.jpg",
    description: "Made from natural gas using Shell PurePlus Technology, Ultra 10W-40 keeps pistons ultra-clean and sustains peak horsepower.",
    specs: {
      "Grade": "10W-40 API SN / JASO MA2",
      "Volume": "1.0 Litre",
      "Type": "100% Full Synthetic"
    }
  },
  {
    id: "sba-lub-017",
    name: "Shell Advance AX5 4T 20W-40 Premium Mineral Oil (1 Litre)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["Splendor Plus", "HF Deluxe", "Passion XTEC", "Shine 125", "Unicorn 150", "Pulsar 125", "Platina 110", "All Bikes"],
    oemNumber: "SHL-AX5-20W40",
    price: 355,
    mrp: 425,
    rating: 4.7,
    reviewsCount: 315,
    stock: 74,
    badge: "Active Cleansing",
    isGenuine: true,
    image: "images/products/sba-lub-017.jpg",
    description: "Reliable mineral 20W-40 motorcycle oil with Active Cleansing additives that curb deposit buildup and reduce engine rattle.",
    specs: {
      "Grade": "20W-40 API SL / JASO MA",
      "Volume": "1.0 Litre",
      "Type": "Premium Mineral"
    }
  },
  {
    id: "sba-lub-018",
    name: "Shell Advance AX7 Scooter 4T 10W-30 Semi-Synthetic Oil (800 ml)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["Activa 6G", "Activa 125", "Dio", "Jupiter 110", "Jupiter 125", "Ntorq 125", "Access 125", "Avenis"],
    oemNumber: "SHL-AX7SCT-10W30",
    price: 345,
    mrp: 420,
    rating: 4.8,
    reviewsCount: 205,
    stock: 68,
    badge: "Scooter Semi-Synth",
    isGenuine: true,
    image: "images/products/sba-lub-018.jpg",
    description: "Synthetic-based 10W-30 scooter engine oil reducing friction under automatic stop-and-go commuting and improving cold starts.",
    specs: {
      "Grade": "10W-30 API SM / JASO MB",
      "Volume": "800 ml",
      "Type": "Semi-Synthetic"
    }
  },
  {
    id: "sba-lub-019",
    name: "TotalEnergies Hi-Perf 4T 900 10W-50 Fully Synthetic Oil (1 Litre)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["KTM Duke 390", "KTM RC 390", "Dominar 400", "Interceptor 650", "Pulsar RS200", "Apache RR 310", "Himalayan 450"],
    oemNumber: "TOT-HP900-10W50",
    price: 710,
    mrp: 880,
    rating: 4.8,
    reviewsCount: 118,
    stock: 28,
    badge: "Durability Improver",
    isGenuine: true,
    image: "images/products/sba-lub-019.jpg",
    description: "TotalEnergies flagship 10W-50 fully synthetic motorcycle oil with Durability Improver additives for extreme thermal & clutch shear resistance.",
    specs: {
      "Grade": "10W-50 API SN / JASO MA2",
      "Volume": "1.0 Litre",
      "Type": "100% Fully Synthetic"
    }
  },
  {
    id: "sba-lub-020",
    name: "TotalEnergies Hi-Perf 4T 500 20W-40 Multi-Grade Bike Oil (1 Litre)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["Splendor Plus", "Super Splendor", "Glamour", "Shine 125", "Pulsar 125", "Radeon", "CT 110X", "All Bikes"],
    oemNumber: "TOT-HP500-20W40",
    price: 375,
    mrp: 450,
    rating: 4.6,
    reviewsCount: 142,
    stock: 60,
    badge: "BS-VI Compatible",
    isGenuine: true,
    image: "images/products/sba-lub-020.jpg",
    description: "Heavy-duty 20W-40 BS-VI compliant motorcycle lubricant engineered to protect piston rings and clutch plates in hot coastal summers.",
    specs: {
      "Grade": "20W-40 API SN / JASO MA2",
      "Volume": "1.0 Litre",
      "Type": "BS-VI Mineral Oil"
    }
  },
  {
    id: "sba-lub-021",
    name: "Valvoline Champ 4T 20W-40 Synthetic Blend Oil (900 ml)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["Splendor Plus", "HF Deluxe", "Passion Pro", "Shine 125", "CD Dawn", "Platina 100", "Sport", "All Bikes"],
    oemNumber: "VAL-CHP-20W40",
    price: 335,
    mrp: 405,
    rating: 4.7,
    reviewsCount: 190,
    stock: 64,
    badge: "Synthetic Blend",
    isGenuine: true,
    image: "images/products/sba-lub-021.jpg",
    description: "Valvoline synthetic-blend 20W-40 4T formula preventing high-temperature sludge deposits and maximizing wet-clutch pickup.",
    specs: {
      "Grade": "20W-40 API SN / JASO MA2",
      "Volume": "900 ml",
      "Type": "Synthetic Blend"
    }
  },
  {
    id: "sba-lub-022",
    name: "Valvoline Champ Extra 4-AT Scooter 10W-30 Oil (800 ml)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["Activa 6G", "Dio", "Jupiter 110", "Access 125", "Pleasure Plus", "Maestro Edge", "Fascino 125", "RayZR 125"],
    oemNumber: "VAL-CHPAT-10W30",
    price: 345,
    mrp: 410,
    rating: 4.7,
    reviewsCount: 132,
    stock: 55,
    badge: "4-Tech Scooter",
    isGenuine: true,
    image: "images/products/sba-lub-022.jpg",
    description: "Low-friction 10W-30 JASO MB scooter synthetic blend engineered for rapid start-up lubrication and brisk city acceleration.",
    specs: {
      "Grade": "10W-30 API SL / JASO MB",
      "Volume": "800 ml",
      "Type": "Synthetic Blend Scooter"
    }
  },
  {
    id: "sba-lub-023",
    name: "Gulf Pride 4T Plus 20W-40 Insta Pick-Up Motorcycle Oil (1 Litre)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["Pulsar 150", "Pulsar 125", "Shine 125", "Unicorn 150", "Apache RTR 160", "Splendor Plus", "FZ-S", "All Bikes"],
    oemNumber: "GLF-PRD-20W40",
    price: 365,
    mrp: 440,
    rating: 4.7,
    reviewsCount: 256,
    stock: 70,
    badge: "Insta Pick-Up",
    isGenuine: true,
    image: "images/products/sba-lub-023.jpg",
    description: "Gulf Pride 4T Plus with Insta Pick-Up chemistry delivers quick clutch lock-up and cleaner engine internals over extended drain intervals.",
    specs: {
      "Grade": "20W-40 API SN / JASO MA2",
      "Volume": "1.0 Litre",
      "Type": "Multi-Grade 4T Oil"
    }
  },
  {
    id: "sba-lub-024",
    name: "Gulf PowerTrac 4T 10W-30 Synthetic Engine Oil (1 Litre)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["SP 125", "Shine 125", "Unicorn 160", "Hornet 2.0", "Glamour XTEC", "Xtreme 160R", "Raider 125", "All Bikes"],
    oemNumber: "GLF-PT-10W30",
    price: 385,
    mrp: 455,
    rating: 4.8,
    reviewsCount: 145,
    stock: 50,
    badge: "Synthetic 10W-30",
    isGenuine: true,
    image: "images/products/sba-lub-024.jpg",
    description: "Advanced synthetic 10W-30 oil engineered for 100cc–180cc BS-VI fuel-injected commuter and sporty motorcycles needing low viscosity flow.",
    specs: {
      "Grade": "10W-30 API SN / JASO MA2",
      "Volume": "1.0 Litre",
      "Type": "Synthetic Oil"
    }
  },
  {
    id: "sba-lub-025",
    name: "Servo 4T Green 20W-40 BS6 Compliant IOCL Engine Oil (900 ml)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["Splendor Plus", "HF Deluxe", "Passion Pro", "CT 100", "Platina 100", "Star City Plus", "All Bikes"],
    oemNumber: "SRV-4TG-20W40",
    price: 310,
    mrp: 375,
    rating: 4.6,
    reviewsCount: 280,
    stock: 90,
    badge: "IndianOil Genuine",
    isGenuine: true,
    image: "images/products/sba-lub-025.jpg",
    description: "IndianOil Servo 4T Green BS-VI compliant JASO MA2 20W-40 oil offering economical daily wear protection and catalytic-converter safety.",
    specs: {
      "Grade": "20W-40 BS-VI / JASO MA2",
      "Volume": "900 ml",
      "Brand": "IndianOil Servo"
    }
  },
  {
    id: "sba-lub-026",
    name: "HP Racer Splendid 4T 10W-30 BS-VI HPCL Engine Oil (900 ml)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["Splendor Plus", "Super Splendor", "Glamour", "Shine 125", "SP 125", "Livo", "Raider 125", "All Bikes"],
    oemNumber: "HP-RS-10W30",
    price: 325,
    mrp: 385,
    rating: 4.6,
    reviewsCount: 198,
    stock: 78,
    badge: "HPCL BS-VI",
    isGenuine: true,
    image: "images/products/sba-lub-026.jpg",
    description: "HP Lubricants 10W-30 JASO MA2 4-stroke oil built to improve cold-start fuel economy and smooth clutch engagement in commuter bikes.",
    specs: {
      "Grade": "10W-30 API SL / JASO MA2",
      "Volume": "900 ml",
      "Brand": "HPCL Lubricants"
    }
  },
  {
    id: "sba-lub-027",
    name: "MAK 4T Plus 20W-40 BS-VI BPCL Motorcycle Oil (1 Litre)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["Splendor Plus", "HF Deluxe", "Unicorn 150", "Shine 125", "Pulsar 125", "Radeon", "CT 100", "All Bikes"],
    oemNumber: "MAK-4TP-20W40",
    price: 320,
    mrp: 390,
    rating: 4.6,
    reviewsCount: 215,
    stock: 82,
    badge: "BPCL MAK Genuine",
    isGenuine: true,
    image: "images/products/sba-lub-027.jpg",
    description: "Bharat Petroleum MAK 4T Plus 20W-40 BS-VI oil featuring Oxishield oxidation control for reliable long-distance rural & town riding.",
    specs: {
      "Grade": "20W-40 API SL / BS-VI",
      "Volume": "1.0 Litre",
      "Brand": "BPCL MAK Lubricants"
    }
  },
  {
    id: "sba-lub-028",
    name: "Hero Genuine 4T Plus 10W-30 Super Premium Synthetic Oil (900 ml)",
    category: "Oils & Lubricants",
    brand: "Hero",
    compatibleModels: ["Splendor Plus", "Splendor Plus XTEC", "HF Deluxe", "Super Splendor", "Glamour", "Passion Pro", "Xtreme 160R", "Xpulse 200"],
    oemNumber: "HRO-4T-10W30-900",
    price: 360,
    mrp: 420,
    rating: 4.9,
    reviewsCount: 420,
    stock: 95,
    badge: "Hero OEM Genuine",
    isGenuine: true,
    image: "images/products/sba-lub-028.jpg",
    description: "Official Hero MotoCorp factory-fill 10W-30 JASO MA2 synthetic engine oil engineered for Hero engines to deliver max mileage and 6000km drain life.",
    specs: {
      "Grade": "10W-30 API SL / JASO MA2",
      "Volume": "900 ml",
      "Type": "Hero OEM Synthetic"
    }
  },
  {
    id: "sba-lub-029",
    name: "Bajaj Genuine DTS-i 10000 20W-50 4T Premium Oil (1 Litre)",
    category: "Oils & Lubricants",
    brand: "Bajaj",
    compatibleModels: ["Pulsar 150", "Pulsar 180", "Pulsar 220F", "Pulsar NS160", "Pulsar NS200", "Pulsar N160", "Avenger 220", "Dominar 400"],
    oemNumber: "BAJ-DTSI-20W50",
    price: 455,
    mrp: 540,
    rating: 4.9,
    reviewsCount: 368,
    stock: 76,
    badge: "Bajaj OEM 10,000km",
    isGenuine: true,
    image: "images/products/sba-lub-029.jpg",
    description: "Genuine Bajaj DTS-i 10000 BS-VI 20W-50 oil co-engineered with Gulf to support high-RPM Pulsar twin-spark engines and extended 10,000km intervals.",
    specs: {
      "Grade": "20W-50 API SN / JASO MA2",
      "Volume": "1.0 Litre",
      "Drain Interval": "Up to 10,000 kms"
    }
  },
  {
    id: "sba-lub-030",
    name: "TVS Genuine Tru4 Synthetic 10W-30 High Performance Oil (1 Litre)",
    category: "Oils & Lubricants",
    brand: "TVS",
    compatibleModels: ["Apache RTR 160", "Apache RTR 160 4V", "Apache RTR 180", "Apache RTR 200 4V", "Raider 125", "Ronin 225", "Radeon", "Star City Plus"],
    oemNumber: "TVS-TRU4-10W30",
    price: 390,
    mrp: 460,
    rating: 4.8,
    reviewsCount: 295,
    stock: 64,
    badge: "TVS OEM Genuine",
    isGenuine: true,
    image: "images/products/sba-lub-030.png",
    description: "Official TVS Motor synthetic 10W-30 high-performance engine oil crafted for Apache RTR, Raider and Jupiter engines for ultra-smooth biking.",
    specs: {
      "Grade": "10W-30 API SL / JASO MA2",
      "Volume": "1.0 Litre",
      "Type": "TVS OEM Synthetic"
    }
  },
  {
    id: "sba-lub-031",
    name: "Royal Enfield Genuine Liquid Gun 15W-50 Semi-Synthetic Oil (2.5 Litres)",
    category: "Oils & Lubricants",
    brand: "Royal Enfield",
    compatibleModels: ["Classic 350", "Classic 350 Reborn", "Bullet 350", "Meteor 350", "Hunter 350", "Himalayan 411", "Scram 411"],
    oemNumber: "RE-3600012-25L",
    price: 1290,
    mrp: 1450,
    rating: 4.9,
    reviewsCount: 332,
    stock: 34,
    badge: "RE Factory Spec 2.5L",
    isGenuine: true,
    image: "images/products/sba-lub-031.jpg",
    description: "Official Royal Enfield Liquid Gun 15W-50 semi-synthetic oil built for both UCE and J-Series 350cc thumpers to reduce engine clatter and wear.",
    specs: {
      "Grade": "15W-50 API SN / JASO MA2",
      "Volume": "2.5 Litres",
      "Type": "RE Genuine Semi-Synthetic"
    }
  },
  {
    id: "sba-lub-032",
    name: "Suzuki Genuine Ecstar R9000 4T 10W-40 Full Synthetic Oil (1 Litre)",
    category: "Oils & Lubricants",
    brand: "Suzuki",
    compatibleModels: ["Gixxer 150", "Gixxer SF", "Gixxer 250", "Gixxer SF 250", "V-Strom SX", "Access 125", "Burgman Street", "All Bikes"],
    oemNumber: "SUZ-ECR9000-10W40",
    price: 840,
    mrp: 950,
    rating: 4.9,
    reviewsCount: 164,
    stock: 28,
    badge: "Suzuki Ecstar Genuine",
    isGenuine: true,
    image: "images/products/sba-lub-032.jpg",
    description: "Official Suzuki Ecstar R9000 full synthetic 10W-40 JASO MA2 lubricant developed for SOCS oil-cooled Gixxer 250 & V-Strom SX engines.",
    specs: {
      "Grade": "10W-40 JASO MA2",
      "Volume": "1.0 Litre",
      "Type": "Suzuki OEM Full Synthetic"
    }
  },
  {
    id: "sba-lub-033",
    name: "Liqui Moly Motorbike 4T 10W-40 Street German Oil (1 Litre)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["KTM Duke 250", "KTM Duke 390", "Yamaha R15 V4", "MT-15", "Dominar 400", "BMW G310R", "Triumph Speed 400", "All Bikes"],
    oemNumber: "LM-4TST-10W40",
    price: 960,
    mrp: 1150,
    rating: 4.9,
    reviewsCount: 148,
    stock: 24,
    badge: "Made in Germany",
    isGenuine: true,
    image: "images/products/sba-lub-033.png",
    description: "High-performance German synthetic-technology 10W-40 street oil (API SP, JASO MA2) with built-in spout for clean, deposit-free highway riding.",
    specs: {
      "Grade": "10W-40 API SP / JASO MA2",
      "Volume": "1.0 Litre",
      "Origin": "Made in Germany"
    }
  },
  {
    id: "sba-lub-034",
    name: "Motul 7100 4T 20W-50 100% Synthetic Ester Heavy Bike Oil (1 Litre)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["Classic 350", "Bullet 350", "Pulsar 220F", "Pulsar NS200", "Avenger 220", "Jawa 42", "Yezdi Roadster"],
    oemNumber: "MOT-7100-20W50",
    price: 1029,
    mrp: 1150,
    rating: 4.9,
    reviewsCount: 214,
    stock: 36,
    badge: "Ester 20W-50",
    isGenuine: true,
    image: "images/products/sba-lub-034.jpg",
    description: "100% synthetic ester 20W-50 high-viscosity protection for air-cooled big singles, Pulsar 220F, cruisers & classic motorcycles.",
    specs: {
      "Grade": "20W-50 API SP / JASO MA2",
      "Volume": "1.0 Litre",
      "Type": "100% Synthetic Ester"
    }
  },
  {
    id: "sba-lub-035",
    name: "Motul 7100 4T 10W-30 100% Synthetic Ester BS-VI Oil (1 Litre)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["Honda CB350", "Honda CB350RS", "SP 125", "Hornet 2.0", "CB200X", "Hero Xtreme 160R", "TVS Raider 125"],
    oemNumber: "MOT-7100-10W30",
    price: 1030,
    mrp: 1150,
    rating: 4.9,
    reviewsCount: 162,
    stock: 32,
    badge: "Honda/BS6 Synth",
    isGenuine: true,
    image: "images/products/sba-lub-035.jpg",
    description: "100% synthetic ester 10W-30 motorcycle oil specially matched to Honda H'ness CB350, Hornet 2.0 and modern tight-tolerance BS-VI engines.",
    specs: {
      "Grade": "10W-30 API SP / JASO MA2",
      "Volume": "1.0 Litre",
      "Type": "100% Synthetic Ester"
    }
  },
  {
    id: "sba-lub-036",
    name: "Yamalube Optima Prime 4T 10W-40 Genuine Yamaha Oil (1 Litre)",
    category: "Oils & Lubricants",
    brand: "Yamaha",
    compatibleModels: ["FZ-S V3", "FZ-S V4", "FZ-X", "R15 V4", "MT-15", "FZ25", "Fazer 25", "SZ-RR", "Saluto"],
    oemNumber: "YAM-OPTP-10W40",
    price: 460,
    mrp: 540,
    rating: 4.8,
    reviewsCount: 284,
    stock: 62,
    badge: "Yamaha OEM Genuine",
    isGenuine: true,
    image: "images/products/sba-lub-036.jpg",
    description: "Genuine Yamaha Optima Prime 10W-40 JASO MA oil formulated specifically for Blue Core FZ, R15 and MT-15 air & liquid-cooled engines.",
    specs: {
      "Grade": "10W-40 API SL / JASO MA",
      "Volume": "1.0 Litre",
      "Type": "Yamaha OEM Formula"
    }
  },
  {
    id: "sba-lub-037",
    name: "Motul 5100 4T 10W-50 Technosynthese Ester Bike Oil (1 Litre)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["KTM Duke 200", "KTM RC 200", "Dominar 400", "Pulsar NS200", "Himalayan 450", "Yezdi Adventure"],
    oemNumber: "MOT-5100-10W50",
    price: 726,
    mrp: 825,
    rating: 4.8,
    reviewsCount: 175,
    stock: 38,
    badge: "Semi-Synth 10W-50",
    isGenuine: true,
    image: "images/products/sba-lub-037.jpg",
    description: "Ester-reinforced semi-synthetic 10W-50 engine oil giving sporty mid-capacity bikes stable high-RPM film strength at great value.",
    specs: {
      "Grade": "10W-50 API SM / JASO MA2",
      "Volume": "1.0 Litre",
      "Type": "Technosynthese Ester"
    }
  },
  {
    id: "sba-lub-038",
    name: "Motul 3000 4T Plus 10W-30 HC-Tech BS-VI Oil (1 Litre)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["Splendor Plus", "HF Deluxe", "Glamour", "Shine 125", "SP 125", "Unicorn 160", "Raider 125", "All Bikes"],
    oemNumber: "MOT-3000-10W30",
    price: 485,
    mrp: 555,
    rating: 4.7,
    reviewsCount: 192,
    stock: 64,
    badge: "10W-30 Commuter",
    isGenuine: true,
    image: "images/products/sba-lub-038.jpg",
    description: "Motul HC-Tech 10W-30 wet-clutch motorcycle oil delivering clean piston protection and crisp cold starts for modern 100cc–160cc commuters.",
    specs: {
      "Grade": "10W-30 API SN / JASO MA2",
      "Volume": "1.0 Litre",
      "Type": "HC-Tech Mineral"
    }
  },
  {
    id: "sba-lub-039",
    name: "Motul GP Ultimate 4T 10W-50 MotoGP Edition Synthetic Oil (1 Litre)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["KTM Duke 390", "KTM RC 200", "Pulsar NS200", "Pulsar RS200", "Dominar 400", "Apache RR 310", "Gixxer 250"],
    oemNumber: "MOT-GPU-10W50",
    price: 899,
    mrp: 1025,
    rating: 4.9,
    reviewsCount: 138,
    stock: 30,
    badge: "MotoGP Edition",
    isGenuine: true,
    image: "images/products/sba-lub-039.jpg",
    description: "Official MotoGP-inspired 100% synthetic API SP / JASO MA2 10W-50 performance oil tuned for rapid throttle pull and gearbox precision.",
    specs: {
      "Grade": "10W-50 API SP / JASO MA2",
      "Volume": "1.0 Litre",
      "Type": "100% Synthetic Racing"
    }
  },
  {
    id: "sba-lub-040",
    name: "Motul 3100 Gold 4T 20W-50 Technosynthese Oil (1 Litre)",
    category: "Oils & Lubricants",
    brand: "Universal",
    compatibleModels: ["Pulsar 180", "Pulsar 220F", "Avenger 220", "Classic 350", "Bullet 350", "Unicorn 150", "All Bikes"],
    oemNumber: "MOT-3100-20W50",
    price: 595,
    mrp: 685,
    rating: 4.8,
    reviewsCount: 244,
    stock: 56,
    badge: "Technosynthese",
    isGenuine: true,
    image: "images/products/sba-lub-040.jpg",
    description: "Motul 3100 Gold 20W-50 semi-synthetic oil engineered to lower oil consumption, cushion high-temp gears and preserve wet clutches.",
    specs: {
      "Grade": "20W-50 API SP / JASO MA2",
      "Volume": "1.0 Litre",
      "Type": "Technosynthese Semi-Synthetic"
    }
  },
  // --- EXPANDED 2-WHEELER BATTERIES (2.5LB TO 14LB ACROSS ALL BRANDS) ---
  {
    id: "sba-ele-008",
    name: "Exide Xplore 12XL2.5L-C 12V 2.5Ah (2.5LB) Maintenance-Free Bike Battery",
    category: "Electricals",
    brand: "Universal",
    compatibleModels: ["Splendor Plus", "CD Dawn / CD 100", "CT 100", "Bajaj Chetak", "Samurai", "Kick-Start Commuters"],
    oemNumber: "EXD-12XL2.5L-C",
    price: 890,
    mrp: 1080,
    rating: 4.7,
    reviewsCount: 195,
    stock: 42,
    badge: "2.5LB Commuter",
    isGenuine: true,
    image: "images/products/sba-ele-008.jpg",
    description: "Factory-charged Exide Xplore 2.5LB VRLA AGM battery built for 100cc kick-start motorcycles and vintage scooters with 48-month warranty support.",
    specs: {
      "Rating": "12V 2.5Ah (2.5LB)",
      "Model": "12XL2.5L-C",
      "Warranty": "48 Months (24F + 24P)"
    }
  },
  {
    id: "sba-ele-009",
    name: "Exide Xplore XLTZ4A / 12XL4L-B 12V 4Ah (4LB) VRLA Two-Wheeler Battery",
    category: "Electricals",
    brand: "Universal",
    compatibleModels: ["Activa 6G", "Activa 125", "Dio", "Jupiter 110", "Splendor Plus XTEC", "Shine 125", "Passion Pro"],
    oemNumber: "EXD-XLTZ4A-4LB",
    price: 1149,
    mrp: 1390,
    rating: 4.9,
    reviewsCount: 418,
    stock: 64,
    badge: "4LB Bestseller",
    isGenuine: true,
    image: "images/products/sba-ele-009.jpg",
    description: "Spill-proof sealed Exide Xplore 4LB scooter & self-start 100cc–125cc battery offering instant cold cranking and vibration resistance.",
    specs: {
      "Rating": "12V 4Ah (4LB)",
      "Model": "XLTZ4A / 12XL4L-B",
      "Warranty": "48 Months (24F + 24P)"
    }
  },
  {
    id: "sba-ele-010",
    name: "Exide Xplore 12XL7B-B / XLTZ7 12V 7Ah (7LB) Motorcycle Battery",
    category: "Electricals",
    brand: "Universal",
    compatibleModels: ["Pulsar 150", "Unicorn 160", "Apache RTR 160", "FZ-S V3", "Gixxer 150", "SP 125", "Glamour"],
    oemNumber: "EXD-12XL7B-B",
    price: 1549,
    mrp: 1850,
    rating: 4.8,
    reviewsCount: 286,
    stock: 48,
    badge: "7LB 150cc–160cc",
    isGenuine: true,
    image: "images/products/sba-ele-010.jpg",
    description: "High-cranking Exide Xplore 7LB VRLA battery matched for 150cc–160cc self-start motorcycles with fuel injection and digital consoles.",
    specs: {
      "Rating": "12V 7Ah (7LB)",
      "Model": "12XL7B-B / XLTZ7",
      "Warranty": "48 Months (24F + 24P)"
    }
  },
  {
    id: "sba-ele-011",
    name: "Exide Xplore 12XL9-B 12V 9Ah (9LB) Sports & Cruiser Bike Battery",
    category: "Electricals",
    brand: "Universal",
    compatibleModels: ["Pulsar 180", "Pulsar 220F", "Pulsar NS200", "Apache RTR 200 4V", "KTM Duke 200", "Dominar 250", "Avenger 220"],
    oemNumber: "EXD-12XL9-B",
    price: 1890,
    mrp: 2250,
    rating: 4.8,
    reviewsCount: 234,
    stock: 36,
    badge: "9LB High Cranking",
    isGenuine: true,
    image: "images/products/sba-ele-011.jpg",
    description: "Heavy-duty 9LB VRLA battery engineered for high-compression 180cc–250cc twin-spark, liquid-cooled and cruiser motorcycles.",
    specs: {
      "Rating": "12V 9Ah (9LB)",
      "Model": "12XL9-B",
      "Warranty": "48 Months (24F + 24P)"
    }
  },
  {
    id: "sba-ele-012",
    name: "Exide Xplore 12XL14L-A2 12V 14Ah (14LB) Heavy Cruiser Battery",
    category: "Electricals",
    brand: "Royal Enfield",
    compatibleModels: ["Classic 350", "Bullet 350", "Bullet 500", "Thunderbird 350", "Himalayan 411", "Electra 350", "Interceptor 650"],
    oemNumber: "EXD-12XL14L-A2",
    price: 2850,
    mrp: 3390,
    rating: 4.9,
    reviewsCount: 308,
    stock: 28,
    badge: "14LB Royal Enfield",
    isGenuine: true,
    image: "images/products/sba-ele-012.jpg",
    description: "Exide flagship 14LB calcium-alloy zero-maintenance AGM battery designed for Royal Enfield electric-start singles and heavy touring cruisers.",
    specs: {
      "Rating": "12V 14Ah (14LB)",
      "Model": "12XL14L-A2",
      "Warranty": "48 Months (24F + 24P)"
    }
  },
  {
    id: "sba-ele-013",
    name: "Amaron Pro Bike Rider AP-BTX2.5L 12V 2.5Ah (2.5LB) Sealed Battery",
    category: "Electricals",
    brand: "Universal",
    compatibleModels: ["Splendor Plus", "HF Deluxe", "CT 100", "Platina 100", "Kick-Start Bikes"],
    oemNumber: "AMR-APBTX25L",
    price: 920,
    mrp: 1120,
    rating: 4.8,
    reviewsCount: 168,
    stock: 38,
    badge: "2.5LB Long Life",
    isGenuine: true,
    image: "images/products/sba-ele-013.jpg",
    description: "Amaron Pro Bike Rider 2.5LB sealed AGM battery delivering crisp horn/indicator output and zero top-up hassle on kick-start commuters.",
    specs: {
      "Rating": "12V 2.5Ah (2.5LB)",
      "Model": "AP-BTX2.5L",
      "Warranty": "48 Months"
    }
  },
  {
    id: "sba-ele-014",
    name: "Amaron Pro Bike Rider AP-BTZ5L 12V 5Ah (5LB) Sealed AGM Battery",
    category: "Electricals",
    brand: "Universal",
    compatibleModels: ["Pulsar 125", "Raider 125", "Access 125", "Ntorq 125", "Glamour XTEC", "Unicorn 150", "Xtreme 125R"],
    oemNumber: "AMR-APBTZ5L",
    price: 1320,
    mrp: 1580,
    rating: 4.9,
    reviewsCount: 342,
    stock: 58,
    badge: "5LB Beta Series",
    isGenuine: true,
    image: "images/products/sba-ele-014.jpg",
    description: "High-cranking Amaron Pro Rider 5LB VRLA battery built for 125cc–150cc bikes and Bluetooth-equipped scooters with reliable self-start.",
    specs: {
      "Rating": "12V 5Ah (5LB)",
      "Model": "AP-BTZ5L",
      "Warranty": "48 Months"
    }
  },
  {
    id: "sba-ele-015",
    name: "Amaron Pro Bike Rider AP-BTZ7L 12V 7Ah (7LB) Motorcycle Battery",
    category: "Electricals",
    brand: "Universal",
    compatibleModels: ["Pulsar 150", "Pulsar N160", "Apache RTR 160 4V", "FZ-S V3", "Gixxer 150", "Hornet 2.0", "Xtreme 160R"],
    oemNumber: "AMR-APBTZ7L",
    price: 1650,
    mrp: 1980,
    rating: 4.9,
    reviewsCount: 258,
    stock: 44,
    badge: "7LB High CCA",
    isGenuine: true,
    image: "images/products/sba-ele-015.jpg",
    description: "Heavy-grid Amaron 7LB sealed AGM battery offering extended shelf life and sustained self-start power for FI motorcycles.",
    specs: {
      "Rating": "12V 7Ah (7LB)",
      "Model": "AP-BTZ7L",
      "Warranty": "48 Months"
    }
  },
  {
    id: "sba-ele-016",
    name: "Amaron Pro Bike Rider AP-BTZ9R 12V 9Ah (9LB) High-Power Battery",
    category: "Electricals",
    brand: "Universal",
    compatibleModels: ["Pulsar 180", "Pulsar 220F", "Pulsar NS200", "Dominar 400", "KTM Duke 200", "KTM RC 200", "Apache RTR 200 4V"],
    oemNumber: "AMR-APBTZ9R",
    price: 1950,
    mrp: 2350,
    rating: 4.9,
    reviewsCount: 274,
    stock: 34,
    badge: "9LB Performance",
    isGenuine: true,
    image: "images/products/sba-ele-016.jpg",
    description: "Amaron AP-BTZ9R 9LB AGM battery engineered for ABS, twin-spark and high-wattage sports bikes needing maximum cranking amps.",
    specs: {
      "Rating": "12V 9Ah (9LB)",
      "Model": "AP-BTZ9R",
      "Warranty": "48 Months"
    }
  },
  {
    id: "sba-ele-017",
    name: "Amaron Pro Bike Rider A48ATZ14R 12V 14Ah (14LB) Cruiser Battery",
    category: "Electricals",
    brand: "Royal Enfield",
    compatibleModels: ["Classic 350", "Classic 500", "Bullet 350", "Meteor 350", "Thunderbird 350", "Himalayan 411"],
    oemNumber: "AMR-ATZ14R",
    price: 2990,
    mrp: 3550,
    rating: 4.9,
    reviewsCount: 290,
    stock: 26,
    badge: "14LB Heavy Duty",
    isGenuine: true,
    image: "images/products/sba-ele-017.jpg",
    description: "Heavy-vibration resistant Amaron 14LB Pro Rider battery specially recommended for high-torque Royal Enfield single-cylinder engines.",
    specs: {
      "Rating": "12V 14Ah (14LB)",
      "Model": "A48ATZ14R",
      "Warranty": "48 Months"
    }
  },
  {
    id: "sba-ele-018",
    name: "SF Batteries Sonic Mobiker MK1080-2.5LC 12V 2.5Ah (2.5LB) Battery",
    category: "Electricals",
    brand: "Universal",
    compatibleModels: ["Splendor Plus", "CD 100", "CT 100", "Platina 100", "Max 100", "Kick-Start Bikes"],
    oemNumber: "SFS-MK25LC",
    price: 820,
    mrp: 990,
    rating: 4.6,
    reviewsCount: 142,
    stock: 46,
    badge: "2.5LB SF Value",
    isGenuine: true,
    image: "images/products/sba-ele-018.jpg",
    description: "Exide-backed SF Sonic Mobiker 2.5LB factory-charged sealed VRLA battery providing dependable horn and lighting support for commuters.",
    specs: {
      "Rating": "12V 2.5Ah (2.5LB)",
      "Brand": "SF Batteries (Exide)",
      "Warranty": "48 Months"
    }
  },
  {
    id: "sba-ele-019",
    name: "SF Batteries 48S-TZ4A 12V 4Ah (4LB) Superior Star Bike & Scooter Battery",
    category: "Electricals",
    brand: "Universal",
    compatibleModels: ["Activa 6G", "Dio", "Jupiter 110", "Pleasure Plus", "Splendor Plus XTEC", "Shine 125", "Passion Pro"],
    oemNumber: "SFB-48S-TZ4A",
    price: 1080,
    mrp: 1320,
    rating: 4.8,
    reviewsCount: 264,
    stock: 60,
    badge: "4LB 48M Warranty",
    isGenuine: true,
    image: "images/products/sba-ele-019.jpg",
    description: "Superior Star 4LB VRLA maintenance-free battery built for daily self-start scooters and 100cc–125cc commuter motorcycles.",
    specs: {
      "Rating": "12V 4Ah (4LB)",
      "Model": "48S-TZ4A",
      "Warranty": "48 Months"
    }
  },
  {
    id: "sba-ele-020",
    name: "SF Batteries 48S-TZ5L-B 12V 5Ah (5LB) Maintenance-Free 2W Battery",
    category: "Electricals",
    brand: "Universal",
    compatibleModels: ["Access 125", "Burgman Street", "Ntorq 125", "Pulsar 125", "Raider 125", "Glamour", "Unicorn 150"],
    oemNumber: "SFB-48S-TZ5L",
    price: 1220,
    mrp: 1480,
    rating: 4.7,
    reviewsCount: 210,
    stock: 52,
    badge: "5LB SF 48M",
    isGenuine: true,
    image: "images/products/sba-ele-020.jpg",
    description: "High-recovery 5LB SF VRLA battery designed for urban stop-start scooters and sporty 125cc–150cc motorcycles.",
    specs: {
      "Rating": "12V 5Ah (5LB)",
      "Model": "48S-TZ5L-B",
      "Warranty": "48 Months"
    }
  },
  {
    id: "sba-ele-021",
    name: "SF Batteries 48S-TZ7 12V 7Ah (7LB) Heavy-Duty Motorcycle Battery",
    category: "Electricals",
    brand: "Universal",
    compatibleModels: ["Pulsar 150", "Apache RTR 160", "Unicorn 160", "FZ-S V3", "Gixxer 150", "SP 125"],
    oemNumber: "SFB-48S-TZ7",
    price: 1480,
    mrp: 1780,
    rating: 4.7,
    reviewsCount: 176,
    stock: 40,
    badge: "7LB Factory Charged",
    isGenuine: true,
    image: "images/products/sba-ele-021.jpg",
    description: "Factory-charged 7LB sealed lead-acid battery from SF Batteries with low self-discharge rate and 48-month warranty coverage.",
    specs: {
      "Rating": "12V 7Ah (7LB)",
      "Model": "48S-TZ7",
      "Warranty": "48 Months"
    }
  },
  {
    id: "sba-ele-022",
    name: "SF Batteries 48S-TZ9 12V 9Ah (9LB) High-Cranking Performance Battery",
    category: "Electricals",
    brand: "Universal",
    compatibleModels: ["Pulsar 180", "Pulsar 220F", "Pulsar NS200", "Apache RTR 200 4V", "Dominar 250", "Avenger 220"],
    oemNumber: "SFB-48S-TZ9",
    price: 1760,
    mrp: 2100,
    rating: 4.8,
    reviewsCount: 158,
    stock: 30,
    badge: "9LB Twin-Spark",
    isGenuine: true,
    image: "images/products/sba-ele-022.jpg",
    description: "Spill-proof 9LB VRLA motorcycle battery built to handle auxiliary fog lamps, dual-channel ABS and twin-spark starts.",
    specs: {
      "Rating": "12V 9Ah (9LB)",
      "Model": "48S-TZ9",
      "Warranty": "48 Months"
    }
  },
  {
    id: "sba-ele-023",
    name: "Tata Green Velocity+ TG2.5D 12V 2.5Ah (2.5LB) GS Yuasa Tech Battery",
    category: "Electricals",
    brand: "Universal",
    compatibleModels: ["Splendor Plus", "HF Deluxe", "CT 100", "CD Dawn", "Platina 100"],
    oemNumber: "TGB-TG2.5D",
    price: 890,
    mrp: 1080,
    rating: 4.7,
    reviewsCount: 138,
    stock: 44,
    badge: "2.5LB GS Yuasa Tech",
    isGenuine: true,
    image: "images/products/sba-ele-023.png",
    description: "Japanese GS Yuasa technology 2.5LB VRLA battery by Tata Green delivering consistent spark and electrical output in hot weather.",
    specs: {
      "Rating": "12V 2.5Ah (2.5LB)",
      "Model": "Velocity+ TG2.5D",
      "Warranty": "48 Months (24F + 24P)"
    }
  },
  {
    id: "sba-ele-024",
    name: "Tata Green Velocity+ YTZ4 12V 4Ah (4LB) Premium VRLA Battery",
    category: "Electricals",
    brand: "Universal",
    compatibleModels: ["Activa 6G", "Dio", "Jupiter 110", "Shine 125", "Splendor Plus XTEC", "Passion Pro"],
    oemNumber: "TGB-YTZ4",
    price: 1050,
    mrp: 1280,
    rating: 4.8,
    reviewsCount: 245,
    stock: 62,
    badge: "4LB Tata OEM Spec",
    isGenuine: true,
    image: "images/products/sba-ele-024.jpg",
    description: "GS Yuasa-engineered Tata Green Velocity+ 4LB scooter & commuter bike battery featuring rugged AGM separators and zero maintenance.",
    specs: {
      "Rating": "12V 4Ah (4LB)",
      "Model": "Velocity+ YTZ4",
      "Warranty": "48 Months (24F + 24P)"
    }
  },
  {
    id: "sba-ele-025",
    name: "Tata Green Velocity+ YT5A 12V 5Ah (5LB) Sealed Motorcycle Battery",
    category: "Electricals",
    brand: "Universal",
    compatibleModels: ["Access 125", "Ntorq 125", "Pulsar 125", "Raider 125", "Glamour", "Unicorn 150"],
    oemNumber: "TGB-YT5A",
    price: 1199,
    mrp: 1440,
    rating: 4.8,
    reviewsCount: 192,
    stock: 50,
    badge: "5LB Tata Velocity+",
    isGenuine: true,
    image: "images/products/sba-ele-025.jpg",
    description: "Factory-sealed 5LB Tata Green VRLA battery delivering instant morning starts for 125cc–150cc motorcycles and maxi-scooters.",
    specs: {
      "Rating": "12V 5Ah (5LB)",
      "Model": "Velocity+ YT5A",
      "Warranty": "48 Months (24F + 24P)"
    }
  },
  {
    id: "sba-ele-026",
    name: "Tata Green Velocity+ TG7D 12V 7Ah (7LB) Two-Wheeler Battery",
    category: "Electricals",
    brand: "Universal",
    compatibleModels: ["Pulsar 150", "Pulsar N160", "Apache RTR 160", "FZ-S V3", "Gixxer 150", "CB Unicorn 160"],
    oemNumber: "TGB-TG7D",
    price: 1450,
    mrp: 1750,
    rating: 4.7,
    reviewsCount: 164,
    stock: 38,
    badge: "7LB VRLA AGM",
    isGenuine: true,
    image: "images/products/sba-ele-026.jpg",
    description: "High-cranking 7LB Tata Green VRLA battery built for smooth ignition, stable voltage regulation and rough-road endurance.",
    specs: {
      "Rating": "12V 7Ah (7LB)",
      "Model": "Velocity+ TG7D",
      "Warranty": "48 Months (24F + 24P)"
    }
  },
  {
    id: "sba-ele-027",
    name: "Tata Green Velocity+ TG9D 12V 9Ah (9LB) High-Capacity Bike Battery",
    category: "Electricals",
    brand: "Universal",
    compatibleModels: ["Pulsar 180", "Pulsar 220F", "Pulsar NS200", "Apache RTR 200 4V", "Dominar 400", "KTM Duke 200"],
    oemNumber: "TGB-TG9D",
    price: 1720,
    mrp: 2050,
    rating: 4.8,
    reviewsCount: 148,
    stock: 30,
    badge: "9LB Performance",
    isGenuine: true,
    image: "images/products/sba-ele-027.jpg",
    description: "Tata Green Velocity+ 9LB VRLA battery engineered with Japanese grid technology for sustained cranking on 180cc–400cc bikes.",
    specs: {
      "Rating": "12V 9Ah (9LB)",
      "Model": "Velocity+ TG9D",
      "Warranty": "48 Months (24F + 24P)"
    }
  },
  {
    id: "sba-ele-028",
    name: "Livguard MoRide LGBTZ4 12V 4Ah (4LB) Zero-Maintenance 2W Battery",
    category: "Electricals",
    brand: "Universal",
    compatibleModels: ["Activa 6G", "Dio", "Jupiter 110", "Splendor Plus XTEC", "Shine 125", "Passion Pro"],
    oemNumber: "LVG-LGBTZ4",
    price: 1020,
    mrp: 1250,
    rating: 4.7,
    reviewsCount: 175,
    stock: 46,
    badge: "Livguard MoRide",
    isGenuine: true,
    image: "images/products/sba-ele-028.jpg",
    description: "Livguard MoRide 4LB sealed AGM battery engineered for reliable ignition punch, shock resistance and 48-month warranty protection.",
    specs: {
      "Rating": "12V 4Ah (4LB)",
      "Model": "MoRide LGZ HH TZ4",
      "Warranty": "48 Months"
    }
  },
  {
    id: "sba-ele-029",
    name: "Powerzone 48PZTZ4L 12V 4Ah (4LB) Amara Raja Group Bike Battery",
    category: "Electricals",
    brand: "Universal",
    compatibleModels: ["Activa 6G", "Activa 125", "Jupiter 110", "Pleasure Plus", "Splendor Plus XTEC", "CT 110X"],
    oemNumber: "PWZ-48PZTZ4L",
    price: 980,
    mrp: 1200,
    rating: 4.7,
    reviewsCount: 184,
    stock: 54,
    badge: "Amara Raja Value",
    isGenuine: true,
    image: "images/products/sba-ele-029.jpg",
    description: "Manufactured by Amara Raja (Johnson Controls), Powerzone 48PZTZ4L 4LB offers budget-friendly 48-month warranty reliability.",
    specs: {
      "Rating": "12V 4Ah (4LB)",
      "Model": "48PZTZ4L VRLA",
      "Warranty": "48 Months"
    }
  },
  // --- EXPANDED 2-WHEELER TYRES (ALL MAJOR BRANDS & SIZES) ---
  {
    id: "sba-tyr-007",
    name: "MRF Nylogrip Zapper-RF 2.75-18 Commuter Bike Front/Rear Tyre",
    category: "Tyres & Tubes",
    brand: "Universal",
    compatibleModels: ["Splendor Plus", "HF Deluxe", "Passion Pro", "Shine 125", "SP 125", "Platina 100", "Unicorn 150"],
    oemNumber: "MRF-ZAPRF-27518",
    price: 1420,
    mrp: 1680,
    rating: 4.8,
    reviewsCount: 312,
    stock: 48,
    badge: "Commuter Front 18\"",
    isGenuine: true,
    image: "images/products/sba-tyr-007.png",
    description: "Classic MRF Nylogrip Zapper-RF directional center-groove tyre giving steady wet braking and 40,000+ km daily commuting life.",
    specs: {
      "Size": "2.75-18 (42P)",
      "Brand": "MRF Nylogrip Zapper",
      "Fitment": "100cc–125cc Commuter Bikes"
    }
  },
  {
    id: "sba-tyr-008",
    name: "MRF Nylogrip Zapper-C 3.00-17 & 90/90-12 All-Rounder Bike Tyre",
    category: "Tyres & Tubes",
    brand: "Universal",
    compatibleModels: ["Splendor Plus", "Glamour", "Super Splendor", "Pulsar 125", "Star City Plus", "Passion XTEC"],
    oemNumber: "MRF-ZAP-30017",
    price: 1490,
    mrp: 1760,
    rating: 4.8,
    reviewsCount: 284,
    stock: 52,
    badge: "All-Weather Zapper",
    isGenuine: true,
    image: "images/products/sba-tyr-008.jpg",
    description: "Trusted MRF Nylogrip Zapper high-mileage tread compound with curved sipes for fast water evacuation during monsoons.",
    specs: {
      "Size": "3.00-17 / 80/100-18",
      "Brand": "MRF Zapper",
      "Type": "Tubeless / Tube-Type"
    }
  },
  {
    id: "sba-tyr-009",
    name: "MRF Masseter-FX 80/90-18 & 100/80-17 Soft-Compound Tubeless Tyre",
    category: "Tyres & Tubes",
    brand: "Universal",
    compatibleModels: ["Pulsar 150", "Pulsar N160", "Apache RTR 160 4V", "FZ-S V3", "Gixxer 150", "SP 125", "Raider 125"],
    oemNumber: "MRF-MASFX-809018",
    price: 1650,
    mrp: 1950,
    rating: 4.9,
    reviewsCount: 242,
    stock: 36,
    badge: "Dual-Radius Grip",
    isGenuine: true,
    image: "images/products/sba-tyr-009.png",
    description: "MRF Masseter soft-compound performance tubeless tyre built with contoured edges for confident lean angles and sharp cornering grip.",
    specs: {
      "Size": "80/90-18 / 90/90-17",
      "Model": "MRF Masseter-FX",
      "Type": "Tubeless"
    }
  },
  {
    id: "sba-tyr-010",
    name: "MRF Revz-FD 110/70-17 Front Radial Tubeless Tyre",
    category: "Tyres & Tubes",
    brand: "Universal",
    compatibleModels: ["KTM Duke 200", "KTM Duke 390", "Yamaha R15 V4", "MT-15", "Dominar 400", "Apache RR 310", "Pulsar RS200"],
    oemNumber: "MRF-REVZFD-1107017",
    price: 2790,
    mrp: 3250,
    rating: 4.8,
    reviewsCount: 196,
    stock: 28,
    badge: "Front Radial 110/70",
    isGenuine: true,
    image: "images/products/sba-tyr-010.jpg",
    description: "High-speed front radial tubeless tyre by MRF engineered for precise steering turn-in, ABS braking poise and stable highway feel.",
    specs: {
      "Size": "110/70-17 54H",
      "Construction": "Radial Tubeless",
      "Position": "Front Wheel"
    }
  },
  {
    id: "sba-tyr-011",
    name: "MRF Revz-S 140/70 R17 Steel-Belted Radial Rear Tubeless Tyre",
    category: "Tyres & Tubes",
    brand: "Universal",
    compatibleModels: ["Yamaha R15 V4", "MT-15", "FZ-S V3", "FZ25", "Gixxer 250", "Pulsar N250", "Karizma XMR"],
    oemNumber: "MRF-REVZS-14070R17",
    price: 3690,
    mrp: 4290,
    rating: 4.9,
    reviewsCount: 278,
    stock: 24,
    badge: "OEM Sports Radial",
    isGenuine: true,
    image: "images/products/sba-tyr-011.jpg",
    description: "Factory-fitted on FZ & R15 platforms, MRF Revz-S 140/70 R17 radial gives wide contact patch, high lean grip and strong wear life.",
    specs: {
      "Size": "140/70 R17 66H",
      "Construction": "Zero-Degree Steel Radial",
      "Type": "Tubeless Rear"
    }
  },
  {
    id: "sba-tyr-012",
    name: "MRF Zapper Kurve 140/70-17 & 120/80-17 Block-Tread Rear Tubeless Tyre",
    category: "Tyres & Tubes",
    brand: "Universal",
    compatibleModels: ["Hunter 350", "CB350RS", "Scram 411", "Ronin 225", "Pulsar NS200", "Dominar 250"],
    oemNumber: "MRF-ZAPKV-1407017",
    price: 3890,
    mrp: 4490,
    rating: 4.8,
    reviewsCount: 164,
    stock: 20,
    badge: "OEM Hunter / Scrambler",
    isGenuine: true,
    image: "images/products/sba-tyr-012.jpg",
    description: "MRF Zapper Kurve Neo-Retro block-tread tubeless rear tyre crafted for Hunter 350 & street-scramblers on broken tarmac and gravel.",
    specs: {
      "Size": "140/70-17 66S",
      "Model": "Zapper Kurve",
      "Type": "Tubeless Rear"
    }
  },
  {
    id: "sba-tyr-013",
    name: "CEAT Secura Zoom F 2.75-17 / 80/100-18 Commuter Front Tyre",
    category: "Tyres & Tubes",
    brand: "Universal",
    compatibleModels: ["Splendor Plus", "HF Deluxe", "Shine 125", "SP 125", "Passion Pro", "Radeon", "CT 110X"],
    oemNumber: "CEAT-SECZ-27517",
    price: 1320,
    mrp: 1580,
    rating: 4.7,
    reviewsCount: 256,
    stock: 56,
    badge: "High-Mileage Front",
    isGenuine: true,
    image: "images/products/sba-tyr-013.jpg",
    description: "CEAT Secura Zoom front commuter tyre engineered with high-life silica blend and directional channels for stable urban braking.",
    specs: {
      "Size": "2.75-17 / 80/100-18",
      "Model": "Secura Zoom F",
      "Type": "Tubeless / Tube-Type"
    }
  },
  {
    id: "sba-tyr-014",
    name: "CEAT Zoom Plus 110/90-18 & 120/80-18 Cruiser Rear Tubeless Tyre",
    category: "Tyres & Tubes",
    brand: "Royal Enfield",
    compatibleModels: ["Classic 350 Reborn", "Bullet 350", "Meteor 350", "CB350", "Unicorn 160", "Cruiser Bikes"],
    oemNumber: "CEAT-ZP-1109018",
    price: 2290,
    mrp: 2680,
    rating: 4.8,
    reviewsCount: 224,
    stock: 34,
    badge: "RE Cruiser 18\"",
    isGenuine: true,
    image: "images/products/sba-tyr-014.jpg",
    description: "CEAT Zoom Plus 110/90-18 tubeless cruiser rear tyre offering continuous center rib stability and superior wet-road traction.",
    specs: {
      "Size": "110/90-18 61P",
      "Model": "Zoom Plus",
      "Type": "Tubeless Rear"
    }
  },
  {
    id: "sba-tyr-015",
    name: "CEAT Zoom Plus 140/70-17 Wide Sports Rear Tubeless Tyre",
    category: "Tyres & Tubes",
    brand: "Universal",
    compatibleModels: ["Pulsar NS200", "Pulsar N250", "Apache RTR 200 4V", "FZ-S V3", "Gixxer SF 250", "Hornet 2.0"],
    oemNumber: "CEAT-ZP-1407017",
    price: 2890,
    mrp: 3390,
    rating: 4.8,
    reviewsCount: 198,
    stock: 26,
    badge: "Wide Street Grip",
    isGenuine: true,
    image: "images/products/sba-tyr-015.jpg",
    description: "Wide 140-section CEAT Zoom Plus sports rear tyre delivering predictable cornering lean and strong straight-line wear resistance.",
    specs: {
      "Size": "140/70-17 66P",
      "Model": "Zoom Plus",
      "Type": "Tubeless Rear"
    }
  },
  {
    id: "sba-tyr-016",
    name: "CEAT Zoom XL 140/70-17 & 100/90-17 Touring Tubeless Tyre",
    category: "Tyres & Tubes",
    brand: "Universal",
    compatibleModels: ["Hunter 350", "Meteor 350", "Pulsar NS200", "Dominar 250", "CB300F", "Xtreme 160R"],
    oemNumber: "CEAT-ZXL-1407017",
    price: 3290,
    mrp: 3850,
    rating: 4.8,
    reviewsCount: 176,
    stock: 22,
    badge: "Zoom XL Touring",
    isGenuine: true,
    image: "images/products/sba-tyr-016.jpg",
    description: "CEAT Zoom XL tubeless tyre featuring razor-sharp angular grooves for rapid water dispersion and vibration-free highway touring.",
    specs: {
      "Size": "140/70-17 66P",
      "Model": "Zoom XL",
      "Type": "Tubeless Rear"
    }
  },
  {
    id: "sba-tyr-017",
    name: "CEAT Gripp XL 120/90-17 & 90/90-19 All-Terrain Adventure Tyre",
    category: "Tyres & Tubes",
    brand: "Universal",
    compatibleModels: ["Himalayan 411", "Xpulse 200 4V", "Scram 411", "Bullet 350", "Classic 350"],
    oemNumber: "CEAT-GXL-1209017",
    price: 2490,
    mrp: 2920,
    rating: 4.8,
    reviewsCount: 212,
    stock: 28,
    badge: "Dual-Sport Block",
    isGenuine: true,
    image: "images/products/sba-tyr-017.jpg",
    description: "OEM choice on Himalayan & Hero Xpulse platforms, CEAT Gripp XL features aggressive angular lugs built for mud, sand & bad roads.",
    specs: {
      "Size": "120/90-17 64S",
      "Model": "CEAT Gripp XL",
      "Application": "On/Off-Road Dual Sport"
    }
  },
  {
    id: "sba-tyr-018",
    name: "CEAT Zoom Rad X1 140/60 R17 Steel Radial Rear Tubeless Tyre",
    category: "Tyres & Tubes",
    brand: "Universal",
    compatibleModels: ["FZ-S V3", "FZ25", "Gixxer 150", "Gixxer SF", "Pulsar N160", "Apache RTR 160 4V"],
    oemNumber: "CEAT-ZRAD-14060R17",
    price: 2950,
    mrp: 3450,
    rating: 4.8,
    reviewsCount: 158,
    stock: 24,
    badge: "CEAT Radial",
    isGenuine: true,
    image: "images/products/sba-tyr-018.jpg",
    description: "CEAT Zoom Rad X1 radial tyre giving agile mid-corner grip and lightweight rolling comfort for 150cc–250cc naked streetfighters.",
    specs: {
      "Size": "140/60 R17",
      "Construction": "Steel Radial Tubeless",
      "Type": "Rear Sports"
    }
  },
  {
    id: "sba-tyr-019",
    name: "Apollo Alpha H1 150/60 ZR17 W-Rated Zero-Degree Steel Radial Tyre",
    category: "Tyres & Tubes",
    brand: "Universal",
    compatibleModels: ["KTM Duke 390", "KTM RC 390", "Dominar 400", "Apache RR 310", "BMW G310R", "Triumph Speed 400"],
    oemNumber: "APL-ALPH1-1506017",
    price: 4590,
    mrp: 5350,
    rating: 5.0,
    reviewsCount: 315,
    stock: 18,
    badge: "270 km/h W-Rated",
    isGenuine: true,
    image: "images/products/sba-tyr-019.jpg",
    description: "India's acclaimed W-rated zero-degree steel-belted radial sports tyre offering Dual-Radii Cavity profile for razor-sharp track & highway handling.",
    specs: {
      "Size": "150/60 ZR17 66W",
      "Construction": "0° Steel Radial Tubeless",
      "Speed Rating": "W (270 km/h)"
    }
  },
  {
    id: "sba-tyr-020",
    name: "Apollo Alpha H1 110/70 R17 Front Steel-Belted Radial Tubeless Tyre",
    category: "Tyres & Tubes",
    brand: "Universal",
    compatibleModels: ["KTM Duke 250", "KTM Duke 390", "Yamaha R15 V4", "MT-15", "Dominar 400", "Apache RR 310", "Triumph Speed 400"],
    oemNumber: "APL-ALPH1-1107017",
    price: 3890,
    mrp: 4490,
    rating: 4.9,
    reviewsCount: 228,
    stock: 20,
    badge: "Front Steel Radial",
    isGenuine: true,
    image: "images/products/sba-tyr-020.jpg",
    description: "Front partner to the Alpha H1 radial set, featuring Aramid-reinforced sidewall stability under hard trail braking.",
    specs: {
      "Size": "110/70 R17 54H",
      "Construction": "Steel Radial Tubeless",
      "Position": "Front Wheel"
    }
  },
  {
    id: "sba-tyr-021",
    name: "Apollo Actigrip R4 110/80-17 & 3.00-17 Dual-Terrain Grip Tyre",
    category: "Tyres & Tubes",
    brand: "Universal",
    compatibleModels: ["Pulsar 150", "Unicorn 150", "Shine 125", "Splendor Plus", "Glamour", "Apache RTR 160"],
    oemNumber: "APL-ACTGR4-1108017",
    price: 1950,
    mrp: 2320,
    rating: 4.7,
    reviewsCount: 168,
    stock: 36,
    badge: "All-Terrain Grippy",
    isGenuine: true,
    image: "images/products/sba-tyr-021.png",
    description: "Deep interlocking directional blocks deliver high traction on both wet village highways and gravel stretches around Konaseema.",
    specs: {
      "Size": "100/90-17 / 110/80-17",
      "Model": "Apollo Actigrip R4",
      "Type": "Tubeless"
    }
  },
  {
    id: "sba-tyr-022",
    name: "Apollo Alpha S1 140/60 R17 Sport-Touring Radial Tubeless Tyre",
    category: "Tyres & Tubes",
    brand: "Universal",
    compatibleModels: ["FZ-S V3", "FZ-S V4", "Gixxer 150", "Gixxer SF", "Yamaha R15 V3/V4", "Pulsar N160", "Xtreme 160R"],
    oemNumber: "APL-ALPS1-1406017",
    price: 3550,
    mrp: 4150,
    rating: 4.9,
    reviewsCount: 190,
    stock: 22,
    badge: "Alpha S1 Radial",
    isGenuine: true,
    image: "images/products/sba-tyr-022.jpg",
    description: "High-mileage Alpha S1 sport-touring radial engineered specifically for 150cc–250cc street motorcycles requiring crisp wet grip.",
    specs: {
      "Size": "140/60 R17",
      "Model": "Apollo Alpha S1",
      "Type": "Radial Tubeless Rear"
    }
  },
  {
    id: "sba-tyr-023",
    name: "TVS Eurogrip Remora 110/80-12 & 90/90-17 Urban Tubeless Tyre",
    category: "Tyres & Tubes",
    brand: "Universal",
    compatibleModels: ["Ntorq 125", "Jupiter 125", "Access 125", "Activa 125", "Burgman Street", "Apache RTR 160"],
    oemNumber: "TVSE-REM-1108012",
    price: 1450,
    mrp: 1720,
    rating: 4.8,
    reviewsCount: 235,
    stock: 42,
    badge: "Eurogrip Remora",
    isGenuine: true,
    image: "images/products/sba-tyr-023.jpg",
    description: "Signature stepped groove pattern by TVS Eurogrip offering exceptional wet-braking bite and smooth acoustic roll for 12-inch scooters.",
    specs: {
      "Size": "110/80-12 / 100/80-12",
      "Model": "Remora ATT 455",
      "Type": "Tubeless"
    }
  },
  {
    id: "sba-tyr-024",
    name: "TVS Eurogrip Bee Connect 120/70-12 Sporty Scooter Tubeless Tyre",
    category: "Tyres & Tubes",
    brand: "TVS",
    compatibleModels: ["Ntorq 125", "Jupiter 125", "Aerox 155", "Vespa SXL 125", "Aprilia SR 125", "Avenis 125"],
    oemNumber: "TVSE-BEE-1207012",
    price: 1620,
    mrp: 1920,
    rating: 4.8,
    reviewsCount: 162,
    stock: 36,
    badge: "Sporty 12\" Scooter",
    isGenuine: true,
    image: "images/products/sba-tyr-024.jpg",
    description: "High-flex polymer compound Bee Connect scooter tyre providing rapid turn-in agility and high-load pillion durability.",
    specs: {
      "Size": "120/70-12",
      "Model": "Bee Connect",
      "Type": "Tubeless Scooter"
    }
  },
  {
    id: "sba-tyr-025",
    name: "TVS Eurogrip Protorq Extreme 150/60 R17 Track & Highway Radial Tyre",
    category: "Tyres & Tubes",
    brand: "Universal",
    compatibleModels: ["Apache RR 310", "Apache RTR 310", "KTM Duke 390", "Dominar 400", "BMW G310RR", "Ninja 300"],
    oemNumber: "TVSE-PTQ-1506017",
    price: 4690,
    mrp: 5450,
    rating: 4.9,
    reviewsCount: 148,
    stock: 16,
    badge: "0° Steel Radial Flagship",
    isGenuine: true,
    image: "images/products/sba-tyr-025.jpg",
    description: "TVS Eurogrip Protorq Extreme zero-degree steel-belted radial tested at Madras Motor Race Track for top-tier lean stability.",
    specs: {
      "Size": "150/60 R17 / 140/70 R17",
      "Model": "Protorq Extreme HR",
      "Type": "Steel Radial Tubeless"
    }
  },
  {
    id: "sba-tyr-026",
    name: "TVS Eurogrip Durapro 80/100-18 & 2.75-18 Rough-Road Commuter Tyre",
    category: "Tyres & Tubes",
    brand: "Universal",
    compatibleModels: ["Splendor Plus", "HF Deluxe", "Radeon", "Star City Plus", "CT 100", "Shine 125", "Platina 110"],
    oemNumber: "TVSE-DPR-8010018",
    price: 1340,
    mrp: 1600,
    rating: 4.7,
    reviewsCount: 248,
    stock: 54,
    badge: "Extra Tread Depth",
    isGenuine: true,
    image: "images/products/sba-tyr-026.jpg",
    description: "Built for rugged rural & highway usage, Eurogrip Durapro packs heavy-duty tread blocks that resist punctures and irregular wear.",
    specs: {
      "Size": "80/100-18 / 3.00-17",
      "Model": "Durapro 2W",
      "Type": "Tubeless / Tube-Type"
    }
  },
  {
    id: "sba-tyr-027",
    name: "Michelin City Extra 100/80-12 & 90/90-12 Wet-Grip Scooter Tyre",
    category: "Tyres & Tubes",
    brand: "Universal",
    compatibleModels: ["Activa 125", "Jupiter 125", "Access 125", "Ntorq 125", "Vespa 125", "Chetak Electric", "Ather 450X"],
    oemNumber: "MCH-CTEX-1008012",
    price: 1950,
    mrp: 2350,
    rating: 4.9,
    reviewsCount: 194,
    stock: 32,
    badge: "Water Sipe Tech",
    isGenuine: true,
    image: "images/products/sba-tyr-027.jpg",
    description: "Michelin Water Sipe Technology cuts through standing rain films on city roads while delivering 10% longer tread mileage than City Pro.",
    specs: {
      "Size": "100/80-12 / 90/90-12",
      "Model": "Michelin City Extra",
      "Type": "Tubeless Scooter"
    }
  },
  {
    id: "sba-tyr-028",
    name: "Michelin Sirac Street 110/90-18 & 3.25-19 Classic Dual-Sport Tyre",
    category: "Tyres & Tubes",
    brand: "Royal Enfield",
    compatibleModels: ["Classic 350", "Bullet 350", "Thunderbird 350", "Xpulse 200", "FZ-S", "Pulsar 180", "Scrambler"],
    oemNumber: "MCH-SRC-1109018",
    price: 2990,
    mrp: 3520,
    rating: 4.9,
    reviewsCount: 242,
    stock: 22,
    badge: "Michelin Classic Block",
    isGenuine: true,
    image: "images/products/sba-tyr-028.jpg",
    description: "Iconic beveled-block Michelin Sirac Street tread built for heavy Royal Enfield cruisers and mixed highway-plus-gravel tours.",
    specs: {
      "Size": "110/90-18 / 3.50-19",
      "Model": "Michelin Sirac Street",
      "Type": "Tubeless"
    }
  },
  {
    id: "sba-tyr-029",
    name: "Ralco Speed Blaster 3.00-18 & 120/80-18 Heavy-Duty Bike Tyre",
    category: "Tyres & Tubes",
    brand: "Universal",
    compatibleModels: ["Pulsar 150", "Unicorn 150", "Shine 125", "Classic 350", "Bullet 350", "Xpulse 200"],
    oemNumber: "RLC-SBL-30018",
    price: 1650,
    mrp: 1950,
    rating: 4.7,
    reviewsCount: 205,
    stock: 38,
    badge: "Ralco Aggressive",
    isGenuine: true,
    image: "images/products/sba-tyr-029.jpg",
    description: "Precision nylon-casing Ralco Speed Blaster dual-purpose tyre praised for deep lugs, puncture resistance and confident off-road traction.",
    specs: {
      "Size": "3.00-18 / 120/80-18",
      "Model": "Ralco Speed Blaster",
      "Application": "Street + Off-Road"
    }
  },
  {
    id: "sba-tyr-030",
    name: "JK Tyre Blaze RYDR 100/90-17 & 90/100-10 Heavy-Grip Rear Tyre",
    category: "Tyres & Tubes",
    brand: "Universal",
    compatibleModels: ["Pulsar 150", "Apache RTR 160", "Unicorn 160", "Activa 6G", "Jupiter 110", "Glamour"],
    oemNumber: "JKT-BLZ-1009017",
    price: 1850,
    mrp: 2190,
    rating: 4.7,
    reviewsCount: 154,
    stock: 34,
    badge: "JK Total Control",
    isGenuine: true,
    image: "images/products/sba-tyr-030.jpg",
    description: "JK Tyre Blaze motorcycle & scooter range built with high-tensile polymer compounding for strong shoulder stability and long service life.",
    specs: {
      "Size": "100/90-17 / 3.00-18",
      "Model": "JK Blaze Series",
      "Type": "Tubeless / Tube-Type"
    }
  },
  {
    id: "sba-tyr-031",
    name: "Reise Moto TrailR 150/60-17 & 90/90-21 Adventure Enduro Tubeless Tyre",
    category: "Tyres & Tubes",
    brand: "Universal",
    compatibleModels: ["Himalayan 411", "Himalayan 450", "KTM 390 Adventure", "Xpulse 200 4V", "Yezdi Adventure", "BMW G310GS"],
    oemNumber: "REI-TRL-1506017",
    price: 3890,
    mrp: 4550,
    rating: 4.9,
    reviewsCount: 118,
    stock: 16,
    badge: "50-50 Enduro Dual Sport",
    isGenuine: true,
    image: "images/products/sba-tyr-031.png",
    description: "Co-developed with Mitas European compounds, Reise TrailR features massive self-cleaning lugs for Himalayan trails and wet highways.",
    specs: {
      "Size": "150/60-17 / 90/90-21",
      "Model": "Reise TrailR",
      "Type": "50-50 Adventure Tubeless"
    }
  },
  {
    id: "sba-tyr-032",
    name: "Pirelli Angel CT / City 120/70 R17 Sport-Touring Bias-Ply Tyre",
    category: "Tyres & Tubes",
    brand: "Universal",
    compatibleModels: ["KTM Duke 250", "KTM Duke 390", "Yamaha R15 V4", "Ninja 300", "Apache RR 310", "CB300R"],
    oemNumber: "PIR-ANGCT-1207017",
    price: 4290,
    mrp: 4990,
    rating: 4.9,
    reviewsCount: 132,
    stock: 14,
    badge: "Pirelli Italian Tech",
    isGenuine: true,
    image: "images/products/sba-tyr-032.jpg",
    description: "Derived from the iconic Pirelli Angel GT, the Angel CT delivers progressive corner feedback, reinforced casing wear and high wet safety.",
    specs: {
      "Size": "120/70 R17 / 140/70-17",
      "Model": "Pirelli Angel City (CT)",
      "Type": "Tubeless Sports Touring"
    }
  },
  // ==========================================
  // FRONT VISORS & WINDSCREENS (All Major 2-Wheelers)
  // ==========================================
  {
    id: "sba-acc-006",
    name: "Hero Splendor Plus OEM Matte Black Headlight Visor",
    brand: "Hero",
    category: "Accessories",
    partNumber: "HMC-VIS-SPLP",
    compatibleModels: ["Splendor Plus", "Splendor Pro", "HF Deluxe", "CD Deluxe"],
    price: 420,
    mrp: 580,
    stock: 34,
    badge: "Hero Body Fit",
    isGenuine: true,
    image: "images/products/sba-acc-006.jpg",
    description: "Factory-spec matte black ABS headlight visor cowl with precision side-mounting grommet slots and silver graphic stripes for Hero Splendor series.",
    specs: {
      "Type": "Front Headlight Visor",
      "Material": "Virgin High-Impact ABS",
      "Finish": "Matte Black"
    }
  },
  {
    id: "sba-acc-007",
    name: "Hero HF Deluxe / Splendor Glossy Black Front Visor with Silver Graphics",
    brand: "Hero",
    category: "Accessories",
    partNumber: "HMC-VIS-HFDX",
    compatibleModels: ["Splendor Plus", "Splendor Plus XTEC", "HF Deluxe", "Passion Pro"],
    price: 490,
    mrp: 650,
    stock: 28,
    badge: "OEM Paint Finish",
    isGenuine: true,
    image: "images/products/sba-acc-007.jpg",
    description: "PU-clear-coated glossy black front headlight mask with factory silver side decals and heavy-duty mounting bosses for Hero commuters.",
    specs: {
      "Type": "Front Headlight Visor",
      "Material": "UV-Coated ABS Plastic",
      "Finish": "Glossy Black + Silver"
    }
  },
  {
    id: "sba-acc-008",
    name: "Honda CB Shine 125 / SP 125 Headlight Cowl Visor (Black-Red)",
    brand: "Honda",
    category: "Accessories",
    partNumber: "HON-VIS-SHN125",
    compatibleModels: ["CB Shine 125", "Shine BS6", "SP 125", "CB Unicorn 150"],
    price: 680,
    mrp: 890,
    stock: 24,
    badge: "Exact Cowl Fit",
    isGenuine: true,
    image: "images/products/sba-acc-008.jpg",
    description: "Aerodynamic front headlight mask visor with metallic black-and-red racing graphics and integrated lower wind deflector for Honda Shine commuters.",
    specs: {
      "Type": "Front Headlight Visor",
      "Material": "ABS Injection Molded",
      "Finish": "Black & Red Decals"
    }
  },
  {
    id: "sba-acc-009",
    name: "Honda Activa 6G / 125 BS6 Matte Black Handlebar Headlight Visor",
    brand: "Honda",
    category: "Accessories",
    partNumber: "HON-VIS-ACT6G",
    compatibleModels: ["Activa 6G", "Activa 125 BS6", "Activa 5G", "Grazia"],
    price: 380,
    mrp: 520,
    stock: 40,
    badge: "Activa Top Seller",
    isGenuine: true,
    image: "images/products/sba-acc-009.jpg",
    description: "Precision-molded scooter upper handlebar headlight cowl with original snap-lock clips for crack-free replacement on Honda Activa 6G & 125.",
    specs: {
      "Type": "Scooter Headlight Visor",
      "Material": "ABS Polymer",
      "Finish": "Matte Black"
    }
  },
  {
    id: "sba-acc-010",
    name: "Bajaj Pulsar 150 / 180 / 220F Headlight Fairing Mask & Visor Kit",
    brand: "Bajaj",
    category: "Accessories",
    partNumber: "BAJ-VIS-P150",
    compatibleModels: ["Pulsar 150", "Pulsar 180", "Pulsar 125 Neon", "Pulsar 220F"],
    price: 850,
    mrp: 1150,
    stock: 22,
    badge: "Complete Mask + Glass",
    isGenuine: true,
    image: "images/products/sba-acc-010.jpg",
    description: "Full Pulsar wolf-eyed front cowl housing pre-fitted with smoked windscreen visor for fast bolt-on restoration.",
    specs: {
      "Type": "Fairing Mask + Visor",
      "Material": "ABS Cowl + Polycarbonate",
      "Finish": "Glossy Black"
    }
  },
  {
    id: "sba-acc-011",
    name: "Bajaj Pulsar 150 / 180 Unbreakable Smoked Bubble Windscreen Visor",
    brand: "Bajaj",
    category: "Accessories",
    partNumber: "BAJ-VIS-P150B",
    compatibleModels: ["Pulsar 150", "Pulsar 180", "Pulsar 200 DTSi", "Avenger"],
    price: 320,
    mrp: 450,
    stock: 36,
    badge: "Shatterproof Glass",
    isGenuine: false,
    image: "images/products/sba-acc-011.jpg",
    description: "Tinted dark-smoke upper bubble windshield screen with pre-drilled OEM screw holes for Pulsar 150/180 wolf cowls.",
    specs: {
      "Type": "Bubble Windscreen Visor",
      "Material": "Unbreakable Acrylic",
      "Finish": "Dark Smoke"
    }
  },
  {
    id: "sba-acc-012",
    name: "Bajaj Pulsar NS200 / NS160 Front Upper ABS Visor Fairing",
    brand: "Bajaj",
    category: "Accessories",
    partNumber: "BAJ-VIS-NS200",
    compatibleModels: ["Pulsar NS200", "Pulsar NS160", "Pulsar NS125", "Pulsar AS200"],
    price: 495,
    mrp: 680,
    stock: 25,
    badge: "Naked Sport Spec",
    isGenuine: true,
    image: "images/products/sba-acc-012.jpg",
    description: "Stealth matte-black upper speedometer cowl visor designed to match factory Bajaj Pulsar NS160 and NS200 streetfighter contours.",
    specs: {
      "Type": "Front Upper Visor",
      "Material": "OEM-Grade ABS",
      "Finish": "Stealth Matte Black"
    }
  },
  {
    id: "sba-acc-013",
    name: "TVS Apache RTR 160 / 180 / 200 4V Front Windscreen Visor",
    brand: "TVS",
    category: "Accessories",
    partNumber: "TVS-VIS-RTR160",
    compatibleModels: ["Apache RTR 160", "Apache RTR 160 4V", "Apache RTR 180", "Apache RTR 200 4V"],
    price: 360,
    mrp: 490,
    stock: 30,
    badge: "RTR Racing Trim",
    isGenuine: true,
    image: "images/products/sba-acc-013.jpg",
    description: "Sporty matte-black front flyscreen visor above the meter console reducing chest windblast on TVS Apache RTR series.",
    specs: {
      "Type": "Meter Windscreen Visor",
      "Material": "Reinforced ABS",
      "Finish": "Matte Black"
    }
  },
  {
    id: "sba-acc-014",
    name: "Yamaha R15 V3 / V4 / MT-15 Double-Bubble Racing Windscreen",
    brand: "Yamaha",
    category: "Accessories",
    partNumber: "YAM-VIS-R15V3",
    compatibleModels: ["R15 V3", "R15 V4", "R15S", "Suzuki Gixxer SF"],
    price: 690,
    mrp: 950,
    stock: 20,
    badge: "Aero Double-Bubble",
    isGenuine: false,
    image: "images/products/sba-acc-014.jpg",
    description: "Track-inspired double-bubble smoked racing windscreen engineered for sleek helmet-tuck airflow protection on Yamaha R15 V3 & V4.",
    specs: {
      "Type": "Racing Windscreen",
      "Material": "3mm Optical Polycarbonate",
      "Finish": "Deep Gloss Smoke"
    }
  },
  {
    id: "sba-acc-015",
    name: "Royal Enfield Himalayan 411 / 450 Genuine Clear Touring Windscreen",
    brand: "Royal Enfield",
    category: "Accessories",
    partNumber: "RE-VIS-HIM450",
    compatibleModels: ["Himalayan 411", "Himalayan 450", "Scram 411"],
    price: 1850,
    mrp: 2250,
    stock: 15,
    badge: "RE Genuine GMA",
    isGenuine: true,
    image: "images/products/sba-acc-015.jpg",
    description: "Tall highway adventure touring windscreen in crystal-clear hard-coated polycarbonate engineered for fatigue-free long rides.",
    specs: {
      "Type": "ADV Touring Windscreen",
      "Material": "Hard-Coated Polycarbonate",
      "Finish": "Crystal Clear"
    }
  },
  {
    id: "sba-acc-016",
    name: "Royal Enfield Classic 350 / Interceptor / Hunter 350 Smoked Tall Windshield",
    brand: "Royal Enfield",
    category: "Accessories",
    partNumber: "RE-VIS-INT650",
    compatibleModels: ["Classic 350", "Meteor 350", "Hunter 350", "Interceptor 650", "Jawa 42"],
    price: 1950,
    mrp: 2490,
    stock: 14,
    badge: "Cruiser Touring V2",
    isGenuine: false,
    image: "images/products/sba-acc-016.webp",
    description: "Heavy-duty V2 tall smoked touring windshield with matte-black cowl mount that bolts directly onto round headlight brackets.",
    specs: {
      "Type": "Round-Headlight Windshield",
      "Material": "4mm Acrylic + Steel Brackets",
      "Finish": "Light Smoke + Matte Base"
    }
  },
  {
    id: "sba-acc-017",
    name: "KTM Duke 200 / 250 / 390 Smoked Touring Windscreen Shield",
    brand: "KTM",
    category: "Accessories",
    partNumber: "KTM-VIS-D390",
    compatibleModels: ["Duke 200", "Duke 250", "Duke 390", "Duke 125"],
    price: 1290,
    mrp: 1690,
    stock: 16,
    badge: "KTM Streetfighter",
    isGenuine: false,
    image: "images/products/sba-acc-017.jpg",
    description: "Angular smoked polycarbonate touring visor with vibration-free fork stay mounting tailored for KTM Duke LED and halogen headlights.",
    specs: {
      "Type": "Naked Touring Visor",
      "Material": "Smoked Acrylic + Stay Kit",
      "Finish": "Smoked Black"
    }
  },
  // ==========================================
  // FRONT FENDERS & MUDGUARDS (All Brands & Models)
  // ==========================================
  {
    id: "sba-acc-018",
    name: "Hero Splendor Plus / HF Deluxe BS6 Glossy Black Front Mudguard",
    brand: "Hero",
    category: "Accessories",
    partNumber: "HMC-FMG-SPL6",
    compatibleModels: ["Splendor Plus", "Splendor Plus XTEC", "HF Deluxe", "Passion Plus"],
    price: 440,
    mrp: 590,
    stock: 32,
    badge: "Hero OEM Spec",
    isGenuine: true,
    image: "images/products/sba-acc-018.jpg",
    description: "High-gloss UV-stabilized ABS front wheel mudguard with reinforced fork mounting bridge for BS4 & BS6 Hero Splendor models.",
    specs: {
      "Type": "Front Fender / Mudguard",
      "Material": "High-Impact ABS",
      "Finish": "Factory Gloss Black"
    }
  },
  {
    id: "sba-acc-019",
    name: "Honda CB Shine 125 / SP 125 BS6 Metallic Front Fender",
    brand: "Honda",
    category: "Accessories",
    partNumber: "HON-FMG-SHN6",
    compatibleModels: ["CB Shine 125", "Shine BS6", "SP 125", "CB Unicorn 160"],
    price: 590,
    mrp: 780,
    stock: 26,
    badge: "Metallic Paint Match",
    isGenuine: true,
    image: "images/products/sba-acc-019.jpg",
    description: "Factory-contoured front mudguard with telescopic fork mounting recesses and dual-tone black mud extension for Honda Shine BS6 & SP 125.",
    specs: {
      "Type": "Front Fender / Mudguard",
      "Material": "Virgin ABS Polymer",
      "Finish": "Metallic Blue / Black"
    }
  },
  {
    id: "sba-acc-020",
    name: "Honda Activa 6G / 5G Red Front Nose Mudguard Fender",
    brand: "Honda",
    category: "Accessories",
    partNumber: "HON-FMG-ACT6",
    compatibleModels: ["Activa 6G", "Activa 5G", "Activa 125 BS6", "Dio 110"],
    price: 620,
    mrp: 820,
    stock: 25,
    badge: "Activa Exact Match",
    isGenuine: true,
    image: "images/products/sba-acc-020.jpg",
    description: "Pearl Rebel Red glossy front mudguard designed with factory lower fork alignment lugs for Honda Activa 5G/6G scooters.",
    specs: {
      "Type": "Scooter Front Mudguard",
      "Material": "Heavy ABS",
      "Finish": "Pearl Metallic Red"
    }
  },
  {
    id: "sba-acc-021",
    name: "Bajaj Pulsar 150 / 125 DTS-i Dual-Tone Black Front Mudguard",
    brand: "Bajaj",
    category: "Accessories",
    partNumber: "BAJ-FMG-P150",
    compatibleModels: ["Pulsar 150", "Pulsar 125", "Pulsar 180", "Platina 110"],
    price: 650,
    mrp: 860,
    stock: 30,
    badge: "Pulsar DTS-i Spec",
    isGenuine: true,
    image: "images/products/sba-acc-021.jpg",
    description: "Two-piece sculpted front fender featuring matte-black nose tip and gloss-black centre arch with inner steel stiffener fitment.",
    specs: {
      "Type": "Front Mudguard",
      "Material": "ABS + Matte Texture",
      "Finish": "Dual-Tone Black"
    }
  },
  {
    id: "sba-acc-022",
    name: "Bajaj Pulsar NS200 / NS160 Aero Dual-Tone Front Fender",
    brand: "Bajaj",
    category: "Accessories",
    partNumber: "BAJ-FMG-NS200",
    compatibleModels: ["Pulsar NS200", "Pulsar NS160", "Pulsar NS125", "Dominar 250"],
    price: 820,
    mrp: 1090,
    stock: 21,
    badge: "Fork-Protector Design",
    isGenuine: true,
    image: "images/products/sba-acc-022.jpg",
    description: "Aggressive Pulsar NS series front fender with integrated lower fork-tube leg guards and red accent graphic trim.",
    specs: {
      "Type": "Aero Front Fender",
      "Material": "High-Grade ABS",
      "Finish": "Charcoal Grey / Red Accent"
    }
  },
  {
    id: "sba-acc-023",
    name: "TVS Apache RTR 160 / 180 / 200 Pearl White Racing Front Mudguard",
    brand: "TVS",
    category: "Accessories",
    partNumber: "TVS-FMG-RTR",
    compatibleModels: ["Apache RTR 160", "Apache RTR 160 4V", "Apache RTR 180", "Apache RTR 200 4V"],
    price: 640,
    mrp: 850,
    stock: 24,
    badge: "TVS Racing Stripes",
    isGenuine: true,
    image: "images/products/sba-acc-023.jpg",
    description: "Aero-sharp front mudguard finished in pearl white with TVS Racing red & black central stripe graphics for Apache RTR bikes.",
    specs: {
      "Type": "Front Racing Fender",
      "Material": "Flexible ABS",
      "Finish": "Pearl White + Red Decal"
    }
  },
  {
    id: "sba-acc-024",
    name: "TVS Jupiter 110 / Ntorq 125 Matte Black Front Nose Apron Fender",
    brand: "TVS",
    category: "Accessories",
    partNumber: "TVS-FMG-JUP",
    compatibleModels: ["Jupiter", "Jupiter 125", "Ntorq 125", "Access 125"],
    price: 790,
    mrp: 1050,
    stock: 19,
    badge: "Scooter Front Shield",
    isGenuine: true,
    image: "images/products/sba-acc-024.jpg",
    description: "Factory-sculpted front body nose shield and fender cover with number-plate bolt bosses for TVS Jupiter scooters.",
    specs: {
      "Type": "Scooter Front Apron/Fender",
      "Material": "ABS Polymer",
      "Finish": "Glossy / Piano Black"
    }
  },
  {
    id: "sba-acc-025",
    name: "Hero Passion / Glamour / Splendor Heavy-Duty Black Steel Front Mudguard",
    brand: "Hero",
    category: "Accessories",
    partNumber: "HMC-FMG-STL",
    compatibleModels: ["Splendor Pro", "Passion Pro", "Glamour 125", "Super Splendor"],
    price: 520,
    mrp: 690,
    stock: 26,
    badge: "Pressed Steel Body",
    isGenuine: true,
    image: "images/products/sba-acc-025.jpg",
    description: "Heavy-gauge cold-rolled steel front mudguard oven-baked in glossy black paint for rural and commercial commuter durability.",
    specs: {
      "Type": "Steel Front Mudguard",
      "Material": "Heavy-Gauge Pressed Steel",
      "Finish": "Oven-Baked Gloss Black"
    }
  },
  {
    id: "sba-acc-026",
    name: "KTM Duke / RC 125-390 & Yamaha MT-15 Front USD Fork Fender",
    brand: "KTM",
    category: "Accessories",
    partNumber: "KTM-FMG-DUKE",
    compatibleModels: ["Duke 200", "Duke 390", "RC 200", "Yamaha MT-15", "Suzuki Gixxer"],
    price: 740,
    mrp: 980,
    stock: 18,
    badge: "USD Fork Fitment",
    isGenuine: false,
    image: "images/products/sba-acc-026.jpg",
    description: "Compact wrap-around front mudguard shielding inverted USD fork seals from stone chips and monsoon road spray.",
    specs: {
      "Type": "Sport Front Fender",
      "Material": "PP / ABS Blend",
      "Finish": "Textured Matte Finish"
    }
  },
  {
    id: "sba-acc-027",
    name: "Royal Enfield Classic 350 / Hunter Genuine Steel Front Mudguard (RAG00136)",
    brand: "Royal Enfield",
    category: "Accessories",
    partNumber: "RAG00136-FMG",
    compatibleModels: ["Classic 350", "Bullet 350", "Electra 350", "Hunter 350", "Meteor 350"],
    price: 1950,
    mrp: 2250,
    stock: 12,
    badge: "RE Genuine Steel",
    isGenuine: true,
    image: "images/products/sba-acc-027.jpg",
    description: "Original Royal Enfield metallic black pressed-steel front mudguard assembly with factory riveted stay brackets.",
    specs: {
      "Type": "Genuine Front Fender Assembly",
      "Material": "Heavy Pressed Steel",
      "Finish": "Metallic Gloss Black"
    }
  },
  // ==========================================
  // BACK / REAR FENDERS, MUDGUARDS & TYRE HUGGERS
  // ==========================================
  {
    id: "sba-acc-028",
    name: "Hero Splendor / HF Deluxe Rear Mudflap Fender with Red Reflector",
    brand: "Hero",
    category: "Accessories",
    partNumber: "HMC-RMG-SPL",
    compatibleModels: ["Splendor Plus", "HF Deluxe", "Passion Pro", "Platina 100"],
    price: 220,
    mrp: 320,
    stock: 48,
    badge: "With Rear Reflector",
    isGenuine: true,
    image: "images/products/sba-acc-028.jpg",
    description: "Flexible rear lower mudflap extension with integrated red prismatic safety reflector and stainless bolt slot for Hero commuters.",
    specs: {
      "Type": "Rear Mudflap Fender",
      "Material": "Unbreakable PP Polymer",
      "Feature": "Built-in Red Reflector"
    }
  },
  {
    id: "sba-acc-029",
    name: "Yamaha R15 V3 / V4 / MT-15 & FZ Rear Tyre Hugger Fender",
    brand: "Yamaha",
    category: "Accessories",
    partNumber: "YAM-RMG-R15",
    compatibleModels: ["R15 V3", "R15 V4", "R15M", "MT-15", "FZ-S V3"],
    price: 590,
    mrp: 820,
    stock: 25,
    badge: "R15 / MT-15 Exact Fit",
    isGenuine: false,
    image: "images/products/sba-acc-029.jpg",
    description: "Dual-side swingarm-mounted rear wheel hugger keeping mud spray off pillion seats and taillights on Yamaha performance bikes.",
    specs: {
      "Type": "Rear Tyre Hugger",
      "Material": "Heavy ABS + Steel Stays",
      "Finish": "Carbon Texture Black"
    }
  },
  {
    id: "sba-acc-030",
    name: "Bajaj Pulsar / Apache / Gixxer Universal Dual-Clamp Rear Tyre Hugger",
    brand: "Universal",
    category: "Accessories",
    partNumber: "UNI-RMG-HUG",
    compatibleModels: ["Pulsar NS200", "Apache RTR 160 4V", "Yamaha FZ-S", "Suzuki Gixxer 155", "Raider 125"],
    price: 560,
    mrp: 790,
    stock: 30,
    badge: "Universal Dual-Arm",
    isGenuine: false,
    image: "images/products/sba-acc-030.jpg",
    description: "Adjustable heavy-gauge powder-coated steel dual brackets included; blocks rear-wheel water spray cleanly on 130–160mm tyres.",
    specs: {
      "Type": "Rear Mudguard Hugger",
      "Material": "PP Guard + Metal Clamps",
      "Tyre Fitment": "17-inch Rear Wheels"
    }
  },
  {
    id: "sba-acc-031",
    name: "KTM Duke 200 / 250 / 390 & Husqvarna Metal-Stay Rear Mudguard Hugger",
    brand: "KTM",
    category: "Accessories",
    partNumber: "KTM-RMG-GEN3",
    compatibleModels: ["Duke 200", "Duke 250", "Duke 390", "Dominar 400"],
    price: 950,
    mrp: 1250,
    stock: 16,
    badge: "Heavy Steel Hoop",
    isGenuine: false,
    image: "images/products/sba-acc-031.jpg",
    description: "Tubular steel-hoop reinforced rear tyre hugger shielding monoshock and rider back on KTM Duke and Dominar motorcycles.",
    specs: {
      "Type": "Reinforced Rear Hugger",
      "Material": "Tubular Steel + PP Shield",
      "Finish": "Matte Texture Black"
    }
  },
  {
    id: "sba-acc-032",
    name: "Hero Xpulse 200 / 210 & Adv Bikes Heavy-Duty Rear Wheel Hugger",
    brand: "Hero",
    category: "Accessories",
    partNumber: "HMC-RMG-XPLS",
    compatibleModels: ["Xpulse 200", "Xpulse 200 4V", "Himalayan 411", "Yezdi Adventure"],
    price: 890,
    mrp: 1190,
    stock: 15,
    badge: "ADV Off-Road Tough",
    isGenuine: false,
    image: "images/products/sba-acc-032.jpg",
    description: "High-clearance adventure rear wheel mudguard hugging knobby 17/18-inch dual-sport tyres without mud clogging.",
    specs: {
      "Type": "ADV Rear Wheel Hugger",
      "Material": "Impact-Resistant Polymer",
      "Finish": "Matte Off-Road Black"
    }
  },
  {
    id: "sba-acc-033",
    name: "Royal Enfield Classic 350 Reborn Rear Rubber Mud Flap with Silencer Cut",
    brand: "Royal Enfield",
    category: "Accessories",
    partNumber: "RE-RMG-REBORN",
    compatibleModels: ["Classic 350", "Meteor 350", "Bullet 350", "Jawa 42"],
    price: 280,
    mrp: 390,
    stock: 36,
    badge: "Silencer Exhaust Hole",
    isGenuine: false,
    image: "images/products/sba-acc-033.jpg",
    description: "Thick vulcanized rear mudguard rubber flap with stainless grommet silencer clearance ring and studded edge trim.",
    specs: {
      "Type": "Rear Mud Flap",
      "Material": "Heavy Vulcanized Rubber",
      "Feature": "Chrome Silencer Ring"
    }
  },
  {
    id: "sba-acc-034",
    name: "Royal Enfield Guerrilla 450 / Himalayan 450 Rear Mudguard Extender",
    brand: "Royal Enfield",
    category: "Accessories",
    partNumber: "KXA00494-RMG",
    compatibleModels: ["Himalayan 450", "Guerrilla 450", "Scram 411"],
    price: 850,
    mrp: 1050,
    stock: 14,
    badge: "RE Genuine KXA00494",
    isGenuine: true,
    image: "images/products/sba-acc-034.jpg",
    description: "Genuine GMA glass-fibre reinforced nylon rear mudguard extender with built-in rear reflector and stainless mounting screws.",
    specs: {
      "Type": "OEM Rear Fender Extender",
      "Material": "Glass-Fibre Reinforced Nylon",
      "Feature": "Circular Reflector"
    }
  },
  {
    id: "sba-acc-035",
    name: "Honda CB300R / Hornet 2.0 / R15 Sport Tail-Tidy Rear Fender Bracket",
    brand: "Honda",
    category: "Accessories",
    partNumber: "HON-RMG-TT300",
    compatibleModels: ["Hornet 2.0", "CB300R", "CB200X", "R15 V4", "Suzuki Gixxer 250"],
    price: 1190,
    mrp: 1550,
    stock: 14,
    badge: "Laser-Cut Steel",
    isGenuine: false,
    image: "images/products/sba-acc-035.jpg",
    description: "Rust-proof CNC powder-coated rear fender eliminator bracket supporting OEM indicators and LED number plate light.",
    specs: {
      "Type": "Rear Tail-Tidy Fender",
      "Material": "2.5mm MS Powder-Coated",
      "Finish": "Satin Black"
    }
  },
  {
    id: "sba-acc-036",
    name: "Honda Activa 5G / 6G / Dio Gloss Black Outer Body Fender Guard",
    brand: "Honda",
    category: "Accessories",
    partNumber: "HON-RMG-ACTB",
    compatibleModels: ["Activa 5G", "Activa 6G", "Activa 125", "Dio 110"],
    price: 580,
    mrp: 760,
    stock: 24,
    badge: "Scooter OEM Body",
    isGenuine: true,
    image: "images/products/sba-acc-036.jpg",
    description: "Factory gloss-black outer wheel fender shell designed with exact bolt bosses for Honda Activa 5G, 6G and 125 scooters.",
    specs: {
      "Type": "Scooter Wheel Fender",
      "Material": "PU Painted ABS",
      "Finish": "Glossy Pearl Black"
    }
  },
  {
    id: "sba-acc-037",
    name: "Hero Genuine Xtreme 160R / Glamour Rear Tyre Hugger Kit (K80805ABZA)",
    brand: "Hero",
    category: "Accessories",
    partNumber: "K80805ABZA000S",
    compatibleModels: ["Xtreme 160R", "Xtreme 160R 4V", "Glamour XTEC", "SP 125"],
    price: 435,
    mrp: 495,
    stock: 22,
    badge: "Hero Genuine Box",
    isGenuine: true,
    image: "images/products/sba-acc-037.jpg",
    description: "Complete Hero MotoCorp Genuine Parts rear hugger fender assembly supplied with LH/RH steel stay brackets and flange bolts.",
    specs: {
      "Type": "OEM Rear Tyre Hugger Kit",
      "Includes": "Hugger + 3 Metal Stays + Bolts",
      "Finish": "Embossed Matte Black"
    }
  },
  // ==========================================
  // ALL MODELS BIKE & SCOOTER INDICATORS / BLINKERS
  // ==========================================
  {
    id: "sba-ele-030",
    name: "Hero / Bajaj Universal Flexible Amber 3-LED Stalk Indicator (Set of 4)",
    brand: "Universal",
    category: "Electricals",
    partNumber: "UNI-IND-3LED4",
    compatibleModels: ["Splendor Plus", "Pulsar 150", "Passion Pro", "CB Shine 125", "Discover 125"],
    price: 340,
    mrp: 480,
    stock: 45,
    badge: "Bendable Rubber Neck",
    isGenuine: false,
    image: "images/products/sba-ele-030.jpg",
    description: "Complete set of 4 waterproof amber 3-LED turn signal indicators with shock-absorbing flexible rubber stalks to prevent snap breakage.",
    specs: {
      "Voltage": "12V DC (3 High-Bright LEDs)",
      "Pack Size": "Set of 4 (Front + Rear)",
      "Body": "Flexible Rubber Stalk"
    }
  },
  {
    id: "sba-ele-031",
    name: "Hero Passion Pro / Glamour / Super Splendor OEM Clear-Lens Indicator Pair",
    brand: "Hero",
    category: "Electricals",
    partNumber: "HMC-IND-PAS",
    compatibleModels: ["Passion Pro", "Glamour 125", "Super Splendor", "HF Deluxe"],
    price: 260,
    mrp: 360,
    stock: 40,
    badge: "OE Plug Coupler",
    isGenuine: true,
    image: "images/products/sba-ele-031.jpg",
    description: "Crystal clear outer lens with factory amber bulb and OEM 2-pin wiring coupler for direct replacement on Hero commuter bikes.",
    specs: {
      "Voltage": "12V 10W Amber Bulb",
      "Pack Size": "Pair (Left + Right)",
      "Connector": "Hero OE 2-Pin Plug"
    }
  },
  {
    id: "sba-ele-032",
    name: "Hero Splendor Plus / Pro OE Clear-Body Bulb Indicator Assembly (Set of 4)",
    brand: "Hero",
    category: "Electricals",
    partNumber: "HMC-IND-SPL4",
    compatibleModels: ["Splendor Plus", "Splendor Pro", "Splendor Plus XTEC", "CD Deluxe"],
    price: 460,
    mrp: 620,
    stock: 36,
    badge: "All-4 Complete Kit",
    isGenuine: true,
    image: "images/products/sba-ele-032.jpg",
    description: "Full 4-piece Hero Splendor factory rectangular turn signal lamp set with amber reflector domes and weather-sealed wire boots.",
    specs: {
      "Voltage": "12V Halogen + Wiring",
      "Pack Size": "Complete Set of 4",
      "Fitment": "Hero Splendor Series"
    }
  },
  {
    id: "sba-ele-033",
    name: "Bajaj Pulsar 150 / 180 / 220F Flexible 3-LED Amber Turn Signal (Pair)",
    brand: "Bajaj",
    category: "Electricals",
    partNumber: "BAJ-IND-P150",
    compatibleModels: ["Pulsar 150", "Pulsar 180", "Pulsar 125", "Pulsar 220F"],
    price: 240,
    mrp: 340,
    stock: 42,
    badge: "Pulsar Direct Bolt",
    isGenuine: true,
    image: "images/products/sba-ele-033.jpg",
    description: "Factory-style pointed spear amber LED blinkers with threaded 10mm locknuts for Bajaj Pulsar 125, 150, 180 & 220F.",
    specs: {
      "Voltage": "12V Low-Draw LED",
      "Pack Size": "Pair (2 Pieces)",
      "Mount": "10mm Threaded Bolt"
    }
  },
  {
    id: "sba-ele-034",
    name: "Bajaj Pulsar NS200 / RS200 / Dominar Smoked Bar LED Indicator (Set of 4)",
    brand: "Bajaj",
    category: "Electricals",
    partNumber: "BAJ-IND-NS4",
    compatibleModels: ["Pulsar NS200", "Pulsar NS160", "Pulsar RS200", "Dominar 400"],
    price: 580,
    mrp: 790,
    stock: 26,
    badge: "NS / RS Sleek Blade",
    isGenuine: false,
    image: "images/products/sba-ele-034.jpg",
    description: "Slim smoked lens linear LED indicator set matching the sharp BS6 Pulsar NS200, RS200 and Dominar 400 turn signal styling.",
    specs: {
      "Voltage": "12V SMD Strip LED",
      "Pack Size": "Set of 4",
      "Finish": "Smoked Lens / Matte Stalk"
    }
  },
  {
    id: "sba-ele-035",
    name: "TVS Apache RTR 160 / 180 / 200 & Raider OEM Clear Indicator (Set of 4)",
    brand: "TVS",
    category: "Electricals",
    partNumber: "TVS-IND-RTR4",
    compatibleModels: ["Apache RTR 160", "Apache RTR 180", "Apache RTR 200 4V", "Raider 125"],
    price: 520,
    mrp: 690,
    stock: 30,
    badge: "Apache Factory Match",
    isGenuine: true,
    image: "images/products/sba-ele-035.jpg",
    description: "Original-shape TVS Apache multi-reflector clear indicator housings with high-intensity amber bulbs and long lead harnesses.",
    specs: {
      "Voltage": "12V 10W Bulb Included",
      "Pack Size": "Set of 4 (Front & Rear)",
      "Fitment": "All Apache RTR Models"
    }
  },
  {
    id: "sba-ele-036",
    name: "KTM Duke 125 / 200 / 250 / 390 High-Bright Amber LED Blinkers (Set of 4)",
    brand: "KTM",
    category: "Electricals",
    partNumber: "KTM-IND-LED4",
    compatibleModels: ["Duke 125", "Duke 200", "Duke 250", "Duke 390", "RC 200"],
    price: 640,
    mrp: 890,
    stock: 28,
    badge: "IP67 Waterproof",
    isGenuine: false,
    image: "images/products/sba-ele-036.jpg",
    description: "Ultra-bright SMD LED clear-lens indicators with flexible ribbed neck and rust-free steel nuts built for KTM Duke & RC series.",
    specs: {
      "Voltage": "12V High-Output LED",
      "Pack Size": "Set of 4",
      "Ingress": "Waterproof All-Weather"
    }
  },
  {
    id: "sba-ele-037",
    name: "Yamaha R15 V3 / V4 / MT-15 & Suzuki Gixxer Flush-Mount Mini LED Indicators",
    brand: "Yamaha",
    category: "Electricals",
    partNumber: "YAM-IND-FLUSH",
    compatibleModels: ["R15 V3", "R15 V4", "MT-15", "Suzuki Gixxer SF", "Pulsar RS200"],
    price: 390,
    mrp: 540,
    stock: 24,
    badge: "Fairing Flush Fit",
    isGenuine: false,
    image: "images/products/sba-ele-037.jpg",
    description: "Low-profile smoked flush-mount mini dot LED fairing blinkers that eliminate protruding stalks on faired sports bikes.",
    specs: {
      "Voltage": "12V Amber LED Matrix",
      "Pack Size": "Pair (Fairing Flush)",
      "Finish": "Smoked Sport Lens"
    }
  },
  {
    id: "sba-ele-038",
    name: "Royal Enfield Classic 350 / Interceptor Genuine Silver Chrome LED Indicators",
    brand: "Royal Enfield",
    category: "Electricals",
    partNumber: "KXA00078-IND",
    compatibleModels: ["Classic 350", "Meteor 350", "Bullet 350", "Interceptor 650", "Continental GT 650"],
    price: 3850,
    mrp: 4800,
    stock: 10,
    badge: "RE Genuine KXA00078",
    isGenuine: true,
    image: "images/products/sba-ele-038.jpg",
    description: "Royal Enfield Genuine GMA Machined Silver Bullet LED Indicator Set of 4 complete with heavy-duty black rubber stay mounts.",
    specs: {
      "Voltage": "12V Genuine RE LED",
      "Pack Size": "Full Set of 4 + Mounts",
      "Finish": "Machined Silver Chrome"
    }
  },
  {
    id: "sba-ele-039",
    name: "Royal Enfield Classic / Bullet / Himalayan Matte Black LED Indicators (KXA00079)",
    brand: "Royal Enfield",
    category: "Electricals",
    partNumber: "KXA00079-IND",
    compatibleModels: ["Classic 350", "Hunter 350", "Himalayan 411", "Bullet 350", "Meteor 350"],
    price: 3850,
    mrp: 4800,
    stock: 11,
    badge: "RE Genuine KXA00079",
    isGenuine: true,
    image: "images/products/sba-ele-039.jpg",
    description: "Factory Royal Enfield blackout anodized LED turn signal kit with clear optics and OE anti-vibration clamp mounts.",
    specs: {
      "Voltage": "12V Genuine RE LED",
      "Pack Size": "Full Set of 4 + Mounts",
      "Finish": "Stealth Matte Black"
    }
  },
  {
    id: "sba-ele-040",
    name: "Royal Enfield / Jawa 42 / Yezdi Mini CNC Metal Bullet Turn Signals (Pair)",
    brand: "Royal Enfield",
    category: "Electricals",
    partNumber: "RE-IND-MINIB",
    compatibleModels: ["Classic 350", "Jawa 42", "Yezdi Roadster", "Bullet 350", "Ronin 225"],
    price: 440,
    mrp: 590,
    stock: 22,
    badge: "Retro Metal Housing",
    isGenuine: false,
    image: "images/products/sba-ele-040.jpg",
    description: "Compact CNC-machined black bullet metal shell indicators delivering crisp amber projector beam light for retro cruisers.",
    specs: {
      "Voltage": "12V Projector LED",
      "Material": "CNC Aluminium Shell",
      "Pack Size": "Pair (2 Pieces)"
    }
  },
  {
    id: "sba-ele-041",
    name: "All 2-Wheelers 12V Hazard Flasher Relay + 4 Amber LED Bulb Indicator Kit",
    brand: "Universal",
    category: "Electricals",
    partNumber: "UNI-IND-HAZ16",
    compatibleModels: ["Activa 6G", "Jupiter", "Access 125", "Splendor Plus", "Classic 350", "CB Shine 125"],
    price: 480,
    mrp: 650,
    stock: 30,
    badge: "16-Pattern Flasher + 4 Bulbs",
    isGenuine: false,
    image: "images/products/sba-ele-041.jpg",
    description: "Complete indicator upgrade kit bundling a 12V waterproof 16-mode hazard relay, ON/OFF handlebar switch & 4 SMD BAU15s LED bulbs.",
    specs: {
      "Compatibility": "All Scooters & Motorcycles",
      "Includes": "Flasher Relay + Switch + 4 LEDs",
      "Rating": "12V DC 10W x 4"
    }
  },
  {
    id: "sba-ele-042",
    name: "Honda Activa 6G / 5G / CB Shine & Scooters Mini Amber Projector Indicator (Pair)",
    brand: "Honda",
    category: "Electricals",
    partNumber: "HON-IND-ACTM",
    compatibleModels: ["Activa 6G", "Activa 5G", "Dio 110", "CB Shine 125", "Suzuki Access 125"],
    price: 310,
    mrp: 440,
    stock: 34,
    badge: "High-Vis Amber",
    isGenuine: false,
    image: "images/products/sba-ele-042.jpg",
    description: "Waterproof black-body amber halo projector turn signals with heavy copper harness ideal for scooters and commuter motorcycles.",
    specs: {
      "Voltage": "12V DC Bright Amber",
      "Pack Size": "Pair (Left & Right)",
      "Fitment": "Universal 10mm Mount"
    }
  },
  {
    id: "sba-ele-043",
    name: "TVS / Bajaj / Yamaha R250 Dual-Color Amber & Blue Sequential LED Indicators (Pair)",
    brand: "Universal",
    category: "Electricals",
    partNumber: "UNI-IND-R250S",
    compatibleModels: ["Apache RTR 160 4V", "Yamaha FZ-S", "MT-15", "Pulsar N160", "Raider 125"],
    price: 360,
    mrp: 490,
    stock: 28,
    badge: "Sequential Flowing LED",
    isGenuine: false,
    image: "images/products/sba-ele-043.jpg",
    description: "Winglet-style dynamic sequential amber blinkers with built-in blue DRL accent strips and flexible shock-absorbent necks.",
    specs: {
      "Voltage": "12V Sequential Flowing LED",
      "Lighting": "Amber Turn + Blue DRL",
      "Pack Size": "Pair (2 Pieces)"
    }
  }
];

// Available Bike Brands & Models for the Bike Finder Widget (Comprehensive Indian, Classic & Global 2-Wheeler Lineup)
const BIKE_CATALOG = {
  "Hero": {
    logo: "assets/brands/hero.svg",
    models: [
      "Splendor Plus", "Splendor Plus XTEC", "Splendor Pro", "Splendor iSmart", "Super Splendor",
      "Super Splendor XTEC", "HF Deluxe", "HF 100", "CD Dawn / CD 100", "CD Deluxe",
      "Passion Pro", "Passion Plus", "Passion XTEC", "Glamour 125", "Glamour XTEC",
      "Xtreme 125R", "Xtreme 160R", "Xtreme 200S 4V", "Xpulse 200", "Xpulse 200 4V / Pro",
      "Karizma R / ZMR", "Karizma XMR", "Mavrick 440", "Achiever 150", "Hunk 150",
      "Pleasure Plus", "Maestro Edge 110 / 125", "Destini 125", "Xoom 110", "Duet"
    ]
  },
  "Honda": {
    logo: "assets/brands/honda.svg",
    models: [
      "Activa 6G", "Activa 5G", "Activa 4G", "Activa 3G", "Activa Old / HET",
      "Activa 125", "Activa H-Smart", "Shine 125 (CB Shine)", "Shine 100", "SP 125", "SP 160",
      "Unicorn 150", "Unicorn 160", "Livo 110", "CD 110 Dream", "Dream Yuga", "Dream Neo",
      "Dio", "Dio 125", "Grazia 125", "Aviator", "Navi / Cliq", "CB Twister / Trigger",
      "Hornet 160R", "Hornet 2.0", "CB200X / NX200", "CBR 150R / 250R",
      "CB350 H'ness", "CB350RS", "CB300F / CB300R"
    ]
  },
  "Bajaj": {
    logo: "assets/brands/bajaj.svg",
    models: [
      "Pulsar 125 Neon", "Pulsar NS125", "Pulsar 135 LS", "Pulsar 150", "Pulsar N150",
      "Pulsar NS160", "Pulsar N160", "Pulsar 180", "Pulsar 200 / AS200 / RS200", "Pulsar NS200",
      "Pulsar 220F", "Pulsar N250 / F250", "Pulsar NS400Z", "Platina 100", "Platina 110 H-Gear / ABS",
      "CT 100", "CT 110X", "CT 125X", "Discover 100", "Discover 125", "Discover 135 / 150",
      "Avenger Street 160", "Avenger Cruise 220", "Dominar 250", "Dominar 400",
      "Freedom 125 CNG", "V15 / V12", "Boxer / Caliber", "Chetak EV"
    ]
  },
  "TVS": {
    logo: "assets/brands/tvs.svg",
    models: [
      "Apache RTR 160 2V", "Apache RTR 160 4V", "Apache RTR 180", "Apache RTR 200 4V",
      "Apache RTR 310", "Apache RR 310", "Jupiter 110", "Jupiter ZX / Classic", "Jupiter 125",
      "Ntorq 125", "Ntorq 125 Race XP", "Raider 125", "Ronin 225", "Sport 110", "Radeon 110",
      "Star City Plus", "Victor 110", "Phoenix 125", "Fiero 150",
      "Scooty Pep+", "Scooty Zest 110", "Wego 110", "XL 100 Heavy Duty", "iQube Electric"
    ]
  },
  "Royal Enfield": {
    logo: "assets/brands/royalenfield.svg",
    models: [
      "Classic 350 UCE", "Classic 350 Reborn (J-Series)", "Classic 500",
      "Bullet 350 Standard (Cast Iron / UCE)", "Bullet 350 New (J-Series)", "Bullet 500",
      "Electra 350", "Hunter 350", "Meteor 350", "Thunderbird 350 / 350X", "Thunderbird 500",
      "Himalayan 411", "Himalayan 450", "Scram 411", "Guerrilla 450", "Goan Classic 350",
      "Interceptor 650", "Continental GT 650", "Super Meteor 650", "Shotgun 650", "Bear 650"
    ]
  },
  "Yamaha": {
    logo: "assets/brands/yamaha.svg",
    models: [
      "R15 V1 / V2", "R15 V3", "R15 V4 / R15M", "R15S", "MT-15 / MT-15 V2",
      "FZ16 / FZ-S V1", "FZ-S V2", "FZ-S V3", "FZ-S V4", "FZ-X", "FZ25 / FZS25", "Fazer / Fazer 25",
      "RX 100", "RX 135", "RXZ", "Crux / Alba / Libero", "Gladiator / SS 125",
      "YBR 110 / 125", "SZ-R / SZ-RR", "Saluto 125 / RX",
      "Fascino 125", "RayZR 125", "Alpha", "Aerox 155", "R3 / MT-03"
    ]
  },
  "Suzuki": {
    logo: "assets/brands/suzuki.svg",
    models: [
      "Access 125 Old / BS4", "Access 125 BS6 / SE", "Burgman Street 125", "Avenis 125",
      "Swish 125", "Let's 110", "Gixxer 150 / 155", "Gixxer SF 155", "Gixxer 250",
      "Gixxer SF 250", "V-Strom SX 250", "GS150R", "Hayate / Slingshot", "Intruder 150",
      "Max 100 / Samurai / Shogun"
    ]
  },
  "KTM": {
    logo: "assets/brands/ktm.svg",
    models: [
      "Duke 125", "Duke 200", "Duke 250", "Duke 390",
      "RC 125", "RC 200", "RC 250", "RC 390",
      "250 Adventure", "390 Adventure / Enduro R"
    ]
  },
  "Kawasaki": {
    logo: "assets/brands/kawasaki.svg",
    models: [
      "Ninja 300", "Ninja 400", "Ninja 500", "Ninja 650",
      "Z650", "Z900", "Versys 650", "W175", "Eliminator"
    ]
  },
  "Jawa / Yezdi": {
    logo: "assets/brands/jawa.svg",
    models: [
      "Jawa Classic / 350", "Jawa 42", "Jawa 42 FJ", "Jawa 42 Bobber", "Jawa Perak",
      "Yezdi Roadster", "Yezdi Scrambler", "Yezdi Adventure"
    ]
  },
  "Triumph": {
    logo: "assets/brands/triumph.svg",
    models: [
      "Speed 400", "Speed T4", "Scrambler 400 X",
      "Trident 660", "Street Triple 765", "Tiger 900", "Bonneville T100 / T120"
    ]
  },
  "BMW Motorrad": {
    logo: "assets/brands/bmw.svg",
    models: [
      "G 310 R", "G 310 GS", "G 310 RR", "F 850 GS / F 900 GS", "S 1000 RR"
    ]
  },
  "Aprilia / Vespa": {
    logo: "assets/brands/aprilia.svg",
    models: [
      "Aprilia SR 125", "Aprilia SR 160", "Aprilia SXR 125 / 160", "Aprilia RS 457 / Tuono 457",
      "Vespa ZX 125", "Vespa VXL 125 / 150", "Vespa SXL 125 / 150", "Vespa Elegante 150"
    ]
  },
  "Harley-Davidson": {
    logo: "assets/brands/harley.svg",
    models: [
      "Harley-Davidson X440", "Street 750 / Street Rod", "Iron 883", "Nightster / Sportster S"
    ]
  },
  "Mahindra": {
    logo: "assets/brands/mahindra.svg",
    models: [
      "Centuro 110", "Gusto 110", "Gusto 125", "Mojo 300", "Rodeo RZ / Duro DZ"
    ]
  },
  "Benelli / Keeway": {
    logo: "assets/brands/benelli.svg",
    models: [
      "Imperiale 400", "TRK 251", "TRK 502 / 502X", "Leoncino 500", "Keeway SR125 / V302C"
    ]
  },
  "Ather Energy": {
    logo: "assets/brands/ather.svg",
    models: [
      "Ather 450X", "Ather 450S", "Ather 450 Apex", "Ather Rizta"
    ]
  },
  "Ola Electric": {
    logo: "assets/brands/ola.svg",
    models: [
      "Ola S1 Pro", "Ola S1 Air", "Ola S1 X", "Ola Roadster X"
    ]
  },
  "Revolt / Hero Electric": {
    logo: "assets/brands/ev.svg",
    models: [
      "Revolt RV400", "Revolt RV1", "Hero Electric Optima CX", "Hero Electric NYX", "Vida V1 / V2"
    ]
  }
};

const CATEGORIES = [
  { id: "all", name: "All Spares", icon: "grid", count: PRODUCTS_DATA.length },
  { id: "Engine Parts", name: "Engine Parts", icon: "cpu", count: PRODUCTS_DATA.filter(p => p.category === "Engine Parts").length, desc: "Cylinder bore kits, valves, clutch plates & filters" },
  { id: "Brakes & Discs", name: "Brakes & Discs", icon: "disc", count: PRODUCTS_DATA.filter(p => p.category === "Brakes & Discs").length, desc: "Brake shoes, sintered disc pads & petal rotors" },
  { id: "Chains & Sprockets", name: "Chains & Sprockets", icon: "link", count: PRODUCTS_DATA.filter(p => p.category === "Chains & Sprockets").length, desc: "Rolon gold brass kits, O-ring & X-ring drive chains" },
  { id: "Electricals", name: "Electricals & Lights", icon: "zap", count: PRODUCTS_DATA.filter(p => p.category === "Electricals").length, desc: "Exide, Amaron, SF 2.5LB–14LB batteries, LED & OEM indicators, plugs" },
  { id: "Tyres & Tubes", name: "Tyres & Tubes", icon: "circle", count: PRODUCTS_DATA.filter(p => p.category === "Tyres & Tubes").length, desc: "MRF, CEAT, Apollo, TVS Eurogrip, Michelin, Ralco, JK & Pirelli tyres" },
  { id: "Cables", name: "Cables & Levers", icon: "git-commit", count: PRODUCTS_DATA.filter(p => p.category === "Cables").length, desc: "Teflon clutch cables, throttle & combi-brake cables" },
  { id: "Suspension", name: "Suspension & Fork", icon: "activity", count: PRODUCTS_DATA.filter(p => p.category === "Suspension").length, desc: "Monoshocks, fork legs, oil seals & rear damper sets" },
  { id: "Accessories", name: "Accessories & Body", icon: "shield", count: PRODUCTS_DATA.filter(p => p.category === "Accessories").length, desc: "Front visors, front & rear fenders, tyre huggers, guards & mounts" },
  { id: "Oils & Lubricants", name: "Oils & Lubricants", icon: "droplet", count: PRODUCTS_DATA.filter(p => p.category === "Oils & Lubricants").length, desc: "Motul, Castrol, Shell, Total, Valvoline, Gulf & OEM 4T oils" }
];
