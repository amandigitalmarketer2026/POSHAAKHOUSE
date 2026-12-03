import { WHATSAPP_BASE_URL } from '../data/catalog';
import {
  CartItem,
  ContactFormData,
  ContactValidationResult,
  FilterCategory,
  PageRoute,
  Product,
  ProductSize,
  SortOption,
} from '../types';

export function formatINR(amount: number): string {
  return `₹${new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(amount)}`;
}

export function buildWhatsAppProductMessage(
  productName: string,
  options?: { size?: ProductSize; priceInr?: number }
): string {
  const sizePart = options?.size ? ` in Size ${options.size}` : '';
  const pricePart =
    typeof options?.priceInr === 'number' ? ` (Listed at ${formatINR(options.priceInr)})` : '';
  return `Hello Poshaakhouse! I am interested in ordering ${productName}${sizePart}${pricePart}. Please share the price, available sizes and details.`;
}

export function buildWhatsAppProductUrl(
  productName: string,
  options?: { size?: ProductSize; priceInr?: number }
): string {
  const message = buildWhatsAppProductMessage(productName, options);
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppBagUrl(items: CartItem[]): string {
  if (items.length === 0) {
    return buildWhatsAppGeneralUrl('I would like assistance exploring the POSHAAKHOUSE collection.');
  }
  const lines = items.map(
    (item, idx) =>
      `${idx + 1}. ${item.product.name} — Size: ${item.size} × ${item.quantity} (${formatINR(
        item.product.priceInr * item.quantity
      )})`
  );
  const { subtotal } = calculateBagTotals(items);
  const message = `Hello Poshaakhouse! I would like to order the following items:\n\n${lines.join(
    '\n'
  )}\n\nEstimated Total: ${formatINR(subtotal)}\n\nPlease share availability, payment options and delivery details.`;
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppGeneralUrl(customPrompt?: string): string {
  const message =
    customPrompt ??
    'Hello Poshaakhouse! I would like to enquire about your men’s fashion collection, sizing, and ordering details.';
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export function filterAndSortProducts(
  products: Product[],
  options: {
    category: FilterCategory;
    search?: string;
    sort: SortOption;
  }
): Product[] {
  const query = (options.search ?? '').trim().toLowerCase();

  const filtered = products.filter((product) => {
    const matchesCategory =
      options.category === 'All' ||
      product.category === options.category ||
      product.wearStyle === options.category;

    if (!matchesCategory) {
      return false;
    }

    if (!query) {
      return true;
    }

    return (
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.wearStyle.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query) ||
      product.colorName.toLowerCase().includes(query)
    );
  });

  const sorted = [...filtered];
  switch (options.sort) {
    case 'price-asc':
      sorted.sort((a, b) => a.priceInr - b.priceInr);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.priceInr - a.priceInr);
      break;
    case 'newest':
      sorted.sort((a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)));
      break;
    case 'featured':
    default:
      sorted.sort((a, b) => Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller)));
      break;
  }

  return sorted;
}

export function calculateBagTotals(items: CartItem[]): {
  itemCount: number;
  subtotal: number;
} {
  return items.reduce(
    (acc, item) => ({
      itemCount: acc.itemCount + item.quantity,
      subtotal: acc.subtotal + item.product.priceInr * item.quantity,
    }),
    { itemCount: 0, subtotal: 0 }
  );
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateNewsletterEmail(email: string): { valid: boolean; error?: string } {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter your email address.' };
  }
  if (!EMAIL_REGEX.test(trimmed)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true };
}

export function validateContactForm(data: ContactFormData): ContactValidationResult {
  const errors: ContactValidationResult['errors'] = {};

  if (data.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (!EMAIL_REGEX.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const phoneDigits = data.phone.replace(/\D/g, '');
  if (data.phone.trim().length > 0 && phoneDigits.length < 10) {
    errors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
  }

  if (data.message.trim().length < 10) {
    errors.message = 'Please share at least 10 characters about your enquiry.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function getPageMetadata(route: PageRoute): { title: string; description: string } {
  switch (route) {
    case 'shop':
      return {
        title: 'Shop Collection | POSHAAKHOUSE Men’s Luxury Fashion',
        description:
          'Browse POSHAAKHOUSE tailored shirts, Supima t-shirts, pleated trousers, selvedge jeans, and structured outerwear in INR. Order seamlessly on WhatsApp.',
      };
    case 'about':
      return {
        title: 'About Us | POSHAAKHOUSE Brand Story & Philosophy',
        description:
          'Discover the story, craftsmanship philosophy, and quality commitment behind POSHAAKHOUSE modern luxury menswear in India.',
      };
    case 'contact':
      return {
        title: 'Contact Us | POSHAAKHOUSE Client Concierge',
        description:
          'Connect with POSHAAKHOUSE via WhatsApp (+91 9667982217) or our enquiry form for styling, sizing, and order support.',
      };
    case 'faq':
      return {
        title: 'FAQ & Customer Support | POSHAAKHOUSE',
        description:
          'Answers to frequently asked questions about ordering via WhatsApp, S–XXL sizing, delivery, returns, and order tracking at POSHAAKHOUSE.',
      };
    case 'home':
    default:
      return {
        title: 'POSHAAKHOUSE | Elevate Your Style, Define Your Identity',
        description:
          'Discover Modern Fashion. Experience Timeless Elegance. Explore POSHAAKHOUSE luxury men’s clothing crafted for modern Indian gentlemen.',
      };
  }
}

export function parseRouteFromPath(pathname: string): PageRoute {
  const normalized = pathname.replace(/\/+$/, '').toLowerCase();
  switch (normalized) {
    case '/shop':
    case '/collection':
      return 'shop';
    case '/about':
    case '/about-us':
      return 'about';
    case '/contact':
    case '/contact-us':
      return 'contact';
    case '/faq':
    case '/support':
      return 'faq';
    default:
      return 'home';
  }
}

export function routeToPath(route: PageRoute): string {
  switch (route) {
    case 'shop':
      return '/shop';
    case 'about':
      return '/about';
    case 'contact':
      return '/contact';
    case 'faq':
      return '/faq';
    case 'home':
    default:
      return '/';
  }
}
