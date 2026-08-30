import React from 'react';
import { GeneratedCatalog } from '../../../services/catalogAiService';
import { CheckCircle2, ShieldCheck, MapPin, Tag, ArrowRight, Save, Edit } from 'lucide-react';

interface Step5ReviewProps {
  photoData: { originalUrl: string; enhancedUrl: string; isEnhanced: boolean };
  catalog: GeneratedCatalog;
  pricingData: {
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
  };
  artisanName?: string;
  artisanLocation?: string;
  onPublish: () => void;
  onSaveDraft: () => void;
  onEdit: (stepIndex: number) => void;
  onBack: () => void;
}

export const Step5Review: React.FC<Step5ReviewProps> = ({
  photoData,
  catalog,
  pricingData,
  artisanName = 'Ramprasad Sharma',
  artisanLocation = 'Jaipur, Rajasthan',
  onPublish,
  onSaveDraft,
  onEdit,
  onBack
}) => {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Step Heading */}
      <div className="text-center max-w-xl mx-auto space-y-2">
        <span className="text-xs font-bold text-heritage-terracotta uppercase tracking-widest bg-heritage-cream px-3 py-1 rounded-full border border-heritage-sandLight">
          Step 5 of 5 • Final Review
        </span>
        <h3 className="font-serif font-bold text-2xl sm:text-3xl text-heritage-deepBrown">
          Ready for Marketplace (सत्यापन और प्रकाशन)
        </h3>
        <p className="text-xs text-heritage-mutedBrown">
          Here is how your product will appear to buyers across India and globally.
        </p>
      </div>

      {/* Realistic E-Commerce Card Preview */}
      <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border-2 border-heritage-gold shadow-2xl space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Column: Enhanced Product Image with Badge */}
          <div className="space-y-3">
            <div className="relative rounded-2xl overflow-hidden aspect-square border border-heritage-sandLight shadow-md">
              <img
                src={photoData.enhancedUrl || photoData.originalUrl}
                alt={catalog.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 bg-heritage-terracotta text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verified Handcrafted</span>
              </div>
              <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-bold text-heritage-deepBrown border border-heritage-sandLight shadow-sm">
                Stock: {pricingData.stockQuantity} units
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-heritage-mutedBrown px-1">
              <span>Photo Mode: {photoData.isEnhanced ? '✨ AI Studio Polish' : 'Original Photo'}</span>
              <button
                type="button"
                onClick={() => onEdit(1)}
                className="text-heritage-terracotta font-bold flex items-center gap-1 hover:underline"
              >
                <Edit className="w-3 h-3" /> Change Photo
              </button>
            </div>
          </div>

          {/* Right Column: Structured Catalog Details */}
          <div className="space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-heritage-terracotta uppercase tracking-wider bg-heritage-cream px-2.5 py-0.5 rounded-md border border-heritage-sandLight">
                  {catalog.category}
                </span>
                <span className="font-serif font-bold text-2xl text-heritage-terracotta">
                  ₹{pricingData.finalPrice.toLocaleString('en-IN')}
                </span>
              </div>

              <h2 className="font-serif font-bold text-2xl text-heritage-deepBrown leading-snug">
                {catalog.title}
              </h2>

              <p className="text-xs text-heritage-mutedBrown leading-relaxed">
                {catalog.shortDesc}
              </p>

              {/* Artisan Profile Snapshot */}
              <div className="bg-heritage-cream/40 p-3 rounded-xl border border-heritage-sandLight flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-heritage-terracotta text-white flex items-center justify-center font-bold text-sm">
                    {artisanName[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-heritage-deepBrown">{artisanName}</h4>
                    <p className="text-[10px] text-heritage-mutedBrown flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-heritage-terracotta" /> {artisanLocation}
                    </p>
                  </div>
                </div>
                <span className="text-[10px] font-semibold text-green-700 bg-green-50 px-2 py-0.5 rounded-md border border-green-200">
                  GI Guild Master
                </span>
              </div>

              {/* Specifications List */}
              <div className="grid grid-cols-2 gap-2 text-xs pt-1 border-t border-heritage-lightBeige">
                <div>
                  <span className="text-[10px] font-bold text-heritage-mutedBrown block">Technique:</span>
                  <span className="text-heritage-deepBrown font-medium">{catalog.technique}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-heritage-mutedBrown block">Material:</span>
                  <span className="text-heritage-deepBrown font-medium">{catalog.material}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-heritage-mutedBrown block">Dimensions:</span>
                  <span className="text-heritage-deepBrown font-medium">{catalog.dimensions}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-heritage-mutedBrown block">Base Cost:</span>
                  <span className="text-heritage-deepBrown font-medium">₹{pricingData.costBreakdown.baseCost}</span>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 pt-1">
                {catalog.keywords.slice(0, 4).map((kw, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] bg-heritage-cream px-2 py-0.5 rounded border border-heritage-sandLight text-heritage-deepBrown"
                  >
                    #{kw}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick Edit Links */}
            <div className="flex items-center gap-3 pt-2 text-xs font-bold text-heritage-terracotta">
              <button type="button" onClick={() => onEdit(3)} className="hover:underline flex items-center gap-1">
                <Edit className="w-3 h-3" /> Edit Catalog Text
              </button>
              <span>•</span>
              <button type="button" onClick={() => onEdit(4)} className="hover:underline flex items-center gap-1">
                <Edit className="w-3 h-3" /> Adjust Price
              </button>
            </div>
          </div>
        </div>

        {/* Action Publish / Draft Buttons */}
        <div className="pt-6 border-t border-heritage-lightBeige flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="w-full sm:w-auto px-5 py-3 rounded-xl border border-heritage-sandLight hover:bg-heritage-cream text-xs font-bold text-heritage-deepBrown transition"
          >
            ← Back
          </button>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={onSaveDraft}
              className="flex-1 sm:flex-initial px-5 py-3.5 rounded-xl border-2 border-heritage-sandLight hover:bg-heritage-cream text-xs font-bold text-heritage-deepBrown transition flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4 text-heritage-mutedBrown" />
              <span>Save as Draft</span>
            </button>

            <button
              type="button"
              onClick={onPublish}
              className="flex-1 sm:flex-initial px-8 py-3.5 rounded-xl bg-gradient-to-r from-heritage-terracotta to-heritage-warmClay hover:from-heritage-terracottaDark hover:to-heritage-terracotta text-white font-bold text-xs uppercase tracking-wider shadow-lg transition flex items-center justify-center gap-2 group ring-2 ring-heritage-gold/30"
            >
              <CheckCircle2 className="w-4 h-4 text-heritage-gold" />
              <span>Publish Product to Marketplace (प्रकाशित करें)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
