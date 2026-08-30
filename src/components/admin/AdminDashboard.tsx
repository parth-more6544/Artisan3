import React from 'react';
import { useStore } from '../../context/StoreContext';
import {
  Users,
  ShoppingBag,
  Package,
  ShieldAlert,
  TrendingUp,
  FileText,
  Sparkles,
  MapPin,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

interface AdminDashboardProps {
  onNavigate: (tab: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigate }) => {
  const { artisans, products, rfqs, customOrders, moderationAlerts, complaints } = useStore();

  const totalArtisans = artisans.length + 120;
  const totalBuyers = 840;
  const totalListings = products.length + 340;
  const flaggedCount = moderationAlerts.filter((a) => a.status === 'flagged').length;

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-heritage-lightBeige">
        <div>
          <h1 className="font-serif font-bold text-3xl text-heritage-deepBrown">
            Platform Administration & Monitoring (प्रशासक डैशबोर्ड)
          </h1>
          <p className="text-xs text-heritage-mutedBrown mt-1">
            Supervise artisan verification, listing moderation anomalies, and national craft demand trends.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-green-700 bg-green-50 px-3 py-1.5 rounded-xl border border-green-200 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-green-700" />
            <span>AI Systems Operational</span>
          </span>
        </div>
      </div>

      {/* 6 Key Stat Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-heritage-sandLight shadow-sm">
          <span className="text-[10px] font-bold text-heritage-mutedBrown uppercase block">Verified Artisans</span>
          <span className="font-serif font-bold text-2xl text-heritage-deepBrown mt-1 block">{totalArtisans}</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-heritage-sandLight shadow-sm">
          <span className="text-[10px] font-bold text-heritage-mutedBrown uppercase block">Active Buyers</span>
          <span className="font-serif font-bold text-2xl text-heritage-deepBrown mt-1 block">{totalBuyers}</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-heritage-sandLight shadow-sm">
          <span className="text-[10px] font-bold text-heritage-mutedBrown uppercase block">Total Catalog</span>
          <span className="font-serif font-bold text-2xl text-heritage-deepBrown mt-1 block">{totalListings}</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-heritage-sandLight shadow-sm">
          <span className="text-[10px] font-bold text-heritage-mutedBrown uppercase block">Bulk RFQs</span>
          <span className="font-serif font-bold text-2xl text-heritage-deepBrown mt-1 block">{rfqs.length}</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-heritage-sandLight shadow-sm">
          <span className="text-[10px] font-bold text-heritage-mutedBrown uppercase block">Open Disputes</span>
          <span className="font-serif font-bold text-2xl text-heritage-terracotta mt-1 block">{complaints.length}</span>
        </div>

        <div className="bg-red-50 p-4 rounded-2xl border border-red-200 shadow-sm">
          <span className="text-[10px] font-bold text-red-800 uppercase block">AI Flagged Listings</span>
          <span className="font-serif font-bold text-2xl text-red-700 mt-1 block">{flaggedCount}</span>
        </div>
      </div>

      {/* 2-Column Split: Geographic Clusters & AI Moderation Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Regional Craft Clusters */}
        <div className="bg-white rounded-3xl p-6 border-2 border-heritage-sandLight shadow-heritage space-y-4">
          <h3 className="font-serif font-bold text-lg text-heritage-deepBrown">
            Geographic Craft Clusters (ODOP & Guilds)
          </h3>
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-3 rounded-xl bg-heritage-cream/40 border border-heritage-sandLight">
              <span className="font-bold text-heritage-deepBrown">Jaipur, Rajasthan (Blue Pottery & Block Print)</span>
              <span className="text-heritage-terracotta font-semibold">142 Artisans • 4.9★</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-heritage-cream/40 border border-heritage-sandLight">
              <span className="font-bold text-heritage-deepBrown">Varanasi, UP (Banarasi Handloom & Silk)</span>
              <span className="text-heritage-terracotta font-semibold">188 Artisans • 5.0★</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-heritage-cream/40 border border-heritage-sandLight">
              <span className="font-bold text-heritage-deepBrown">Murshidabad, Bengal (Golden Jute & Macrame)</span>
              <span className="text-heritage-terracotta font-semibold">96 Artisans • 4.8★</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-heritage-cream/40 border border-heritage-sandLight">
              <span className="font-bold text-heritage-deepBrown">Gorakhpur, UP (Terracotta Earthenware)</span>
              <span className="text-heritage-terracotta font-semibold">74 Artisans • 4.7★</span>
            </div>
          </div>
        </div>

        {/* AI Moderation Queue Alert */}
        <div className="bg-white rounded-3xl p-6 border-2 border-heritage-sandLight shadow-heritage space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-bold text-lg text-heritage-deepBrown flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-red-600" />
              <span>AI Anomaly & Scam Queue ({flaggedCount})</span>
            </h3>
            <button
              onClick={() => onNavigate('admin_moderation')}
              className="text-xs font-bold text-heritage-terracotta hover:underline"
            >
              Review Queue →
            </button>
          </div>

          <div className="space-y-3">
            {moderationAlerts.slice(0, 3).map((alert) => (
              <div
                key={alert.id}
                className="p-3.5 rounded-2xl bg-red-50/70 border border-red-200 text-xs space-y-1"
              >
                <div className="flex items-center justify-between font-bold text-red-800">
                  <span>{alert.productTitle}</span>
                  <span className="text-[10px] uppercase bg-red-200 px-2 py-0.5 rounded">{alert.type}</span>
                </div>
                <p className="text-red-700 text-[11px]">{alert.message}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
