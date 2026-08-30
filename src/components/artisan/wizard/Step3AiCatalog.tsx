import React, { useState, useEffect } from 'react';
import { Sparkles, Check, Edit2, ArrowRight, Layers, Tag, BookOpen } from 'lucide-react';
import { SupportedLanguage } from '../../../types';
import { generateCatalogFromVoiceAndImage, GeneratedCatalog } from '../../../services/catalogAiService';

interface Step3AiCatalogProps {
  voiceData: { transcript: string; language: SupportedLanguage; translatedEn: string };
  photoData: { originalUrl: string; enhancedUrl: string; isEnhanced: boolean };
  artisanName?: string;
  artisanLocation?: string;
  onComplete: (catalog: GeneratedCatalog) => void;
  onBack: () => void;
  initialData?: GeneratedCatalog | null;
}

export const Step3AiCatalog: React.FC<Step3AiCatalogProps> = ({
  voiceData,
  photoData,
  artisanName = 'Ramprasad Sharma',
  artisanLocation = 'Jaipur, Rajasthan',
  onComplete,
  onBack,
  initialData
}) => {
  const [catalog, setCatalog] = useState<GeneratedCatalog | null>(initialData || null);
  const [isLoading, setIsLoading] = useState<boolean>(!initialData);
  const [activeTab, setActiveTab] = useState<'en' | 'hi'>('en');

  useEffect(() => {
    if (!initialData) {
      let isMounted = true;
      setIsLoading(true);
      generateCatalogFromVoiceAndImage(
        voiceData.transcript,
        voiceData.language,
        artisanName,
        artisanLocation
      ).then((res) => {
        if (isMounted) {
          setCatalog(res);
          setIsLoading(false);
        }
      });
      return () => {
        isMounted = false;
      };
    }
  }, [voiceData, initialData]);

  if (isLoading || !catalog) {
    return (
      <div className="max-w-xl mx-auto py-16 text-center space-y-4 bg-white rounded-3xl p-8 border-2 border-heritage-sandLight shadow-heritage animate-fadeIn">
        <div className="w-16 h-16 rounded-2xl bg-heritage-cream text-heritage-terracotta flex items-center justify-center mx-auto animate-bounce">
          <Sparkles className="w-8 h-8" />
        </div>
        <h3 className="font-serif font-bold text-2xl text-heritage-deepBrown">
          Creating Your Multilingual Product Catalog...
        </h3>
        <p className="text-xs text-heritage-mutedBrown max-w-md mx-auto">
          Combining your product photo with voice transcript to extract craft materials, dimensions, SEO keywords, and bilingual descriptions.
        </p>
      </div>
    );
  }

  const handleFieldChange = (field: keyof GeneratedCatalog, value: any) => {
    setCatalog((prev) => (prev ? { ...prev, [field]: value } : null));
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Step Heading */}
      <div className="text-center max-w-xl mx-auto space-y-2">
        <span className="text-xs font-bold text-heritage-terracotta uppercase tracking-widest bg-heritage-cream px-3 py-1 rounded-full border border-heritage-sandLight">
          Step 3 of 5 • AI Catalog Generation
        </span>
        <h3 className="font-serif font-bold text-2xl sm:text-3xl text-heritage-deepBrown">
          AI Generated Catalog (एआई कैटलॉग)
        </h3>
        <p className="text-xs text-heritage-mutedBrown">
          AI has structured your product details. Every field is fully editable before publishing.
        </p>
      </div>

      {/* Main Catalog Editor Container */}
      <div className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border-2 border-heritage-sandLight shadow-heritage space-y-6">
        {/* Top Header: Image Thumbnail + Bilingual Toggle */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-heritage-lightBeige">
          <div className="flex items-center gap-3">
            <img
              src={photoData.enhancedUrl || photoData.originalUrl}
              alt="Thumbnail"
              className="w-14 h-14 rounded-xl object-cover border border-heritage-sandLight shadow-sm"
            />
            <div>
              <span className="text-[10px] font-bold text-heritage-terracotta uppercase tracking-wider block">
                Multilingual AI Extraction
              </span>
              <h4 className="font-serif font-bold text-base text-heritage-deepBrown">
                {catalog.title}
              </h4>
            </div>
          </div>

          {/* Bilingual Tabs */}
          <div className="flex items-center bg-heritage-cream/60 p-1 rounded-xl border border-heritage-sandLight">
            <button
              type="button"
              onClick={() => setActiveTab('en')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                activeTab === 'en'
                  ? 'bg-heritage-terracotta text-white shadow-sm'
                  : 'text-heritage-deepBrown hover:text-heritage-terracotta'
              }`}
            >
              English Catalog
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('hi')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                activeTab === 'hi'
                  ? 'bg-heritage-terracotta text-white shadow-sm'
                  : 'text-heritage-deepBrown hover:text-heritage-terracotta'
              }`}
            >
              हिंदी (Hindi)
            </button>
          </div>
        </div>

        {/* Form Fields according to active tab */}
        <div className="space-y-4">
          {/* Title Field */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold text-heritage-deepBrown">
                Product Title ({activeTab === 'en' ? 'English' : 'हिंदी'})
              </label>
              <span className="text-[10px] font-semibold text-green-700 bg-green-50 px-2 py-0.5 rounded-md border border-green-200">
                {catalog.confidenceScores.overall}% Confidence
              </span>
            </div>
            <input
              type="text"
              value={activeTab === 'en' ? catalog.title : catalog.titleHindi}
              onChange={(e) =>
                handleFieldChange(activeTab === 'en' ? 'title' : 'titleHindi', e.target.value)
              }
              className="w-full px-3.5 py-2.5 bg-heritage-surface border border-heritage-sandLight rounded-xl text-xs font-semibold text-heritage-deepBrown focus:outline-none focus:border-heritage-terracotta"
            />
          </div>

          {/* Short Description */}
          <div>
            <label className="text-xs font-bold text-heritage-deepBrown block mb-1">
              Short Description (संक्षिप्त विवरण)
            </label>
            <textarea
              rows={2}
              value={activeTab === 'en' ? catalog.shortDesc : catalog.shortDescHindi}
              onChange={(e) =>
                handleFieldChange(activeTab === 'en' ? 'shortDesc' : 'shortDescHindi', e.target.value)
              }
              className="w-full px-3.5 py-2.5 bg-heritage-surface border border-heritage-sandLight rounded-xl text-xs text-heritage-deepBrown focus:outline-none focus:border-heritage-terracotta"
            />
          </div>

          {/* Detailed Description */}
          <div>
            <label className="text-xs font-bold text-heritage-deepBrown block mb-1">
              Detailed Description & Story (विस्तृत विवरण)
            </label>
            <textarea
              rows={3}
              value={activeTab === 'en' ? catalog.detailedDesc : catalog.detailedDescHindi}
              onChange={(e) =>
                handleFieldChange(activeTab === 'en' ? 'detailedDesc' : 'detailedDescHindi', e.target.value)
              }
              className="w-full px-3.5 py-2.5 bg-heritage-surface border border-heritage-sandLight rounded-xl text-xs text-heritage-deepBrown focus:outline-none focus:border-heritage-terracotta"
            />
          </div>

          {/* 2-Column Specifications Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div>
              <label className="text-[11px] font-bold text-heritage-mutedBrown block mb-1">
                Category (श्रेणी)
              </label>
              <input
                type="text"
                value={catalog.category}
                onChange={(e) => handleFieldChange('category', e.target.value)}
                className="w-full px-3 py-2 bg-heritage-surface border border-heritage-sandLight rounded-xl text-xs text-heritage-deepBrown"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-heritage-mutedBrown block mb-1">
                Craft Technique (शिल्प विधि)
              </label>
              <input
                type="text"
                value={catalog.technique}
                onChange={(e) => handleFieldChange('technique', e.target.value)}
                className="w-full px-3 py-2 bg-heritage-surface border border-heritage-sandLight rounded-xl text-xs text-heritage-deepBrown"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-heritage-mutedBrown block mb-1">
                Material (सामग्री)
              </label>
              <input
                type="text"
                value={catalog.material}
                onChange={(e) => handleFieldChange('material', e.target.value)}
                className="w-full px-3 py-2 bg-heritage-surface border border-heritage-sandLight rounded-xl text-xs text-heritage-deepBrown"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-heritage-mutedBrown block mb-1">
                Dimensions / Size (आकार / माप)
              </label>
              <input
                type="text"
                value={catalog.dimensions}
                onChange={(e) => handleFieldChange('dimensions', e.target.value)}
                className="w-full px-3 py-2 bg-heritage-surface border border-heritage-sandLight rounded-xl text-xs text-heritage-deepBrown"
              />
            </div>
          </div>

          {/* AI Generated SEO & Discovery Tags */}
          <div className="pt-2">
            <span className="text-[11px] font-bold text-heritage-mutedBrown flex items-center gap-1.5 mb-2">
              <Tag className="w-3.5 h-3.5 text-heritage-terracotta" />
              <span>AI Search & SEO Discovery Tags:</span>
            </span>
            <div className="flex flex-wrap gap-1.5">
              {catalog.keywords.map((kw, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-lg bg-heritage-cream text-heritage-deepBrown text-[11px] font-medium border border-heritage-sandLight"
                >
                  #{kw}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Step Navigation Buttons */}
        <div className="pt-4 flex items-center gap-3 border-t border-heritage-lightBeige">
          <button
            type="button"
            onClick={onBack}
            className="px-5 py-3 rounded-xl border border-heritage-sandLight hover:bg-heritage-cream text-xs font-bold text-heritage-deepBrown transition"
          >
            ← Back
          </button>

          <button
            type="button"
            onClick={() => onComplete(catalog)}
            className="flex-1 py-3.5 rounded-xl bg-heritage-terracotta hover:bg-heritage-terracottaDark text-white font-bold text-xs uppercase tracking-wider shadow-md transition flex items-center justify-center gap-2"
          >
            <span>Looks Good → Continue to Pricing (मूल्य निर्धारण)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
