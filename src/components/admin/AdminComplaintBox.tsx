import React from 'react';
import { useStore } from '../../context/StoreContext';
import { Sparkles, CheckCircle2, AlertCircle, Shield, MessageSquare, ArrowRight } from 'lucide-react';

export const AdminComplaintBox: React.FC = () => {
  const { complaints, resolveComplaint } = useStore();

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6 animate-fadeIn">
      <div className="space-y-1 pb-4 border-b border-heritage-lightBeige">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-heritage-cream text-heritage-terracotta text-[10px] font-bold uppercase tracking-wider border border-heritage-sandLight">
          <Sparkles className="w-3.5 h-3.5" />
          <span>AI Dispute Summarizer & Escrow Protection</span>
        </div>
        <h1 className="font-serif font-bold text-3xl text-heritage-deepBrown">
          Dispute & Complaint Resolution Box
        </h1>
        <p className="text-xs text-heritage-mutedBrown">
          AI summarizes disputes between buyers and artisans to accelerate fair resolutions and protect artisan livelihood.
        </p>
      </div>

      <div className="space-y-6">
        {complaints.map((c) => (
          <div
            key={c.id}
            className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-heritage-sandLight shadow-heritage space-y-5"
          >
            {/* Top Order Context */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-heritage-lightBeige">
              <div>
                <span className="text-[10px] font-bold text-heritage-terracotta uppercase">
                  Order ID: {c.orderId} • Date: {c.createdAt}
                </span>
                <h3 className="font-serif font-bold text-xl text-heritage-deepBrown mt-0.5">
                  {c.productTitle}
                </h3>
              </div>

              <div className="text-right">
                <span className="font-serif font-bold text-lg text-heritage-terracotta">
                  Amount: ₹{c.orderAmount.toLocaleString('en-IN')}
                </span>
                <span className="text-[11px] text-green-700 font-bold block">
                  Payment Status: {c.paymentStatus}
                </span>
              </div>
            </div>

            {/* AI Generated Dispute Summary Card */}
            <div className="bg-gradient-to-br from-heritage-cream/60 to-heritage-surface p-5 rounded-2xl border-2 border-heritage-gold/80 space-y-2">
              <span className="text-xs font-bold text-heritage-terracotta uppercase flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-heritage-gold" />
                AI Dispute Summary:
              </span>
              <p className="text-xs text-heritage-deepBrown font-medium leading-relaxed">
                "{c.aiSummary}"
              </p>
            </div>

            {/* 2-Column Claims: Buyer Claim vs Artisan Response */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-heritage-surface p-4 rounded-2xl border border-heritage-sandLight space-y-1.5">
                <span className="text-[10px] font-bold text-heritage-mutedBrown uppercase block">
                  Buyer Statement ({c.buyerName}):
                </span>
                <p className="text-heritage-deepBrown leading-relaxed">"{c.complaintText}"</p>
              </div>

              <div className="bg-heritage-surface p-4 rounded-2xl border border-heritage-sandLight space-y-1.5">
                <span className="text-[10px] font-bold text-heritage-mutedBrown uppercase block">
                  Artisan Response ({c.artisanName}):
                </span>
                <p className="text-heritage-deepBrown leading-relaxed">"{c.artisanResponse}"</p>
              </div>
            </div>

            {/* Resolution Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-heritage-lightBeige">
              <span className="text-xs text-heritage-mutedBrown">
                Dispute Status: <strong className="capitalize text-heritage-deepBrown">{c.status}</strong>
              </span>

              {c.status !== 'resolved' ? (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      resolveComplaint(c.id, 'Resolved with complimentary replacement dispatch.');
                      alert('Dispute resolved: Complimentary replacement authorized and escrow released.');
                    }}
                    className="px-4 py-2 bg-green-700 hover:bg-green-800 text-white rounded-xl text-xs font-bold transition shadow-sm"
                  >
                    Approve Artisan Exchange & Release Escrow
                  </button>

                  <button
                    onClick={() => {
                      resolveComplaint(c.id, 'Refunded to buyer.');
                      alert('Refund processed to buyer account.');
                    }}
                    className="px-4 py-2 bg-heritage-cream hover:bg-heritage-gold text-heritage-deepBrown rounded-xl text-xs font-bold border border-heritage-sandLight transition"
                  >
                    Issue Partial Refund
                  </button>
                </div>
              ) : (
                <span className="text-xs font-bold text-green-700 bg-green-50 px-3 py-1.5 rounded-xl border border-green-200">
                  ✓ Dispute Successfully Closed
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
