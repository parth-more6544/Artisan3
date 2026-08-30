import React, { useState, useEffect } from 'react';
import { IndianRupee, Sparkles, TrendingUp, Check, ArrowRight, Info, HelpCircle } from 'lucide-react';
import { GeneratedCatalog } from '../../../services/catalogAiService';
import { calculateDynamicPrice, PricingAnalysisResult } from '../../../services/pricingService';

interface Step4PricingProps {
  catalog: GeneratedCatalog;
  onComplete: (pricingData: {
    costBreakdown: {
      rawMaterial: number;
      labour: number;
      timeHours: number;
      miscCost: number;
      baseCost: number;
    };
    marketBenchmark: {
      min: number;
      max: number;
      average: number;
      recommended: number;
      explanation: string;
    };
    finalPrice: number;
    stockQuantity: number;
  }) => void;
  onBack: () => void;
  initialData?: any;
}

export const Step4Pricing: React.FC<Step4PricingProps> = ({
  catalog,
  onComplete,
  onBack,
  initialData
}) => {
  const [rawMaterial, setRawMaterial] = useState<number>(initialData?.costBreakdown?.rawMaterial || 180);
  const [labour, setLabour] = useState<number>(initialData?.costBreakdown?.labour || 200);
  const [timeHours, setTimeHours] = useState<number>(initialData?.costBreakdown?.timeHours || 4);
  const [miscCost, setMiscCost] = useState<number>(initialData?.costBreakdown?.miscCost || 40);
  const [quantity, setQuantity] = useState<number>(initialData?.stockQuantity || 15);
  const [finalPrice, setFinalPrice] = useState<number>(initialData?.finalPrice || 649);
  const [pricingAnalysis, setPricingAnalysis] = useState<PricingAnalysisResult | null>(null);

  useEffect(() => {
    const analysis = calculateDynamicPrice(rawMaterial, labour, timeHours, miscCost, catalog.category, quantity);
    setPricingAnalysis(analysis);
    if (!initialData?.finalPrice) {
      setFinalPrice(analysis.recommendedPrice);
    }
  }, [rawMaterial, labour, timeHours, miscCost, catalog.category, quantity]);

  const handleUseRecommended = () => {
    if (pricingAnalysis) {
      setFinalPrice(pricingAnalysis.recommendedPrice);
    }
  };

  const handleProceed = () => {
    if (!pricingAnalysis) return;
    onComplete({
      costBreakdown: {
        rawMaterial,
        labour,
        timeHours,
        miscCost,
        baseCost: pricingAnalysis.baseCost
      },
      marketBenchmark: {
        min: pricingAnalysis.marketMin,
        max: pricingAnalysis.marketMax,
        average: pricingAnalysis.marketAvg,
        recommended: pricingAnalysis.recommendedPrice,
        explanation: pricingAnalysis.explanation
      },
      finalPrice,
      stockQuantity: quantity
    });
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Step Heading */}
      <div className="text-center max-w-xl mx-auto space-y-2">
        <span className="text-xs font-bold text-heritage-terracotta uppercase tracking-widest bg-heritage-cream px-3 py-1 rounded-full border border-heritage-sandLight">
          Step 4 of 5 • Dynamic Pricing Assistant
        </span>
        <h3 className="font-serif font-bold text-2xl sm:text-3xl text-heritage-deepBrown">
          Find The Right Price (उचित मूल्य तय करें)
        </h3>
        <p className="text-xs text-heritage-mutedBrown">
          Enter your creation costs. AI analyzes current market rates to ensure fair artisan profits.
        </p>
      </div>

      {/* Main Pricing Box */}
      <div className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border-2 border-heritage-sandLight shadow-heritage space-y-6">
        {/* Cost Inputs Form */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-heritage-cream/30 p-5 rounded-2xl border border-heritage-sandLight">
          <div>
            <label className="text-xs font-bold text-heritage-deepBrown block mb-1">
              Raw Material Cost (कच्चे माल की लागत)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-xs font-bold text-heritage-mutedBrown">₹</span>
              <input
                type="number"
                value={rawMaterial}
                onChange={(e) => setRawMaterial(Number(e.target.value))}
                className="w-full pl-7 pr-3 py-2 bg-white border border-heritage-sandLight rounded-xl text-xs font-bold text-heritage-deepBrown"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-heritage-deepBrown block mb-1">
              Artisan Labour Cost (मेहनताना / मजदूरी)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-xs font-bold text-heritage-mutedBrown">₹</span>
              <input
                type="number"
                value={labour}
                onChange={(e) => setLabour(Number(e.target.value))}
                className="w-full pl-7 pr-3 py-2 bg-white border border-heritage-sandLight rounded-xl text-xs font-bold text-heritage-deepBrown"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-heritage-deepBrown block mb-1">
              Time Taken (समय - घंटे)
            </label>
            <div className="relative">
              <input
                type="number"
                value={timeHours}
                onChange={(e) => setTimeHours(Number(e.target.value))}
                className="w-full px-3 py-2 bg-white border border-heritage-sandLight rounded-xl text-xs font-bold text-heritage-deepBrown"
              />
              <span className="absolute right-3 top-2.5 text-xs text-heritage-mutedBrown">Hours</span>
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-heritage-deepBrown block mb-1">
              Available Inventory (उपलब्ध संख्या)
            </label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
              className="w-full px-3 py-2 bg-white border border-heritage-sandLight rounded-xl text-xs font-bold text-heritage-deepBrown"
            />
          </div>
        </div>

        {/* AI Dynamic Price Benchmarking Dashboard Card */}
        {pricingAnalysis && (
          <div className="bg-gradient-to-br from-heritage-surface to-heritage-cream/60 rounded-2xl p-6 border-2 border-heritage-gold/80 shadow-md space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-heritage-terracotta uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-heritage-gold" />
                AI Market Price Intelligence
              </span>
              <span className="text-[11px] font-bold text-green-700 bg-green-50 px-2.5 py-0.5 rounded-full border border-green-200">
                {pricingAnalysis.demandFactor}
              </span>
            </div>

            {/* 4 Stat Metric Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="bg-white p-3.5 rounded-xl border border-heritage-sandLight">
                <span className="text-[10px] font-bold text-heritage-mutedBrown uppercase block">YOUR COST</span>
                <span className="font-serif font-bold text-lg text-heritage-deepBrown mt-0.5 block">
                  ₹{pricingAnalysis.baseCost.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="bg-white p-3.5 rounded-xl border border-heritage-sandLight">
                <span className="text-[10px] font-bold text-heritage-mutedBrown uppercase block">MARKET RANGE</span>
                <span className="font-serif font-bold text-base text-heritage-deepBrown mt-0.5 block">
                  ₹{pricingAnalysis.marketMin} – ₹{pricingAnalysis.marketMax}
                </span>
              </div>

              <div className="bg-gradient-to-br from-heritage-terracotta to-heritage-warmClay text-white p-3.5 rounded-xl shadow-md">
                <span className="text-[10px] font-bold text-heritage-gold uppercase block">AI RECOMMENDED</span>
                <span className="font-serif font-bold text-xl text-white mt-0.5 block">
                  ₹{pricingAnalysis.recommendedPrice.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="bg-white p-3.5 rounded-xl border border-heritage-sandLight">
                <span className="text-[10px] font-bold text-green-700 uppercase block">ESTIMATED PROFIT</span>
                <span className="font-serif font-bold text-lg text-green-700 mt-0.5 block">
                  +₹{pricingAnalysis.estimatedProfit.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Explanation Note */}
            <div className="flex items-start gap-2 bg-heritage-cream/80 p-3 rounded-xl border border-heritage-sandLight text-xs text-heritage-deepBrown">
              <Info className="w-4 h-4 text-heritage-terracotta shrink-0 mt-0.5" />
              <p>{pricingAnalysis.explanation}</p>
            </div>

            {/* Final Price Input with "Use Recommended" button */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-heritage-lightBeige">
              <div className="space-y-1">
                <label className="text-xs font-bold text-heritage-deepBrown block">
                  Your Selling Price (विक्रय मूल्य तय करें):
                </label>
                <div className="flex items-center gap-2">
                  <div className="relative w-44">
                    <span className="absolute left-3 top-2.5 font-bold text-sm text-heritage-terracotta">₹</span>
                    <input
                      type="number"
                      value={finalPrice}
                      onChange={(e) => setFinalPrice(Number(e.target.value))}
                      className="w-full pl-7 pr-3 py-2 bg-white border-2 border-heritage-terracotta rounded-xl text-base font-bold text-heritage-deepBrown focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleUseRecommended}
                    className="px-3 py-2 bg-heritage-gold hover:bg-heritage-goldDark text-heritage-deepBrown text-xs font-bold rounded-xl transition shadow-sm whitespace-nowrap"
                  >
                    Use Recommended (₹{pricingAnalysis.recommendedPrice})
                  </button>
                </div>
              </div>

              <div className="text-right sm:border-l sm:pl-4 border-heritage-sandLight">
                <span className="text-[10px] text-heritage-mutedBrown block">Your Profit per unit:</span>
                <span className="font-serif font-bold text-xl text-green-700">
                  ₹{(finalPrice - pricingAnalysis.baseCost).toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Step Navigation */}
        <div className="pt-4 flex items-center gap-3 border-t border-heritage-lightBeige">
          <button
            type="button"
            onClick={onBack}
            className="px-5 py-3 rounded-xl border border-heritage-sandLight hover:bg-heritage-cream text-xs font-bold text-heritage-deepBrown transition"
          >
            ← Back
          </button>

          <button
            type="button"
            onClick={handleProceed}
            className="flex-1 py-3.5 rounded-xl bg-heritage-terracotta hover:bg-heritage-terracottaDark text-white font-bold text-xs uppercase tracking-wider shadow-md transition flex items-center justify-center gap-2"
          >
            <span>Review & Publish (जांचें और प्रकाशित करें)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
