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
    image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1558980664-769d59546b3d?auto=format&fit=crop&w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1558980664-769d59546b3d?auto=format&fit=crop&w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1558980664-769d59546b3d?auto=format&fit=crop&w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1558980664-769d59546b3d?auto=format&fit=crop&w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1558980664-769d59546b3d?auto=format&fit=crop&w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&w=600&q=80",
    description: "Complete professional chain care combo. C1 Chain Clean dissolves all road grime and old grease; C2 Chain Lube leaves a tacky, non-fling water-repellent barrier.",
    specs: {
      "Pack Contents": "1x Motul C1 Clean (400ml) + 1x Motul C2 Lube (400ml) + Free Chain Grunge Brush",
      "Compatibility": "O-Ring, X-Ring, Z-Ring & Non O-Ring Chains"
    }
  }
];

// Available Bike Brands & Models for the Bike Finder Widget
const BIKE_CATALOG = {
  "Hero": {
    logo: "assets/brands/hero.svg",
    models: ["Splendor Plus", "HF Deluxe", "Passion Pro", "Glamour 125", "Xpulse 200", "Pleasure Plus", "Maestro Edge"]
  },
  "Honda": {
    logo: "assets/brands/honda.svg",
    models: ["Activa 6G", "Activa 5G", "Activa 125", "Shine 125", "SP 125", "Unicorn 160", "Dio", "Hornet 2.0"]
  },
  "Bajaj": {
    logo: "assets/brands/bajaj.svg",
    models: ["Pulsar 150", "Pulsar 180", "Pulsar 220F", "Pulsar NS200", "Platina 100", "Avenger 160", "Dominar 400"]
  },
  "TVS": {
    logo: "assets/brands/tvs.svg",
    models: ["Apache RTR 160 4V", "Apache RTR 200 4V", "Jupiter 110", "Jupiter 125", "Ntorq 125", "Raider 125", "XL 100"]
  },
  "Royal Enfield": {
    logo: "assets/brands/royalenfield.svg",
    models: ["Classic 350", "Bullet 350", "Hunter 350", "Meteor 350", "Himalayan 411/450", "Continental GT 650"]
  },
  "Yamaha": {
    logo: "assets/brands/yamaha.svg",
    models: ["R15 V3", "R15 V4", "MT-15", "FZ-S V3", "FZ-S V4", "RayZR 125", "Aerox 155"]
  },
  "Suzuki": {
    logo: "assets/brands/suzuki.svg",
    models: ["Access 125", "Burgman Street 125", "Gixxer 150", "Gixxer SF 250", "Avenis 125"]
  },
  "KTM": {
    logo: "assets/brands/ktm.svg",
    models: ["Duke 200", "Duke 250", "Duke 390", "RC 200", "RC 390", "Adventure 390"]
  }
};

const CATEGORIES = [
  { id: "all", name: "All Spares", icon: "grid", count: 24 },
  { id: "Engine Parts", name: "Engine Parts", icon: "cpu", count: 4, desc: "Cylinder bore kits, valves, clutch plates & gaskets" },
  { id: "Brakes & Discs", name: "Brakes & Discs", icon: "disc", count: 3, desc: "Brake shoes, disc pads, master cylinders & fluids" },
  { id: "Chains & Sprockets", name: "Chains & Sprockets", icon: "link", count: 3, desc: "Rolon gold brass kits, O-ring & X-ring drive chains" },
  { id: "Electricals", name: "Electricals & Lights", icon: "zap", count: 3, desc: "LED headlights, batteries, spark plugs & CDI units" },
  { id: "Tyres & Tubes", name: "Tyres & Tubes", icon: "circle", count: 3, desc: "MRF, CEAT, Maxxis tubeless tyres for bikes & scooters" },
  { id: "Cables", name: "Cables & Levers", icon: "git-commit", count: 2, desc: "Teflon clutch cables, throttle push-pull cables" },
  { id: "Suspension", name: "Suspension & Fork", icon: "activity", count: 2, desc: "Shock absorbers, fork oil seals & front damper sets" },
  { id: "Accessories", name: "Accessories & Body", icon: "shield", count: 3, desc: "Helmets, RE grill sets, all-metal phone mounts" },
  { id: "Oils & Lubricants", name: "Oils & Lubricants", icon: "droplet", count: 3, desc: "Motul, Castrol 4T synthetic oils & chain maintenance" }
];
