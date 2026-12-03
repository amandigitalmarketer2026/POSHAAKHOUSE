import { MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { Product, ProductSize } from '../types';
import { buildWhatsAppProductUrl, formatINR } from '../utils/storeLogic';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product, preferredSize: ProductSize) => void;
}

export function ProductCard({ product, onSelectProduct }: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<ProductSize>('M');
  const [imgError, setImgError] = useState(false);

  const whatsappUrl = buildWhatsAppProductUrl(product.name, {
    size: selectedSize,
    priceInr: product.priceInr,
  });

  return (
    <article className="group bg-white border border-[#121210]/10 flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(18,18,16,0.06)]">
      {/* Product Photography Frame */}
      <button
        type="button"
        onClick={() => onSelectProduct(product, selectedSize)}
        aria-label={`View details for ${product.name}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECE6DA] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#121210]"
      >
        {!imgError ? (
          <img
            src={product.image}
            alt={`${product.name} in ${product.colorName}`}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgError(true)}
            className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
              product.imageClassName ?? ''
            }`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-[#ECE6DA] p-6 text-center">
            <span className="font-display text-2xl tracking-[0.14em] text-[#121210]">
              POSHAAKHOUSE
            </span>
            <span className="mt-2 text-xs text-[#5C5852]">{product.name}</span>
          </div>
        )}
      </button>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        {/* Clean Unboxed Metadata */}
        <div className="flex items-center justify-between gap-2 text-xs text-[#5C5852]">
          <div className="flex items-center gap-1.5 truncate">
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span>{product.wearStyle}</span>
          </div>
          {product.tag && (
            <span className="text-[#7B6746] font-medium whitespace-nowrap shrink-0">
              {product.tag}
            </span>
          )}
        </div>

        {/* Title & INR Price */}
        <div className="mt-2 flex items-baseline justify-between gap-4">
          <h3 className="font-display text-xl font-semibold text-[#121210] leading-snug">
            <button
              type="button"
              onClick={() => onSelectProduct(product, selectedSize)}
              className="text-left hover:underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#121210]"
            >
              {product.name}
            </button>
          </h3>
          <span className="text-[15px] font-semibold text-[#121210] tabular-nums whitespace-nowrap shrink-0">
            {formatINR(product.priceInr)}
          </span>
        </div>

        <p className="mt-2 text-sm text-[#5C5852] leading-relaxed line-clamp-2">
          {product.description}
        </p>

        {/* Size Options (S, M, L, XL, XXL) */}
        <div className="mt-5 pt-4 border-t border-[#121210]/8">
          <div className="flex items-center justify-between text-xs text-[#5C5852] mb-2">
            <span>Select Size</span>
            <span className="text-[#121210] font-medium">{product.colorName}</span>
          </div>
          <div className="grid grid-cols-5 gap-1.5" role="group" aria-label={`Sizes for ${product.name}`}>
            {product.sizes.map((size) => {
              const active = selectedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  aria-pressed={active}
                  aria-label={`Select size ${size} for ${product.name}`}
                  className={`h-9 text-xs font-medium border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#121210] ${
                    active
                      ? 'bg-[#121210] text-[#F6F3EC] border-[#121210]'
                      : 'bg-white text-[#121210] border-[#121210]/15 hover:border-[#121210]/50'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        {/* Actions: Shop Now & Order on WhatsApp */}
        <div className="mt-5 pt-1 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onSelectProduct(product, selectedSize)}
            className="h-10 px-3 text-xs font-medium tracking-wide bg-[#121210] text-[#F6F3EC] hover:bg-[#2A2926] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#121210]"
          >
            Shop Now
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Order ${product.name} size ${selectedSize} on WhatsApp`}
            className="h-10 px-3 inline-flex items-center justify-center gap-1.5 text-xs font-medium tracking-wide border border-[#121210]/25 bg-[#F6F3EC] text-[#121210] hover:bg-[#ECE6DA] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#121210]"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Order on WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
}
