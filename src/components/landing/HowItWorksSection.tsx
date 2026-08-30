import React from 'react';
import { Camera, Mic, Sparkles, IndianRupee, Store, ArrowRight } from 'lucide-react';

export const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Capture Product',
      desc: 'Snap a photo on your mobile. AI removes messy workshop backgrounds and enhances lighting to professional studio standards.',
      icon: Camera,
      badge: 'Vision AI'
    },
    {
      num: '02',
      title: 'Voice Description',
      desc: 'Speak naturally in your native language (Hindi, Marathi, Bengali, Tamil, etc.). No typing required.',
      icon: Mic,
      badge: 'Multilingual STT'
    },
    {
      num: '03',
      title: 'AI Generates Catalog',
      desc: 'AI extracts materials, craft technique, dimensions, SEO keywords, and bilingual English & Hindi descriptions.',
      icon: Sparkles,
      badge: 'NLP & SEO'
    },
    {
      num: '04',
      title: 'Dynamic Pricing',
      desc: 'Enter your raw costs & hours worked. AI benchmarks historical market data to recommend profitable, competitive prices.',
      icon: IndianRupee,
      badge: 'Market Model'
    },
    {
      num: '05',
      title: 'Publish & Sell',
      desc: 'Instantly connect with verified retail and bulk corporate buyers for custom orders, enquiries, and RFQs.',
      icon: Store,
      badge: 'Commerce Link'
    }
  ];

  return (
    <section className="py-16 bg-heritage-cream/40 border-y border-heritage-sandLight">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-heritage-terracotta bg-heritage-cream px-3 py-1 rounded-full border border-heritage-sandLight">
            Craft to Commerce Pipeline
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-heritage-deepBrown">
            How Kala Link Empowers Every Artisan
          </h2>
          <p className="text-xs sm:text-sm text-heritage-mutedBrown">
            From raw workshop creation to global marketplace listing in under 2 minutes with voice-first AI.
          </p>
        </div>

        {/* 5-Step Pipeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="bg-white rounded-2xl p-5 border border-heritage-sandLight/80 shadow-sm hover:shadow-md transition flex flex-col justify-between relative group"
              >
                {/* Step Index & Badge */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-serif font-bold text-2xl text-heritage-gold">
                      {step.num}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-heritage-cream text-heritage-terracotta border border-heritage-sandLight">
                      {step.badge}
                    </span>
                  </div>

                  <div className="w-10 h-10 rounded-xl bg-heritage-cream/80 text-heritage-terracotta flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="font-serif font-bold text-base text-heritage-deepBrown mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-xs text-heritage-mutedBrown leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-heritage-gold">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
