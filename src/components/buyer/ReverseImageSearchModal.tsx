import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Product } from '../../types';
import { searchProductsByImage, ImageSearchResult } from '../../services/reverseImageService';
import {
  Upload,
  Camera,
  Sparkles,
  X,
  RefreshCw,
  ArrowRight,
  ShieldCheck,
  MapPin
} from 'lucide-react';

interface ReverseImageSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export const ReverseImageSearchModal: React.FC<ReverseImageSearchModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct
}) => {
  const { products } = useStore();

  const [selectedImage, setSelectedImage] = useState<string>(
    'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=600'
  );
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [searchResults, setSearchResults] = useState<ImageSearchResult[] | null>(null);

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const url = URL.createObjectURL(file);
      setSelectedImage(url);
      setSearchResults(null);
    }
  };

  const handleRunSearch = async () => {
    setIsSearching(true);
    try {
      const results = await searchProductsByImage(selectedImage, products);
      setSearchResults(results);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSearching(false);
    }
  };

  const sampleSearchPhotos = [
    {
      name: 'Ceramic Blue Glaze',
      url: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=600'
    },
    {
      name: 'Woven Jute Bag',
      url: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600'
    },
    {
      name: 'Terracotta Lamp',
      url: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=600'
    },
    {
      name: 'Banarasi Zari Silk',
      url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-heritage-deepBrown/75 backdrop-blur-sm animate-fadeIn overflow-y-auto">
      <div className="bg-heritage-surface w-full max-w-3xl rounded-3xl shadow-2xl border-2 border-heritage-gold overflow-hidden relative my-8">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-heritage-mutedBrown hover:text-heritage-terracotta hover:bg-heritage-cream transition z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="bg-gradient-to-r from-heritage-cream via-heritage-gold/30 to-heritage-cream p-6 text-center border-b border-heritage-sandLight">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-heritage-terracotta text-white text-[11px] font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Reverse Handicraft Search</span>
          </div>
          <h3 className="font-serif font-bold text-2xl text-heritage-deepBrown">
            Find Something Similar (तस्वीर से खोजें)
          </h3>
          <p className="text-xs text-heritage-mutedBrown mt-1">
            Upload any handicraft photo to find matching authentic artisan creations and their makers.
          </p>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Upload or Choose Image */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-3">
              <label className="cursor-pointer p-4 rounded-2xl border-2 border-dashed border-heritage-terracotta bg-heritage-cream/40 hover:bg-heritage-cream text-center flex flex-col items-center justify-center gap-1.5 transition">
                <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                <Upload className="w-6 h-6 text-heritage-terracotta" />
                <span className="text-xs font-bold text-heritage-deepBrown">Upload Reference Image</span>
                <span className="text-[10px] text-heritage-mutedBrown">From phone or computer</span>
              </label>

              <div>
                <span className="text-[10px] font-bold text-heritage-mutedBrown uppercase tracking-wider block mb-1.5">
                  Or Test with Sample Crafts:
                </span>
                <div className="grid grid-cols-4 gap-1.5">
                  {sampleSearchPhotos.map((s, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        setSelectedImage(s.url);
                        setSearchResults(null);
                      }}
                      className={`p-1 rounded-lg border transition ${
                        selectedImage === s.url
                          ? 'border-heritage-terracotta ring-1 ring-heritage-terracotta'
                          : 'border-heritage-sandLight hover:border-heritage-gold'
                      }`}
                    >
                      <img src={s.url} alt={s.name} className="w-full h-10 object-cover rounded" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Selected Photo Preview */}
            <div className="flex flex-col items-center justify-center bg-white p-3 rounded-2xl border border-heritage-sandLight space-y-3">
              <img
                src={selectedImage}
                alt="Reference"
                className="w-32 h-32 object-cover rounded-xl border border-heritage-sandLight shadow-sm"
              />
              <button
                type="button"
                onClick={handleRunSearch}
                disabled={isSearching}
                className="w-full py-2.5 rounded-xl bg-heritage-terracotta hover:bg-heritage-terracottaDark text-white font-bold text-xs uppercase tracking-wider shadow-md transition flex items-center justify-center gap-2"
              >
                {isSearching ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Analyzing Visual Craft Vectors...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-heritage-gold" />
                    <span>Find Similar Handicrafts</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* AI Search Results */}
          {searchResults && (
            <div className="space-y-4 pt-4 border-t border-heritage-lightBeige animate-fadeIn">
              <div className="flex items-center justify-between">
                <h4 className="font-serif font-bold text-lg text-heritage-deepBrown">
                  Matching Indian Handicrafts Found ({searchResults.length})
                </h4>
                <span className="text-[11px] text-green-700 font-bold bg-green-50 px-2.5 py-0.5 rounded-md border border-green-200">
                  AI Feature Match Active
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {searchResults.map((res) => (
                  <div
                    key={res.product.id}
                    onClick={() => {
                      onSelectProduct(res.product);
                      onClose();
                    }}
                    className="bg-white p-4 rounded-2xl border-2 border-heritage-sandLight hover:border-heritage-gold shadow-sm hover:shadow-md cursor-pointer transition flex gap-3 group"
                  >
                    <img
                      src={res.product.enhancedImage || res.product.originalImage}
                      alt={res.product.title}
                      className="w-20 h-20 rounded-xl object-cover border border-heritage-sandLight shrink-0 group-hover:scale-105 transition"
                    />
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-heritage-terracotta uppercase">
                          {res.product.category}
                        </span>
                        <span className="text-[11px] font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded border border-green-200">
                          {res.similarityScore}% Match
                        </span>
                      </div>
                      <h5 className="font-serif font-bold text-xs text-heritage-deepBrown line-clamp-1">
                        {res.product.title}
                      </h5>
                      <p className="text-[11px] font-serif font-bold text-heritage-terracotta">
                        ₹{res.product.price.toLocaleString('en-IN')}
                      </p>
                      <p className="text-[10px] text-heritage-mutedBrown">
                        Made by {res.product.artisanName} ({res.product.artisanLocation})
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
