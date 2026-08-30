import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { useAuth } from '../../context/AuthContext';
import { Product, BulkRfq } from '../../types';
import { X, FileText, Send, CheckCircle2, ShieldCheck, Star, Clock, MapPin } from 'lucide-react';

interface BulkRfqModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProduct?: Product | null;
}

export const BulkRfqModal: React.FC<BulkRfqModalProps> = ({
  isOpen,
  onClose,
  initialProduct
}) => {
  const { createBulkRfq, rfqs } = useStore();
  const { buyer } = useAuth();

  const [activeTab, setActiveTab] = useState<'create' | 'compare'>('create');
  const [productName, setProductName] = useState(
    initialProduct?.title || 'Eco-Friendly Braided Jute Conference Bags'
  );
  const [category, setCategory] = useState(initialProduct?.category || 'Jute & Natural Fibres');
  const [quantity, setQuantity] = useState(100);
  const [targetUnitPrice, setTargetUnitPrice] = useState(300);
  const [deliveryLocation, setDeliveryLocation] = useState(buyer?.location || 'Pune, Maharashtra');
  const [requiredDate, setRequiredDate] = useState('2026-11-15');
  const [specifications, setSpecifications] = useState(
    'Need 100 units with custom logo print on one side and cotton handles.'
  );
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createBulkRfq({
      buyerName: buyer?.name || 'Priya Patel',
      buyerOrganization: 'Design Studio Retail',
      buyerLocation: deliveryLocation,
      buyerPhone: buyer?.phone || '+91 98980 11223',
      productName,
      category,
      quantity,
      targetUnitPrice,
      totalBudget: quantity * targetUnitPrice,
      deliveryLocation,
      requiredDate,
      specifications
    });

    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setActiveTab('compare');
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-heritage-deepBrown/70 backdrop-blur-sm animate-fadeIn overflow-y-auto">
      <div className="bg-heritage-surface w-full max-w-4xl rounded-3xl shadow-2xl border-2 border-heritage-gold overflow-hidden relative my-8">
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
            <FileText className="w-3.5 h-3.5" />
            <span>Bulk Procurement & RFQ Engine</span>
          </div>
          <h3 className="font-serif font-bold text-2xl text-heritage-deepBrown">
            Request For Quotation (थोक दर अनुरोध)
          </h3>
          <p className="text-xs text-heritage-mutedBrown mt-1">
            Submit bulk requirements to verified master weavers & artisans, then compare submitted bids side-by-side.
          </p>

          {/* Tab Selector */}
          <div className="flex justify-center gap-2 mt-4">
            <button
              onClick={() => setActiveTab('create')}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition ${
                activeTab === 'create'
                  ? 'bg-heritage-terracotta text-white shadow-sm'
                  : 'bg-white/80 text-heritage-deepBrown hover:bg-white'
              }`}
            >
              Submit New RFQ
            </button>
            <button
              onClick={() => setActiveTab('compare')}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition ${
                activeTab === 'compare'
                  ? 'bg-heritage-terracotta text-white shadow-sm'
                  : 'bg-white/80 text-heritage-deepBrown hover:bg-white'
              }`}
            >
              Compare Live Artisan Quotes ({rfqs[0]?.quotes.length || 0})
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          {activeTab === 'create' ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-heritage-deepBrown block mb-1">
                    Product / Craft Requirement
                  </label>
                  <input
                    type="text"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    className="w-full p-2.5 bg-white border border-heritage-sandLight rounded-xl text-xs font-medium text-heritage-deepBrown"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-heritage-deepBrown block mb-1">
                    Craft Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full p-2.5 bg-white border border-heritage-sandLight rounded-xl text-xs font-medium text-heritage-deepBrown"
                  >
                    <option>Jute & Natural Fibres</option>
                    <option>Pottery & Ceramics</option>
                    <option>Textiles & Handloom</option>
                    <option>Terracotta & Clay Craft</option>
                    <option>Wood & Bamboo Craft</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-heritage-deepBrown block mb-1">
                    Required Quantity (Units)
                  </label>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-full p-2.5 bg-white border border-heritage-sandLight rounded-xl text-xs font-medium text-heritage-deepBrown"
                    min="10"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-heritage-deepBrown block mb-1">
                    Target Budget per unit (₹)
                  </label>
                  <input
                    type="number"
                    value={targetUnitPrice}
                    onChange={(e) => setTargetUnitPrice(Number(e.target.value))}
                    className="w-full p-2.5 bg-white border border-heritage-sandLight rounded-xl text-xs font-medium text-heritage-deepBrown"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-heritage-deepBrown block mb-1">
                    Delivery City / State
                  </label>
                  <input
                    type="text"
                    value={deliveryLocation}
                    onChange={(e) => setDeliveryLocation(e.target.value)}
                    className="w-full p-2.5 bg-white border border-heritage-sandLight rounded-xl text-xs font-medium text-heritage-deepBrown"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-heritage-deepBrown block mb-1">
                    Required By (Deadline)
                  </label>
                  <input
                    type="date"
                    value={requiredDate}
                    onChange={(e) => setRequiredDate(e.target.value)}
                    className="w-full p-2.5 bg-white border border-heritage-sandLight rounded-xl text-xs font-medium text-heritage-deepBrown"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-heritage-deepBrown block mb-1">
                  Specifications, Dimensions & Packaging Needs
                </label>
                <textarea
                  rows={3}
                  value={specifications}
                  onChange={(e) => setSpecifications(e.target.value)}
                  className="w-full p-2.5 bg-white border border-heritage-sandLight rounded-xl text-xs text-heritage-deepBrown"
                  required
                />
              </div>

              <div className="bg-heritage-cream/50 p-3.5 rounded-xl border border-heritage-sandLight flex items-center justify-between text-xs font-bold">
                <span>Calculated Estimated Budget:</span>
                <span className="font-serif font-bold text-lg text-heritage-terracotta">
                  ₹{(quantity * targetUnitPrice).toLocaleString('en-IN')}
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-heritage-terracotta hover:bg-heritage-terracottaDark text-white font-bold text-xs uppercase tracking-wider shadow-md transition flex items-center justify-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isSubmitted ? '✓ RFQ Broadcasted to Guilds' : 'Broadcast RFQ to Verified Artisans'}</span>
              </button>
            </form>
          ) : (
            /* Live Quotation Comparison Matrix */
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-serif font-bold text-lg text-heritage-deepBrown">
                    Quotation Comparison Matrix for "{rfqs[0]?.productName}"
                  </h4>
                  <p className="text-xs text-heritage-mutedBrown">
                    Compare artisan pricing, delivery timelines, and capacity side-by-side.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {rfqs[0]?.quotes.map((quote) => (
                  <div
                    key={quote.id}
                    className="bg-white rounded-3xl p-5 border-2 border-heritage-sandLight hover:border-heritage-gold shadow-heritage flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-heritage-terracotta text-white flex items-center justify-center font-bold text-xs">
                            {quote.artisanName[0]}
                          </div>
                          <div>
                            <h5 className="font-bold text-xs text-heritage-deepBrown">{quote.artisanName}</h5>
                            <span className="text-[10px] text-heritage-mutedBrown flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-heritage-terracotta" /> {quote.artisanLocation}
                            </span>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-heritage-goldDark flex items-center gap-0.5">
                          <Star className="w-3.5 h-3.5 fill-current" /> {quote.artisanRating}
                        </span>
                      </div>

                      {/* Quoted Price Banner */}
                      <div className="bg-heritage-cream/60 p-3 rounded-2xl border border-heritage-sandLight flex items-center justify-between text-xs">
                        <div>
                          <span className="text-[10px] text-heritage-mutedBrown block">Offered Unit Price</span>
                          <span className="font-serif font-bold text-xl text-heritage-terracotta">
                            ₹{quote.unitPrice} / unit
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] text-heritage-mutedBrown block">Total Order</span>
                          <span className="font-bold text-heritage-deepBrown">
                            ₹{quote.totalAmount.toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>

                      <div className="text-xs text-heritage-deepBrown space-y-1">
                        <div className="flex items-center gap-1 text-[11px] text-heritage-mutedBrown">
                          <Clock className="w-3.5 h-3.5 text-heritage-terracotta" />
                          <span>Delivery Timeline: <strong>{quote.deliveryDays} Days</strong></span>
                        </div>
                        <p className="text-[11px] bg-heritage-surface p-2.5 rounded-xl border border-heritage-lightBeige italic">
                          "{quote.message}"
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        alert(`Order awarded to ${quote.artisanName}! Contract created with escrow protection.`);
                        onClose();
                      }}
                      className="w-full py-2.5 rounded-xl bg-heritage-terracotta hover:bg-heritage-terracottaDark text-white font-bold text-xs uppercase tracking-wider shadow-sm transition"
                    >
                      Award Order to {quote.artisanName.split(' ')[0]}
                    </button>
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
