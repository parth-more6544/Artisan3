import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Volume2, RotateCcw, Edit3, ArrowRight, Sparkles, Globe, Check } from 'lucide-react';
import { SupportedLanguage } from '../../../types';
import { SUPPORTED_LANGUAGES, SAMPLE_VOICE_SCRIPTS } from '../../../data/translations';
import { voiceAiService } from '../../../services/voiceAiService';

interface Step2VoiceCatalogProps {
  onComplete: (voiceData: { transcript: string; language: SupportedLanguage; translatedEn: string }) => void;
  onBack: () => void;
  initialData?: { transcript: string; language: SupportedLanguage; translatedEn: string };
}

export const Step2VoiceCatalog: React.FC<Step2VoiceCatalogProps> = ({
  onComplete,
  onBack,
  initialData
}) => {
  const [selectedLang, setSelectedLang] = useState<SupportedLanguage>(initialData?.language || 'hi');
  const [transcript, setTranscript] = useState<string>(
    initialData?.transcript || SAMPLE_VOICE_SCRIPTS['hi'].script
  );
  const [isListening, setIsListening] = useState<boolean>(false);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [hasSpoken, setHasSpoken] = useState<boolean>(!!initialData?.transcript);

  // When language changes, update sample prompt if not customized
  const handleLanguageChange = (lang: SupportedLanguage) => {
    setSelectedLang(lang);
    if (!hasSpoken) {
      setTranscript(SAMPLE_VOICE_SCRIPTS[lang]?.script || '');
    }
  };

  const handleToggleListening = () => {
    if (isListening) {
      voiceAiService.stopListening();
      setIsListening(false);
      setHasSpoken(true);
    } else {
      setIsListening(true);
      setTranscript('');
      voiceAiService.startListening(
        selectedLang,
        (text) => {
          setTranscript(text);
          setHasSpoken(true);
        },
        (err) => {
          console.warn(err);
          setIsListening(false);
        }
      );
    }
  };

  const handleSpeakSample = (sampleLang: SupportedLanguage) => {
    handleLanguageChange(sampleLang);
    const sample = SAMPLE_VOICE_SCRIPTS[sampleLang];
    if (sample) {
      setTranscript(sample.script);
      setHasSpoken(true);
    }
  };

  const handleTextToSpeech = () => {
    if ('speechSynthesis' in window && transcript) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(transcript);
      utterance.lang = voiceAiService.getLanguageCode(selectedLang);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleProceed = () => {
    const translatedEn = voiceAiService.getTranslatedEnglish(selectedLang, transcript);
    onComplete({
      transcript: transcript || SAMPLE_VOICE_SCRIPTS[selectedLang].script,
      language: selectedLang,
      translatedEn
    });
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Step Heading */}
      <div className="text-center max-w-xl mx-auto space-y-2">
        <span className="text-xs font-bold text-heritage-terracotta uppercase tracking-widest bg-heritage-cream px-3 py-1 rounded-full border border-heritage-sandLight">
          Step 2 of 5 • Voice-to-Catalog
        </span>
        <h3 className="font-serif font-bold text-2xl sm:text-3xl text-heritage-deepBrown">
          Tell Us About Your Product (बोलकर बताएं)
        </h3>
        <p className="text-xs text-heritage-mutedBrown">
          Press the microphone and speak naturally in your mother tongue. No typing needed!
        </p>
      </div>

      {/* Language Selector Bar */}
      <div className="max-w-2xl mx-auto bg-white rounded-2xl p-4 border border-heritage-sandLight shadow-sm space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-heritage-deepBrown">
          <Globe className="w-4 h-4 text-heritage-terracotta" />
          <span>Select Your Speaking Language (अपनी भाषा चुनें):</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {SUPPORTED_LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => handleLanguageChange(lang.code)}
              className={`p-2 rounded-xl text-center transition flex flex-col items-center border ${
                selectedLang === lang.code
                  ? 'border-heritage-terracotta bg-heritage-cream font-bold text-heritage-terracotta shadow-sm ring-1 ring-heritage-terracotta'
                  : 'border-heritage-sandLight/80 hover:bg-heritage-cream/40 text-heritage-deepBrown'
              }`}
            >
              <span className="text-xs font-bold">{lang.nativeName}</span>
              <span className="text-[9px] text-heritage-mutedBrown">{lang.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Central Large Microphone Interaction Box */}
      <div className="max-w-xl mx-auto bg-white rounded-3xl p-8 border-2 border-heritage-sandLight shadow-heritage text-center space-y-6">
        {/* Pulsing Glowing Microphone */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={handleToggleListening}
            className={`w-28 h-28 rounded-full flex flex-col items-center justify-center transition-all duration-300 shadow-2xl active:scale-95 ${
              isListening
                ? 'bg-red-600 text-white animate-pulse ring-8 ring-red-200'
                : 'bg-gradient-to-tr from-heritage-terracotta via-heritage-warmClay to-heritage-gold text-white hover:shadow-terracotta-glow'
            }`}
          >
            {isListening ? (
              <>
                <MicOff className="w-10 h-10" />
                <span className="text-[10px] font-bold mt-1 uppercase tracking-wider">Tap to Stop</span>
              </>
            ) : (
              <>
                <Mic className="w-10 h-10" />
                <span className="text-[10px] font-bold mt-1 uppercase tracking-wider">Press & Speak</span>
              </>
            )}
          </button>
        </div>

        {/* Listening State Cues */}
        {isListening ? (
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 text-red-700 text-xs font-bold border border-red-200 animate-pulse">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
              <span>Listening in {SUPPORTED_LANGUAGES.find((l) => l.code === selectedLang)?.nativeName}...</span>
            </div>
            <p className="text-xs text-heritage-mutedBrown italic">
              Speak about material, size, colors, or how it is made...
            </p>
          </div>
        ) : (
          <div className="space-y-1">
            <p className="font-serif font-bold text-base text-heritage-deepBrown">
              "Press and speak naturally."
            </p>
            <p className="text-xs text-heritage-mutedBrown">
              Example in {SUPPORTED_LANGUAGES.find((l) => l.code === selectedLang)?.nativeName}:
            </p>
            <p className="text-xs text-heritage-terracotta font-medium italic max-w-md mx-auto">
              "{SAMPLE_VOICE_SCRIPTS[selectedLang]?.script.slice(0, 75)}..."
            </p>
          </div>
        )}

        {/* Transcript Box */}
        <div className="bg-heritage-cream/40 rounded-2xl p-4 border border-heritage-sandLight text-left space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-heritage-deepBrown flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-heritage-terracotta" />
              Live Transcript ({SUPPORTED_LANGUAGES.find((l) => l.code === selectedLang)?.name})
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleTextToSpeech}
                title="Listen to audio"
                className="p-1.5 rounded-lg bg-heritage-cream hover:bg-heritage-gold text-heritage-deepBrown text-xs font-semibold flex items-center gap-1 transition"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span className="text-[10px]">Play</span>
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(!isEditing)}
                className="p-1.5 rounded-lg bg-heritage-cream hover:bg-heritage-gold text-heritage-deepBrown text-xs font-semibold flex items-center gap-1 transition"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span className="text-[10px]">{isEditing ? 'Done' : 'Edit'}</span>
              </button>
            </div>
          </div>

          {isEditing ? (
            <textarea
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              rows={3}
              className="w-full p-2.5 bg-white border border-heritage-sandLight rounded-xl text-xs text-heritage-deepBrown focus:outline-none focus:border-heritage-terracotta"
            />
          ) : (
            <p className="text-xs text-heritage-deepBrown font-medium leading-relaxed min-h-[50px] bg-white p-3 rounded-xl border border-heritage-lightBeige">
              {transcript || 'No voice recorded yet. Tap the microphone above or pick a sample preset below.'}
            </p>
          )}
        </div>

        {/* Quick Sample Presets */}
        <div className="text-left space-y-2">
          <span className="text-[11px] font-bold text-heritage-mutedBrown uppercase tracking-wider block">
            Or Click a Regional Sample Script:
          </span>
          <div className="flex flex-wrap gap-2">
            {(['hi', 'mr', 'gu', 'bn', 'ta'] as SupportedLanguage[]).map((langCode) => (
              <button
                key={langCode}
                type="button"
                onClick={() => handleSpeakSample(langCode)}
                className="px-2.5 py-1 rounded-lg border border-heritage-sandLight bg-white hover:bg-heritage-cream text-[11px] text-heritage-deepBrown font-medium transition flex items-center gap-1"
              >
                <span>{SUPPORTED_LANGUAGES.find((l) => l.code === langCode)?.nativeName}</span>
                <span className="text-[9px] text-heritage-mutedBrown">Demo</span>
              </button>
            ))}
          </div>
        </div>

        {/* Navigation Buttons */}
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
            onClick={handleProceed}
            className="flex-1 py-3.5 rounded-xl bg-heritage-terracotta hover:bg-heritage-terracottaDark text-white font-bold text-xs uppercase tracking-wider shadow-md transition flex items-center justify-center gap-2"
          >
            <span>AI Generate Catalog (कैटलॉग बनाएं)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
