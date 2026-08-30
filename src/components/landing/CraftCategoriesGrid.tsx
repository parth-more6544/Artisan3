import React from 'react';
import { ArrowRight } from 'lucide-react';

interface CraftCategoriesGridProps {
  onSelectCategory: (category: string) => void;
}

export const CraftCategoriesGrid: React.FC<CraftCategoriesGridProps> = ({ onSelectCategory }) => {
  const categories = [
    {
      name: 'Textiles & Handloom',
      subtitle: 'Banarasi, Chanderi, Kanjivaram',
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=500',
      artisanCount: '4,200+ Master Weavers'
    },
    {
      name: 'Pottery & Ceramics',
      subtitle: 'Jaipur Blue Pottery, Khurja Stoneware',
      image: 'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&q=80&w=500',
      artisanCount: '1,850+ Studio Potters'
    },
    {
      name: 'Jute & Natural Fibres',
      subtitle: 'Golden Jute Totes, Bamboo Baskets',
      image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=500',
      artisanCount: '3,100+ SHG Artisans'
    },
    {
      name: 'Terracotta & Clay Craft',
      subtitle: 'Gorakhpur Earthen Lamps, Cookware',
      image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=500',
      artisanCount: '2,400+ Earthenware Crafters'
    },
    {
      name: 'Folk Paintings & Art',
      subtitle: 'Madhubani, Pattachitra, Warli',
      image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&q=80&w=500',
      artisanCount: '1,200+ Folk Artists'
    },
    {
      name: 'Wood & Bamboo Craft',
      subtitle: 'Channapatna Toys, Cane Furniture',
      image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&q=80&w=500',
      artisanCount: '1,950+ Wood Crafters'
    }
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-heritage-terracotta bg-heritage-cream px-3 py-1 rounded-full border border-heritage-sandLight">
            Geographic Craft Diversity
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-heritage-deepBrown mt-2">
            Explore Authentic Indian Craft Guilds
          </h2>
          <p className="text-xs sm:text-sm text-heritage-mutedBrown mt-1">
            Discover verified GI-tagged masterpieces directly from generational artisan clusters across India.
          </p>
        </div>
      </div>

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.name}
            onClick={() => onSelectCategory(cat.name)}
            className="group relative rounded-3xl overflow-hidden shadow-heritage hover:shadow-heritage-hover cursor-pointer border border-heritage-sandLight transition duration-300 h-64 flex flex-col justify-end p-6"
          >
            {/* Background Image with Zoom on Hover */}
            <img
              src={cat.image}
              alt={cat.name}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-500"
            />
            {/* Gradient Darkening Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-heritage-deepBrown via-heritage-deepBrown/40 to-transparent" />

            {/* Text details */}
            <div className="relative z-10 text-white space-y-1">
              <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-heritage-gold text-heritage-deepBrown inline-block mb-1">
                {cat.artisanCount}
              </span>
              <h3 className="font-serif font-bold text-xl text-white group-hover:text-heritage-gold transition">
                {cat.name}
              </h3>
              <p className="text-xs text-heritage-sandLight">{cat.subtitle}</p>

              <div className="pt-2 flex items-center gap-1 text-xs font-bold text-heritage-gold group-hover:translate-x-1 transition-transform">
                <span>Explore Guild Listings</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
