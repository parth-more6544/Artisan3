import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { RoleSelectorModal } from './components/common/RoleSelectorModal';
import { MobileBottomNav } from './components/common/MobileBottomNav';

// Landing Page Components
import { HeroSection } from './components/landing/HeroSection';
import { RoleCardsSection } from './components/landing/RoleCardsSection';
import { HowItWorksSection } from './components/landing/HowItWorksSection';
import { CraftCategoriesGrid } from './components/landing/CraftCategoriesGrid';

// Artisan Components
import { ArtisanHome } from './components/artisan/ArtisanHome';
import { ArtisanProducts } from './components/artisan/ArtisanProducts';
import { ArtisanDashboard } from './components/artisan/ArtisanDashboard';
import { ArtisanMarketInsights } from './components/artisan/ArtisanMarketInsights';
import { ArtisanOpportunities } from './components/artisan/ArtisanOpportunities';
import { ArtisanProfileView } from './components/artisan/ArtisanProfileView';
import { WizardContainer } from './components/artisan/wizard/WizardContainer';

// Buyer Components
import { BuyerMarketplace } from './components/buyer/BuyerMarketplace';
import { ProductDetailModal } from './components/buyer/ProductDetailModal';
import { ReverseImageSearchModal } from './components/buyer/ReverseImageSearchModal';
import { BulkRfqModal } from './components/buyer/BulkRfqModal';
import { CustomOrderFormModal } from './components/buyer/CustomOrderFormModal';
import { BuyerOrders } from './components/buyer/BuyerOrders';

// Admin Components
import { AdminDashboard } from './components/admin/AdminDashboard';
import { AdminUserManagement } from './components/admin/AdminUserManagement';
import { AdminModeration } from './components/admin/AdminModeration';
import { AdminComplaintBox } from './components/admin/AdminComplaintBox';
import { AdminSettings } from './components/admin/AdminSettings';

import { Product } from './types';

