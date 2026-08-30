import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { Palette, ShoppingBag, Shield, X, Phone, Lock, Sparkles, CheckCircle2 } from 'lucide-react';
import { SAMPLE_ARTISANS } from '../../data/sampleArtisans';

interface RoleSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRole: (role: 'artisan' | 'buyer' | 'admin') => void;
}

export const RoleSelectorModal: React.FC<RoleSelectorModalProps> = ({
  isOpen,
  onClose,
  onSelectRole
}) => {
  const { loginAsArtisan, loginAsBuyer, loginAsAdmin } = useAuth();
  const { t } = useLanguage();
  const [selectedTab, setSelectedTab] = useState<'artisan' | 'buyer' | 'admin'>('artisan');

  // Form states
  const [artisanPhone, setArtisanPhone] = useState('9829012345');
  const [artisanOtp, setArtisanOtp] = useState('1234');
  const [buyerEmail, setBuyerEmail] = useState('priya.patel@designstudio.in');
  const [adminPass, setAdminPass] = useState('admin123');

  if (!isOpen) return null;

  const handleArtisanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginAsArtisan(artisanPhone, 'Ramprasad Sharma', 'Blue Pottery');
    onSelectRole('artisan');
    onClose();
  };

  const handleBuyerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginAsBuyer(buyerEmail, 'Priya Patel');
    onSelectRole('buyer');
    onClose();
  };

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginAsAdmin(adminPass);
    onSelectRole('admin');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-heritage-deepBrown/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-heritage-surface w-full max-w-2xl rounded-3xl shadow-2xl border-2 border-heritage-gold overflow-hidden relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-heritage-mutedBrown hover:text-heritage-terracotta hover:bg-heritage-cream transition z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="bg-gradient-to-r from-heritage-cream via-heritage-gold/30 to-heritage-cream p-6 text-center border-b border-heritage-sandLight">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-heritage-terracotta text-white text-[11px] font-bold uppercase tracking-wider mb-2 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Select Your Identity</span>
          </div>
          <h3 className="font-serif font-bold text-2xl text-heritage-deepBrown">
            Welcome to Kala Link (कला लिंक)
          </h3>
          <p className="text-xs text-heritage-mutedBrown mt-1">
            Choose your role to access your dedicated AI-assisted workspace
          </p>
        </div>

        {/* 3 Role Selection Cards */}
        <div className="p-6">
          <div className="grid grid-cols-3 gap-3 mb-6">
            {/* Artisan Role Tab */}
            <button
              onClick={() => setSelectedTab('artisan')}
              className={`p-4 rounded-2xl border-2 text-center transition flex flex-col items-center gap-2 ${
                selectedTab === 'artisan'
                  ? 'border-heritage-terracotta bg-heritage-cream/80 shadow-md ring-2 ring-heritage-terracotta/20'
                  : 'border-heritage-sandLight bg-white hover:border-heritage-gold'
              }`}
            >
              <div className="w-11 h-11 rounded-xl bg-heritage-terracotta/10 text-heritage-terracotta flex items-center justify-center font-bold">
                <Palette className="w-6 h-6" />
              </div>
              <div>
                <span className="font-serif font-bold text-sm text-heritage-deepBrown block">
                  {t('artisanTitle')}
                </span>
                <span className="text-[10px] text-heritage-mutedBrown leading-tight block mt-0.5">
                  Weavers & Artisans
                </span>
              </div>
            </button>

            {/* Buyer Role Tab */}
            <button
              onClick={() => setSelectedTab('buyer')}
              className={`p-4 rounded-2xl border-2 text-center transition flex flex-col items-center gap-2 ${
                selectedTab === 'buyer'
                  ? 'border-heritage-terracotta bg-heritage-cream/80 shadow-md ring-2 ring-heritage-terracotta/20'
                  : 'border-heritage-sandLight bg-white hover:border-heritage-gold'
              }`}
            >
              <div className="w-11 h-11 rounded-xl bg-heritage-gold/30 text-heritage-darkBrown flex items-center justify-center font-bold">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div>
                <span className="font-serif font-bold text-sm text-heritage-deepBrown block">
                  {t('buyerTitle')}
                </span>
                <span className="text-[10px] text-heritage-mutedBrown leading-tight block mt-0.5">
                  Patrons & Bulk Buyers
                </span>
              </div>
            </button>

            {/* Admin Role Tab */}
            <button
              onClick={() => setSelectedTab('admin')}
              className={`p-4 rounded-2xl border-2 text-center transition flex flex-col items-center gap-2 ${
                selectedTab === 'admin'
                  ? 'border-heritage-terracotta bg-heritage-cream/80 shadow-md ring-2 ring-heritage-terracotta/20'
                  : 'border-heritage-sandLight bg-white hover:border-heritage-gold'
              }`}
            >
              <div className="w-11 h-11 rounded-xl bg-heritage-deepBrown/10 text-heritage-deepBrown flex items-center justify-center font-bold">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <span className="font-serif font-bold text-sm text-heritage-deepBrown block">
                  {t('adminTitle')}
                </span>
                <span className="text-[10px] text-heritage-mutedBrown leading-tight block mt-0.5">
                  Platform Moderation
                </span>
              </div>
            </button>
          </div>

          {/* Form Content based on tab */}
          {selectedTab === 'artisan' && (
            <form onSubmit={handleArtisanSubmit} className="space-y-4 animate-fadeIn">
              <div className="bg-heritage-cream/40 p-4 rounded-2xl border border-heritage-sandLight">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-heritage-deepBrown flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-heritage-terracotta" />
                    Mobile Number (OTP Login)
                  </span>
                  <span className="text-[11px] text-heritage-terracotta font-semibold">
                    Instant Demo Mode Active
                  </span>
                </div>
                <div className="flex gap-2">
                  <span className="px-3 py-2 bg-heritage-cream border border-heritage-sandLight rounded-xl text-xs font-bold text-heritage-deepBrown flex items-center">
                    +91
                  </span>
                  <input
                    type="tel"
                    value={artisanPhone}
                    onChange={(e) => setArtisanPhone(e.target.value)}
                    placeholder="Enter 10-digit mobile number"
                    className="flex-1 px-3 py-2 border border-heritage-sandLight rounded-xl text-xs font-medium text-heritage-deepBrown focus:outline-none focus:border-heritage-terracotta"
                    required
                  />
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <input
                    type="text"
                    value={artisanOtp}
                    onChange={(e) => setArtisanOtp(e.target.value)}
                    placeholder="4-digit OTP (Demo: 1234)"
                    className="w-40 px-3 py-1.5 border border-heritage-sandLight rounded-xl text-xs text-heritage-deepBrown"
                  />
                  <span className="text-[11px] text-green-700 flex items-center gap-1 font-medium">
                    <CheckCircle2 className="w-3 h-3" /> OTP Verified
                  </span>
                </div>
              </div>

              {/* Sample Artisan Quick Pick */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold text-heritage-mutedBrown uppercase tracking-wider block">
                  Or Test as Sample Master Artisan:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {SAMPLE_ARTISANS.slice(0, 2).map((a) => (
                    <button
                      type="button"
                      key={a.id}
                      onClick={() => {
                        loginAsArtisan(a.phone, a.name, a.craft);
                        onSelectRole('artisan');
                        onClose();
                      }}
                      className="p-2 text-left rounded-xl border border-heritage-sandLight bg-white hover:bg-heritage-cream text-xs transition flex items-center gap-2"
                    >
                      <img src={a.avatar} alt={a.name} className="w-7 h-7 rounded-full object-cover" />
                      <div className="truncate">
                        <p className="font-bold text-heritage-deepBrown truncate">{a.name}</p>
                        <p className="text-[10px] text-heritage-mutedBrown truncate">{a.craft}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-heritage-terracotta hover:bg-heritage-terracottaDark text-white text-sm font-bold shadow-md transition"
              >
                {t('artisanCta')}
              </button>
            </form>
          )}

          {selectedTab === 'buyer' && (
            <form onSubmit={handleBuyerSubmit} className="space-y-4 animate-fadeIn">
              <div className="bg-heritage-cream/40 p-4 rounded-2xl border border-heritage-sandLight space-y-3">
                <div>
                  <label className="text-xs font-bold text-heritage-deepBrown block mb-1">
                    Email / Mobile Number
                  </label>
                  <input
                    type="text"
                    value={buyerEmail}
                    onChange={(e) => setBuyerEmail(e.target.value)}
                    placeholder="Enter email or phone"
                    className="w-full px-3 py-2 border border-heritage-sandLight rounded-xl text-xs font-medium text-heritage-deepBrown focus:outline-none focus:border-heritage-terracotta"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-heritage-deepBrown block mb-1">
                    Password / OTP
                  </label>
                  <input
                    type="password"
                    defaultValue="demo123"
                    className="w-full px-3 py-2 border border-heritage-sandLight rounded-xl text-xs font-medium text-heritage-deepBrown"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-heritage-gold hover:bg-heritage-goldDark text-heritage-deepBrown text-sm font-bold shadow-md transition"
              >
                {t('buyerCta')}
              </button>
            </form>
          )}

          {selectedTab === 'admin' && (
            <form onSubmit={handleAdminSubmit} className="space-y-4 animate-fadeIn">
              <div className="bg-heritage-cream/40 p-4 rounded-2xl border border-heritage-sandLight space-y-3">
                <div className="flex items-center gap-2 text-xs text-heritage-terracotta font-semibold">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Secure SIH Admin Console Access</span>
                </div>
                <div>
                  <label className="text-xs font-bold text-heritage-deepBrown block mb-1">
                    Admin Email
                  </label>
                  <input
                    type="email"
                    defaultValue="admin@kalalink.gov.in"
                    className="w-full px-3 py-2 border border-heritage-sandLight rounded-xl text-xs font-medium text-heritage-deepBrown"
                    readOnly
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-heritage-deepBrown block mb-1">
                    Passcode (Demo: admin123)
                  </label>
                  <input
                    type="password"
                    value={adminPass}
                    onChange={(e) => setAdminPass(e.target.value)}
                    className="w-full px-3 py-2 border border-heritage-sandLight rounded-xl text-xs font-medium text-heritage-deepBrown"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-heritage-deepBrown hover:bg-heritage-darkBrown text-heritage-gold text-sm font-bold shadow-md transition"
              >
                {t('adminCta')}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
