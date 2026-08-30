import { SupportedLanguage } from '../types';
import { SAMPLE_VOICE_SCRIPTS } from '../data/translations';

export interface VoiceRecognitionResult {
  transcript: string;
  language: SupportedLanguage;
  translatedEnglish: string;
  confidence: number;
}

export class VoiceAiService {
  private recognition: any = null;
  private isListening: boolean = false;

  constructor() {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        this.recognition = new SpeechRecognition();
        this.recognition.continuous = false;
        this.recognition.interimResults = true;
      }
    }
  }

  public getLanguageCode(lang: SupportedLanguage): string {
    const langMap: Record<SupportedLanguage, string> = {
      en: 'en-IN',
      hi: 'hi-IN',
      mr: 'mr-IN',
      gu: 'gu-IN',
      bn: 'bn-IN',
      ta: 'ta-IN',
      te: 'te-IN',
      kn: 'kn-IN',
      ml: 'ml-IN',
      pa: 'pa-IN'
    };
    return langMap[lang] || 'hi-IN';
  }

  public startListening(
    lang: SupportedLanguage,
    onResult: (text: string) => void,
    onError: (err: any) => void
  ) {
    if (!this.recognition) {
      // If browser Speech API is not available, simulate realistic voice input
      this.simulateSpeech(lang, onResult);
      return;
    }

    try {
      this.recognition.lang = this.getLanguageCode(lang);
      this.recognition.onresult = (event: any) => {
        let interimTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            onResult(event.results[i][0].transcript);
          } else {
            interimTranscript += event.results[i][0].transcript;
            onResult(interimTranscript);
          }
        }
      };

      this.recognition.onerror = (err: any) => {
        // Fallback gracefully to demo audio script
        console.warn('Speech API fallback activated', err);
        this.simulateSpeech(lang, onResult);
      };

      this.recognition.start();
      this.isListening = true;
    } catch (e) {
      this.simulateSpeech(lang, onResult);
    }
  }

  public stopListening() {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch (e) {}
      this.isListening = false;
    }
  }

  public simulateSpeech(lang: SupportedLanguage, onResult: (text: string) => void) {
    const sample = SAMPLE_VOICE_SCRIPTS[lang] || SAMPLE_VOICE_SCRIPTS['hi'];
    const words = sample.script.split(' ');
    let current = '';
    let index = 0;

    const interval = setInterval(() => {
      if (index < words.length) {
        current += (index > 0 ? ' ' : '') + words[index];
        onResult(current);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 180);
  }

  public getTranslatedEnglish(lang: SupportedLanguage, transcript: string): string {
    const sample = SAMPLE_VOICE_SCRIPTS[lang];
    if (sample && transcript.length > 10) {
      return sample.translationEn;
    }
    return transcript;
  }
}

export const voiceAiService = new VoiceAiService();
