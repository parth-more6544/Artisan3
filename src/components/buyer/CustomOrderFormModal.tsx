import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { useAuth } from '../../context/AuthContext';
import { Product } from '../../types';
import { X, Sparkles, Upload, Send, ShieldCheck, MapPin } from 'lucide-react';

interface CustomOrderFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProduct?: Product | null;
}

export const CustomOrderFormModal: React.FC<CustomOrderFormModalProps> = ({
  isOpen,
  onClose,
  initialProduct
}) => {
  const { createCustomOrder } = useStore();
  const { buyer } = useAuth();

  const [title, setTitle] = useState(
    initialProduct ? `Custom Version of ${initialProduct.title}` : 'Bespoke Handcrafted Product'
  );
  const [craftCategory, setCraftCategory] = useState(
    initialProduct?.category || 'Textiles & Handloom'
  );
  const [notes, setNotes] = useState('');
  const [budget, setBudget] = useState(initialProduct ? initialProduct.price * 1.2 : 5000);
  const [quantity, setQuantity] = useState(1);
  const [deadline, setDeadline] = useState('2026-11-20');
  const [refImage, setRefImage] = useState(
    initialProduct?.enhancedImage ||
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600'
  );
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createCustomOrder({
      buyerName: buyer?.name || 'Priya Patel',
      buyerEmail: buyer?.email || 'priya.patel@designstudio.in',
      buyerPhone: buyer?.phone || '+91 98980 11223',
      productTitle: title,
      craftCategory,
      referenceImage: refImage,
      customizationNotes: notes,
      targetBudget: budget,
      quantity,
      deadline,
      location: buyer?.location || 'Mumbai, Maharashtra'
    });

    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
      alert('Custom Order request transmitted to matching master artisans!');
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-heritage-deepBrown/70 backdrop-blur-sm animate-fadeIn overflow-y-auto">
      <div className="bg-heritage-surface w-full max-w-2xl rounded-3xl shadow-2xl border-2 border-heritage-gold overflow-hidden relative my-8">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-heritage-mutedBrown hover:text-heritage-terracotta hover:bg-heritage-cream transition z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="bg-gradient-to-r from-heritage-cream via-heritage-gold/30 to-heritage-cream p-6 text-center border-b border-heritage-sandLight">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-heritage-terracotta text-white text-[11px] font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Make Something Like This</span>
          </div>
          <h3 className="font-serif font-bold text-2xl text-heritage-deepBrown">
            Custom Artisan Order (कस्टम ऑर्डर)
          </h3>
          <p className="text-xs text-heritage-mutedBrown mt-1">
            Specify customized colors, monogram initials, dimensions, or patterns for skilled artisans to handcraft.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-4 bg-heritage-cream/40 p-3 rounded-2xl border border-heritage-sandLight">
            <img src={refImage} alt="Ref" className="w-16 h-16 rounded-xl object-cover border border-heritage-sandLight" />
            <div className="flex-1">
              <span className="text-[10px] font-bold text-heritage-terracotta uppercase">Reference Craft</span>
              <h4 className="font-serif font-bold text-sm text-heritage-deepBrown line-clamp-1">{title}</h4>
              <span className="text-[11px] text-heritage-mutedBrown">Category: {craftCategory}</span>
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-heritage-deepBrown block mb-1">
              Desired Changes & Custom Specifications (विस्तृत आवश्यकताएं)
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Change body color to royal blue, add handwoven zari initials 'R & S' on the border, change dimensions to 3x5 ft..."
              className="w-full p-3 bg-white border border-heritage-sandLight rounded-xl text-xs text-heritage-deepBrown focus:outline-none focus:border-heritage-terracotta"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-bold text-heritage-deepBrown block mb-1">
                Target Budget (₹)
              </label>
              <input
                type="number"
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="w-full p-2.5 bg-white border border-heritage-sandLight rounded-xl text-xs font-bold text-heritage-deepBrown"
                required
              />
            </div>

            <div>
              <label className="text-xs font-bold text-heritage-deepBrown block mb-1">
                Quantity
              </label>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full p-2.5 bg-white border border-heritage-sandLight rounded-xl text-xs font-bold text-heritage-deepBrown"
                min="1"
                required
              />
            </div>

            <div>
              <label className="text-xs font-bold text-heritage-deepBrown block mb-1">
                Deadline
              </label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full p-2.5 bg-white border border-heritage-sandLight rounded-xl text-xs font-bold text-heritage-deepBrown"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-heritage-terracotta hover:bg-heritage-terracottaDark text-white font-bold text-xs uppercase tracking-wider shadow-md transition flex items-center justify-center gap-2"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{isSubmitted ? '✓ Custom Request Transmitted' : 'Submit Custom Order Request'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