const MainAppContent: React.FC = () => {
  const { role, setRole, loginAsArtisan, loginAsBuyer, loginAsAdmin } = useAuth();
  const { products } = useStore();

  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isRoleModalOpen, setIsRoleModalOpen] = useState<boolean>(false);
  const [isImageSearchOpen, setIsImageSearchOpen] = useState<boolean>(false);
  const [isBulkRfqOpen, setIsBulkRfqOpen] = useState<boolean>(false);
  const [isCustomOrderOpen, setIsCustomOrderOpen] = useState<boolean>(false);
  const [activeProductModal, setActiveProductModal] = useState<Product | null>(null);
  const [rfqTargetProduct, setRfqTargetProduct] = useState<Product | null>(null);
  const [customTargetProduct, setCustomTargetProduct] = useState<Product | null>(null);

  const handleSelectRole = (newRole: 'artisan' | 'buyer' | 'admin') => {
    setRole(newRole);
    if (newRole === 'artisan') setActiveTab('home');
    if (newRole === 'buyer') setActiveTab('marketplace');
    if (newRole === 'admin') setActiveTab('admin_dashboard');
  };

  const handleOpenProduct = (productId: string) => {
    const p = products.find((prod) => prod.id === productId);
    if (p) setActiveProductModal(p);
  };

  return (
    <div className="min-h-screen flex flex-col bg-heritage-bg text-heritage-deepBrown selection:bg-heritage-gold selection:text-heritage-deepBrown pb-16 md:pb-0">
      {/* Universal Sticky Header (White/Cream Top + Gold Secondary Bar) */}
      <Header
        activeTab={activeTab}
        onNavigate={(tab) => setActiveTab(tab)}
        onOpenRoleModal={() => setIsRoleModalOpen(true)}
        onOpenImageSearch={() => setIsImageSearchOpen(true)}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setActiveTab('marketplace');
        }}
      />

      {/* Main App Content View Switcher */}
      <main className="flex-1">
        {/* ================= GUEST LANDING PAGE ================= */}
        {role === 'guest' && (
          <>
            {activeTab === 'home' && (
              <div className="space-y-4">
                <HeroSection
                  onSelectRole={handleSelectRole}
                  onExplore={() => {
                    setRole('buyer');
                    setActiveTab('marketplace');
                  }}
                />
                <RoleCardsSection onSelectRole={handleSelectRole} />
                <HowItWorksSection />
                <CraftCategoriesGrid
                  onSelectCategory={(cat) => {
                    setSelectedCategory(cat);
                    setRole('buyer');
                    setActiveTab('marketplace');
                  }}
                />
              </div>
            )}

            {activeTab === 'marketplace' && (
              <BuyerMarketplace
                selectedCategory={selectedCategory}
                onSelectProduct={(p) => setActiveProductModal(p)}
                onOpenImageSearch={() => setIsImageSearchOpen(true)}
              />
            )}

            {activeTab === 'how_it_works' && <HowItWorksSection />}

            {activeTab === 'about' && (
              <div className="py-16 px-4 max-w-4xl mx-auto space-y-6 animate-fadeIn">
                <h1 className="font-serif font-bold text-4xl text-heritage-deepBrown text-center">
                  Preserving India’s Living Craft Traditions
                </h1>
                <p className="text-sm text-heritage-mutedBrown leading-relaxed text-center max-w-2xl mx-auto">
                  Kala Link bridges generational artisan wisdom with modern artificial intelligence. We believe every master craftsperson deserves digital self-reliance, fair pricing, and direct global recognition.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
                  <div className="bg-white p-6 rounded-2xl border border-heritage-sandLight text-center space-y-2">
                    <span className="font-serif font-bold text-2xl text-heritage-terracotta">3,000+</span>
                    <p className="text-xs text-heritage-mutedBrown">Indigenous Craft Forms in India</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-heritage-sandLight text-center space-y-2">
                    <span className="font-serif font-bold text-2xl text-heritage-gold">7 Million+</span>
                    <p className="text-xs text-heritage-mutedBrown">Artisans & Handloom Weavers</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-heritage-sandLight text-center space-y-2">
                    <span className="font-serif font-bold text-2xl text-green-700">100%</span>
                    <p className="text-xs text-heritage-mutedBrown">Direct Artisan Livelihood</p>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* ================= ARTISAN WORKSPACE ================= */}
        {role === 'artisan' && (
          <>
            {/* Desktop Artisan Subnav */}
            <div className="hidden md:block bg-heritage-surface border-b border-heritage-sandLight py-2">
              <div className="max-w-7xl mx-auto px-4 flex items-center gap-6 text-xs font-bold text-heritage-mutedBrown">
                <button
                  onClick={() => setActiveTab('home')}
                  className={`py-1.5 transition ${
                    activeTab === 'home' ? 'text-heritage-terracotta border-b-2 border-heritage-terracotta' : 'hover:text-heritage-deepBrown'
                  }`}
                >
                  Artisan Home
                </button>
                <button
                  onClick={() => setActiveTab('products')}
                  className={`py-1.5 transition ${
                    activeTab === 'products' ? 'text-heritage-terracotta border-b-2 border-heritage-terracotta' : 'hover:text-heritage-deepBrown'
                  }`}
                >
                  My Products
                </button>
                <button
                  onClick={() => setActiveTab('add_product')}
                  className={`py-1.5 text-heritage-terracotta font-extrabold transition ${
                    activeTab === 'add_product' ? 'border-b-2 border-heritage-terracotta' : ''
                  }`}
                >
                  ✨ AI Product Wizard
                </button>
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`py-1.5 transition ${
                    activeTab === 'dashboard' ? 'text-heritage-terracotta border-b-2 border-heritage-terracotta' : 'hover:text-heritage-deepBrown'
                  }`}
                >
                  Business Analytics
                </button>
                <button
                  onClick={() => setActiveTab('opportunities')}
                  className={`py-1.5 transition ${
                    activeTab === 'opportunities' ? 'text-heritage-terracotta border-b-2 border-heritage-terracotta' : 'hover:text-heritage-deepBrown'
                  }`}
                >
                  Bulk RFQs & Opportunities
                </button>
                <button
                  onClick={() => setActiveTab('insights')}
                  className={`py-1.5 transition ${
                    activeTab === 'insights' ? 'text-heritage-terracotta border-b-2 border-heritage-terracotta' : 'hover:text-heritage-deepBrown'
                  }`}
                >
                  Market Insights
                </button>
                <button
                  onClick={() => setActiveTab('profile')}
                  className={`py-1.5 transition ${
                    activeTab === 'profile' ? 'text-heritage-terracotta border-b-2 border-heritage-terracotta' : 'hover:text-heritage-deepBrown'
                  }`}
                >
                  Craft Identity Profile
                </button>
              </div>
            </div>

            {/* Artisan Views */}
            {activeTab === 'home' && (
              <ArtisanHome
                onStartWizard={() => setActiveTab('add_product')}
                onNavigate={(tab) => setActiveTab(tab)}
              />
            )}

            {activeTab === 'add_product' && (
              <WizardContainer
                onFinish={() => setActiveTab('products')}
                onViewProductInMarketplace={(id) => {
                  setRole('buyer');
                  setActiveTab('marketplace');
                  handleOpenProduct(id);
                }}
              />
            )}

            {activeTab === 'products' && (
              <ArtisanProducts
                onAddNew={() => setActiveTab('add_product')}
                onViewProduct={(id) => handleOpenProduct(id)}
              />
            )}

            {activeTab === 'dashboard' && (
              <ArtisanDashboard
                onNavigate={(tab) => setActiveTab(tab)}
                onAddNewProduct={() => setActiveTab('add_product')}
              />
            )}

            {activeTab === 'opportunities' && <ArtisanOpportunities />}

            {activeTab === 'insights' && <ArtisanMarketInsights />}

            {activeTab === 'profile' && <ArtisanProfileView />}
          </>
        )}

        {/* ================= BUYER WORKSPACE ================= */}
        {role === 'buyer' && (
          <>
            {/* Desktop Buyer Subnav */}
            <div className="hidden md:block bg-heritage-surface border-b border-heritage-sandLight py-2">
              <div className="max-w-7xl mx-auto px-4 flex items-center gap-6 text-xs font-bold text-heritage-mutedBrown">
                <button
                  onClick={() => setActiveTab('marketplace')}
                  className={`py-1.5 transition ${
                    activeTab === 'marketplace' ? 'text-heritage-terracotta border-b-2 border-heritage-terracotta' : 'hover:text-heritage-deepBrown'
                  }`}
                >
                  Marketplace
                </button>
                <button
                  onClick={() => setIsImageSearchOpen(true)}
                  className="py-1.5 text-heritage-goldDark hover:text-heritage-terracotta transition"
                >
                  📷 Reverse Image Search
                </button>
                <button
                  onClick={() => {
                    setCustomTargetProduct(null);
                    setIsCustomOrderOpen(true);
                  }}
                  className="py-1.5 hover:text-heritage-deepBrown transition"
                >
                  🎨 Custom Order ("Make Like This")
                </button>
                <button
                  onClick={() => {
                    setRfqTargetProduct(null);
                    setIsBulkRfqOpen(true);
                  }}
                  className="py-1.5 hover:text-heritage-deepBrown transition"
                >
                  📦 Bulk RFQ Quote Engine
                </button>
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`py-1.5 transition ${
                    activeTab === 'orders' ? 'text-heritage-terracotta border-b-2 border-heritage-terracotta' : 'hover:text-heritage-deepBrown'
                  }`}
                >
                  My Saved & Inquiries
                </button>
              </div>
            </div>

            {/* Buyer Views */}
            {(activeTab === 'marketplace' || activeTab === 'home') && (
              <BuyerMarketplace
                selectedCategory={selectedCategory}
                onSelectProduct={(p) => setActiveProductModal(p)}
                onOpenImageSearch={() => setIsImageSearchOpen(true)}
              />
            )}

            {activeTab === 'orders' && (
              <BuyerOrders
                onSelectProduct={(p) => setActiveProductModal(p)}
                onOpenBulkRfqModal={() => setIsBulkRfqOpen(true)}
              />
            )}

            {activeTab === 'wishlist' && (
              <BuyerOrders
                onSelectProduct={(p) => setActiveProductModal(p)}
                onOpenBulkRfqModal={() => setIsBulkRfqOpen(true)}
              />
            )}
          </>
        )}

        {/* ================= ADMIN WORKSPACE ================= */}
        {role === 'admin' && (
          <>
            {/* Desktop Admin Subnav */}
            <div className="hidden md:block bg-heritage-surface border-b border-heritage-sandLight py-2">
              <div className="max-w-7xl mx-auto px-4 flex items-center gap-6 text-xs font-bold text-heritage-mutedBrown">
                <button
                  onClick={() => setActiveTab('admin_dashboard')}
                  className={`py-1.5 transition ${
                    activeTab === 'admin_dashboard' ? 'text-heritage-terracotta border-b-2 border-heritage-terracotta' : 'hover:text-heritage-deepBrown'
                  }`}
                >
                  Overview & KPIs
                </button>
                <button
                  onClick={() => setActiveTab('admin_users')}
                  className={`py-1.5 transition ${
                    activeTab === 'admin_users' ? 'text-heritage-terracotta border-b-2 border-heritage-terracotta' : 'hover:text-heritage-deepBrown'
                  }`}
                >
                  Artisan Guild Verification
                </button>
                <button
                  onClick={() => setActiveTab('admin_moderation')}
                  className={`py-1.5 transition ${
                    activeTab === 'admin_moderation' ? 'text-heritage-terracotta border-b-2 border-heritage-terracotta' : 'hover:text-heritage-deepBrown'
                  }`}
                >
                  AI Anomaly & Scam Moderation
                </button>
                <button
                  onClick={() => setActiveTab('admin_complaints')}
                  className={`py-1.5 transition ${
                    activeTab === 'admin_complaints' ? 'text-heritage-terracotta border-b-2 border-heritage-terracotta' : 'hover:text-heritage-deepBrown'
                  }`}
                >
                  Dispute Box & Escrow
                </button>
                <button
                  onClick={() => setActiveTab('admin_settings')}
                  className={`py-1.5 transition ${
                    activeTab === 'admin_settings' ? 'text-heritage-terracotta border-b-2 border-heritage-terracotta' : 'hover:text-heritage-deepBrown'
                  }`}
                >
                  Platform Settings
                </button>
              </div>
            </div>

            {/* Admin Views */}
            {activeTab === 'admin_dashboard' && (
              <AdminDashboard onNavigate={(tab) => setActiveTab(tab)} />
            )}

            {activeTab === 'admin_users' && <AdminUserManagement />}

            {activeTab === 'admin_moderation' && <AdminModeration />}

            {activeTab === 'admin_complaints' && <AdminComplaintBox />}

            {activeTab === 'admin_settings' && <AdminSettings />}
          </>
        )}
      </main>

      {/* Cultural Indian Heritage Footer */}
      <Footer />

      {/* Responsive Mobile Bottom Navigation */}
      <MobileBottomNav
        activeTab={activeTab}
        onNavigate={(tab) => setActiveTab(tab)}
        onOpenAddProduct={() => {
          setRole('artisan');
          setActiveTab('add_product');
        }}
        onOpenImageSearch={() => setIsImageSearchOpen(true)}
      />

      {/* Global Modals */}
      <RoleSelectorModal
        isOpen={isRoleModalOpen}
        onClose={() => setIsRoleModalOpen(false)}
        onSelectRole={handleSelectRole}
      />

      <ProductDetailModal
        product={activeProductModal}
        onClose={() => setActiveProductModal(null)}
        onRequestCustomization={(prod) => {
          setCustomTargetProduct(prod);
          setIsCustomOrderOpen(true);
        }}
        onRequestBulkQuote={(prod) => {
          setRfqTargetProduct(prod);
          setIsBulkRfqOpen(true);
        }}
        onViewArtisanProfile={(_artisanId) => {
          setRole('artisan');
          setActiveTab('profile');
          setActiveProductModal(null);
        }}
      />

      <ReverseImageSearchModal
        isOpen={isImageSearchOpen}
        onClose={() => setIsImageSearchOpen(false)}
        onSelectProduct={(p) => setActiveProductModal(p)}
      />

      <BulkRfqModal
        isOpen={isBulkRfqOpen}
        onClose={() => setIsBulkRfqOpen(false)}
        initialProduct={rfqTargetProduct}
      />

      <CustomOrderFormModal
        isOpen={isCustomOrderOpen}
        onClose={() => setIsCustomOrderOpen(false)}
        initialProduct={customTargetProduct}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <LanguageProvider>
        <StoreProvider>
          <MainAppContent />
        </StoreProvider>
      </LanguageProvider>
    </AuthProvider>
  );
};

export default App;
