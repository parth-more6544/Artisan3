import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import {
  ShieldCheck,
  Award,
  MapPin,
  Calendar,
  Layers,
  Sparkles,
  CheckCircle2,
  Package,
  Phone,
  Mail,
  Globe
} from 'lucide-react';

export const ArtisanProfileView: React.FC = () => {
  const { artisan } = useAuth();
  const { products } = useStore();

  if (!artisan) return null;

  const myProducts = products.filter((p) => p.artisanId === artisan.id);

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 animate-fadeIn">
      {/* Profile Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-heritage-deepBrown via-heritage-deepBrown/90 to-heritage-terracotta text-white p-8 sm:p-12 shadow-2xl border-2 border-heritage-gold">
        <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-6">
          <img
            src={artisan.avatar}
            alt={artisan.name}
            className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl object-cover border-4 border-heritage-gold shadow-2xl shrink-0"
          />

          <div className="space-y-2 text-center md:text-left flex-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-heritage-gold/20 border border-heritage-gold/50 text-heritage-gold text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>National GI Tag Certified Master Craftsman</span>
            </div>

            <h1 className="font-serif font-bold text-3xl sm:text-4xl text-white">
              {artisan.name}
            </h1>

            <p className="text-sm font-semibold text-heritage-sandLight flex items-center justify-center md:justify-start gap-2">
              <MapPin className="w-4 h-4 text-heritage-gold" />
              <span>{artisan.location}</span>
              <span>•</span>
              <span>{artisan.experienceYears} Years Craft Heritage</span>
            </p>

            <p className="text-xs text-heritage-cream/90 max-w-2xl leading-relaxed">
              {artisan.craftStory}
            </p>

            {/* Badges / Guilds */}
            <div className="flex flex-wrap gap-2 pt-2 justify-center md:justify-start">
              {artisan.certifications.map((cert, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg bg-white/10 text-heritage-sandLight text-[11px] font-medium border border-white/20"
                >
                  ✓ {cert}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3-Column Detail Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl p-6 border-2 border-heritage-sandLight shadow-heritage space-y-3">
          <div className="flex items-center gap-2 text-heritage-terracotta font-bold text-xs uppercase tracking-wider">
            <Layers className="w-4 h-4" />
            <span>Artisan Skills & Specializations</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {artisan.skills.map((skill, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded-lg bg-heritage-cream text-heritage-deepBrown text-xs font-semibold border border-heritage-sandLight"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border-2 border-heritage-sandLight shadow-heritage space-y-3">
          <div className="flex items-center gap-2 text-heritage-terracotta font-bold text-xs uppercase tracking-wider">
            <Award className="w-4 h-4" />
            <span>Recognitions & Honours</span>
          </div>
          <ul className="space-y-1.5 text-xs text-heritage-mutedBrown">
            {artisan.awards?.map((award, i) => (
              <li key={i} className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-heritage-gold" />
                <span className="font-semibold text-heritage-deepBrown">{award}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-3xl p-6 border-2 border-heritage-sandLight shadow-heritage space-y-3">
          <div className="flex items-center gap-2 text-heritage-terracotta font-bold text-xs uppercase tracking-wider">
            <Package className="w-4 h-4" />
            <span>Production Capacity</span>
          </div>
          <p className="font-serif font-bold text-xl text-heritage-deepBrown">
            {artisan.monthlyCapacity}
          </p>
          <p className="text-xs text-heritage-mutedBrown leading-relaxed">
            Ready for individual retail orders, bridal trousseaus, and bulk corporate gifting orders.
          </p>
        </div>
      </div>

      {/* Artisan Showcase Catalog */}
      <div className="space-y-4">
        <h2 className="font-serif font-bold text-2xl text-heritage-deepBrown">
          Handcrafted Creations by {artisan.name} ({myProducts.length})
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {myProducts.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-3xl overflow-hidden border-2 border-heritage-sandLight shadow-heritage group hover:shadow-heritage-hover transition"
            >
              <img
                src={p.enhancedImage || p.originalImage}
                alt={p.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition duration-300"
              />
              <div className="p-5 space-y-2">
                <span className="text-[10px] font-bold text-heritage-terracotta uppercase tracking-wider bg-heritage-cream px-2 py-0.5 rounded border border-heritage-sandLight">
                  {p.category}
                </span>
                <h3 className="font-serif font-bold text-base text-heritage-deepBrown line-clamp-1">
                  {p.title}
                </h3>
                <p className="font-serif font-bold text-lg text-heritage-terracotta">
                  ₹{p.price.toLocaleString('en-IN')}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
