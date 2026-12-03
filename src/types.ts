export type PageRoute = 'home' | 'shop' | 'about' | 'contact' | 'faq';

export type ProductCategory = 'Shirts' | 'T-Shirts' | 'Trousers' | 'Jeans' | 'Jackets';

export type WearStyle = 'Casual Wear' | 'Formal Wear';

export type FilterCategory = 'All' | ProductCategory | WearStyle;

export type ProductSize = 'S' | 'M' | 'L' | 'XL' | 'XXL';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: ProductCategory;
  wearStyle: WearStyle;
  priceInr: number;
  description: string;
  fabricNote: string;
  fitNote: string;
  colorName: string;
  sizes: ProductSize[];
  image: string;
  imageClassName?: string;
  tag?: 'New Arrival' | 'Best Seller' | 'Atelier Edit';
  isNewArrival?: boolean;
  isBestSeller?: boolean;
}

export interface CartItem {
  product: Product;
  size: ProductSize;
  quantity: number;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormData, string>>;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  isPlaceholderPolicy?: boolean;
}

export interface SizeGuideRow {
  size: ProductSize;
  chestInches: string;
  shoulderInches: string;
  waistInches: string;
  lengthInches: string;
}
