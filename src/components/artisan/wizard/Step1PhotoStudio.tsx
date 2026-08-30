import React, { useState } from 'react';
import { Camera, Upload, Sparkles, Check, RefreshCw, Layers } from 'lucide-react';
import { enhanceProductImage, ImageEnhanceResult } from '../../../services/imageAiService';

interface Step1PhotoStudioProps {
  onComplete: (photoData: { originalUrl: string; enhancedUrl: string; isEnhanced: boolean }) => void;
  initialData?: { originalUrl: string; enhancedUrl: string; isEnhanced: boolean };
}

export const Step1PhotoStudio: React.FC<Step1PhotoStudioProps> = ({ onComplete, initialData }) => {
  const [selectedImage, setSelectedImage] = useState<string>(
    initialData?.originalUrl || 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600'
  );
  const [enhancedResult, setEnhancedResult] = useState<ImageEnhanceResult | null>(
    initialData?.enhancedUrl
      ? {
          originalUrl: initialData.originalUrl,
          enhancedUrl: initialData.enhancedUrl,
          isEnhanced: initialData.isEnhanced,
          aspectRatio: '1:1',
          backgroundRemoved: true,
          lightingOptimized: true,
          confidenceScore: 98,
          processingSteps: []
        }
      : null
  );
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [useOriginal, setUseOriginal] = useState<boolean>(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const url = URL.createObjectURL(file);
      setSelectedImage(url);
      setEnhancedResult(null);
    }
  };

  const handleSampleSelect = (url: string) => {
    setSelectedImage(url);
    setEnhancedResult(null);
  };

  const handleEnhanceWithAi = async () => {
    setIsProcessing(true);
    try {
      const result = await enhanceProductImage(selectedImage);
      setEnhancedResult(result);
      setUseOriginal(false);
    } catch (err) {
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleProceed = () => {
    if (enhancedResult && !useOriginal) {
      onComplete({
        originalUrl: selectedImage,
        enhancedUrl: enhancedResult.enhancedUrl,
        isEnhanced: true
      });
    } else {
      onComplete({
        originalUrl: selectedImage,
        enhancedUrl: selectedImage,
        isEnhanced: false
      });
    }
  };

  const sampleWorkshopPhotos = [
    {
      name: 'Handloom Jute Tote',
      url: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600'
    },
    {
      name: 'Jaipur Blue Ceramic Vase',
      url: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=600'
    },
    {
      name: 'Banarasi Zari Handloom',
      url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600'
    },
    {
      name: 'Terracotta Earthen Lamp',
      url: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=600'
    }
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Step Heading */}
      <div className="text-center max-w-xl mx-auto space-y-2">
        <span className="text-xs font-bold text-heritage-terracotta uppercase tracking-widest bg-heritage-cream px-3 py-1 rounded-full border border-heritage-sandLight">
          Step 1 of 5 • Photo Studio
        </span>
        <h3 className="font-serif font-bold text-2xl sm:text-3xl text-heritage-deepBrown">
          Show Us Your Product (उत्पाद की फोटो)
        </h3>
        <p className="text-xs text-heritage-mutedBrown">
          Upload or take a photo in your workshop. AI will clean the background and optimize lighting for e-commerce.
        </p>
      </div>

      {/* Upload / Camera Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto">
        <label className="cursor-pointer p-4 rounded-2xl border-2 border-dashed border-heritage-terracotta bg-heritage-cream/50 hover:bg-heritage-cream text-center flex flex-col items-center justify-center gap-2 transition group shadow-sm">
          <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
          <div className="w-12 h-12 rounded-full bg-heritage-terracotta text-white flex items-center justify-center group-hover:scale-105 transition-transform shadow-md">
            <Upload className="w-6 h-6" />
          </div>
          <span className="font-bold text-xs text-heritage-deepBrown">Upload From Device</span>
          <span className="text-[10px] text-heritage-mutedBrown">JPG, PNG, WebP up to 10MB</span>
        </label>

        <label className="cursor-pointer p-4 rounded-2xl border-2 border-dashed border-heritage-gold bg-heritage-cream/50 hover:bg-heritage-cream text-center flex flex-col items-center justify-center gap-2 transition group shadow-sm">
          <input type="file" accept="image/*" capture="environment" onChange={handleFileUpload} className="hidden" />
          <div className="w-12 h-12 rounded-full bg-heritage-gold text-heritage-deepBrown flex items-center justify-center group-hover:scale-105 transition-transform shadow-md">
            <Camera className="w-6 h-6" />
          </div>
          <span className="font-bold text-xs text-heritage-deepBrown">Take Workshop Photo</span>
          <span className="text-[10px] text-heritage-mutedBrown">Direct phone camera capture</span>
        </label>
      </div>

      {/* Or Pick Workshop Sample Photo */}
      <div className="max-w-2xl mx-auto">
        <span className="text-[11px] font-bold text-heritage-mutedBrown uppercase tracking-wider block mb-2 text-center">
          Or Select a Sample Workshop Photo to test AI enhancement:
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {sampleWorkshopPhotos.map((s, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSampleSelect(s.url)}
              className={`p-1.5 rounded-xl border-2 text-left transition flex flex-col gap-1 ${
                selectedImage === s.url
                  ? 'border-heritage-terracotta bg-heritage-cream ring-2 ring-heritage-terracotta/20'
                  : 'border-heritage-sandLight bg-white hover:border-heritage-gold'
              }`}
            >
              <img src={s.url} alt={s.name} className="w-full h-20 object-cover rounded-lg" />
              <span className="text-[10px] font-bold text-heritage-deepBrown truncate">{s.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Photo Comparison Display */}
      <div className="max-w-xl mx-auto bg-white rounded-3xl p-6 border-2 border-heritage-sandLight shadow-heritage space-y-5">
        {!enhancedResult ? (
          <div className="space-y-4">
            <div className="relative rounded-2xl overflow-hidden aspect-square border border-heritage-sandLight bg-heritage-cream/20 flex items-center justify-center">
              <img
                src={selectedImage}
                alt="Original Craft Photo"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 bg-heritage-deepBrown/80 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full">
                Original Workshop Photo
              </div>
            </div>

            {isProcessing ? (
              <div className="p-6 bg-heritage-cream/60 rounded-2xl border border-heritage-gold text-center space-y-3">
                <RefreshCw className="w-8 h-8 text-heritage-terracotta animate-spin mx-auto" />
                <h4 className="font-serif font-bold text-base text-heritage-deepBrown">
                  Improving Your Product Photo...
                </h4>
                <p className="text-xs text-heritage-mutedBrown">
                  Removing clutter, adjusting lighting, and centering product on neutral e-commerce backdrop.
                </p>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleEnhanceWithAi}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-heritage-terracotta to-heritage-warmClay hover:from-heritage-terracottaDark hover:to-heritage-terracotta text-white font-bold text-sm shadow-lg transition flex items-center justify-center gap-2 group ring-2 ring-heritage-gold/30"
              >
                <Sparkles className="w-5 h-5 text-heritage-gold animate-pulse" />
                <span>Enhance with AI (एआई से सुधारें)</span>
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-5 animate-fadeIn">
            {/* Interactive Before / After Comparison Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-heritage-deepBrown">
                <span className="text-heritage-mutedBrown">← Slide to compare: Original vs AI Studio</span>
                <span className="text-heritage-terracotta font-semibold">97% Clarity Boost</span>
              </div>

              <div className="relative rounded-2xl overflow-hidden aspect-square border-2 border-heritage-gold shadow-md select-none">
                {/* AI Enhanced Base Image */}
                <img
                  src={enhancedResult.enhancedUrl}
                  alt="AI Enhanced Studio"
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Original Image Clipped by Slider */}
                <div
                  className="absolute inset-0 overflow-hidden border-r-2 border-white shadow-2xl"
                  style={{ width: `${sliderPosition}%` }}
                >
                  <img
                    src={selectedImage}
                    alt="Original Workshop"
                    className="absolute inset-0 w-full h-full object-cover max-w-none"
                    style={{ width: '100%', height: '100%' }}
                  />
                  <div className="absolute top-3 left-3 bg-heritage-deepBrown/80 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                    ORIGINAL
                  </div>
                </div>

                <div className="absolute top-3 right-3 bg-heritage-gold text-heritage-deepBrown text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                  ✨ AI ENHANCED STUDIO
                </div>

                {/* Range Slider Control */}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sliderPosition}
                  onChange={(e) => setSliderPosition(Number(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                />
              </div>
            </div>

            {/* AI Enhancement summary bullets */}
            <div className="bg-heritage-cream/50 p-3.5 rounded-xl border border-heritage-sandLight space-y-1.5 text-xs text-heritage-deepBrown">
              <div className="flex items-center gap-2 font-bold text-heritage-terracotta">
                <Layers className="w-4 h-4" />
                <span>AI Photo Presentation Polish Applied:</span>
              </div>
              <ul className="space-y-1 text-[11px] text-heritage-mutedBrown pl-5 list-disc">
                <li>Workshop background removed; replaced with clean warm ivory backdrop</li>
                <li>Product centered with 1:1 e-commerce ratio for high buyer conversion</li>
                <li>True-to-craft color balance & contrast lighting optimized</li>
              </ul>
            </div>

            {/* Toggle Choices */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setUseOriginal(false)}
                className={`flex-1 py-2.5 px-3 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                  !useOriginal
                    ? 'border-heritage-terracotta bg-heritage-terracotta text-white shadow-sm'
                    : 'border-heritage-sandLight bg-white text-heritage-deepBrown'
                }`}
              >
                {!useOriginal && <Check className="w-3.5 h-3.5" />}
                <span>Use AI Studio Photo</span>
              </button>

              <button
                type="button"
                onClick={() => setUseOriginal(true)}
                className={`flex-1 py-2.5 px-3 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                  useOriginal
                    ? 'border-heritage-terracotta bg-heritage-terracotta text-white shadow-sm'
                    : 'border-heritage-sandLight bg-white text-heritage-deepBrown'
                }`}
              >
                {useOriginal && <Check className="w-3.5 h-3.5" />}
                <span>Keep Original Photo</span>
              </button>
            </div>

            {/* Next Step CTA */}
            <div className="pt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setEnhancedResult(null)}
                className="px-4 py-3 rounded-xl border border-heritage-sandLight hover:bg-heritage-cream text-xs font-bold text-heritage-deepBrown transition"
              >
                Try Again
              </button>

              <button
                type="button"
                onClick={handleProceed}
                className="flex-1 py-3.5 rounded-xl bg-heritage-terracotta hover:bg-heritage-terracottaDark text-white font-bold text-xs uppercase tracking-wider shadow-md transition"
              >
                Continue to Step 2: Voice Description →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
