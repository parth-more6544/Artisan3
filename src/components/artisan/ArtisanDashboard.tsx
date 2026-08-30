import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import {
  TrendingUp,
  Eye,
  ShoppingBag,
  Users,
  AlertCircle,
  Sparkles,
  ArrowUpRight,
  Package,
  Calendar,
  CheckCircle2
} from 'lucide-react';

interface ArtisanDashboardProps {
  onNavigate: (tab: string) => void;
  onAddNewProduct: () => void;
}

export const ArtisanDashboard: React.FC<ArtisanDashboardProps> = ({ onNavigate, onAddNewProduct }) => {
  const { artisan } = useAuth();
  const { products, rfqs, customOrders, inquiries } = useStore();

  const myProducts = products.filter((p) => p.artisanId === artisan?.id);
  const bestSeller = myProducts.length > 0 ? myProducts.sort((a, b) => b.ordersCount - a.ordersCount)[0] : null;

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 animate-fadeIn">
      {/* Title & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-heritage-lightBeige">
        <div>
          <h1 className="font-serif font-bold text-3xl text-heritage-deepBrown">
            Artisan Business Hub (व्यापार विश्लेषण)
          </h1>
          <p className="text-xs text-heritage-mutedBrown mt-1">
            Real-time shop views, active buyer opportunities, and production advice.
          </p>
        </div>

        <button
          onClick={onAddNewProduct}
          className="px-5 py-3 rounded-xl bg-heritage-terracotta hover:bg-heritage-terracottaDark text-white font-bold text-xs uppercase tracking-wider shadow-md transition"
        >
          + Add New Product
        </button>
      </div>

      {/* 4 Core Stat Cards in Warm Heritage Tones */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white rounded-3xl p-6 border-2 border-heritage-sandLight shadow-heritage flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-heritage-mutedBrown uppercase tracking-wider block">
              Active Catalog
            </span>
            <span className="font-serif font-bold text-3xl text-heritage-deepBrown mt-1 block">
              {myProducts.length}
            </span>
            <span className="text-[11px] text-green-700 font-semibold flex items-center gap-1 mt-1">
              <ArrowUpRight className="w-3.5 h-3.5" /> +2 this month
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-heritage-cream text-heritage-terracotta flex items-center justify-center">
            <Package className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border-2 border-heritage-sandLight shadow-heritage flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-heritage-mutedBrown uppercase tracking-wider block">
              Total Buyer Views
            </span>
            <span className="font-serif font-bold text-3xl text-heritage-deepBrown mt-1 block">
              1,250
            </span>
            <span className="text-[11px] text-green-700 font-semibold flex items-center gap-1 mt-1">
              <ArrowUpRight className="w-3.5 h-3.5" /> +18% organic reach
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-heritage-gold/20 text-heritage-darkBrown flex items-center justify-center">
            <Eye className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border-2 border-heritage-sandLight shadow-heritage flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-heritage-mutedBrown uppercase tracking-wider block">
              Interested Buyers
            </span>
            <span className="font-serif font-bold text-3xl text-heritage-deepBrown mt-1 block">
              38
            </span>
            <span className="text-[11px] text-heritage-terracotta font-semibold block mt-1">
              4 pending inquiries
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-heritage-terracotta/10 text-heritage-terracotta flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-heritage-terracotta to-heritage-warmClay text-white rounded-3xl p-6 shadow-heritage flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-heritage-gold uppercase tracking-wider block">
              Estimated Revenue
            </span>
            <span className="font-serif font-bold text-3xl text-white mt-1 block">
              ₹32,500
            </span>
            <span className="text-[11px] text-heritage-cream font-medium block mt-1">
              12 Orders completed
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-white/20 text-white flex items-center justify-center">
            <ShoppingBag className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* 2-Column Split: Best Seller & Seasonal Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Best Seller Card */}
        {bestSeller && (
          <div className="bg-white rounded-3xl p-6 border-2 border-heritage-sandLight shadow-heritage space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-heritage-terracotta uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Best-Selling Craft
              </span>
              <span className="text-[11px] font-semibold text-green-700 bg-green-50 px-2 py-0.5 rounded-md border border-green-200">
                Top Performer
              </span>
            </div>

            <div className="flex items-center gap-4 bg-heritage-cream/40 p-4 rounded-2xl border border-heritage-sandLight">
              <img
                src={bestSeller.enhancedImage || bestSeller.originalImage}
                alt={bestSeller.title}
                className="w-20 h-20 rounded-xl object-cover border border-heritage-sandLight"
              />
              <div className="space-y-1">
                <h4 className="font-serif font-bold text-base text-heritage-deepBrown">
                  {bestSeller.title}
                </h4>
                <p className="text-xs font-bold text-heritage-terracotta">
                  ₹{bestSeller.price.toLocaleString('en-IN')}{' '}
                  <span className="text-heritage-mutedBrown font-normal text-[11px]">
                    ({bestSeller.ordersCount} sold)
                  </span>
                </p>
                <p className="text-[11px] text-heritage-mutedBrown">
                  Stock remaining: {bestSeller.stockQuantity} units
                </p>
              </div>
            </div>

            <div className="p-3 bg-heritage-surface rounded-xl border border-heritage-sandLight text-xs text-heritage-deepBrown flex items-center justify-between">
              <span>AI Recommendation:</span>
              <span className="font-bold text-heritage-terracotta">
                Increase production by 10-15 pieces before Diwali
              </span>
            </div>
          </div>
        )}

        {/* Live Buyer Enquiries Snapshot */}
        <div className="bg-white rounded-3xl p-6 border-2 border-heritage-sandLight shadow-heritage space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-bold text-lg text-heritage-deepBrown">
              New RFQs & Custom Orders
            </h3>
            <button
              onClick={() => onNavigate('opportunities')}
              className="text-xs font-bold text-heritage-terracotta hover:underline"
            >
              View All ({rfqs.length + customOrders.length}) →
            </button>
          </div>

          <div className="space-y-3">
            {rfqs.slice(0, 2).map((r) => (
              <div
                key={r.id}
                className="p-3.5 rounded-2xl bg-heritage-cream/40 border border-heritage-sandLight flex items-center justify-between text-xs"
              >
                <div>
                  <span className="font-bold text-heritage-deepBrown block">{r.productName}</span>
                  <span className="text-[10px] text-heritage-mutedBrown">
                    Qty: {r.quantity} • Target: ₹{r.targetUnitPrice}/unit • {r.buyerLocation}
                  </span>
                </div>
                <button
                  onClick={() => onNavigate('opportunities')}
                  className="px-3 py-1.5 rounded-xl bg-heritage-terracotta text-white font-bold text-[11px]"
                >
                  Quote
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
