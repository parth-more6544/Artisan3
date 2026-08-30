import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useStore } from '../../context/StoreContext';
import {
  Globe,
  Search,
  Heart,
  User,
  Shield,
  Palette,
  ShoppingBag,
  Sparkles,
  ChevronDown,
  Menu,
  X,
  LogOut
} from 'lucide-react';

interface HeaderProps {
  onOpenRoleModal?: () => void;
  onOpenImageSearch?: () => void;
  onSelectCategory?: (category: string) => void;
  onNavigate?: (tab: string) => void;
  activeTab?: string;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenRoleModal,
  onOpenImageSearch,
  onSelectCategory,
  onNavigate,
  activeTab = 'home'
}) => {
  const { role, setRole, artisan, buyer, logout } = useAuth();
  const { language, setLanguage, languagesList, t } = useLanguage();
  const { platformName, wishlist } = useStore();
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCatDropdownOpen, setIsCatDropdownOpen] = useState(false);

  const craftCategories = [
    'Textiles & Handloom',
    'Pottery & Ceramics',
    'Jute & Natural Fibres',
    'Terracotta & Clay Craft',
    'Folk Paintings & Art',
    'Wood & Bamboo Craft'
  ];

  return (
    <header className="sticky top-0 z-40 w-full shadow-sm bg-heritage-surface border-b border-heritage-lightBeige/60">
      {/* Top Heritage Bar (White/Cream Background) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate && onNavigate('home')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-heritage-gold to-heritage-terracotta flex items-center justify-center text-heritage-deepBrown font-serif font-bold text-2xl shadow-sm border border-heritage-gold/40">
            क
          </div>
          <div>
            <span className="font-serif font-bold text-2xl tracking-tight text-heritage-deepBrown flex items-center gap-1">
              {platformName}
              <span className="text-xs px-2 py-0.5 rounded-full bg-heritage-cream text-heritage-terracotta font-sans font-semibold uppercase tracking-wider border border-heritage-sandLight">
                AI Heritage
              </span>
            </span>
            <p className="text-[11px] text-heritage-mutedBrown font-medium hidden sm:block">
              Empowering Indian Crafts • AI-Driven Commerce
            </p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-heritage-deepBrown">
          <button
            onClick={() => onNavigate && onNavigate('home')}
            className={`transition hover:text-heritage-terracotta ${
              activeTab === 'home' ? 'text-heritage-terracotta font-semibold' : ''
            }`}
          >
            Home
          </button>
          <button
            onClick={() => onNavigate && onNavigate('how_it_works')}
            className={`transition hover:text-heritage-terracotta ${
              activeTab === 'how_it_works' ? 'text-heritage-terracotta font-semibold' : ''
            }`}
          >
            How It Works
          </button>
          <button
            onClick={() => onNavigate && onNavigate('about')}
            className={`transition hover:text-heritage-terracotta ${
              activeTab === 'about' ? 'text-heritage-terracotta font-semibold' : ''
            }`}
          >
            About Heritage
          </button>
        </nav>

        {/* Action Controls: Language, Role Switcher & Profile */}
        <div className="flex items-center gap-3">
          {/* Language Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-heritage-sandLight bg-heritage-cream/60 hover:bg-heritage-cream text-xs font-semibold text-heritage-deepBrown transition"
            >
              <Globe className="w-3.5 h-3.5 text-heritage-terracotta" />
              <span>{languagesList.find((l) => l.code === language)?.nativeName || 'English'}</span>
              <ChevronDown className="w-3 h-3 text-heritage-mutedBrown" />
            </button>

            {isLangOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-heritage-sandLight/80 py-2 z-50 animate-fadeIn">
                <div className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-heritage-mutedBrown border-b border-heritage-lightBeige mb-1">
                  Select Language / भाषा चुनें
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {languagesList.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setIsLangOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between hover:bg-heritage-cream/60 transition ${
                        language === lang.code ? 'font-bold text-heritage-terracotta bg-heritage-cream' : 'text-heritage-deepBrown'
                      }`}
                    >
                      <span>{lang.nativeName}</span>
                      <span className="text-[10px] text-heritage-mutedBrown">{lang.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Role Status / Switcher Button */}
          {role === 'guest' ? (
            <button
              onClick={onOpenRoleModal}
              className="px-4 py-1.5 rounded-lg bg-heritage-terracotta hover:bg-heritage-terracottaDark text-white text-xs font-semibold transition shadow-sm flex items-center gap-1.5"
            >
              <User className="w-3.5 h-3.5" />
              <span>Sign In / Role</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={onOpenRoleModal}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-heritage-cream border border-heritage-sandLight text-xs font-semibold text-heritage-deepBrown hover:bg-heritage-softGoldBeige transition"
              >
                {role === 'artisan' && <Palette className="w-3.5 h-3.5 text-heritage-terracotta" />}
                {role === 'buyer' && <ShoppingBag className="w-3.5 h-3.5 text-heritage-terracotta" />}
                {role === 'admin' && <Shield className="w-3.5 h-3.5 text-heritage-terracotta" />}
                <span className="capitalize">{role}: {role === 'artisan' ? artisan?.name.split(' ')[0] : role === 'buyer' ? buyer?.name.split(' ')[0] : 'Admin'}</span>
                <ChevronDown className="w-3 h-3 text-heritage-mutedBrown" />
              </button>
              <button
                onClick={logout}
                title="Logout / Change Role"
                className="p-1.5 rounded-lg text-heritage-mutedBrown hover:text-heritage-terracotta hover:bg-heritage-cream transition"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-1.5 rounded-lg text-heritage-deepBrown hover:bg-heritage-cream"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Secondary Golden Navigation Bar (Faithful to Heritage Reference page.jpeg) */}
      <div className="bg-heritage-gold border-y border-heritage-goldDark text-heritage-deepBrown shadow-inner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between text-xs font-bold uppercase tracking-wider">
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar py-0.5">
            {/* Direct Craft Category Links */}
            {craftCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  onSelectCategory && onSelectCategory(cat);
                  if (onNavigate) onNavigate('marketplace');
                }}
                className="whitespace-nowrap hover:text-heritage-darkBrown transition font-bold"
              >
                {cat}
              </button>
            ))}

            <button
              onClick={() => onNavigate && onNavigate('stories')}
              className="whitespace-nowrap hover:text-heritage-darkBrown transition font-bold flex items-center gap-1"
            >
              <span>Craft Stories</span>
              <Sparkles className="w-3 h-3 text-heritage-terracotta" />
            </button>
          </div>

          {/* Right Action Icons in Golden Bar */}
          <div className="flex items-center gap-3 pl-4">
            <button
              onClick={onOpenImageSearch}
              className="flex items-center gap-1.5 bg-heritage-deepBrown text-heritage-gold px-2.5 py-1 rounded-md text-[11px] font-bold hover:bg-heritage-darkBrown transition shadow-sm"
              title="Search crafts by uploading reference photo"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Search by Image</span>
            </button>

            <button
              onClick={() => onNavigate && onNavigate('wishlist')}
              className="relative p-1 text-heritage-deepBrown hover:text-heritage-terracotta transition"
              title="Saved Handicrafts"
            >
              <Heart className="w-4 h-4" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-heritage-terracotta text-white text-[9px] flex items-center justify-center font-bold">
                  {wishlist.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-heritage-sandLight px-4 py-4 space-y-3 animate-fadeIn">
          <div className="flex flex-col space-y-2">
            <button
              onClick={() => {
                if (onNavigate) onNavigate('home');
                setIsMobileMenuOpen(false);
              }}
              className="text-left px-3 py-2 rounded-lg bg-heritage-cream/60 text-xs font-semibold"
            >
              Home
            </button>
            <button
              onClick={() => {
                if (onNavigate) onNavigate('how_it_works');
                setIsMobileMenuOpen(false);
              }}
              className="text-left px-3 py-2 rounded-lg bg-heritage-cream/60 text-xs font-semibold"
            >
              How It Works
            </button>
            <button
              onClick={() => {
                onOpenRoleModal && onOpenRoleModal();
                setIsMobileMenuOpen(false);
              }}
              className="text-left px-3 py-2 rounded-lg bg-heritage-terracotta text-white text-xs font-semibold"
            >
              Switch Role ({role})
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
