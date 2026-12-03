import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useEffect } from 'react';
import { CartItem, ProductSize } from '../types';
import { buildWhatsAppBagUrl, calculateBagTotals, formatINR } from '../utils/storeLogic';

interface BagDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, size: ProductSize, delta: number) => void;
  onRemoveItem: (productId: string, size: ProductSize) => void;
  onExploreShop: () => void;
}

export function BagDrawer({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onExploreShop,
}: BagDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const { itemCount, subtotal } = calculateBagTotals(items);
  const whatsappBagUrl = buildWhatsAppBagUrl(items);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#121210]/45 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="bag-drawer-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-[#F6F3EC] text-[#121210] h-full flex flex-col shadow-2xl border-l border-[#121210]/15"
      >
        <div className="px-6 py-4 border-b border-[#121210]/10 bg-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4" />
            <h2 id="bag-drawer-title" className="font-display text-2xl font-semibold">
              Shopping Bag ({itemCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="w-9 h-9 inline-flex items-center justify-center border border-[#121210]/15 bg-[#F6F3EC] hover:bg-[#ECE6DA] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-10 h-10 text-[#5C5852] mb-4" strokeWidth={1.3} />
              <h3 className="font-display text-2xl font-semibold text-[#121210]">
                Your bag is empty
              </h3>
              <p className="mt-2 text-sm text-[#5C5852] max-w-xs leading-relaxed">
                Explore our tailored shirts, Supima tees, pleated trousers, and outerwear to build your selection.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onExploreShop();
                }}
                className="mt-6 px-6 py-3 bg-[#121210] text-[#F6F3EC] text-xs font-medium tracking-wide hover:bg-[#2A2926] transition-colors cursor-pointer"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={`${item.product.id}-${item.size}`}
                  className="bg-white border border-[#121210]/10 p-4 flex gap-4"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    referrerPolicy="no-referrer"
                    className={`w-20 h-24 object-cover bg-[#ECE6DA] shrink-0 ${
                      item.product.imageClassName ?? ''
                    }`}
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg font-semibold leading-snug text-[#121210]">
                          {item.product.name}
                        </h3>
                        <p className="text-xs text-[#5C5852] mt-0.5">
                          Size {item.size} · {item.product.colorName}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.product.id, item.size)}
                        aria-label={`Remove ${item.product.name} size ${item.size}`}
                        className="text-[#5C5852] hover:text-[#121210] p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#121210]/15">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.product.id, item.size, -1)}
                          aria-label={`Decrease quantity for ${item.product.name}`}
                          className="w-8 h-8 inline-flex items-center justify-center hover:bg-[#F6F3EC] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-xs font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.product.id, item.size, 1)}
                          aria-label={`Increase quantity for ${item.product.name}`}
                          className="w-8 h-8 inline-flex items-center justify-center hover:bg-[#F6F3EC] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-[#121210] tabular-nums">
                        {formatINR(item.product.priceInr * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 bg-white border-t border-[#121210]/10 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#5C5852]">Estimated Subtotal</span>
              <span className="text-lg font-semibold text-[#121210] tabular-nums">
                {formatINR(subtotal)}
              </span>
            </div>
            <p className="text-xs text-[#5C5852] leading-relaxed">
              Send your bag directly to POSHAAKHOUSE Client Concierge on WhatsApp (+91 9667982217) to confirm availability and arrange payment & dispatch.
            </p>
            <a
              href={whatsappBagUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-12 px-5 inline-flex items-center justify-center gap-2 bg-[#121210] text-[#F6F3EC] text-sm font-medium hover:bg-[#2A2926] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Order Bag on WhatsApp</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
