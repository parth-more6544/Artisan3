import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, CheckCircle2, ArrowRight, Share2, Store, PlusCircle } from 'lucide-react';
import { Product } from '../../../types';

interface Step6PublishSuccessProps {
  product: Product;
  onViewInMarketplace: (productId: string) => void;
  onAddAnother: () => void;
  onGoToDashboard: () => void;
}

export const Step6PublishSuccess: React.FC<Step6PublishSuccessProps> = ({
  product,
  onViewInMarketplace,
  onAddAnother,
  onGoToDashboard
}) => {
  useEffect(() => {
    // Trigger celebratory festive confetti in gold and terracotta tones
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#F7C03E', '#AF6427', '#433515', '#B77E3F', '#FAEED7']
      });
    } catch (e) {}
  }, []);

  return (
    <div className="max-w-2xl mx-auto py-8 text-center space-y-6 animate-fadeIn">
      {/* Celebration Header */}
      <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-heritage-terracotta to-heritage-gold text-white flex items-center justify-center mx-auto shadow-2xl ring-8 ring-heritage-cream animate-pulse-gentle">
        <Sparkles className="w-10 h-10 text-white" />
      </div>

      <div className="space-y-2">
        <span className="text-xs font-bold text-green-700 bg-green-50 px-3 py-1 rounded-full border border-green-200 uppercase tracking-wider">
          ✓ Successfully Published & Indexed
        </span>
        <h2 className="font-serif font-bold text-3xl sm:text-4xl text-heritage-deepBrown">
          बधाई हो! Your Craft is Now Live!
        </h2>
        <p className="text-xs sm:text-sm text-heritage-mutedBrown max-w-md mx-auto">
          Your product has been digitized, price-benchmarked, and made discoverable to thousands of retail & bulk buyers.
        </p>
      </div>

      {/* Published Product Summary Card */}
      <div className="bg-white rounded-3xl p-5 border-2 border-heritage-gold shadow-lg flex flex-col sm:flex-row items-center gap-4 text-left max-w-lg mx-auto">
        <img
          src={product.enhancedImage || product.originalImage}
          alt={product.title}
          className="w-24 h-24 rounded-2xl object-cover border border-heritage-sandLight shadow-sm shrink-0"
        />
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-heritage-terracotta uppercase tracking-wider">
            {product.category}
          </span>
          <h4 className="font-serif font-bold text-base text-heritage-deepBrown leading-tight">
            {product.title}
          </h4>
          <p className="text-xs font-bold text-heritage-terracotta">
            ₹{product.price.toLocaleString('en-IN')}{' '}
            <span className="text-[10px] text-heritage-mutedBrown font-normal">
              ({product.stockQuantity} in stock)
            </span>
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
        <button
          type="button"
          onClick={() => onViewInMarketplace(product.id)}
          className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-heritage-terracotta hover:bg-heritage-terracottaDark text-white font-bold text-xs uppercase tracking-wider shadow-md transition flex items-center justify-center gap-2"
        >
          <Store className="w-4 h-4" />
          <span>View in Marketplace</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onAddAnother}
          className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-heritage-cream hover:bg-heritage-softGoldBeige text-heritage-deepBrown font-bold text-xs border border-heritage-sandLight transition flex items-center justify-center gap-2"
        >
          <PlusCircle className="w-4 h-4 text-heritage-terracotta" />
          <span>Add Another Product</span>
        </button>

        <button
          type="button"
          onClick={onGoToDashboard}
          className="w-full sm:w-auto px-5 py-3.5 rounded-xl border border-heritage-sandLight hover:bg-heritage-cream text-heritage-mutedBrown hover:text-heritage-deepBrown font-bold text-xs transition"
        >
          My Dashboard
        </button>
      </div>
    </div>
  );
};
