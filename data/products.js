const products = [
  {
    name: "Abstract Canvas Wall Art",
    image: "https://example.com/abstract-canvas.jpg",
    category: "Wall Art",
    price: 2499,
    description: "Modern abstract canvas print that adds elegance to any living space."
  },
  {
    name: "Vintage World Map Poster",
    image: "https://example.com/world-map-poster.jpg",
    category: "Posters",
    price: 899,
    description: "Retro-style world map poster printed on high-quality matte paper."
  },
  {
    name: "Handcrafted Ceramic Vase",
    image: "https://example.com/ceramic-vase.jpg",
    category: "Decorative Vases",
    price: 1399,
    description: "Handmade ceramic vase with a rustic glaze finish for flowers or dry stems."
  },
  {
    name: "Succulent Planter Set",
    image: "https://example.com/succulent-planters.jpg",
    category: "Planters",
    price: 1599,
    description: "Set of 3 mini ceramic planters with artificial succulents."
  },
  {
    name: "Artificial Hanging Ivy Plant",
    image: "https://example.com/hanging-ivy.jpg",
    category: "Indoor Plants",
    price: 999,
    description: "Lifelike artificial hanging ivy plant for natural décor vibes."
  },
  {
    name: "Bohemian Cotton Rug",
    image: "https://example.com/boho-rug.jpg",
    category: "Rugs & Carpets",
    price: 2799,
    description: "Handwoven cotton rug with geometric boho patterns and tassel edges."
  },
  {
    name: "Minimalist Wall Clock",
    image: "https://example.com/minimal-clock.jpg",
    category: "Clocks",
    price: 1899,
    description: "Sleek minimalist wall clock with silent sweep movement."
  },
  {
    name: "Vintage Roman Numeral Clock",
    image: "https://example.com/vintage-clock.jpg",
    category: "Clocks",
    price: 2299,
    description: "Antique-style metal wall clock with Roman numerals and bronze finish."
  },
  {
    name: "Fairy String LED Lights",
    image: "https://example.com/fairy-lights.jpg",
    category: "Lamps & Lighting",
    price: 699,
    description: "Warm white LED string lights perfect for cozy bedroom decoration."
  },
  {
    name: "Nordic Table Lamp",
    image: "https://example.com/nordic-lamp.jpg",
    category: "Lamps & Lighting",
    price: 1699,
    description: "Elegant wooden base table lamp with soft fabric shade for ambient lighting."
  },
  {
    name: "Aromatic Soy Candle Set",
    image: "https://example.com/soy-candles.jpg",
    category: "Candles & Holders",
    price: 1299,
    description: "Set of 3 scented soy candles in glass jars with natural fragrances."
  },
  {
    name: "Metal Candle Holder Stand",
    image: "https://example.com/candle-holder.jpg",
    category: "Candles & Holders",
    price: 899,
    description: "Black matte metal candle stand for tealight or pillar candles."
  },
  {
    name: "Wooden Photo Frame Collage",
    image: "https://example.com/frame-collage.jpg",
    category: "Photo Frames",
    price: 1599,
    description: "Wall-mounted photo frame collage for displaying up to 8 photos."
  },
  {
    name: "Floating Wall Shelf Set",
    image: "https://example.com/floating-shelves.jpg",
    category: "Shelves",
    price: 1999,
    description: "Set of 3 floating wall shelves made from engineered wood for modern décor."
  },
  {
    name: "LED Wall Mirror with Frame",
    image: "https://example.com/led-mirror.jpg",
    category: "Home Décor",
    price: 3499,
    description: "Circular LED wall mirror with golden border for stylish interiors."
  },
  {
    name: "Modern Multi-Tier Shelf Unit",
    image: "https://example.com/multi-tier-shelf.jpg",
    category: "Shelves & Storage Units",
    price: 2799,
    description: "Five-tier wooden shelf ideal for books, plants, and decorative items."
  },
  {
    name: "Industrial Metal Storage Rack",
    image: "https://example.com/metal-rack.jpg",
    category: "Shelves & Storage Units",
    price: 3299,
    description: "Heavy-duty black metal rack with adjustable shelves for multipurpose use."
  },
  {
    name: "Foldable Wooden Chair",
    image: "https://example.com/foldable-chair.jpg",
    category: "Foldable Furniture",
    price: 1899,
    description: "Portable wooden chair with a foldable design, ideal for compact spaces."
  },
  {
    name: "Fabric Foldable Stool",
    image: "https://example.com/foldable-stool.jpg",
    category: "Foldable Furniture",
    price: 1199,
    description: "Comfortable foldable stool with cushioned top and strong metal frame."
  },
  {
    name: "Round Coffee Table",
    image: "https://example.com/coffee-table.jpg",
    category: "Tables",
    price: 2499,
    description: "Stylish round coffee table with tempered glass top and gold metal legs."
  },
  {
    name: "Wooden Side Table with Drawer",
    image: "https://example.com/side-table.jpg",
    category: "Tables",
    price: 2199,
    description: "Compact side table with drawer for convenient bedside or living room use."
  },
  {
    name: "Minimal Study Desk",
    image: "https://example.com/study-desk.jpg",
    category: "Study Tables",
    price: 3299,
    description: "Compact wooden study table with spacious surface for laptops and books."
  },
  {
    name: "Desk Organizer Set",
    image: "https://example.com/desk-organizer.jpg",
    category: "Desk Organizers",
    price: 899,
    description: "6-piece desk organizer set with pen holder, tray, and sticky note section."
  },
  {
    name: "Modular Storage Basket Set",
    image: "https://example.com/storage-baskets.jpg",
    category: "Storage Boxes & Baskets",
    price: 1399,
    description: "Set of 4 modular storage baskets made from durable, eco-friendly plastic."
  },
  {
    name: "Collapsible Fabric Storage Box",
    image: "https://example.com/fabric-box.jpg",
    category: "Storage Boxes & Baskets",
    price: 799,
    description: "Foldable fabric storage cube with handle for clothes and accessories."
  },
  {
    name: "Classic Leather Bean Bag",
    image: "https://example.com/leather-beanbag.jpg",
    category: "Bean Bags & Poufs",
    price: 2499,
    description: "Ergonomic bean bag made of premium leatherette for maximum comfort."
  },
  {
    name: "Cotton Knitted Pouf Ottoman",
    image: "https://example.com/knitted-pouf.jpg",
    category: "Bean Bags & Poufs",
    price: 1999,
    description: "Hand-knitted cotton pouf perfect as a footrest or casual seating option."
  },
  {
    name: "Wall-Mounted Floating Shelf Set",
    image: "https://example.com/floating-shelves-furniture.jpg",
    category: "Shelves & Storage Units",
    price: 1699,
    description: "Set of 3 floating wall shelves for books, plants, and decorative pieces."
  },
  {
    name: "Portable Laptop Table",
    image: "https://example.com/laptop-table.jpg",
    category: "Study Tables",
    price: 1499,
    description: "Adjustable laptop table with foldable legs and built-in cup holder."
  },
  {
    name: "Dual Compartment Storage Bench",
    image: "https://example.com/storage-bench.jpg",
    category: "Furniture Storage",
    price: 3199,
    description: "Upholstered bench with hidden storage compartments for living rooms."
  },
  {
    name: "Smart Touch Blender Pro",
    image: "https://example.com/smart-blender.jpg",
    category: "Blenders & Mixers",
    price: 4299,
    description: "High-speed smart blender with digital controls and multiple blending modes."
  },
  {
    name: "Compact Mixer Grinder Set",
    image: "https://example.com/mixer-grinder.jpg",
    category: "Blenders & Mixers",
    price: 3599,
    description: "3-jar mixer grinder with powerful 750W motor for all your kitchen needs."
  },
  {
    name: "Digital Air Fryer 5L",
    image: "https://example.com/digital-airfryer.jpg",
    category: "Air Fryers",
    price: 5499,
    description: "Smart air fryer with touch panel and pre-set cooking modes for oil-free frying."
  },
  {
    name: "Convection Toaster Oven",
    image: "https://example.com/convection-oven.jpg",
    category: "Ovens & Toasters",
    price: 4799,
    description: "Multifunction convection oven with timer and auto shut-off for baking and grilling."
  },
  {
    name: "Programmable Coffee Maker",
    image: "https://example.com/coffee-maker.jpg",
    category: "Coffee Makers & Kettles",
    price: 2999,
    description: "Automatic coffee machine with brew timer and keep-warm function."
  },
  {
    name: "Electric Glass Kettle",
    image: "https://example.com/glass-kettle.jpg",
    category: "Coffee Makers & Kettles",
    price: 1599,
    description: "1.8L electric kettle with LED illumination and auto power-off feature."
  },
  {
    name: "Magnetic Spice Rack Set",
    image: "https://example.com/spice-rack.jpg",
    category: "Kitchen Storage",
    price: 1299,
    description: "Magnetic spice rack with 8 stainless steel containers for organized storage."
  },
  {
    name: "Expandable Drawer Organizer",
    image: "https://example.com/drawer-organizer.jpg",
    category: "Kitchen Storage",
    price: 999,
    description: "Adjustable bamboo drawer organizer for cutlery and utensils."
  },
  {
    name: "Premium Wooden Cutting Board",
    image: "https://example.com/wooden-board.jpg",
    category: "Cutting Boards",
    price: 1399,
    description: "Durable acacia wood cutting board with juice groove and handle grip."
  },
  {
    name: "Chef’s Knife Set (5 Pieces)",
    image: "https://example.com/knife-set.jpg",
    category: "Knife Sets",
    price: 1799,
    description: "5-piece stainless steel knife set with ergonomic handles and wooden stand."
  },
  {
    name: "Eco Bamboo Utensil Set",
    image: "https://example.com/bamboo-utensils.jpg",
    category: "Eco-Friendly Kitchenware",
    price: 799,
    description: "Set of bamboo spoons, spatulas, and tongs — 100% biodegradable."
  },
  {
    name: "Reusable Silicone Storage Bags",
    image: "https://example.com/silicone-bags.jpg",
    category: "Eco-Friendly Kitchenware",
    price: 899,
    description: "Set of 6 leak-proof reusable silicone bags for food storage and meal prep."
  },
  {
    name: "Ceramic Dinner Set (16 Pieces)",
    image: "https://example.com/ceramic-dining-set.jpg",
    category: "Dining Sets",
    price: 3499,
    description: "Elegant ceramic dinnerware set with plates, bowls, and mugs for 4 people."
  },
  {
    name: "Glassware Set with Carafe",
    image: "https://example.com/glassware-set.jpg",
    category: "Dining Sets",
    price: 2299,
    description: "Stylish glassware set with carafe and 6 glasses for modern dining tables."
  },
  {
    name: "Minimalist Stoneware Bowl Set",
    image: "https://example.com/stoneware-bowls.jpg",
    category: "Dining Sets",
    price: 1999,
    description: "Set of 4 handcrafted stoneware bowls with matte finish for contemporary dining."
  }
];

export default products;
