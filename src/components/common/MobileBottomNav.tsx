import React from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  Home,
  Package,
  PlusCircle,
  ClipboardList,
  User,
  ShoppingBag,
  Camera,
  FileText,
  Heart,
  ShieldAlert
} from 'lucide-react';

interface MobileBottomNavProps {
  activeTab: string;
  onNavigate: (tab: string) => void;
  onOpenAddProduct?: () => void;
  onOpenImageSearch?: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  onNavigate,
  onOpenAddProduct,
  onOpenImageSearch
}) => {
  const { role } = useAuth();

  if (role === 'guest') return null;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-heritage-surface border-t-2 border-heritage-gold shadow-2xl px-2 py-1.5 flex items-center justify-around">
      {role === 'artisan' && (
        <>
          <button
            onClick={() => onNavigate('home')}
            className={`flex flex-col items-center gap-1 py-1 px-2 rounded-lg text-[10px] font-bold ${
              activeTab === 'home' ? 'text-heritage-terracotta' : 'text-heritage-mutedBrown'
            }`}
          >
            <Home className="w-5 h-5" />
            <span>Home</span>
          </button>

          <button
            onClick={() => onNavigate('products')}
            className={`flex flex-col items-center gap-1 py-1 px-2 rounded-lg text-[10px] font-bold ${
              activeTab === 'products' ? 'text-heritage-terracotta' : 'text-heritage-mutedBrown'
            }`}
          >
            <Package className="w-5 h-5" />
            <span>Products</span>
          </button>

          {/* Large Central Add Product Button */}
          <button
            onClick={onOpenAddProduct}
            className="flex flex-col items-center justify-center -mt-5 w-12 h-12 rounded-full bg-gradient-to-tr from-heritage-terracotta to-heritage-gold text-white shadow-xl ring-4 ring-heritage-cream active:scale-95 transition"
            title="Add Product"
          >
            <PlusCircle className="w-6 h-6" />
          </button>

          <button
            onClick={() => onNavigate('opportunities')}
            className={`flex flex-col items-center gap-1 py-1 px-2 rounded-lg text-[10px] font-bold ${
              activeTab === 'opportunities' ? 'text-heritage-terracotta' : 'text-heritage-mutedBrown'
            }`}
          >
            <ClipboardList className="w-5 h-5" />
            <span>RFQs</span>
          </button>

          <button
            onClick={() => onNavigate('profile')}
            className={`flex flex-col items-center gap-1 py-1 px-2 rounded-lg text-[10px] font-bold ${
              activeTab === 'profile' ? 'text-heritage-terracotta' : 'text-heritage-mutedBrown'
            }`}
          >
            <User className="w-5 h-5" />
            <span>Profile</span>
          </button>
        </>
      )}

      {role === 'buyer' && (
        <>
          <button
            onClick={() => onNavigate('marketplace')}
            className={`flex flex-col items-center gap-1 py-1 px-2 rounded-lg text-[10px] font-bold ${
              activeTab === 'marketplace' ? 'text-heritage-terracotta' : 'text-heritage-mutedBrown'
            }`}
          >
            <ShoppingBag className="w-5 h-5" />
            <span>Market</span>
          </button>

          <button
            onClick={onOpenImageSearch}
            className="flex flex-col items-center gap-1 py-1 px-2 rounded-lg text-[10px] font-bold text-heritage-mutedBrown"
          >
            <Camera className="w-5 h-5 text-heritage-goldDark" />
            <span>AI Search</span>
          </button>

          <button
            onClick={() => onNavigate('custom_order')}
            className={`flex flex-col items-center gap-1 py-1 px-2 rounded-lg text-[10px] font-bold ${
              activeTab === 'custom_order' ? 'text-heritage-terracotta' : 'text-heritage-mutedBrown'
            }`}
          >
            <FileText className="w-5 h-5" />
            <span>Custom</span>
          </button>

          <button
            onClick={() => onNavigate('wishlist')}
            className={`flex flex-col items-center gap-1 py-1 px-2 rounded-lg text-[10px] font-bold ${
              activeTab === 'wishlist' ? 'text-heritage-terracotta' : 'text-heritage-mutedBrown'
            }`}
          >
            <Heart className="w-5 h-5" />
            <span>Saved</span>
          </button>
        </>
      )}

      {role === 'admin' && (
        <>
          <button
            onClick={() => onNavigate('admin_dashboard')}
            className={`flex flex-col items-center gap-1 py-1 px-2 rounded-lg text-[10px] font-bold ${
              activeTab === 'admin_dashboard' ? 'text-heritage-terracotta' : 'text-heritage-mutedBrown'
            }`}
          >
            <Home className="w-5 h-5" />
            <span>Overview</span>
          </button>

          <button
            onClick={() => onNavigate('admin_users')}
            className={`flex flex-col items-center gap-1 py-1 px-2 rounded-lg text-[10px] font-bold ${
              activeTab === 'admin_users' ? 'text-heritage-terracotta' : 'text-heritage-mutedBrown'
            }`}
          >
            <User className="w-5 h-5" />
            <span>Artisans</span>
          </button>

          <button
            onClick={() => onNavigate('admin_moderation')}
            className={`flex flex-col items-center gap-1 py-1 px-2 rounded-lg text-[10px] font-bold ${
              activeTab === 'admin_moderation' ? 'text-heritage-terracotta' : 'text-heritage-mutedBrown'
            }`}
          >
            <ShieldAlert className="w-5 h-5" />
            <span>AI Moderation</span>
          </button>
        </>
      )}
    </div>
  );
};
