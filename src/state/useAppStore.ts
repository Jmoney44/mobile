import { create } from 'zustand';
import { languages as seedLanguages } from '../data/languages';
import { samples as seedSamples } from '../data/samples';
import { mockValidator } from '../data/validator';
import { Language, SyntheticSample, ValidationDecision, ValidationRecord, Validator } from '../data/types';

interface AppState {
  isAuthenticated: boolean;
  validator: Validator | null;
  languages: Language[];
  selectedLanguageId: string | null;
  samples: SyntheticSample[];
  records: ValidationRecord[];

  login: () => void;
  logout: () => void;
  selectLanguage: (languageId: string) => void;
  clearLanguage: () => void;
  queueForLanguage: (languageId: string) => SyntheticSample[];
  submitValidation: (input: {
    sampleId: string;
    rating: number;
    decision: ValidationDecision;
    correctionText?: string;
    comment?: string;
  }) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  isAuthenticated: false,
  validator: null,
  languages: seedLanguages,
  selectedLanguageId: null,
  samples: seedSamples,
  records: [],

  login: () => set({ isAuthenticated: true, validator: mockValidator }),
  logout: () => set({ isAuthenticated: false, validator: null, selectedLanguageId: null, records: [] }),

  selectLanguage: (languageId) => set({ selectedLanguageId: languageId }),
  clearLanguage: () => set({ selectedLanguageId: null }),

  queueForLanguage: (languageId) => {
    const { samples, records } = get();
    const reviewedIds = new Set(records.map((r) => r.sampleId));
    return samples.filter((s) => s.targetLanguageId === languageId && !reviewedIds.has(s.id));
  },

  submitValidation: ({ sampleId, rating, decision, correctionText, comment }) => {
    const record: ValidationRecord = {
      id: `r_${Date.now()}_${sampleId}`,
      sampleId,
      rating,
      decision,
      correctionText,
      comment,
      timestamp: new Date().toISOString(),
    };
    set((state) => ({
      records: [...state.records, record],
      validator: state.validator
        ? { ...state.validator, totalValidated: state.validator.totalValidated + 1 }
        : state.validator,
    }));
  },
}));
