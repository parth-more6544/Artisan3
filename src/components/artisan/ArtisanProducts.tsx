import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import {
  PlusCircle,
  Edit2,
  Trash2,
  Copy,
  Eye,
  CheckCircle2,
  AlertTriangle,
  Search,
  Filter,
  Layers
} from 'lucide-react';
import { Product, ProductStatus } from '../../types';

interface ArtisanProductsProps {
  onAddNew: () => void;
  onViewProduct: (productId: string) => void;
}

export const ArtisanProducts: React.FC<ArtisanProductsProps> = ({ onAddNew, onViewProduct }) => {
  const { artisan } = useAuth();
  const { products, updateProduct, deleteProduct, addProduct } = useStore();

  const [filter, setFilter] = useState<'all' | 'published' | 'draft' | 'low_stock'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingPriceId, setEditingPriceId] = useState<string | null>(null);
  const [newPrice, setNewPrice] = useState<number>(0);

  // Filter products for this artisan (or show all if artisan has none)
  const myProducts = products.filter((p) => p.artisanId === artisan?.id || true);

  const filteredProducts = myProducts.filter((p) => {
    if (filter === 'published' && p.status !== 'published') return false;
    if (filter === 'draft' && p.status !== 'draft') return false;
    if (filter === 'low_stock' && p.stockQuantity > 5) return false;
    if (searchQuery) {
      return (
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return true;
  });

  const handleStockChange = (productId: string, delta: number) => {
    const prod = products.find((p) => p.id === productId);
    if (prod) {
      const newStock = Math.max(0, prod.stockQuantity + delta);
      updateProduct(productId, {
        stockQuantity: newStock,
        status: newStock === 0 ? 'out_of_stock' : newStock <= 5 ? 'low_stock' : 'published'
      });
    }
  };

  const handlePriceSave = (productId: string) => {
    if (newPrice > 0) {
      updateProduct(productId, { price: newPrice });
    }
    setEditingPriceId(null);
  };

  const handleDuplicate = (product: Product) => {
    addProduct({
      ...product,
      title: `${product.title} (Copy)`,
      status: 'draft'
    });
  };

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6 animate-fadeIn">
      {/* Header with Title and Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-heritage-lightBeige">
        <div>
          <h1 className="font-serif font-bold text-3xl text-heritage-deepBrown">
            My Product Catalog (मेरी उत्पाद सूची)
          </h1>
          <p className="text-xs text-heritage-mutedBrown mt-1">
            Manage your digital craft inventory, stock levels, and selling prices.
          </p>
        </div>

        <button
          onClick={onAddNew}
          className="px-5 py-3 rounded-xl bg-heritage-terracotta hover:bg-heritage-terracottaDark text-white font-bold text-xs uppercase tracking-wider shadow-md transition flex items-center justify-center gap-2"
        >
          <PlusCircle className="w-4 h-4" />
          <span>+ Add New Product</span>
        </button>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-heritage-sandLight shadow-sm">
        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              filter === 'all'
                ? 'bg-heritage-terracotta text-white shadow-sm'
                : 'text-heritage-mutedBrown hover:bg-heritage-cream'
            }`}
          >
            All Products ({myProducts.length})
          </button>
          <button
            onClick={() => setFilter('published')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              filter === 'published'
                ? 'bg-heritage-terracotta text-white shadow-sm'
                : 'text-heritage-mutedBrown hover:bg-heritage-cream'
            }`}
          >
            Published ({myProducts.filter((p) => p.status === 'published').length})
          </button>
          <button
            onClick={() => setFilter('draft')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              filter === 'draft'
                ? 'bg-heritage-terracotta text-white shadow-sm'
                : 'text-heritage-mutedBrown hover:bg-heritage-cream'
            }`}
          >
            Drafts ({myProducts.filter((p) => p.status === 'draft').length})
          </button>
          <button
            onClick={() => setFilter('low_stock')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              filter === 'low_stock'
                ? 'bg-heritage-terracotta text-white shadow-sm'
                : 'text-heritage-mutedBrown hover:bg-heritage-cream'
            }`}
          >
            Low Stock ({myProducts.filter((p) => p.stockQuantity <= 5).length})
          </button>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-heritage-mutedBrown" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search my products..."
            className="w-full pl-8 pr-3 py-2 bg-heritage-surface border border-heritage-sandLight rounded-xl text-xs text-heritage-deepBrown focus:outline-none focus:border-heritage-terracotta"
          />
        </div>
      </div>

      {/* Product List Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border-2 border-dashed border-heritage-sandLight p-8 space-y-4">
          <div className="w-16 h-16 rounded-full bg-heritage-cream text-heritage-terracotta flex items-center justify-center mx-auto">
            <Layers className="w-8 h-8" />
          </div>
          <h3 className="font-serif font-bold text-xl text-heritage-deepBrown">
            Your digital shop is waiting for its first product.
          </h3>
          <p className="text-xs text-heritage-mutedBrown max-w-sm mx-auto">
            Use our AI Creation Wizard to photograph and speak about your craft in under 2 minutes.
          </p>
          <button
            onClick={onAddNew}
            className="px-6 py-3 rounded-xl bg-heritage-terracotta text-white text-xs font-bold uppercase tracking-wider"
          >
            + Create First Listing
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-3xl border-2 border-heritage-sandLight/80 hover:border-heritage-gold shadow-heritage hover:shadow-heritage-hover transition flex flex-col justify-between overflow-hidden group"
            >
              {/* Product Image & Badges */}
              <div className="relative aspect-video overflow-hidden bg-heritage-cream/40">
                <img
                  src={p.enhancedImage || p.originalImage}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <div className="absolute top-3 left-3 bg-heritage-deepBrown/85 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full capitalize">
                  {p.category}
                </div>
                <div
                  className={`absolute top-3 right-3 text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-sm ${
                    p.status === 'published'
                      ? 'bg-green-700 text-white'
                      : p.status === 'draft'
                      ? 'bg-amber-600 text-white'
                      : 'bg-red-700 text-white'
                  }`}
                >
                  {p.status === 'published' ? '● Live on Market' : p.status}
                </div>
              </div>

              {/* Product Info */}
              <div className="p-5 space-y-3">
                <h3 className="font-serif font-bold text-base text-heritage-deepBrown line-clamp-1">
                  {p.title}
                </h3>
                <p className="text-xs text-heritage-mutedBrown line-clamp-2 leading-relaxed">
                  {p.shortDesc}
                </p>

                {/* Price & Stock Adjustment */}
                <div className="bg-heritage-cream/40 p-3 rounded-xl border border-heritage-sandLight flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[10px] text-heritage-mutedBrown block">Price:</span>
                    {editingPriceId === p.id ? (
                      <div className="flex items-center gap-1 mt-0.5">
                        <span className="font-bold">₹</span>
                        <input
                          type="number"
                          value={newPrice}
                          onChange={(e) => setNewPrice(Number(e.target.value))}
                          className="w-16 p-1 text-xs font-bold border border-heritage-terracotta rounded"
                        />
                        <button
                          onClick={() => handlePriceSave(p.id)}
                          className="text-[10px] px-1.5 py-0.5 bg-heritage-terracotta text-white rounded font-bold"
                        >
                          Save
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5">
                        <span className="font-serif font-bold text-base text-heritage-terracotta">
                          ₹{p.price.toLocaleString('en-IN')}
                        </span>
                        <button
                          onClick={() => {
                            setEditingPriceId(p.id);
                            setNewPrice(p.price);
                          }}
                          className="text-heritage-mutedBrown hover:text-heritage-terracotta"
                          title="Edit price"
                        >
                          <Edit2 className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-heritage-mutedBrown block">Stock Available:</span>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <button
                        onClick={() => handleStockChange(p.id, -1)}
                        className="w-5 h-5 rounded bg-heritage-cream border border-heritage-sandLight flex items-center justify-center font-bold text-xs"
                      >
                        -
                      </button>
                      <span className="font-bold text-xs text-heritage-deepBrown px-1">
                        {p.stockQuantity}
                      </span>
                      <button
                        onClick={() => handleStockChange(p.id, 1)}
                        className="w-5 h-5 rounded bg-heritage-cream border border-heritage-sandLight flex items-center justify-center font-bold text-xs"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Engagement stats */}
                <div className="flex items-center justify-between text-[11px] text-heritage-mutedBrown pt-1 border-t border-heritage-lightBeige">
                  <span className="flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5 text-heritage-goldDark" /> {p.views} views
                  </span>
                  <span>{p.ordersCount} direct orders</span>
                </div>
              </div>

              {/* Action Buttons Toolbar */}
              <div className="bg-heritage-cream/20 px-5 py-3 border-t border-heritage-lightBeige flex items-center justify-between text-xs">
                <button
                  onClick={() => onViewProduct(p.id)}
                  className="font-bold text-heritage-terracotta hover:underline flex items-center gap-1"
                >
                  <Eye className="w-3.5 h-3.5" /> View Listing
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleDuplicate(p)}
                    title="Duplicate Listing"
                    className="p-1.5 rounded-lg hover:bg-heritage-cream text-heritage-mutedBrown hover:text-heritage-deepBrown transition"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => deleteProduct(p.id)}
                    title="Delete Product"
                    className="p-1.5 rounded-lg hover:bg-red-50 text-heritage-mutedBrown hover:text-red-600 transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
