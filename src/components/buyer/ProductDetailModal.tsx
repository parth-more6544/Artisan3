import React, { useState } from 'react';
import { Product } from '../../types';
import { useStore } from '../../context/StoreContext';
import { useAuth } from '../../context/AuthContext';
import {
  X,
  ShieldCheck,
  MapPin,
  Heart,
  MessageSquare,
  Sparkles,
  Package,
  Layers,
  CheckCircle2,
  FileText,
  Send
} from 'lucide-react';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onRequestCustomization: (product: Product) => void;
  onRequestBulkQuote: (product: Product) => void;
  onViewArtisanProfile: (artisanId: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onRequestCustomization,
  onRequestBulkQuote,
  onViewArtisanProfile
}) => {
  const { wishlist, toggleWishlist, sendBuyerInquiry } = useStore();
  const { buyer } = useAuth();

  const [inquiryText, setInquiryText] = useState('');
  const [isInquirySent, setIsInquirySent] = useState(false);
  const [showInquiryForm, setShowInquiryForm] = useState(false);

  if (!product) return null;

  const isSaved = wishlist.includes(product.id);

  const handleSendInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    sendBuyerInquiry({
      productId: product.id,
      productTitle: product.title,
      artisanId: product.artisanId,
      artisanName: product.artisanName,
      buyerName: buyer?.name || 'Priya Patel',
      buyerEmail: buyer?.email || 'priya.patel@designstudio.in',
      buyerPhone: buyer?.phone || '+91 98980 11223',
      message: inquiryText || 'Namaste. I am interested in purchasing this authentic handcrafted product.'
    });
    setIsInquirySent(true);
    setTimeout(() => {
      setIsInquirySent(false);
      setShowInquiryForm(false);
      setInquiryText('');
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-heritage-deepBrown/70 backdrop-blur-sm animate-fadeIn overflow-y-auto">
      <div className="bg-heritage-surface w-full max-w-4xl rounded-3xl shadow-2xl border-2 border-heritage-gold overflow-hidden relative my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-heritage-mutedBrown hover:text-heritage-terracotta hover:bg-heritage-cream transition z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 sm:p-10">
          {/* Left Column: Image Gallery */}
          <div className="space-y-4">
            <div className="relative rounded-3xl overflow-hidden aspect-square border-2 border-heritage-sandLight shadow-md">
              <img
                src={product.enhancedImage || product.originalImage}
                alt={product.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 bg-heritage-terracotta text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>GI Certified Authentic Handcraft</span>
              </div>
            </div>

            {/* Micro Badges */}
            <div className="bg-heritage-cream/50 p-3 rounded-2xl border border-heritage-sandLight flex items-center justify-between text-xs">
              <span className="text-heritage-deepBrown font-semibold">
                Available Stock: <strong>{product.stockQuantity} units</strong>
              </span>
              <span className="text-green-700 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Direct Artisan Dispatch
              </span>
            </div>
          </div>

          {/* Right Column: Information & Craft Details */}
          <div className="space-y-5 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-heritage-terracotta uppercase tracking-wider bg-heritage-cream px-3 py-1 rounded-full border border-heritage-sandLight">
                  {product.category}
                </span>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-2 rounded-full transition ${
                    isSaved ? 'text-heritage-terracotta bg-heritage-cream' : 'text-heritage-mutedBrown hover:bg-heritage-cream'
                  }`}
                  title="Save to Wishlist"
                >
                  <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
                </button>
              </div>

              <h1 className="font-serif font-bold text-2xl sm:text-3xl text-heritage-deepBrown leading-tight">
                {product.title}
              </h1>

              {/* Price */}
              <div className="flex items-baseline gap-2">
                <span className="font-serif font-bold text-3xl text-heritage-terracotta">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                <span className="text-xs text-heritage-mutedBrown">Inclusive of all artisan craft taxes</span>
              </div>

              {/* Maker Identity */}
              <div
                onClick={() => onViewArtisanProfile(product.artisanId)}
                className="bg-white p-3.5 rounded-2xl border border-heritage-sandLight flex items-center justify-between cursor-pointer hover:border-heritage-gold transition group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-heritage-terracotta text-white flex items-center justify-center font-bold text-base shadow-sm">
                    {product.artisanName[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-heritage-deepBrown group-hover:text-heritage-terracotta transition">
                      Crafted by {product.artisanName}
                    </h4>
                    <p className="text-[11px] text-heritage-mutedBrown flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-heritage-terracotta" /> {product.artisanLocation}
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-heritage-terracotta group-hover:underline">
                  Meet Maker →
                </span>
              </div>

              <p className="text-xs text-heritage-deepBrown/90 leading-relaxed">
                {product.detailedDesc}
              </p>

              {/* Specifications Table */}
              <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-heritage-lightBeige">
                <div>
                  <span className="text-[10px] font-bold text-heritage-mutedBrown uppercase block">Technique:</span>
                  <span className="font-medium text-heritage-deepBrown">{product.technique}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-heritage-mutedBrown uppercase block">Material:</span>
                  <span className="font-medium text-heritage-deepBrown">{product.material}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-heritage-mutedBrown uppercase block">Dimensions:</span>
                  <span className="font-medium text-heritage-deepBrown">{product.dimensions}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-heritage-mutedBrown uppercase block">Craft Origin:</span>
                  <span className="font-medium text-heritage-deepBrown">{product.region}</span>
                </div>
              </div>

              {/* Craft Legacy Story Box */}
              <div className="bg-heritage-cream/40 p-3.5 rounded-2xl border border-heritage-sandLight space-y-1">
                <span className="text-[10px] font-bold text-heritage-terracotta uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Artisan Craft Legacy
                </span>
                <p className="text-[11px] text-heritage-mutedBrown italic leading-relaxed">
                  "{product.craftStory}"
                </p>
              </div>
            </div>

            {/* 3 Primary Action Buttons */}
            <div className="space-y-2 pt-3 border-t border-heritage-lightBeige">
              {showInquiryForm ? (
                <form onSubmit={handleSendInquiry} className="space-y-2 bg-white p-3 rounded-2xl border border-heritage-terracotta animate-fadeIn">
                  <div className="flex items-center justify-between text-xs font-bold text-heritage-deepBrown">
                    <span>Direct Message to {product.artisanName}</span>
                    <button type="button" onClick={() => setShowInquiryForm(false)} className="text-heritage-mutedBrown">
                      ✕
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={inquiryText}
                    onChange={(e) => setInquiryText(e.target.value)}
                    placeholder="Type your message or delivery question..."
                    className="w-full p-2 bg-heritage-surface border border-heritage-sandLight rounded-xl text-xs"
                    required
                  />
                  <button
                    type="submit"
                    className="w-full py-2 bg-heritage-terracotta hover:bg-heritage-terracottaDark text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{isInquirySent ? '✓ Sent to Artisan' : 'Send Message'}</span>
                  </button>
                </form>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <button
                    onClick={() => setShowInquiryForm(true)}
                    className="py-3 px-2 rounded-xl bg-heritage-terracotta hover:bg-heritage-terracottaDark text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-1.5"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Contact Artisan</span>
                  </button>

                  <button
                    onClick={() => {
                      onRequestCustomization(product);
                      onClose();
                    }}
                    className="py-3 px-2 rounded-xl bg-heritage-gold hover:bg-heritage-goldDark text-heritage-deepBrown font-bold text-xs shadow-sm transition flex items-center justify-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-heritage-terracotta" />
                    <span>Customize</span>
                  </button>

                  <button
                    onClick={() => {
                      onRequestBulkQuote(product);
                      onClose();
                    }}
                    className="py-3 px-2 rounded-xl bg-heritage-cream hover:bg-heritage-softGoldBeige text-heritage-deepBrown font-bold text-xs border border-heritage-sandLight transition flex items-center justify-center gap-1.5"
                  >
                    <FileText className="w-3.5 h-3.5 text-heritage-terracotta" />
                    <span>Bulk Quote</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
