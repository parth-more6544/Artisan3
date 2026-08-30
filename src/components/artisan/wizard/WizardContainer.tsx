import React, { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { useStore } from '../../../context/StoreContext';
import { Step1PhotoStudio } from './Step1PhotoStudio';
import { Step2VoiceCatalog } from './Step2VoiceCatalog';
import { Step3AiCatalog } from './Step3AiCatalog';
import { Step4Pricing } from './Step4Pricing';
import { Step5Review } from './Step5Review';
import { Step6PublishSuccess } from './Step6PublishSuccess';
import { Camera, Mic, Sparkles, IndianRupee, Eye, CheckCircle2 } from 'lucide-react';
import { SupportedLanguage, Product } from '../../../types';
import { GeneratedCatalog } from '../../../services/catalogAiService';

interface WizardContainerProps {
  onFinish: () => void;
  onViewProductInMarketplace: (productId: string) => void;
}

export const WizardContainer: React.FC<WizardContainerProps> = ({
  onFinish,
  onViewProductInMarketplace
}) => {
  const { artisan } = useAuth();
  const { addProduct } = useStore();

  const [currentStep, setCurrentStep] = useState<number>(1);

  // Wizard state across steps
  const [photoData, setPhotoData] = useState<{
    originalUrl: string;
    enhancedUrl: string;
    isEnhanced: boolean;
  }>({
    originalUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600',
    enhancedUrl: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=800',
    isEnhanced: true
  });

  const [voiceData, setVoiceData] = useState<{
    transcript: string;
    language: SupportedLanguage;
    translatedEn: string;
  }>({
    transcript: 'यह एक प्राकृतिक जूट से बना हाथ से बुना पर्यावरण-अनुकूल बैग है।',
    language: 'hi',
    translatedEn: 'This is an eco-friendly handcrafted natural jute bag.'
  });

  const [catalog, setCatalog] = useState<GeneratedCatalog | null>(null);

  const [pricingData, setPricingData] = useState<{
    costBreakdown: {
      rawMaterial: number;
      labour: number;
      timeHours: number;
      miscCost: number;
      baseCost: number;
    };
    marketBenchmark: {
      min: number;
      max: number;
      average: number;
      recommended: number;
      explanation: string;
    };
    finalPrice: number;
    stockQuantity: number;
  }>({
    costBreakdown: {
      rawMaterial: 160,
      labour: 180,
      timeHours: 3.5,
      miscCost: 40,
      baseCost: 380
    },
    marketBenchmark: {
      min: 550,
      max: 850,
      average: 680,
      recommended: 649,
      explanation: 'Similar handcrafted jute bags currently sell between ₹550–₹850.'
    },
    finalPrice: 649,
    stockQuantity: 20
  });

  const [publishedProduct, setPublishedProduct] = useState<Product | null>(null);

  const stepsHeader = [
    { num: 1, label: 'Photo', icon: Camera },
    { num: 2, label: 'Voice', icon: Mic },
    { num: 3, label: 'Catalog', icon: Sparkles },
    { num: 4, label: 'Pricing', icon: IndianRupee },
    { num: 5, label: 'Review', icon: Eye }
  ];

  const handleStep1Complete = (data: { originalUrl: string; enhancedUrl: string; isEnhanced: boolean }) => {
    setPhotoData(data);
    setCurrentStep(2);
  };

  const handleStep2Complete = (data: { transcript: string; language: SupportedLanguage; translatedEn: string }) => {
    setVoiceData(data);
    setCurrentStep(3);
  };

  const handleStep3Complete = (data: GeneratedCatalog) => {
    setCatalog(data);
    setCurrentStep(4);
  };

  const handleStep4Complete = (data: any) => {
    setPricingData(data);
    setCurrentStep(5);
  };

  const handlePublish = () => {
    if (!catalog) return;

    const newProd = addProduct({
      title: catalog.title,
      titleHindi: catalog.titleHindi,
      titleRegional: catalog.titleRegional,
      shortDesc: catalog.shortDesc,
      detailedDesc: catalog.detailedDesc,
      detailedDescHindi: catalog.detailedDescHindi,
      craftStory: catalog.craftStory,
      category: catalog.category,
      material: catalog.material,
      technique: catalog.technique,
      dimensions: catalog.dimensions,
      color: catalog.color,
      region: artisan?.location || 'Rajasthan, India',
      originalImage: photoData.originalUrl,
      enhancedImage: photoData.enhancedUrl || photoData.originalUrl,
      costBreakdown: pricingData.costBreakdown,
      marketBenchmark: pricingData.marketBenchmark,
      price: pricingData.finalPrice,
      stockQuantity: pricingData.stockQuantity,
      status: 'published',
      artisanId: artisan?.id || 'art-001',
      artisanName: artisan?.name || 'Ramprasad Sharma',
      artisanLocation: artisan?.location || 'Jaipur, Rajasthan',
      keywords: catalog.keywords,
      seoTags: catalog.seoTags,
      confidenceScore: catalog.confidenceScores.overall
    });

    setPublishedProduct(newProd);
    setCurrentStep(6);
  };

  const handleSaveDraft = () => {
    if (!catalog) return;

    addProduct({
      title: catalog.title,
      titleHindi: catalog.titleHindi,
      titleRegional: catalog.titleRegional,
      shortDesc: catalog.shortDesc,
      detailedDesc: catalog.detailedDesc,
      detailedDescHindi: catalog.detailedDescHindi,
      craftStory: catalog.craftStory,
      category: catalog.category,
      material: catalog.material,
      technique: catalog.technique,
      dimensions: catalog.dimensions,
      color: catalog.color,
      region: artisan?.location || 'Rajasthan, India',
      originalImage: photoData.originalUrl,
      enhancedImage: photoData.enhancedUrl || photoData.originalUrl,
      costBreakdown: pricingData.costBreakdown,
      marketBenchmark: pricingData.marketBenchmark,
      price: pricingData.finalPrice,
      stockQuantity: pricingData.stockQuantity,
      status: 'draft',
      artisanId: artisan?.id || 'art-001',
      artisanName: artisan?.name || 'Ramprasad Sharma',
      artisanLocation: artisan?.location || 'Jaipur, Rajasthan',
      keywords: catalog.keywords,
      seoTags: catalog.seoTags,
      confidenceScore: catalog.confidenceScores.overall
    });

    onFinish();
  };

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Progress Step Bar (Hidden on Success Step 6) */}
      {currentStep <= 5 && (
        <div className="max-w-3xl mx-auto mb-10">
          <div className="flex items-center justify-between relative">
            {/* Background Line */}
            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-heritage-sandLight/60 z-0" />
            <div
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-heritage-terracotta transition-all duration-500 z-0"
              style={{ width: `${((currentStep - 1) / (stepsHeader.length - 1)) * 100}%` }}
            />

            {/* Step Nodes */}
            {stepsHeader.map((s) => {
              const Icon = s.icon;
              const isCompleted = currentStep > s.num;
              const isCurrent = currentStep === s.num;

              return (
                <div key={s.num} className="relative z-10 flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() => {
                      if (isCompleted) setCurrentStep(s.num);
                    }}
                    disabled={!isCompleted && !isCurrent}
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-300 shadow-md ${
                      isCurrent
                        ? 'bg-heritage-terracotta text-white ring-4 ring-heritage-cream scale-110'
                        : isCompleted
                        ? 'bg-heritage-gold text-heritage-deepBrown hover:scale-105'
                        : 'bg-white text-heritage-mutedBrown border border-heritage-sandLight'
                    }`}
                  >
                    {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <Icon className="w-4 h-4" />}
                  </button>
                  <span
                    className={`text-[11px] font-bold mt-1.5 hidden sm:block ${
                      isCurrent ? 'text-heritage-terracotta' : 'text-heritage-mutedBrown'
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Step Renderings */}
      {currentStep === 1 && (
        <Step1PhotoStudio onComplete={handleStep1Complete} initialData={photoData} />
      )}

      {currentStep === 2 && (
        <Step2VoiceCatalog
          onComplete={handleStep2Complete}
          onBack={() => setCurrentStep(1)}
          initialData={voiceData}
        />
      )}

      {currentStep === 3 && (
        <Step3AiCatalog
          photoData={photoData}
          voiceData={voiceData}
          artisanName={artisan?.name}
          artisanLocation={artisan?.location}
          onComplete={handleStep3Complete}
          onBack={() => setCurrentStep(2)}
          initialData={catalog}
        />
      )}

      {currentStep === 4 && catalog && (
        <Step4Pricing
          catalog={catalog}
          onComplete={handleStep4Complete}
          onBack={() => setCurrentStep(3)}
          initialData={pricingData}
        />
      )}

      {currentStep === 5 && catalog && (
        <Step5Review
          photoData={photoData}
          catalog={catalog}
          pricingData={pricingData}
          artisanName={artisan?.name}
          artisanLocation={artisan?.location}
          onPublish={handlePublish}
          onSaveDraft={handleSaveDraft}
          onEdit={(step) => setCurrentStep(step)}
          onBack={() => setCurrentStep(4)}
        />
      )}

      {currentStep === 6 && publishedProduct && (
        <Step6PublishSuccess
          product={publishedProduct}
          onViewInMarketplace={(id) => onViewProductInMarketplace(id)}
          onAddAnother={() => {
            setCatalog(null);
            setCurrentStep(1);
          }}
          onGoToDashboard={onFinish}
        />
      )}
    </div>
  );
};
