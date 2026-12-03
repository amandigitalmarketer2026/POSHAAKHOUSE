import { Check, MessageCircle, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Product, ProductSize } from '../types';
import { buildWhatsAppProductUrl, formatINR } from '../utils/storeLogic';

interface ProductDetailDrawerProps {
  product: Product | null;
  initialSize: ProductSize;
  onClose: () => void;
  onAddToBag: (product: Product, size: ProductSize, quantity: number) => void;
  onNavigateToSizeGuide: () => void;
}

export function ProductDetailDrawer({
  product,
  initialSize,
  onClose,
  onAddToBag,
  onNavigateToSizeGuide,
}: ProductDetailDrawerProps) {
  const [selectedSize, setSelectedSize] = useState<ProductSize>(initialSize);
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setSelectedSize(initialSize);
    setQuantity(1);
    setAddedFeedback(false);
  }, [product, initialSize]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const whatsappUrl = buildWhatsAppProductUrl(product.name, {
    size: selectedSize,
    priceInr: product.priceInr,
  });

  const handleAdd = () => {
    onAddToBag(product, selectedSize, quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#121210]/45 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="pdp-drawer-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-[#F6F3EC] text-[#121210] h-full overflow-y-auto shadow-2xl border-l border-[#121210]/15 flex flex-col"
      >
        {/* Top Bar */}
        <div className="px-6 py-4 border-b border-[#121210]/10 flex items-center justify-between bg-white/80">
          <div className="text-xs text-[#5C5852] flex items-center gap-2">
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span>{product.sku}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="w-9 h-9 inline-flex items-center justify-center border border-[#121210]/15 bg-white hover:bg-[#ECE6DA] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Image */}
        <div className="aspect-[4/3] w-full bg-[#ECE6DA] overflow-hidden shrink-0">
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover ${product.imageClassName ?? ''}`}
          />
        </div>

        {/* Details */}
        <div className="p-6 sm:p-8 space-y-6 flex-1">
          <div>
            <div className="flex items-center justify-between gap-4 text-xs text-[#5C5852]">
              <span>{product.wearStyle}</span>
              <span>{product.colorName}</span>
            </div>
            <h2
              id="pdp-drawer-title"
              className="mt-2 font-display text-3xl font-semibold text-[#121210] leading-tight"
            >
              {product.name}
            </h2>
            <p className="mt-2 text-lg font-semibold text-[#121210] tabular-nums">
              {formatINR(product.priceInr)}
              <span className="ml-2 text-xs font-normal text-[#5C5852]">
                Inclusive of all taxes
              </span>
            </p>
          </div>

          <p className="text-sm text-[#5C5852] leading-relaxed">{product.description}</p>

          <div className="space-y-3 py-4 border-y border-[#121210]/10 text-sm">
            <div>
              <span className="text-xs text-[#5C5852] block">Fabric & Craft</span>
              <span className="text-[#121210] font-medium">{product.fabricNote}</span>
            </div>
            <div>
              <span className="text-xs text-[#5C5852] block">Fit Profile</span>
              <span className="text-[#121210]">{product.fitNote}</span>
            </div>
          </div>

          {/* Size Selector */}
          <div>
            <div className="flex items-center justify-between text-xs mb-2.5">
              <span className="font-medium text-[#121210]">Select Size</span>
              <button
                type="button"
                onClick={onNavigateToSizeGuide}
                className="text-[#5C5852] underline underline-offset-4 hover:text-[#121210] cursor-pointer"
              >
                View Size Guide
              </button>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    aria-pressed={active}
                    className={`h-11 text-xs font-medium border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#121210] text-[#F6F3EC] border-[#121210]'
                        : 'bg-white text-[#121210] border-[#121210]/20 hover:border-[#121210]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#121210]">Quantity</span>
            <div className="inline-flex items-center border border-[#121210]/20 bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-10 h-10 inline-flex items-center justify-center hover:bg-[#ECE6DA] cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-10 text-center text-sm font-medium tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                aria-label="Increase quantity"
                className="w-10 h-10 inline-flex items-center justify-center hover:bg-[#ECE6DA] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Sticky Drawer Footer Actions */}
        <div className="p-6 bg-white border-t border-[#121210]/10 space-y-3">
          <button
            type="button"
            onClick={handleAdd}
            className="w-full h-12 px-5 inline-flex items-center justify-center gap-2 bg-[#121210] text-[#F6F3EC] text-sm font-medium hover:bg-[#2A2926] transition-colors cursor-pointer"
          >
            {addedFeedback ? (
              <>
                <Check className="w-4 h-4" />
                <span>Added to Bag</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Bag — {formatINR(product.priceInr * quantity)}</span>
              </>
            )}
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-12 px-5 inline-flex items-center justify-center gap-2 border border-[#121210]/30 bg-[#F6F3EC] text-[#121210] text-sm font-medium hover:bg-[#ECE6DA] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Order Directly on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
