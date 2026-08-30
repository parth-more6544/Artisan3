import React from 'react';
import { useStore } from '../../context/StoreContext';
import { ShieldAlert, CheckCircle2, XCircle, AlertTriangle, Sparkles, Filter } from 'lucide-react';

export const AdminModeration: React.FC = () => {
  const { moderationAlerts, resolveModerationAlert } = useStore();

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6 animate-fadeIn">
      <div className="space-y-1 pb-4 border-b border-heritage-lightBeige">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 text-red-800 text-[10px] font-bold uppercase tracking-wider">
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>Rule-Based Listing Moderation & Anomaly Scoring</span>
        </div>
        <h1 className="font-serif font-bold text-3xl text-heritage-deepBrown">
          AI Listing Moderation & Scam Scanner
        </h1>
        <p className="text-xs text-heritage-mutedBrown">
          Automated rule checks flag pricing anomalies (+300% deviation), duplicate image hashes, and industrial machine-weaves falsely tagged as GI handloom.
        </p>
      </div>

      {/* Moderation Alerts Feed */}
      <div className="space-y-4">
        {moderationAlerts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-heritage-sandLight p-8 space-y-2">
            <CheckCircle2 className="w-10 h-10 text-green-600 mx-auto" />
            <p className="font-bold text-sm text-heritage-deepBrown">All Product Listings are Compliant</p>
            <p className="text-xs text-heritage-mutedBrown">No price anomalies or counterfeit image duplicates detected.</p>
          </div>
        ) : (
          moderationAlerts.map((modAlert) => (
            <div
              key={modAlert.id}
              className={`bg-white rounded-3xl p-6 border-2 shadow-heritage space-y-4 ${
                modAlert.status === 'resolved'
                  ? 'border-heritage-sandLight opacity-70'
                  : 'border-red-300 ring-1 ring-red-200'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                        modAlert.severity === 'high'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {modAlert.type.replace('_', ' ')} • {modAlert.severity} severity
                    </span>
                    <span className="text-xs text-heritage-mutedBrown">{modAlert.createdAt}</span>
                  </div>
                  <h3 className="font-serif font-bold text-lg text-heritage-deepBrown">
                    {modAlert.productTitle}
                  </h3>
                  <p className="text-xs text-heritage-mutedBrown">
                    Seller: <strong>{modAlert.artisanName}</strong> (ID: {modAlert.artisanId})
                  </p>
                </div>

                <span
                  className={`text-xs font-bold px-3 py-1 rounded-full ${
                    modAlert.status === 'resolved'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {modAlert.status === 'resolved' ? '✓ Audited & Resolved' : 'Action Required'}
                </span>
              </div>

              {/* Anomaly Diagnosis */}
              <div className="bg-heritage-surface p-4 rounded-2xl border border-heritage-sandLight space-y-2 text-xs">
                <p className="font-bold text-red-800">{modAlert.message}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-heritage-deepBrown pt-1 border-t border-heritage-lightBeige">
                  <div>
                    <span className="text-[10px] font-bold text-heritage-mutedBrown uppercase block">
                      Detected Value:
                    </span>
                    <span className="font-medium text-red-700">{modAlert.detectedValue}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-heritage-mutedBrown uppercase block">
                      Category Expected Benchmark:
                    </span>
                    <span className="font-medium text-green-700">{modAlert.expectedValue}</span>
                  </div>
                </div>
              </div>

              {/* Admin Actions */}
              {modAlert.status === 'flagged' && (
                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    onClick={() => {
                      resolveModerationAlert(modAlert.id);
                    }}
                    className="px-4 py-2 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-bold transition shadow-sm"
                  >
                    Remove Invalid Listing
                  </button>
                  <button
                    onClick={() => resolveModerationAlert(modAlert.id)}
                    className="px-4 py-2 rounded-xl bg-heritage-cream hover:bg-heritage-gold text-heritage-deepBrown text-xs font-bold border border-heritage-sandLight transition"
                  >
                    Approve / Dismiss Flag
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
