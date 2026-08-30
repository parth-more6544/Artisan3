import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Product } from '../../types';
import { ShoppingBag, FileText, Sparkles, Heart, Clock, CheckCircle2, MapPin } from 'lucide-react';

interface BuyerOrdersProps {
  onSelectProduct: (product: Product) => void;
  onOpenBulkRfqModal: () => void;
}

export const BuyerOrders: React.FC<BuyerOrdersProps> = ({
  onSelectProduct,
  onOpenBulkRfqModal
}) => {
  const { products, wishlist, inquiries, customOrders, rfqs } = useStore();
  const [tab, setTab] = useState<'wishlist' | 'rfqs' | 'custom' | 'inquiries'>('wishlist');

  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6 animate-fadeIn">
      {/* Title */}
      <div className="space-y-1 pb-4 border-b border-heritage-lightBeige">
        <h1 className="font-serif font-bold text-3xl text-heritage-deepBrown">
          Buyer Activity & Sourcing Hub (खरीदार डैशबोर्ड)
        </h1>
        <p className="text-xs text-heritage-mutedBrown">
          Track saved handicrafts, bulk RFQ quotations, custom orders, and artisan communication.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-heritage-sandLight pb-2 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setTab('wishlist')}
          className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
            tab === 'wishlist'
              ? 'bg-heritage-terracotta text-white shadow-sm'
              : 'text-heritage-mutedBrown hover:bg-heritage-cream'
          }`}
        >
          Saved Handicrafts ({savedProducts.length})
        </button>
        <button
          onClick={() => setTab('rfqs')}
          className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
            tab === 'rfqs'
              ? 'bg-heritage-terracotta text-white shadow-sm'
              : 'text-heritage-mutedBrown hover:bg-heritage-cream'
          }`}
        >
          My Bulk RFQs ({rfqs.length})
        </button>
        <button
          onClick={() => setTab('custom')}
          className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
            tab === 'custom'
              ? 'bg-heritage-terracotta text-white shadow-sm'
              : 'text-heritage-mutedBrown hover:bg-heritage-cream'
          }`}
        >
          Custom Orders ({customOrders.length})
        </button>
        <button
          onClick={() => setTab('inquiries')}
          className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
            tab === 'inquiries'
              ? 'bg-heritage-terracotta text-white shadow-sm'
              : 'text-heritage-mutedBrown hover:bg-heritage-cream'
          }`}
        >
          Artisan Messages ({inquiries.length})
        </button>
      </div>

      {/* Wishlist Tab */}
      {tab === 'wishlist' && (
        <div className="space-y-4">
          {savedProducts.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-3xl border border-heritage-sandLight p-6">
              <p className="text-xs text-heritage-mutedBrown">You haven't saved any handicrafts yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedProducts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => onSelectProduct(p)}
                  className="bg-white rounded-3xl border border-heritage-sandLight p-4 flex gap-4 cursor-pointer hover:border-heritage-gold shadow-sm hover:shadow-md transition"
                >
                  <img
                    src={p.enhancedImage || p.originalImage}
                    alt={p.title}
                    className="w-24 h-24 rounded-2xl object-cover border border-heritage-sandLight shrink-0"
                  />
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-heritage-terracotta uppercase">
                      {p.category}
                    </span>
                    <h4 className="font-serif font-bold text-sm text-heritage-deepBrown line-clamp-2">
                      {p.title}
                    </h4>
                    <p className="font-serif font-bold text-base text-heritage-terracotta">
                      ₹{p.price.toLocaleString('en-IN')}
                    </p>
                    <p className="text-[10px] text-heritage-mutedBrown">{p.artisanName}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* RFQ Tab */}
      {tab === 'rfqs' && (
        <div className="space-y-4">
          {rfqs.map((r) => (
            <div
              key={r.id}
              className="bg-white rounded-3xl p-6 border-2 border-heritage-sandLight shadow-sm space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold text-heritage-terracotta uppercase bg-heritage-cream px-2 py-0.5 rounded">
                    {r.category}
                  </span>
                  <h3 className="font-serif font-bold text-lg text-heritage-deepBrown mt-1">
                    {r.productName}
                  </h3>
                </div>
                <div className="text-right">
                  <span className="font-serif font-bold text-lg text-heritage-terracotta">
                    Budget: ₹{r.totalBudget.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs text-heritage-mutedBrown block">
                    {r.quantity} units • Delivery: {r.deliveryLocation}
                  </span>
                </div>
              </div>

              <div className="p-3 bg-heritage-cream/40 rounded-xl border border-heritage-sandLight text-xs flex items-center justify-between">
                <span>Received Quotes: <strong>{r.quotes.length} artisans submitted bids</strong></span>
                <button
                  onClick={onOpenBulkRfqModal}
                  className="text-xs font-bold text-heritage-terracotta hover:underline"
                >
                  Compare Quotes Matrix →
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Custom Orders Tab */}
      {tab === 'custom' && (
        <div className="space-y-4">
          {customOrders.map((c) => (
            <div
              key={c.id}
              className="bg-white rounded-3xl p-6 border-2 border-heritage-sandLight shadow-sm space-y-2"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-serif font-bold text-base text-heritage-deepBrown">
                  {c.productTitle}
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 uppercase">
                  Status: {c.status}
                </span>
              </div>
              <p className="text-xs text-heritage-mutedBrown">{c.customizationNotes}</p>
              <div className="text-xs text-heritage-deepBrown font-bold pt-2 border-t border-heritage-lightBeige flex items-center justify-between">
                <span>Target Budget: ₹{c.targetBudget}</span>
                <span>Deadline: {c.deadline}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Inquiries Tab */}
      {tab === 'inquiries' && (
        <div className="space-y-3">
          {inquiries.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-3xl border border-heritage-sandLight p-6">
              <p className="text-xs text-heritage-mutedBrown">No messages sent yet. Use "Contact Artisan" on any product detail page.</p>
            </div>
          ) : (
            inquiries.map((inq) => (
              <div
                key={inq.id}
                className="bg-white rounded-2xl p-4 border border-heritage-sandLight space-y-1 text-xs"
              >
                <div className="flex items-center justify-between font-bold text-heritage-deepBrown">
                  <span>To: {inq.artisanName} ({inq.productTitle})</span>
                  <span className="text-[10px] text-green-700 bg-green-50 px-2 py-0.5 rounded">Sent</span>
                </div>
                <p className="text-heritage-mutedBrown italic">"{inq.message}"</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};
