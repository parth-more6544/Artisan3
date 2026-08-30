import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { useLanguage } from '../../context/LanguageContext';
import { Settings, Save, Globe, Sparkles, CheckCircle2 } from 'lucide-react';

export const AdminSettings: React.FC = () => {
  const { platformName, setPlatformName } = useStore();
  const { languagesList } = useLanguage();

  const [inputName, setInputName] = useState(platformName);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setPlatformName(inputName);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8 animate-fadeIn">
      <div className="space-y-1 pb-4 border-b border-heritage-lightBeige">
        <h1 className="font-serif font-bold text-3xl text-heritage-deepBrown">
          Platform Configuration & Settings
        </h1>
        <p className="text-xs text-heritage-mutedBrown">
          Manage system identity, regional languages, and AI integration parameters.
        </p>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-heritage-sandLight shadow-heritage space-y-6">
        <form onSubmit={handleSave} className="space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-bold text-heritage-deepBrown block">
              Central Platform Name (मंच का नाम)
            </label>
            <div className="flex items-center gap-3">
              <input
                type="text"
                value={inputName}
                onChange={(e) => setInputName(e.target.value)}
                className="flex-1 px-4 py-2.5 bg-heritage-surface border-2 border-heritage-gold rounded-xl text-sm font-bold text-heritage-deepBrown focus:outline-none"
                placeholder="e.g. Kala Link"
                required
              />
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-heritage-terracotta hover:bg-heritage-terracottaDark text-white text-xs font-bold uppercase tracking-wider transition shadow-sm flex items-center gap-1.5"
              >
                <Save className="w-4 h-4" />
                <span>Save Name</span>
              </button>
            </div>
            {savedSuccess && (
              <p className="text-xs font-bold text-green-700 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Platform name updated globally across all headers and footers.
              </p>
            )}
          </div>
        </form>

        {/* Enabled Languages List */}
        <div className="pt-4 border-t border-heritage-lightBeige space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-heritage-deepBrown">
            <Globe className="w-4 h-4 text-heritage-terracotta" />
            <span>Active Multilingual Voice & Text Models (10 Indian Languages):</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {languagesList.map((lang) => (
              <div
                key={lang.code}
                className="p-3 bg-heritage-cream/40 rounded-xl border border-heritage-sandLight text-center"
              >
                <span className="text-xs font-bold text-heritage-deepBrown block">{lang.nativeName}</span>
                <span className="text-[10px] text-heritage-mutedBrown">{lang.name}</span>
                <span className="text-[9px] text-green-700 font-semibold block mt-0.5">● Active</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
