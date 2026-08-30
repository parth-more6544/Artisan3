import React from 'react';
import { CATEGORY_BENCHMARKS } from '../../data/marketPricingData';
import { TrendingUp, Sparkles, Calendar, ArrowUpRight, CheckCircle2, Info } from 'lucide-react';

export const ArtisanMarketInsights: React.FC = () => {
  const benchmarksList = Object.values(CATEGORY_BENCHMARKS);

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="space-y-1 pb-4 border-b border-heritage-lightBeige">
        <h1 className="font-serif font-bold text-3xl text-heritage-deepBrown">
          Craft Market Intelligence (बाज़ार रुझान)
        </h1>
        <p className="text-xs text-heritage-mutedBrown">
          Understand regional buyer demand, seasonal surges, and fair selling prices across India.
        </p>
      </div>

      {/* Seasonal AI Forecast Highlight Banner */}
      <div className="bg-gradient-to-r from-heritage-cream via-heritage-gold/30 to-heritage-cream rounded-3xl p-6 border-2 border-heritage-gold shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-heritage-terracotta text-white text-[10px] font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Festive Season Demand Pulse</span>
          </div>
          <h3 className="font-serif font-bold text-2xl text-heritage-deepBrown">
            Navratri & Diwali Surge (September – November)
          </h3>
          <p className="text-xs text-heritage-mutedBrown leading-relaxed">
            Market data indicates a <strong>55% increase</strong> in buyer inquiries for terracotta jaali lamps, brass pooja ware, and hand-embroidered festive dupattas. Artisans are advised to stock 20–30 units ahead of time.
          </p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-heritage-sandLight shadow-sm space-y-2 shrink-0">
          <span className="text-[10px] font-bold text-heritage-mutedBrown uppercase block">AI Production Advice</span>
          <div className="text-xs font-bold text-green-700 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-green-700" />
            <span>High festive buying confidence</span>
          </div>
          <p className="text-[11px] text-heritage-mutedBrown max-w-xs">
            Prepare raw material reserves now to prevent seasonal supplier price spikes.
          </p>
        </div>
      </div>

      {/* Category Demand Table & Cards */}
      <div className="space-y-4">
        <h2 className="font-serif font-bold text-xl text-heritage-deepBrown">
          Category Price Ranges & Demand Health
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benchmarksList.map((bm) => (
            <div
              key={bm.category}
              className="bg-white rounded-3xl p-6 border-2 border-heritage-sandLight/80 shadow-heritage hover:shadow-heritage-hover transition flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-heritage-terracotta uppercase tracking-wider bg-heritage-cream px-2.5 py-0.5 rounded-md border border-heritage-sandLight">
                    {bm.category}
                  </span>
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                      bm.demandLevel === 'Surging'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-heritage-gold/30 text-heritage-deepBrown'
                    }`}
                  >
                    ↑ {bm.demandLevel} Demand
                  </span>
                </div>

                <h3 className="font-serif font-bold text-lg text-heritage-deepBrown">
                  {bm.subCategory}
                </h3>

                {/* Price Range Box */}
                <div className="bg-heritage-cream/40 p-3 rounded-xl border border-heritage-sandLight flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[10px] text-heritage-mutedBrown block">Market Price Range:</span>
                    <span className="font-serif font-bold text-base text-heritage-deepBrown">
                      ₹{bm.minPrice.toLocaleString('en-IN')} – ₹{bm.maxPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-heritage-mutedBrown block">Avg. Margin:</span>
                    <span className="font-bold text-green-700">
                      {Math.round(bm.typicalMargin * 100)}%
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs text-heritage-mutedBrown">
                  <div className="flex items-center gap-1 text-[11px] text-heritage-deepBrown font-medium">
                    <Calendar className="w-3.5 h-3.5 text-heritage-terracotta" />
                    <span>Peak Season: {bm.festiveDemandSeason}</span>
                  </div>
                  <p className="text-[11px] leading-relaxed pt-1 border-t border-heritage-lightBeige">
                    {bm.sampleAdvice}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
