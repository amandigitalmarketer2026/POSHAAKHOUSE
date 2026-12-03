import { useEffect, useState } from 'react';
import { BagDrawer } from './components/BagDrawer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { PolicyModal, PolicyType } from './components/PolicyModal';
import { ProductDetailDrawer } from './components/ProductDetailDrawer';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { CartItem, FilterCategory, PageRoute, Product, ProductSize } from './types';
import {
  calculateBagTotals,
  getPageMetadata,
  parseRouteFromPath,
  routeToPath,
} from './utils/storeLogic';

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? parseRouteFromPath(window.location.pathname) : 'home'
  );
  const [selectedShopCategory, setSelectedShopCategory] = useState<FilterCategory>('All');
  const [bagItems, setBagItems] = useState<CartItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<{
    product: Product;
    size: ProductSize;
  } | null>(null);
  const [activePolicy, setActivePolicy] = useState<PolicyType>(null);

  // Sync browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setActiveRoute(parseRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update SEO document title and meta description per page
  useEffect(() => {
    const { title, description } = getPageMetadata(activeRoute);
    document.title = title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute('content', description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', title);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', description);
    }
  }, [activeRoute]);

  const navigate = (route: PageRoute) => {
    setActiveRoute(route);
    const targetPath = routeToPath(route);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectShopCategory = (category: FilterCategory) => {
    setSelectedShopCategory(category);
    navigate('shop');
  };

  const handleAddToBag = (product: Product, size: ProductSize, quantity: number) => {
    setBagItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.size === size
      );
      if (existingIndex >= 0) {
        return prev.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
            : item
        );
      }
      return [...prev, { product, size, quantity }];
    });
  };

  const handleUpdateBagQuantity = (
    productId: string,
    size: ProductSize,
    delta: number
  ) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveBagItem = (productId: string, size: ProductSize) => {
    setBagItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.size === size))
    );
  };

  const { itemCount } = calculateBagTotals(bagItems);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F3EC] text-[#121210]">
      <Navbar
        activeRoute={activeRoute}
        onNavigate={navigate}
        bagCount={itemCount}
        onOpenBag={() => setBagOpen(true)}
      />

      <main className="flex-1">
        {activeRoute === 'home' && (
          <HomePage
            onNavigate={navigate}
            onSelectShopCategory={handleSelectShopCategory}
            onSelectProduct={(product, size) => setActiveProduct({ product, size })}
          />
        )}
        {activeRoute === 'shop' && (
          <ShopPage
            selectedCategory={selectedShopCategory}
            onCategoryChange={setSelectedShopCategory}
            onSelectProduct={(product, size) => setActiveProduct({ product, size })}
          />
        )}
        {activeRoute === 'about' && <AboutPage onNavigate={navigate} />}
        {activeRoute === 'contact' && <ContactPage onOpenPolicy={setActivePolicy} />}
        {activeRoute === 'faq' && <FaqPage />}
      </main>

      <Footer
        onNavigate={navigate}
        onSelectShopCategory={handleSelectShopCategory}
        onOpenPolicy={setActivePolicy}
      />

      <FloatingWhatsApp />

      <ProductDetailDrawer
        product={activeProduct?.product ?? null}
        initialSize={activeProduct?.size ?? 'M'}
        onClose={() => setActiveProduct(null)}
        onAddToBag={handleAddToBag}
        onNavigateToSizeGuide={() => {
          setActiveProduct(null);
          navigate('faq');
        }}
      />

      <BagDrawer
        open={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQuantity={handleUpdateBagQuantity}
        onRemoveItem={handleRemoveBagItem}
        onExploreShop={() => navigate('shop')}
      />

      <PolicyModal
        activePolicy={activePolicy}
        onClose={() => setActivePolicy(null)}
      />
    </div>
  );
}
