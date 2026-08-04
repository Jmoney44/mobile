import { Language } from './types';

export const languages: Language[] = [
  {
    id: 'itsekiri',
    name: 'Itsekiri',
    code: 'ITS',
    dialects: ['Standard', 'Warri', 'Ugbomro'],
    status: 'active',
    flagEmoji: '🌊',
    gradient: ['#E8A33D', '#B8631F'],
    queueCount: 18,
  },
  {
    id: 'bini',
    name: 'Bini (Edo)',
    code: 'BIN',
    dialects: ['Standard', 'Benin City'],
    status: 'active',
    flagEmoji: '🛡️',
    gradient: ['#3DA5E8', '#1F5FB8'],
    queueCount: 27,
  },
  {
    id: 'urhobo',
    name: 'Urhobo',
    code: 'URH',
    dialects: ['Standard', 'Agbarho', 'Okpe'],
    status: 'active',
    flagEmoji: '🌴',
    gradient: ['#3FBF7F', '#1F8F5A'],
    queueCount: 12,
  },
  {
    id: 'ibibio',
    name: 'Ibibio',
    code: 'IBB',
    dialects: ['Standard'],
    status: 'onboarding',
    flagEmoji: '🌾',
    gradient: ['#9A6FE8', '#5F3FB8'],
    queueCount: 0,
  },
];
