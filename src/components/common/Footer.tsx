import React from 'react';
import { useStore } from '../../context/StoreContext';
import { Sparkles, ShieldCheck, HeartHandshake, Compass } from 'lucide-react';

export const Footer: React.FC = () => {
  const { platformName } = useStore();

  return (
    <footer className="bg-heritage-deepBrown text-heritage-cream border-t-4 border-heritage-gold mt-16">
      {/* Top Banner: National Craft Commitments */}
      <div className="border-b border-heritage-mutedBrown/50 py-8 bg-heritage-deepBrown/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-6 text-center md:text-left">
          <div className="flex items-center gap-3 justify-center md:justify-start">
            <div className="w-10 h-10 rounded-full bg-heritage-gold/20 flex items-center justify-center text-heritage-gold">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-heritage-gold">AI-Powered Cataloging</h4>
              <p className="text-xs text-heritage-sandLight">Voice-to-commerce in 10 Indian languages</p>
            </div>
          </div>

          <div className="flex items-center gap-3 justify-center md:justify-start">
            <div className="w-10 h-10 rounded-full bg-heritage-gold/20 flex items-center justify-center text-heritage-gold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-heritage-gold">GI-Tag Certified</h4>
              <p className="text-xs text-heritage-sandLight">100% authentic handcrafted origin verified</p>
            </div>
          </div>

          <div className="flex items-center gap-3 justify-center md:justify-start">
            <div className="w-10 h-10 rounded-full bg-heritage-gold/20 flex items-center justify-center text-heritage-gold">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-heritage-gold">Direct Artisan Livelihood</h4>
              <p className="text-xs text-heritage-sandLight">Zero middleman exploitation, transparent price</p>
            </div>
          </div>

          <div className="flex items-center gap-3 justify-center md:justify-start">
            <div className="w-10 h-10 rounded-full bg-heritage-gold/20 flex items-center justify-center text-heritage-gold">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-heritage-gold">ODOP & Craft Haat</h4>
              <p className="text-xs text-heritage-sandLight">Aligned with National Handicraft Vision</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-heritage-gold flex items-center justify-center text-heritage-deepBrown font-serif font-bold text-xl">
              क
            </div>
            <span className="font-serif font-bold text-2xl text-heritage-gold tracking-tight">
              {platformName}
            </span>
          </div>
          <p className="text-xs text-heritage-lightBeige/80 leading-relaxed pr-6">
            Kala Link is an AI-powered heritage commerce bridge empowering India's master weavers, potters, sculptors, and folk artists to photograph, catalog, price, and sell their authentic creations directly to domestic and global patrons.
          </p>
          <div className="pt-2 text-[11px] text-heritage-sandLight font-medium">
            Smart India Hackathon (SIH) Innovation Project • Cultural Heritage × Modern AI
          </div>
        </div>

        {/* Artisans Section */}
        <div>
          <h4 className="font-serif font-bold text-sm text-heritage-gold mb-3">For Artisans</h4>
          <ul className="space-y-2 text-xs text-heritage-lightBeige/80">
            <li className="hover:text-heritage-gold cursor-pointer transition">Voice-to-Catalog Studio</li>
            <li className="hover:text-heritage-gold cursor-pointer transition">AI Image Enhancer</li>
            <li className="hover:text-heritage-gold cursor-pointer transition">Dynamic Pricing Assistant</li>
            <li className="hover:text-heritage-gold cursor-pointer transition">Bulk RFQ Opportunities</li>
            <li className="hover:text-heritage-gold cursor-pointer transition">Regional Language Support</li>
          </ul>
        </div>

        {/* Buyers Section */}
        <div>
          <h4 className="font-serif font-bold text-sm text-heritage-gold mb-3">For Buyers</h4>
          <ul className="space-y-2 text-xs text-heritage-lightBeige/80">
            <li className="hover:text-heritage-gold cursor-pointer transition">Explore GI Handicrafts</li>
            <li className="hover:text-heritage-gold cursor-pointer transition">Reverse Image Search</li>
            <li className="hover:text-heritage-gold cursor-pointer transition">Custom Order Wizard</li>
            <li className="hover:text-heritage-gold cursor-pointer transition">Corporate Bulk Procurement</li>
            <li className="hover:text-heritage-gold cursor-pointer transition">Meet The Master Makers</li>
          </ul>
        </div>

        {/* National Initiatives */}
        <div>
          <h4 className="font-serif font-bold text-sm text-heritage-gold mb-3">National Guilds</h4>
          <ul className="space-y-2 text-xs text-heritage-lightBeige/80">
            <li className="hover:text-heritage-gold cursor-pointer transition">One District One Product (ODOP)</li>
            <li className="hover:text-heritage-gold cursor-pointer transition">Hunar Haat Artisans</li>
            <li className="hover:text-heritage-gold cursor-pointer transition">TRIFED Tribal Crafts</li>
            <li className="hover:text-heritage-gold cursor-pointer transition">Silk Mark & Handloom Mark</li>
            <li className="hover:text-heritage-gold cursor-pointer transition">GI Registry of India</li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-heritage-mutedBrown/30 py-6 text-center text-xs text-heritage-sandLight/70">
        <p>© {new Date().getFullYear()} {platformName} (कला लिंक). Dedicated to the skilled hands of Indian Artisans.</p>
      </div>
    </footer>
  );
};
