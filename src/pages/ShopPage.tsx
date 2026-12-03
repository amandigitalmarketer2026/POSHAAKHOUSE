import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import { FILTER_CATEGORIES, PRODUCTS } from '../data/catalog';
import { FilterCategory, Product, ProductSize, SortOption } from '../types';
import { filterAndSortProducts } from '../utils/storeLogic';

interface ShopPageProps {
  selectedCategory: FilterCategory;
  onCategoryChange: (category: FilterCategory) => void;
  onSelectProduct: (product: Product, preferredSize: ProductSize) => void;
}

export function ShopPage({
  selectedCategory,
  onCategoryChange,
  onSelectProduct,
}: ShopPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('featured');

  const visibleProducts = useMemo(
    () =>
      filterAndSortProducts(PRODUCTS, {
        category: selectedCategory,
        search: searchQuery,
        sort: sortOption,
      }),
    [selectedCategory, searchQuery, sortOption]
  );

  const resetFilters = () => {
    onCategoryChange('All');
    setSearchQuery('');
    setSortOption('featured');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Page Header */}
      <div className="pb-8 border-b border-[#121210]/10">
        <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#5C5852]">
          POSHAAKHOUSE Catalog · INR (₹)
        </p>
        <div className="mt-2 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#121210]">
            Shop Collection
          </h1>
          <p className="text-sm text-[#5C5852] max-w-md">
            Tailored shirts, heavyweight Supima tees, pleated trousers, selvedge denim, and structured outerwear. Available in S through XXL.
          </p>
        </div>
      </div>

      {/* Category Filter Tabs + Search & Sort Toolbar */}
      <div className="py-6 space-y-5 border-b border-[#121210]/10">
        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Product category filters"
          className="flex items-center gap-2 overflow-x-auto pb-1"
        >
          {FILTER_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCategoryChange(category)}
                className={`h-10 px-4 text-xs font-medium tracking-wide border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#121210] ${
                  active
                    ? 'bg-[#121210] text-[#F6F3EC] border-[#121210]'
                    : 'bg-white text-[#121210] border-[#121210]/15 hover:border-[#121210]/50'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-[#5C5852] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <label htmlFor="shop-search" className="sr-only">
              Search menswear collection
            </label>
            <input
              id="shop-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search shirts, linen, selvedge, formal..."
              className="w-full h-11 pl-10 pr-9 bg-white border border-[#121210]/15 text-sm text-[#121210] placeholder:text-[#5C5852] focus:outline-none focus:border-[#121210]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5C5852] hover:text-[#121210] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4">
            <span className="text-xs text-[#5C5852] tabular-nums whitespace-nowrap">
              {visibleProducts.length} {visibleProducts.length === 1 ? 'garment' : 'garments'}
            </span>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#5C5852]" aria-hidden="true" />
              <label htmlFor="shop-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="shop-sort"
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value as SortOption)}
                className="h-11 px-3 bg-white border border-[#121210]/15 text-xs font-medium text-[#121210] focus:outline-none focus:border-[#121210] cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="newest">Sort: New Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid or Empty State */}
      {visibleProducts.length === 0 ? (
        <div className="my-16 py-16 px-6 bg-white border border-[#121210]/10 text-center max-w-lg mx-auto">
          <h2 className="font-display text-2xl font-semibold text-[#121210]">
            No garments match your selection
          </h2>
          <p className="mt-2 text-sm text-[#5C5852]">
            Try clearing your search or switching back to all categories to view the full collection.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 px-6 py-3 bg-[#121210] text-[#F6F3EC] text-xs font-medium tracking-wide hover:bg-[#2A2926] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      )}
    </div>
  );
}
