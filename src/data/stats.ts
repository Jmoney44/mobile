export interface LanguageStat {
  languageId: string;
  validated: number;
  approvalRate: number;
}

export const languageStats: LanguageStat[] = [
  { languageId: 'itsekiri', validated: 214, approvalRate: 0.71 },
  { languageId: 'bini', validated: 189, approvalRate: 0.64 },
  { languageId: 'urhobo', validated: 79, approvalRate: 0.8 },
];

export const weeklyGrowth = [12, 18, 9, 24, 31, 15, 22];

export const badges = [
  { id: 'b1', label: 'First 100', icon: 'ribbon' as const, earned: true },
  { id: 'b2', label: '7-Day Streak', icon: 'flame' as const, earned: true },
  { id: 'b3', label: 'Proverb Pro', icon: 'book' as const, earned: true },
  { id: 'b4', label: '1000 Club', icon: 'trophy' as const, earned: false },
];
