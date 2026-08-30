import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Product } from '../../types';
import {
  Search,
  Camera,
  Filter,
  Heart,
  ShieldCheck,
  MapPin,
  Sparkles,
  ArrowUpDown,
  Layers,
  ChevronDown
} from 'lucide-react';

interface BuyerMarketplaceProps {
  onSelectProduct: (product: Product) => void;
  onOpenImageSearch: () => void;
  selectedCategory?: string;
}

export const BuyerMarketplace: React.FC<BuyerMarketplaceProps> = ({
  onSelectProduct,
  onOpenImageSearch,
  selectedCategory
}) => {
  const { products, wishlist, toggleWishlist } = useStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>(selectedCategory || 'All');
  const [priceFilter, setPriceFilter] = useState<'all' | 'under1000' | '1000to5000' | 'above5000'>('all');
  const [sortBy, setSortBy] = useState<'recommended' | 'priceLow' | 'priceHigh' | 'mostViewed'>('recommended');

  const categories = [
    'All',
    'Textiles & Handloom',
    'Pottery & Ceramics',
    'Jute & Natural Fibres',
    'Terracotta & Clay Craft',
    'Folk Paintings & Art',
    'Wood & Bamboo Craft'
  ];

  // Filtering
  const filteredProducts = products
    .filter((p) => {
      if (activeCategory !== 'All' && p.category !== activeCategory) return false;
      if (priceFilter === 'under1000' && p.price >= 1000) return false;
      if (priceFilter === '1000to5000' && (p.price < 1000 || p.price > 5000)) return false;
      if (priceFilter === 'above5000' && p.price <= 5000) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          p.title.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.artisanName.toLowerCase().includes(q) ||
          p.region.toLowerCase().includes(q) ||
          p.keywords.some((k) => k.toLowerCase().includes(q))
        );
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'priceLow') return a.price - b.price;
      if (sortBy === 'priceHigh') return b.price - a.price;
      if (sortBy === 'mostViewed') return b.views - a.views;
      return b.confidenceScore - a.confidenceScore;
    });

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 animate-fadeIn">
      {/* Marketplace Context Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-heritage-deepBrown via-heritage-deepBrown/90 to-heritage-terracotta text-white p-8 sm:p-12 shadow-2xl border-2 border-heritage-gold">
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-heritage-gold/20 border border-heritage-gold/50 text-heritage-gold text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Direct Artisan Marketplace</span>
          </div>

          <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
            Discover India’s <br />
            <span className="text-heritage-gold italic">Handmade Heritage</span>
          </h1>

          <p className="text-xs sm:text-sm text-heritage-cream/90 font-medium leading-relaxed">
            Find authentic GI-certified products directly from skilled artisans and master weavers across India with transparent pricing and zero middleman markup.
          </p>

          {/* Universal Search + AI Image Search */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 max-w-xl">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-heritage-mutedBrown" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search crafts, products, materials, or artisans..."
                className="w-full pl-10 pr-4 py-3 bg-white rounded-xl text-xs font-medium text-heritage-deepBrown focus:outline-none shadow-md"
              />
            </div>

            <button
              onClick={onOpenImageSearch}
              className="px-4 py-3 bg-heritage-gold hover:bg-heritage-goldDark text-heritage-deepBrown text-xs font-bold rounded-xl transition shadow-md flex items-center justify-center gap-1.5 shrink-0"
            >
              <Camera className="w-4 h-4 text-heritage-terracotta" />
              <span>Search By Image</span>
            </button>
          </div>
        </div>
      </div>

      {/* Category Pills & Filters */}
      <div className="space-y-4">
        {/* Horizontal Category Chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                activeCategory === cat
                  ? 'bg-heritage-terracotta text-white shadow-sm'
                  : 'bg-white text-heritage-deepBrown border border-heritage-sandLight hover:border-heritage-gold'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Filter Toolbar: Price Filter & Sorting */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-heritage-sandLight shadow-sm">
          <div className="flex items-center gap-2 text-xs font-semibold text-heritage-deepBrown">
            <Filter className="w-3.5 h-3.5 text-heritage-terracotta" />
            <span className="text-heritage-mutedBrown">Price:</span>
            <select
              value={priceFilter}
              onChange={(e: any) => setPriceFilter(e.target.value)}
              className="p-1.5 bg-heritage-cream/40 border border-heritage-sandLight rounded-lg text-xs font-bold text-heritage-deepBrown focus:outline-none"
            >
              <option value="all">All Prices</option>
              <option value="under1000">Under ₹1,000</option>
              <option value="1000to5000">₹1,000 – ₹5,000</option>
              <option value="above5000">Above ₹5,000</option>
            </select>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-heritage-deepBrown">
            <ArrowUpDown className="w-3.5 h-3.5 text-heritage-terracotta" />
            <span className="text-heritage-mutedBrown">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e: any) => setSortBy(e.target.value)}
              className="p-1.5 bg-heritage-cream/40 border border-heritage-sandLight rounded-lg text-xs font-bold text-heritage-deepBrown focus:outline-none"
            >
              <option value="recommended">AI Recommended</option>
              <option value="priceLow">Price: Low to High</option>
              <option value="priceHigh">Price: High to Low</option>
              <option value="mostViewed">Most Viewed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Cards Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border-2 border-dashed border-heritage-sandLight p-8 space-y-3">
          <p className="font-serif font-bold text-xl text-heritage-deepBrown">
            No authentic handicrafts matched your search filters.
          </p>
          <button
            onClick={() => {
              setActiveCategory('All');
              setPriceFilter('all');
              setSearchQuery('');
            }}
            className="px-4 py-2 bg-heritage-terracotta text-white rounded-xl text-xs font-bold"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
            const isSaved = wishlist.includes(product.id);

            return (
              <div
                key={product.id}
                className="bg-white rounded-3xl border-2 border-heritage-sandLight/80 hover:border-heritage-gold shadow-heritage hover:shadow-heritage-hover transition flex flex-col justify-between overflow-hidden group cursor-pointer"
                onClick={() => onSelectProduct(product)}
              >
                {/* Product Image & Wishlist Overlay */}
                <div className="relative aspect-square overflow-hidden bg-heritage-cream/30">
                  <img
                    src={product.enhancedImage || product.originalImage}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-heritage-deepBrown/85 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full capitalize">
                    {product.category}
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(product.id);
                    }}
                    className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition ${
                      isSaved
                        ? 'bg-heritage-cream text-heritage-terracotta'
                        : 'bg-white/80 text-heritage-mutedBrown hover:text-heritage-terracotta'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {/* Card Content */}
                <div className="p-5 space-y-3">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-heritage-mutedBrown block flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-heritage-terracotta" /> {product.artisanName} • {product.region}
                    </span>
                    <h3 className="font-serif font-bold text-base text-heritage-deepBrown line-clamp-1 group-hover:text-heritage-terracotta transition">
                      {product.title}
                    </h3>
                    <p className="text-xs text-heritage-mutedBrown line-clamp-2 leading-relaxed">
                      {product.shortDesc}
                    </p>
                  </div>

                  {/* Pricing and Stock */}
                  <div className="flex items-center justify-between pt-2 border-t border-heritage-lightBeige">
                    <span className="font-serif font-bold text-xl text-heritage-terracotta">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-green-700 font-bold bg-green-50 px-2 py-0.5 rounded border border-green-200">
                      GI Certified
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
