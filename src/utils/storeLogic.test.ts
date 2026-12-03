import assert from 'node:assert/strict';
import test from 'node:test';
import { PRODUCTS } from '../data/catalog';
import {
  buildWhatsAppBagUrl,
  buildWhatsAppProductMessage,
  buildWhatsAppProductUrl,
  calculateBagTotals,
  filterAndSortProducts,
  formatINR,
  parseRouteFromPath,
  validateContactForm,
  validateNewsletterEmail,
} from './storeLogic';

test('formatINR formats Indian Rupee amounts accurately', () => {
  assert.equal(formatINR(4499), '₹4,499');
  assert.equal(formatINR(125000), '₹1,25,000');
});

test('buildWhatsAppProductUrl generates pre-filled wa.me link for +91 9667982217', () => {
  const url = buildWhatsAppProductUrl('Alabaster Giza Cotton Dress Shirt', {
    size: 'L',
    priceInr: 4499,
  });
  assert.ok(url.startsWith('https://wa.me/919667982217?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('Hello Poshaakhouse! I am interested in ordering Alabaster Giza Cotton Dress Shirt'));
  assert.ok(decoded.includes('Size L'));
});

test('buildWhatsAppProductMessage matches default requested prompt template', () => {
  const msg = buildWhatsAppProductMessage('Obsidian Heavyweight Supima Tee');
  assert.equal(
    msg,
    'Hello Poshaakhouse! I am interested in ordering Obsidian Heavyweight Supima Tee. Please share the price, available sizes and details.'
  );
});

test('filterAndSortProducts filters by garment category and wear style and sorts by INR price', () => {
  const shirts = filterAndSortProducts(PRODUCTS, {
    category: 'Shirts',
    sort: 'price-asc',
  });
  assert.ok(shirts.length >= 2);
  assert.ok(shirts.every((p) => p.category === 'Shirts'));
  assert.ok(shirts[0].priceInr <= shirts[1].priceInr);

  const formalWear = filterAndSortProducts(PRODUCTS, {
    category: 'Formal Wear',
    sort: 'price-desc',
  });
  assert.ok(formalWear.length >= 2);
  assert.ok(formalWear.every((p) => p.wearStyle === 'Formal Wear'));
  assert.ok(formalWear[0].priceInr >= formalWear[1].priceInr);
});

test('calculateBagTotals and buildWhatsAppBagUrl compute exact totals', () => {
  const items = [
    { product: PRODUCTS[0], size: 'L' as const, quantity: 2 },
    { product: PRODUCTS[1], size: 'M' as const, quantity: 1 },
  ];
  const totals = calculateBagTotals(items);
  assert.equal(totals.itemCount, 3);
  assert.equal(totals.subtotal, PRODUCTS[0].priceInr * 2 + PRODUCTS[1].priceInr);

  const url = buildWhatsAppBagUrl(items);
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes(PRODUCTS[0].name));
  assert.ok(decoded.includes('Size: L × 2'));
});

test('validateContactForm catches missing fields and passes valid submission', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    phone: '123',
    subject: 'Sizing',
    message: 'Hi',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Aarav Kapoor',
    email: 'aarav@example.com',
    phone: '9876543210',
    subject: 'Bespoke Sizing',
    message: 'I would like to know the chest measurement for size L.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('validateNewsletterEmail validates email syntax', () => {
  assert.equal(validateNewsletterEmail('').valid, false);
  assert.equal(validateNewsletterEmail('bad-email').valid, false);
  assert.equal(validateNewsletterEmail('client@poshaakhouse.in').valid, true);
});

test('parseRouteFromPath resolves all 5 core routes cleanly', () => {
  assert.equal(parseRouteFromPath('/'), 'home');
  assert.equal(parseRouteFromPath('/shop'), 'shop');
  assert.equal(parseRouteFromPath('/about'), 'about');
  assert.equal(parseRouteFromPath('/contact'), 'contact');
  assert.equal(parseRouteFromPath('/faq'), 'faq');
});
