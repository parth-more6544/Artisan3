import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Sparkles, ArrowRight, Palette, ShoppingBag, ShieldCheck } from 'lucide-react';

interface HeroSectionProps {
  onSelectRole: (role: 'artisan' | 'buyer' | 'admin') => void;
  onExplore: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectRole, onExplore }) => {
  const { t } = useLanguage();

  return (
    <section className="relative w-full overflow-hidden bg-heritage-surface border-b border-heritage-sandLight">
      {/* Background Architectural & Heritage Mural Banner (Inspired by page.jpeg) */}
      <div className="relative w-full min-h-[540px] lg:min-h-[620px] flex items-center">
        {/* Panoramic Background Image with Warm Heritage Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&q=85&w=1800"
            alt="Indian Heritage Architecture and Craft"
            className="w-full h-full object-cover object-center filter brightness-90 saturate-[1.15]"
          />
          {/* Gradient Overlay in Rich Terracotta, Gold, and Warm Sand */}
          <div className="absolute inset-0 bg-gradient-to-r from-heritage-deepBrown/95 via-heritage-deepBrown/75 to-transparent mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-heritage-deepBrown via-transparent to-transparent" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-2xl text-white space-y-6">
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-heritage-gold/25 border border-heritage-gold/60 backdrop-blur-md text-heritage-gold text-xs font-bold uppercase tracking-widest shadow-md">
              <Sparkles className="w-4 h-4 text-heritage-gold" />
              <span>Smart India Hackathon • AI Virtual Business Manager</span>
            </div>

            {/* Editorial Serif Main Heading */}
            <h1 className="font-serif font-bold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.12]">
              Empowering India’s Craft, <br />
              <span className="text-heritage-gold italic font-serif">Connecting It</span> With The World.
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-heritage-cream/90 font-medium leading-relaxed max-w-xl">
              An AI-powered business platform helping Indian artisans photograph, voice-catalog in 10 languages, price competitively, and connect directly with bulk buyers.
            </p>

            {/* Primary Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={() => onSelectRole('artisan')}
                className="px-6 py-3.5 rounded-xl bg-heritage-terracotta hover:bg-heritage-terracottaDark text-white font-bold text-sm shadow-xl transition flex items-center justify-center gap-2 group ring-2 ring-heritage-gold/40 active:scale-98"
              >
                <Palette className="w-4 h-4" />
                <span>Continue as Artisan (Start Selling)</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onExplore}
                className="px-6 py-3.5 rounded-xl bg-heritage-gold hover:bg-heritage-goldDark text-heritage-deepBrown font-bold text-sm shadow-xl transition flex items-center justify-center gap-2 active:scale-98"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Explore Marketplace as Buyer</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-white/20 text-xs text-heritage-sandLight">
              <div className="flex items-center gap-2">
                <span className="text-heritage-gold font-bold text-base">10+</span>
                <span className="leading-tight">Indian Languages</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-heritage-gold shrink-0" />
                <span className="leading-tight">GI-Certified Guilds</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-heritage-gold font-bold text-base">0%</span>
                <span className="leading-tight">Middleman Commission</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
