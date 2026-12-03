import { FaqItem, FilterCategory, Product, ProductSize, SizeGuideRow } from '../types';

export const WHATSAPP_NUMBER_DISPLAY = '+91 9667982217';
export const WHATSAPP_NUMBER_DIGITS = '919667982217';
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER_DIGITS}`;
export const PLACEHOLDER_EMAIL = 'concierge@poshaakhouse.in';

export const ALL_SIZES: ProductSize[] = ['S', 'M', 'L', 'XL', 'XXL'];

export const FILTER_CATEGORIES: FilterCategory[] = [
  'All',
  'Shirts',
  'T-Shirts',
  'Trousers',
  'Jeans',
  'Jackets',
  'Casual Wear',
  'Formal Wear',
];

export const HERO_IMAGE = '/src/assets/images/hero_poshaakhouse_editorial_1796307010100.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'ph-shirt-ivory-egyptian',
    sku: 'PH-SH-01',
    name: 'Alabaster Giza Cotton Dress Shirt',
    category: 'Shirts',
    wearStyle: 'Formal Wear',
    priceInr: 4499,
    description:
      'Long-staple Egyptian cotton poplin cut with a semi-spread collar, French placket, and natural mother-of-pearl buttons.',
    fabricNote: '100% Giza 87 Long-Staple Cotton · 125 GSM',
    fitNote: 'Tailored Modern Fit — clean shoulder seam and tapered waist.',
    colorName: 'Warm Ivory',
    sizes: ALL_SIZES,
    image: '/src/assets/images/product_tailored_shirt_1796307011295.jpg',
    tag: 'Best Seller',
    isBestSeller: true,
    isNewArrival: true,
  },
  {
    id: 'ph-tee-obsidian-supima',
    sku: 'PH-TS-02',
    name: 'Obsidian Heavyweight Supima Tee',
    category: 'T-Shirts',
    wearStyle: 'Casual Wear',
    priceInr: 2299,
    description:
      'Dense 240 GSM Supima interlock jersey featuring a high-recovery bound crew neckline and clean architectural drape.',
    fabricNote: '100% American Supima Cotton · 240 GSM',
    fitNote: 'Relaxed Structured Fit — holds crisp shape across shoulders.',
    colorName: 'Jet Black',
    sizes: ALL_SIZES,
    image: '/src/assets/images/product_supima_tshirt_1796307010196.jpg',
    tag: 'Best Seller',
    isBestSeller: true,
    isNewArrival: true,
  },
  {
    id: 'ph-trouser-charcoal-pleated',
    sku: 'PH-TR-03',
    name: 'Savile Double-Pleat Tailored Trouser',
    category: 'Trousers',
    wearStyle: 'Formal Wear',
    priceInr: 5499,
    description:
      'Double front pleats with an extended horn-button waistband tab, breathable half-lining, and a sharp tapered fall.',
    fabricNote: '70% Merino Wool · 30% Tencel Breathable Weave',
    fitNote: 'Mid-High Rise Tailored Taper — effortless drape from hip to ankle.',
    colorName: 'Deep Charcoal',
    sizes: ALL_SIZES,
    image: '/src/assets/images/product_pleated_trousers_1796307010334.jpg',
    tag: 'New Arrival',
    isNewArrival: true,
    isBestSeller: true,
  },
  {
    id: 'ph-jeans-indigo-selvedge',
    sku: 'PH-JN-04',
    name: 'Kuroki Raw Selvedge Straight Jean',
    category: 'Jeans',
    wearStyle: 'Casual Wear',
    priceInr: 5899,
    description:
      '13.5 oz shuttle-loomed indigo selvedge denim finished with brushed nickel hardware and clean tonal chain-stitching.',
    fabricNote: '100% Rope-Dyed Red-Line Selvedge Cotton · 13.5 oz',
    fitNote: 'Architectural Straight Fit — comfortable thigh with clean hem.',
    colorName: 'Raw Indigo',
    sizes: ALL_SIZES,
    image: '/src/assets/images/product_selvedge_jeans_1796307011219.jpg',
    tag: 'New Arrival',
    isNewArrival: true,
  },
  {
    id: 'ph-jacket-sand-wool-overshirt',
    sku: 'PH-JK-05',
    name: 'Travertine Brushed Wool Overshirt',
    category: 'Jackets',
    wearStyle: 'Casual Wear',
    priceInr: 8999,
    description:
      'Structured dual-pocket overshirt jacket tailored from double-faced brushed wool blend with matte horn buttons.',
    fabricNote: '80% Fine Australian Wool · 20% Recycled Cashmere-Touch Polyamide',
    fitNote: 'Layering Box Fit — designed to sit cleanly over shirts or tees.',
    colorName: 'Warm Sand',
    sizes: ALL_SIZES,
    image: '/src/assets/images/product_structured_jacket_1796307011480.jpg',
    tag: 'Atelier Edit',
    isNewArrival: true,
    isBestSeller: true,
  },
  {
    id: 'ph-shirt-ivory-linen-resort',
    sku: 'PH-SH-06',
    name: 'Riviera Pure Linen Band-Collar Shirt',
    category: 'Shirts',
    wearStyle: 'Casual Wear',
    priceInr: 4199,
    description:
      'Breathable Normandy flax linen washed for soft hand-feel, engineered for warm Indian afternoons and evening layering.',
    fabricNote: '100% European Long-Fibre Flax Linen · 155 GSM',
    fitNote: 'Easy Resort Fit — airy silhouette with curved side gussets.',
    colorName: 'Natural Ecru',
    sizes: ALL_SIZES,
    image: '/src/assets/images/hero_poshaakhouse_editorial_1796307010100.jpg',
    imageClassName: 'object-[50%_26%] scale-105',
    tag: 'New Arrival',
    isNewArrival: true,
  },
  {
    id: 'ph-shirt-sand-twill-oxford',
    sku: 'PH-SH-07',
    name: 'Heritage Fine Twill Dress Shirt',
    category: 'Shirts',
    wearStyle: 'Formal Wear',
    priceInr: 4799,
    description:
      'Diagonal micro-twill weave offering natural crease resistance and subtle satin luster for boardroom and evening wear.',
    fabricNote: '100% Two-Ply Combed Cotton Twill · 135 GSM',
    fitNote: 'Tailored Slim-Classic Fit — clean chest and sculpted armhole.',
    colorName: 'Soft Champagne',
    sizes: ALL_SIZES,
    image: '/src/assets/images/product_tailored_shirt_1796307011295.jpg',
    imageClassName: 'brightness-95 sepia-[.12]',
  },
  {
    id: 'ph-tee-charcoal-mercerized',
    sku: 'PH-TS-08',
    name: 'Studio Mercerized Crew T-Shirt',
    category: 'T-Shirts',
    wearStyle: 'Casual Wear',
    priceInr: 2599,
    description:
      'Double-mercerized combed cotton tee with subtle silk-like sheen, engineered to layer smoothly beneath structured blazers.',
    fabricNote: '100% Double-Mercerized Cotton · 210 GSM',
    fitNote: 'Trim Modern Fit — clean shoulder line without excess bulk.',
    colorName: 'Slate Ink',
    sizes: ALL_SIZES,
    image: '/src/assets/images/product_supima_tshirt_1796307010196.jpg',
    imageClassName: 'contrast-105 brightness-105',
  },
  {
    id: 'ph-trouser-stone-chino',
    sku: 'PH-TR-09',
    name: 'Jaipur Tailored Gurkha Trouser',
    category: 'Trousers',
    wearStyle: 'Formal Wear',
    priceInr: 4999,
    description:
      'High-waisted tailored trouser with crisp front crease and concealed side adjusters for a belt-free architectural line.',
    fabricNote: '98% High-Twist Cavalry Cotton · 2% Elastane',
    fitNote: 'High-Rise Tailored Fit — structured waist with fluid drape.',
    colorName: 'Graphite Black',
    sizes: ALL_SIZES,
    image: '/src/assets/images/product_pleated_trousers_1796307010334.jpg',
    imageClassName: 'contrast-110 brightness-95',
    isBestSeller: true,
  },
  {
    id: 'ph-jacket-espresso-chore',
    sku: 'PH-JK-10',
    name: 'Atelier Structured Wool Blazer Jacket',
    category: 'Jackets',
    wearStyle: 'Formal Wear',
    priceInr: 9999,
    description:
      'Unstructured canvas-light outer jacket combining blazer precision with all-day ease across travel and formal dinners.',
    fabricNote: '85% Virgin Wool · 15% Silk-Blend Twill',
    fitNote: 'Tailored Architectural Cut — soft natural shoulder.',
    colorName: 'Toasted Taupe',
    sizes: ALL_SIZES,
    image: '/src/assets/images/product_structured_jacket_1796307011480.jpg',
    imageClassName: 'brightness-90 contrast-105',
    tag: 'Atelier Edit',
  },
];

export const FEATURED_COLLECTIONS = [
  {
    id: 'col-shirts',
    title: 'Tailored Shirts',
    subtitle: 'Giza cotton & Normandy linen',
    filterCategory: 'Shirts' as FilterCategory,
    image: '/src/assets/images/product_tailored_shirt_1796307011295.jpg',
  },
  {
    id: 'col-trousers',
    title: 'Pleated Trousers',
    subtitle: 'Architectural drape for formal wear',
    filterCategory: 'Trousers' as FilterCategory,
    image: '/src/assets/images/product_pleated_trousers_1796307010334.jpg',
  },
  {
    id: 'col-jackets',
    title: 'Structured Outerwear',
    subtitle: 'Brushed wool overshirts & jackets',
    filterCategory: 'Jackets' as FilterCategory,
    image: '/src/assets/images/product_structured_jacket_1796307011480.jpg',
  },
  {
    id: 'col-denim',
    title: 'Everyday Essentials',
    subtitle: 'Heavyweight Supima tees & selvedge denim',
    filterCategory: 'Casual Wear' as FilterCategory,
    image: '/src/assets/images/product_selvedge_jeans_1796307011219.jpg',
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    index: '01',
    title: 'Curated Natural Fibers',
    description:
      'Long-staple Egyptian cotton, Supima jersey, and breathable European linen selected specifically for comfort across Indian seasons.',
  },
  {
    index: '02',
    title: 'Precision Silhouettes',
    description:
      'Every pattern is graded for balanced shoulder drape, clean collar roll, and unrestricted daily movement from desk to evening.',
  },
  {
    index: '03',
    title: 'Timeless Neutral Palette',
    description:
      'Anchored in ivory, sand beige, charcoal, and deep black so every garment pairs effortlessly across your existing wardrobe.',
  },
  {
    index: '04',
    title: 'Direct WhatsApp Concierge',
    description:
      'Skip complex checkouts. Confirm sizing, fabric feel, and dispatch details directly with our styling desk on WhatsApp.',
  },
];

export const CLIENT_IMPRESSIONS = [
  {
    id: 'imp-1',
    quote:
      'The Giza cotton shirt holds a crisp collar from morning client meetings right through dinner without feeling stiff.',
    author: 'Rohan Malhotra',
    context: 'Architect · New Delhi (Launch Preview Sample)',
  },
  {
    id: 'imp-2',
    quote:
      'Finally a heavyweight Supima tee with a neckline that stays flat and proportions that work neatly under an overshirt.',
    author: 'Vikramaditya Nair',
    context: 'Creative Director · Mumbai (Launch Preview Sample)',
  },
  {
    id: 'imp-3',
    quote:
      'Ordering via WhatsApp made confirming my waist and trouser length effortless—felt like visiting a private studio.',
    author: 'Siddharth Rao',
    context: 'Founder · Bengaluru (Launch Preview Sample)',
  },
];

export const SIZE_GUIDE: SizeGuideRow[] = [
  { size: 'S', chestInches: '38"', shoulderInches: '17.0"', waistInches: '30"', lengthInches: '27.5"' },
  { size: 'M', chestInches: '40"', shoulderInches: '17.75"', waistInches: '32"', lengthInches: '28.5"' },
  { size: 'L', chestInches: '42"', shoulderInches: '18.5"', waistInches: '34"', lengthInches: '29.5"' },
  { size: 'XL', chestInches: '44"', shoulderInches: '19.25"', waistInches: '36"', lengthInches: '30.5"' },
  { size: 'XXL', chestInches: '46"', shoulderInches: '20.0"', waistInches: '38"', lengthInches: '31.5"' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-order',
    question: 'How can I place an order?',
    answer:
      'Click "Order on WhatsApp" on any garment card or inside your Shopping Bag to connect directly with our team at +91 9667982217. A pre-filled message with your chosen piece and size is prepared automatically so we can confirm availability, payment options, and dispatch within minutes.',
  },
  {
    id: 'faq-sizes',
    question: 'What sizes are available?',
    answer:
      'All POSHAAKHOUSE garments are produced across five standard tailored sizes: S, M, L, XL, and XXL. Please refer to the Size Reference Guide below or message us your height and chest/waist measurement on WhatsApp for a complimentary fit recommendation.',
  },
  {
    id: 'faq-support',
    question: 'How can I contact customer support?',
    answer:
      'You can reach POSHAAKHOUSE Client Concierge directly by phone or WhatsApp at +91 9667982217, or submit an enquiry via our Contact Us page. Official brand email support details will also be updated upon full store launch.',
  },
  {
    id: 'faq-delivery',
    question: 'What are the delivery options?',
    answer:
      'Placeholder Policy (Editable before launch): Pan-India insured courier delivery is planned within 3–6 business days for metro cities and 5–8 business days for rest of India. Express dispatch options and shipping thresholds will be confirmed on WhatsApp at the time of order.',
    isPlaceholderPolicy: true,
  },
  {
    id: 'faq-returns',
    question: 'What is your return and exchange policy?',
    answer:
      'Placeholder Policy (Editable before launch): Unworn garments with original tags and packaging intact are eligible for size exchange or store return within 7 days of delivery. Please initiate any exchange request directly with our WhatsApp support desk.',
    isPlaceholderPolicy: true,
  },
  {
    id: 'faq-track',
    question: 'How can I track my order?',
    answer:
      'Placeholder Policy (Editable before launch): Once your parcel is dispatched, our concierge team shares a live courier tracking link directly on your WhatsApp number (+91 9667982217) so you can follow every transit milestone.',
    isPlaceholderPolicy: true,
  },
];
