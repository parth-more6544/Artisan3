import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import {
  Sparkles,
  MapPin,
  Calendar,
  Send,
  CheckCircle2,
  Globe,
  FileText,
  Clock,
  X,
  IndianRupee
} from 'lucide-react';
import { BulkRfq, CustomOrderRequest } from '../../types';

export const ArtisanOpportunities: React.FC = () => {
  const { artisan } = useAuth();
  const { rfqs, customOrders, submitRfqQuote, submitCustomQuote } = useStore();

  const [activeTab, setActiveTab] = useState<'rfqs' | 'custom' | 'matched'>('rfqs');
  const [selectedRfq, setSelectedRfq] = useState<BulkRfq | null>(null);
  const [selectedCustom, setSelectedCustom] = useState<CustomOrderRequest | null>(null);
  const [quotePrice, setQuotePrice] = useState<number>(0);
  const [deliveryDays, setDeliveryDays] = useState<number>(14);
  const [quoteMsg, setQuoteMsg] = useState<string>('');
  const [translatedItems, setTranslatedItems] = useState<Record<string, boolean>>({});

  const toggleTranslate = (id: string) => {
    setTranslatedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleOpenRfqModal = (rfq: BulkRfq) => {
    setSelectedRfq(rfq);
    setQuotePrice(rfq.targetUnitPrice);
    setDeliveryDays(14);
    setQuoteMsg(`Namaste ${rfq.buyerName}. We are ready to fulfill your requirement with certified handcrafted quality.`);
  };

  const handleOpenCustomModal = (order: CustomOrderRequest) => {
    setSelectedCustom(order);
    setQuotePrice(order.targetBudget);
    setDeliveryDays(16);
    setQuoteMsg(`Namaste ${order.buyerName}. We can handcraft this bespoke piece to your exact specifications.`);
  };

  const handleSubmitRfqQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRfq || !artisan) return;

    submitRfqQuote(selectedRfq.id, {
      artisanId: artisan.id,
      artisanName: artisan.name,
      artisanLocation: artisan.location,
      artisanRating: artisan.rating,
      unitPrice: quotePrice,
      totalAmount: quotePrice * selectedRfq.quantity,
      deliveryDays,
      weeklyCapacity: 250,
      message: quoteMsg
    });

    setSelectedRfq(null);
    alert('Your formal quotation has been submitted directly to the buyer!');
  };

  const handleSubmitCustomQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCustom || !artisan) return;

    submitCustomQuote(selectedCustom.id, {
      artisanId: artisan.id,
      artisanName: artisan.name,
      artisanLocation: artisan.location,
      unitPrice: quotePrice,
      totalPrice: quotePrice * selectedCustom.quantity,
      estimatedDays: deliveryDays,
      message: quoteMsg
    });

    setSelectedCustom(null);
    alert('Custom order quotation submitted to buyer!');
  };

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="space-y-1 pb-4 border-b border-heritage-lightBeige">
        <h1 className="font-serif font-bold text-3xl text-heritage-deepBrown">
          Buyer Opportunities & Bulk RFQs (व्यापार अवसर)
        </h1>
        <p className="text-xs text-heritage-mutedBrown">
          Connect directly with institutional buyers, corporate gift procurers, and bespoke customization requests.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-heritage-sandLight pb-2">
        <button
          onClick={() => setActiveTab('rfqs')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'rfqs'
              ? 'bg-heritage-terracotta text-white shadow-sm'
              : 'text-heritage-mutedBrown hover:bg-heritage-cream'
          }`}
        >
          Bulk RFQ Requests ({rfqs.length})
        </button>
        <button
          onClick={() => setActiveTab('custom')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'custom'
              ? 'bg-heritage-terracotta text-white shadow-sm'
              : 'text-heritage-mutedBrown hover:bg-heritage-cream'
          }`}
        >
          Custom Order Inquiries ({customOrders.length})
        </button>
      </div>

      {/* RFQ List Content */}
      {activeTab === 'rfqs' && (
        <div className="space-y-6">
          {rfqs.map((rfq) => {
            const hasQuoted = rfq.quotes.some((q) => q.artisanId === artisan?.id);

            return (
              <div
                key={rfq.id}
                className="bg-white rounded-3xl p-6 border-2 border-heritage-sandLight shadow-heritage hover:border-heritage-gold transition space-y-4"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-heritage-terracotta uppercase tracking-wider bg-heritage-cream px-2.5 py-0.5 rounded-md border border-heritage-sandLight">
                        {rfq.category}
                      </span>
                      <span className="text-xs font-semibold text-green-700 bg-green-50 px-2 py-0.5 rounded-md border border-green-200">
                        {rfq.status === 'open' ? 'Open for Bidding' : 'Quotes Active'}
                      </span>
                    </div>
                    <h3 className="font-serif font-bold text-xl text-heritage-deepBrown">
                      {rfq.productName}
                    </h3>
                    <p className="text-xs text-heritage-mutedBrown">
                      Buyer: <strong>{rfq.buyerName}</strong> ({rfq.buyerOrganization || 'Retail Store'}) • {rfq.deliveryLocation}
                    </p>
                  </div>

                  <div className="bg-heritage-cream/60 p-3 rounded-2xl border border-heritage-sandLight text-right shrink-0">
                    <span className="text-[10px] text-heritage-mutedBrown block">Target Total Budget</span>
                    <span className="font-serif font-bold text-xl text-heritage-terracotta">
                      ₹{rfq.totalBudget.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[11px] text-heritage-deepBrown font-medium block">
                      ₹{rfq.targetUnitPrice}/unit ({rfq.quantity} units)
                    </span>
                  </div>
                </div>

                {/* Specs Box with Translate Button */}
                <div className="bg-heritage-surface p-4 rounded-2xl border border-heritage-sandLight space-y-2 text-xs text-heritage-deepBrown">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-heritage-mutedBrown">Buyer Specifications:</span>
                    <button
                      onClick={() => toggleTranslate(rfq.id)}
                      className="flex items-center gap-1 text-[11px] font-bold text-heritage-terracotta hover:underline"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      <span>{translatedItems[rfq.id] ? 'Show Original' : 'Translate to Hindi (हिंदी अनुवाद)'}</span>
                    </button>
                  </div>
                  <p className="leading-relaxed">
                    {translatedItems[rfq.id]
                      ? `५०० यूनिट कस्टम ब्रेडेड गोल्डन जूट टोट बैग। कंपनी लोगो प्रिंट के साथ मजबूत हैंडल और कॉटन अस्तर। डिलीवरी: ${rfq.deliveryLocation}`
                      : rfq.specifications}
                  </p>
                  <div className="flex items-center gap-4 text-[11px] text-heritage-mutedBrown pt-1 border-t border-heritage-lightBeige">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-heritage-terracotta" /> Needed by: {rfq.requiredDate}
                    </span>
                    <span>{rfq.quotes.length} artisans submitted quotes</span>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-heritage-mutedBrown">
                    {hasQuoted ? '✓ You have submitted a quotation for this RFQ' : 'High match with your production capacity'}
                  </span>

                  {hasQuoted ? (
                    <button
                      disabled
                      className="px-5 py-2.5 rounded-xl bg-green-100 text-green-800 text-xs font-bold"
                    >
                      ✓ Quote Submitted
                    </button>
                  ) : (
                    <button
                      onClick={() => handleOpenRfqModal(rfq)}
                      className="px-6 py-2.5 rounded-xl bg-heritage-terracotta hover:bg-heritage-terracottaDark text-white text-xs font-bold shadow-sm transition flex items-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Submit Quotation (दर भेजें)</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Custom Orders Tab */}
      {activeTab === 'custom' && (
        <div className="space-y-6">
          {customOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-3xl p-6 border-2 border-heritage-sandLight shadow-heritage space-y-4"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-heritage-terracotta uppercase tracking-wider bg-heritage-cream px-2.5 py-0.5 rounded-md border border-heritage-sandLight">
                    {order.craftCategory}
                  </span>
                  <h3 className="font-serif font-bold text-xl text-heritage-deepBrown">
                    {order.productTitle}
                  </h3>
                  <p className="text-xs text-heritage-mutedBrown">
                    Client: {order.buyerName} • Location: {order.location}
                  </p>
                </div>

                <div className="bg-heritage-cream/60 p-3 rounded-2xl border border-heritage-sandLight text-right">
                  <span className="text-[10px] text-heritage-mutedBrown block">Client Target Budget</span>
                  <span className="font-serif font-bold text-xl text-heritage-terracotta">
                    ₹{order.targetBudget.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <div className="bg-heritage-surface p-4 rounded-2xl border border-heritage-sandLight space-y-2 text-xs">
                <span className="font-bold text-heritage-mutedBrown block">Requested Customization:</span>
                <p className="text-heritage-deepBrown leading-relaxed">{order.customizationNotes}</p>
                <div className="flex items-center gap-4 text-[11px] text-heritage-mutedBrown pt-1 border-t border-heritage-lightBeige">
                  <span>Deadline: {order.deadline}</span>
                  <span>Quantity: {order.quantity} bespoke piece</span>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={() => handleOpenCustomModal(order)}
                  className="px-6 py-2.5 rounded-xl bg-heritage-gold hover:bg-heritage-goldDark text-heritage-deepBrown text-xs font-bold transition flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Custom Quotation</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* RFQ Quote Submission Modal */}
      {selectedRfq && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-heritage-deepBrown/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white w-full max-w-lg rounded-3xl p-6 border-2 border-heritage-gold shadow-2xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-heritage-sandLight">
              <div>
                <span className="text-[10px] font-bold text-heritage-terracotta uppercase">Submit RFQ Bid</span>
                <h3 className="font-serif font-bold text-lg text-heritage-deepBrown">
                  {selectedRfq.productName}
                </h3>
              </div>
              <button
                onClick={() => setSelectedRfq(null)}
                className="p-1 rounded-full text-heritage-mutedBrown hover:bg-heritage-cream"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitRfqQuote} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-heritage-deepBrown block mb-1">
                    Your Unit Price (₹ / unit)
                  </label>
                  <input
                    type="number"
                    value={quotePrice}
                    onChange={(e) => setQuotePrice(Number(e.target.value))}
                    className="w-full p-2.5 bg-heritage-surface border border-heritage-sandLight rounded-xl text-xs font-bold text-heritage-deepBrown"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-heritage-deepBrown block mb-1">
                    Delivery Time (Days)
                  </label>
                  <input
                    type="number"
                    value={deliveryDays}
                    onChange={(e) => setDeliveryDays(Number(e.target.value))}
                    className="w-full p-2.5 bg-heritage-surface border border-heritage-sandLight rounded-xl text-xs font-bold text-heritage-deepBrown"
                    required
                  />
                </div>
              </div>

              <div className="bg-heritage-cream/50 p-3 rounded-xl text-xs font-bold text-heritage-deepBrown flex items-center justify-between">
                <span>Total Quotation Value ({selectedRfq.quantity} units):</span>
                <span className="font-serif font-bold text-base text-heritage-terracotta">
                  ₹{(quotePrice * selectedRfq.quantity).toLocaleString('en-IN')}
                </span>
              </div>

              <div>
                <label className="text-xs font-bold text-heritage-deepBrown block mb-1">
                  Message / Production Commitment to Buyer
                </label>
                <textarea
                  rows={3}
                  value={quoteMsg}
                  onChange={(e) => setQuoteMsg(e.target.value)}
                  className="w-full p-2.5 bg-heritage-surface border border-heritage-sandLight rounded-xl text-xs text-heritage-deepBrown"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-heritage-terracotta hover:bg-heritage-terracottaDark text-white font-bold text-xs uppercase tracking-wider shadow-md transition"
              >
                Submit Quotation to Buyer
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Custom Order Quote Modal */}
      {selectedCustom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-heritage-deepBrown/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white w-full max-w-lg rounded-3xl p-6 border-2 border-heritage-gold shadow-2xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-heritage-sandLight">
              <div>
                <span className="text-[10px] font-bold text-heritage-terracotta uppercase">Custom Proposal</span>
                <h3 className="font-serif font-bold text-lg text-heritage-deepBrown">
                  {selectedCustom.productTitle}
                </h3>
              </div>
              <button
                onClick={() => setSelectedCustom(null)}
                className="p-1 rounded-full text-heritage-mutedBrown hover:bg-heritage-cream"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitCustomQuote} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-heritage-deepBrown block mb-1">
                    Your Quoted Price (₹)
                  </label>
                  <input
                    type="number"
                    value={quotePrice}
                    onChange={(e) => setQuotePrice(Number(e.target.value))}
                    className="w-full p-2.5 bg-heritage-surface border border-heritage-sandLight rounded-xl text-xs font-bold text-heritage-deepBrown"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-heritage-deepBrown block mb-1">
                    Production Days
                  </label>
                  <input
                    type="number"
                    value={deliveryDays}
                    onChange={(e) => setDeliveryDays(Number(e.target.value))}
                    className="w-full p-2.5 bg-heritage-surface border border-heritage-sandLight rounded-xl text-xs font-bold text-heritage-deepBrown"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-heritage-deepBrown block mb-1">
                  Message & Customization Commitment
                </label>
                <textarea
                  rows={3}
                  value={quoteMsg}
                  onChange={(e) => setQuoteMsg(e.target.value)}
                  className="w-full p-2.5 bg-heritage-surface border border-heritage-sandLight rounded-xl text-xs text-heritage-deepBrown"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-heritage-terracotta hover:bg-heritage-terracottaDark text-white font-bold text-xs uppercase tracking-wider shadow-md transition"
              >
                Send Proposal to Client
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
