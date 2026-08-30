import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Palette, ShoppingBag, Shield, ArrowRight, Mic, Camera, TrendingUp, Sparkles } from 'lucide-react';

interface RoleCardsSectionProps {
  onSelectRole: (role: 'artisan' | 'buyer' | 'admin') => void;
}

export const RoleCardsSection: React.FC<RoleCardsSectionProps> = ({ onSelectRole }) => {
  const { t } = useLanguage();

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-heritage-cream text-heritage-terracotta text-xs font-bold uppercase tracking-wider border border-heritage-sandLight">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Tailored Digital Ecosystem</span>
        </div>
        <h2 className="font-serif font-bold text-3xl sm:text-4xl text-heritage-deepBrown">
          Choose Your Pathway in Kala Link
        </h2>
        <p className="text-sm text-heritage-mutedBrown">
          Select your primary identity to experience voice-first AI cataloging, bespoke craft procurement, or national platform administration.
        </p>
      </div>

      {/* 3 Premium Role Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Role 1: Artisan */}
        <div className="group relative bg-white rounded-3xl p-8 border-2 border-heritage-sandLight/80 hover:border-heritage-terracotta shadow-heritage hover:shadow-heritage-hover transition-all duration-300 flex flex-col justify-between overflow-hidden">
          {/* Subtle Background Traditional Pattern Accent */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-heritage-terracotta/5 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform" />

          <div className="space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-heritage-terracotta to-heritage-warmClay text-white flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <Palette className="w-8 h-8" />
            </div>

            <div>
              <span className="text-[11px] font-bold text-heritage-terracotta uppercase tracking-wider block mb-1">
                For Creators & Guilds
              </span>
              <h3 className="font-serif font-bold text-2xl text-heritage-deepBrown mb-2">
                {t('artisanTitle')}
              </h3>
              <p className="text-xs text-heritage-mutedBrown leading-relaxed">
                {t('artisanDesc')} Photograph products, speak about your craft in your native language, let AI generate complete catalogs, and get fair market pricing.
              </p>
            </div>

            {/* Feature Highlights */}
            <div className="space-y-2 pt-2 border-t border-heritage-lightBeige/80 text-xs text-heritage-deepBrown font-medium">
              <div className="flex items-center gap-2">
                <Camera className="w-4 h-4 text-heritage-terracotta" />
                <span>AI Photo Background Enhancer</span>
              </div>
              <div className="flex items-center gap-2">
                <Mic className="w-4 h-4 text-heritage-terracotta" />
                <span>Voice-to-Catalog in 10 Languages</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-heritage-terracotta" />
                <span>Dynamic Cost & Profit Advisor</span>
              </div>
            </div>
          </div>

          <div className="pt-8">
            <button
              onClick={() => onSelectRole('artisan')}
              className="w-full py-3.5 px-4 rounded-xl bg-heritage-terracotta hover:bg-heritage-terracottaDark text-white font-bold text-xs uppercase tracking-wider shadow-md transition flex items-center justify-center gap-2 group-hover:gap-3"
            >
              <span>{t('artisanCta')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Role 2: Buyer */}
        <div className="group relative bg-white rounded-3xl p-8 border-2 border-heritage-sandLight/80 hover:border-heritage-gold shadow-heritage hover:shadow-heritage-hover transition-all duration-300 flex flex-col justify-between overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-heritage-gold/10 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform" />

          <div className="space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-heritage-gold to-heritage-goldDark text-heritage-deepBrown flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <ShoppingBag className="w-8 h-8" />
            </div>

            <div>
              <span className="text-[11px] font-bold text-heritage-darkBrown uppercase tracking-wider block mb-1">
                For Patrons & Retailers
              </span>
              <h3 className="font-serif font-bold text-2xl text-heritage-deepBrown mb-2">
                {t('buyerTitle')}
              </h3>
              <p className="text-xs text-heritage-mutedBrown leading-relaxed">
                {t('buyerDesc')} Source certified GI handicrafts, perform AI reverse image searches, request bespoke customizations, and submit bulk RFQs.
              </p>
            </div>

            {/* Feature Highlights */}
            <div className="space-y-2 pt-2 border-t border-heritage-lightBeige/80 text-xs text-heritage-deepBrown font-medium">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-heritage-goldDark" />
                <span>Reverse Visual Image Search</span>
              </div>
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-heritage-goldDark" />
                <span>Direct Artisan Pricing & Story</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-heritage-goldDark" />
                <span>Bulk RFQ & Quote Comparison</span>
              </div>
            </div>
          </div>

          <div className="pt-8">
            <button
              onClick={() => onSelectRole('buyer')}
              className="w-full py-3.5 px-4 rounded-xl bg-heritage-gold hover:bg-heritage-goldDark text-heritage-deepBrown font-bold text-xs uppercase tracking-wider shadow-md transition flex items-center justify-center gap-2 group-hover:gap-3"
            >
              <span>{t('buyerCta')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Role 3: Admin */}
        <div className="group relative bg-white rounded-3xl p-8 border-2 border-heritage-sandLight/80 hover:border-heritage-deepBrown shadow-heritage hover:shadow-heritage-hover transition-all duration-300 flex flex-col justify-between overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-heritage-deepBrown/5 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform" />

          <div className="space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-heritage-deepBrown to-heritage-darkBrown text-heritage-gold flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <Shield className="w-8 h-8" />
            </div>

            <div>
              <span className="text-[11px] font-bold text-heritage-mutedBrown uppercase tracking-wider block mb-1">
                For Governance & Insights
              </span>
              <h3 className="font-serif font-bold text-2xl text-heritage-deepBrown mb-2">
                {t('adminTitle')}
              </h3>
              <p className="text-xs text-heritage-mutedBrown leading-relaxed">
                {t('adminDesc')} Supervise platform integrity with AI anomaly scanning, resolve dispute summaries, and monitor regional craft market trends.
              </p>
            </div>

            {/* Feature Highlights */}
            <div className="space-y-2 pt-2 border-t border-heritage-lightBeige/80 text-xs text-heritage-deepBrown font-medium">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-heritage-deepBrown" />
                <span>AI Scam & Anomaly Moderation</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-heritage-deepBrown" />
                <span>AI Complaint Summary & Escrow</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-heritage-deepBrown" />
                <span>National Demand Forecast Analytics</span>
              </div>
            </div>
          </div>

          <div className="pt-8">
            <button
              onClick={() => onSelectRole('admin')}
              className="w-full py-3.5 px-4 rounded-xl bg-heritage-deepBrown hover:bg-heritage-darkBrown text-heritage-gold font-bold text-xs uppercase tracking-wider shadow-md transition flex items-center justify-center gap-2 group-hover:gap-3"
            >
              <span>{t('adminCta')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
