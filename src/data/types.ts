export type LanguageStatus = 'active' | 'onboarding';

export interface Language {
  id: string;
  name: string;
  code: string;
  dialects: string[];
  status: LanguageStatus;
  flagEmoji: string;
  gradient: [string, string];
  queueCount: number;
}

export type TaskType =
  | 'direct_translation'
  | 'proverb'
  | 'idiom'
  | 'greeting'
  | 'dialogue'
  | 'domain_specific';

export interface SyntheticSample {
  id: string;
  sourceText: string;
  sourceLanguage: string;
  generatedText: string;
  targetLanguageId: string;
  dialect: string;
  taskType: TaskType;
  context?: string;
  modelVersion: string;
  confidence: number;
}

export type ValidationDecision = 'approved' | 'corrected';

export interface ValidationRecord {
  id: string;
  sampleId: string;
  rating: number;
  decision: ValidationDecision;
  correctionText?: string;
  comment?: string;
  timestamp: string;
}

export interface Validator {
  id: string;
  name: string;
  email: string;
  languageIds: string[];
  trustScore: number;
  rank: string;
  streakDays: number;
  totalValidated: number;
  avatarInitials: string;
}
