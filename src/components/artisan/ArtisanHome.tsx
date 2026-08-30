import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import { useLanguage } from '../../context/LanguageContext';
import {
  PlusCircle,
  Mic,
  Camera,
  TrendingUp,
  Package,
  Sparkles,
  ArrowRight,
  Eye,
  ShoppingBag,
  Users,
  AlertCircle
} from 'lucide-react';

interface ArtisanHomeProps {
  onStartWizard: () => void;
  onNavigate: (tab: string) => void;
}

export const ArtisanHome: React.FC<ArtisanHomeProps> = ({ onStartWizard, onNavigate }) => {
  const { artisan } = useAuth();
  const { products, rfqs, customOrders } = useStore();
  const { t } = useLanguage();

  const myProducts = products.filter((p) => p.artisanId === artisan?.id);
  const totalViews = myProducts.reduce((acc, p) => acc + p.views, 0);
  const totalSalesCount = myProducts.reduce((acc, p) => acc + p.ordersCount, 0);

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10 animate-fadeIn">
      {/* Artisan Hero Banner with Heritage Mood */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-heritage-deepBrown via-heritage-deepBrown/90 to-heritage-terracotta text-white p-8 sm:p-12 shadow-2xl border-2 border-heritage-gold">
        {/* Subtle decorative background image */}
        <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-20 pointer-events-none hidden md:block">
          <img
            src="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=600"
            alt="Craft Background"
            className="w-full h-full object-cover object-center"
          />
        </div>

        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-heritage-gold/20 border border-heritage-gold/50 text-heritage-gold text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Virtual Business Manager</span>
          </div>

          <p className="text-sm font-semibold text-heritage-sandLight">
            {t('namaste')}, {artisan?.name || 'Master Artisan'} 🙏
          </p>

          <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
            Turn Your Craft Into A <br />
            <span className="text-heritage-gold italic">Digital Business</span>
          </h1>

          <p className="text-xs sm:text-sm text-heritage-cream/90 font-medium leading-relaxed">
            Photograph it. Speak about it in your language. Let AI handle background removal, pricing, cataloging, and matching with buyers.
          </p>

          {/* Primary Action Buttons */}
          <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              onClick={onStartWizard}
              className="px-6 py-3.5 rounded-xl bg-heritage-terracotta hover:bg-heritage-terracottaDark text-white font-bold text-xs uppercase tracking-wider shadow-lg transition flex items-center justify-center gap-2 group ring-2 ring-heritage-gold/40 active:scale-98"
            >
              <PlusCircle className="w-4 h-4 text-heritage-gold" />
              <span>+ Add New Product (नया उत्पाद जोड़ें)</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onStartWizard}
              className="px-5 py-3.5 rounded-xl bg-heritage-gold hover:bg-heritage-goldDark text-heritage-deepBrown font-bold text-xs uppercase tracking-wider shadow-md transition flex items-center justify-center gap-2 active:scale-98"
            >
              <Mic className="w-4 h-4 text-heritage-terracotta" />
              <span>Speak to Create Catalog</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4 Large Visual Quick Actions Cards (Visible without scrolling much) */}
      <div className="space-y-4">
        <h2 className="font-serif font-bold text-2xl text-heritage-deepBrown">
          Quick Artisan Actions
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1: Capture Product */}
          <div
            onClick={onStartWizard}
            className="group bg-white rounded-3xl p-6 border-2 border-heritage-sandLight/80 hover:border-heritage-terracotta shadow-heritage hover:shadow-heritage-hover cursor-pointer transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-heritage-cream text-heritage-terracotta flex items-center justify-center group-hover:scale-105 transition-transform shadow-sm">
                <Camera className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-lg text-heritage-deepBrown">
                1. Capture Product
              </h3>
              <p className="text-xs text-heritage-mutedBrown">
                Snap workshop photo; AI cleans background and adjusts lighting.
              </p>
            </div>
            <div className="pt-4 flex items-center gap-1 text-xs font-bold text-heritage-terracotta group-hover:translate-x-1 transition-transform">
              <span>Open Studio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 2: Voice Catalog */}
          <div
            onClick={onStartWizard}
            className="group bg-white rounded-3xl p-6 border-2 border-heritage-sandLight/80 hover:border-heritage-gold shadow-heritage hover:shadow-heritage-hover cursor-pointer transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-heritage-gold/20 text-heritage-darkBrown flex items-center justify-center group-hover:scale-105 transition-transform shadow-sm">
                <Mic className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-lg text-heritage-deepBrown">
                2. Voice Catalog
              </h3>
              <p className="text-xs text-heritage-mutedBrown">
                Speak in Hindi, Marathi, Bengali, Tamil, etc. No typing required.
              </p>
            </div>
            <div className="pt-4 flex items-center gap-1 text-xs font-bold text-heritage-darkBrown group-hover:translate-x-1 transition-transform">
              <span>Speak Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 3: AI Price Assistant */}
          <div
            onClick={onStartWizard}
            className="group bg-white rounded-3xl p-6 border-2 border-heritage-sandLight/80 hover:border-heritage-warmClay shadow-heritage hover:shadow-heritage-hover cursor-pointer transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-heritage-warmClay/10 text-heritage-warmClay flex items-center justify-center group-hover:scale-105 transition-transform shadow-sm">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-lg text-heritage-deepBrown">
                3. AI Price Assistant
              </h3>
              <p className="text-xs text-heritage-mutedBrown">
                Calculates material costs and benchmarks real market price ranges.
              </p>
            </div>
            <div className="pt-4 flex items-center gap-1 text-xs font-bold text-heritage-warmClay group-hover:translate-x-1 transition-transform">
              <span>Check Pricing</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 4: My Products */}
          <div
            onClick={() => onNavigate('products')}
            className="group bg-white rounded-3xl p-6 border-2 border-heritage-sandLight/80 hover:border-heritage-deepBrown shadow-heritage hover:shadow-heritage-hover cursor-pointer transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-heritage-deepBrown/10 text-heritage-deepBrown flex items-center justify-center group-hover:scale-105 transition-transform shadow-sm">
                <Package className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-lg text-heritage-deepBrown">
                4. My Products
              </h3>
              <p className="text-xs text-heritage-mutedBrown">
                Manage stock, update pricing, and track live buyer views ({myProducts.length} items).
              </p>
            </div>
            <div className="pt-4 flex items-center gap-1 text-xs font-bold text-heritage-deepBrown group-hover:translate-x-1 transition-transform">
              <span>View Inventory</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </div>

      {/* Snapshot Performance & Demand Prediction Alert */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Metric Cards */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border-2 border-heritage-sandLight shadow-heritage space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-bold text-lg text-heritage-deepBrown">
              Shop Performance Summary
            </h3>
            <button
              onClick={() => onNavigate('dashboard')}
              className="text-xs font-bold text-heritage-terracotta hover:underline"
            >
              Full Analytics →
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="bg-heritage-cream/40 p-4 rounded-2xl border border-heritage-sandLight">
              <span className="text-[10px] font-bold text-heritage-mutedBrown uppercase block">My Products</span>
              <span className="font-serif font-bold text-2xl text-heritage-deepBrown mt-1 block">
                {myProducts.length || 24}
              </span>
            </div>

            <div className="bg-heritage-cream/40 p-4 rounded-2xl border border-heritage-sandLight">
              <span className="text-[10px] font-bold text-heritage-mutedBrown uppercase block">Total Views</span>
              <span className="font-serif font-bold text-2xl text-heritage-deepBrown mt-1 block">
                {totalViews || 1250}
              </span>
            </div>

            <div className="bg-heritage-cream/40 p-4 rounded-2xl border border-heritage-sandLight">
              <span className="text-[10px] font-bold text-heritage-mutedBrown uppercase block">Orders Fulfilled</span>
              <span className="font-serif font-bold text-2xl text-heritage-deepBrown mt-1 block">
                {totalSalesCount || 38}
              </span>
            </div>

            <div className="bg-gradient-to-br from-heritage-terracotta to-heritage-warmClay text-white p-4 rounded-2xl shadow-md">
              <span className="text-[10px] font-bold text-heritage-gold uppercase block">Est. Revenue</span>
              <span className="font-serif font-bold text-xl text-white mt-1 block">
                ₹32,500
              </span>
            </div>
          </div>
        </div>

        {/* AI Seasonal Demand Card */}
        <div className="bg-gradient-to-br from-heritage-cream to-heritage-softGoldBeige/40 rounded-3xl p-6 border-2 border-heritage-gold shadow-md flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-heritage-terracotta uppercase">
              <Sparkles className="w-4 h-4 text-heritage-goldDark" />
              <span>AI Demand Forecast</span>
            </div>
            <h4 className="font-serif font-bold text-lg text-heritage-deepBrown">
              ↑ High Festive Demand Expected
            </h4>
            <p className="text-xs text-heritage-mutedBrown leading-relaxed">
              "Buyer searches for handcrafted home decor & wedding gifts are surging by 45%. Consider preparing 15–20 additional pieces."
            </p>
          </div>

          <button
            onClick={() => onNavigate('insights')}
            className="w-full py-2.5 rounded-xl bg-heritage-deepBrown hover:bg-heritage-darkBrown text-heritage-gold text-xs font-bold transition shadow-sm"
          >
            View Market Trends & Advice
          </button>
        </div>
      </div>
    </div>
  );
};
