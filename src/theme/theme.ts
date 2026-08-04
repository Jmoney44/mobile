export const colors = {
  bg: '#0B0F14',
  bgElevated: '#121821',
  card: '#171F2A',
  cardBorder: '#232D3B',
  primary: '#E8A33D',
  primaryDark: '#B87A1F',
  accent: '#3DA5E8',
  success: '#3FBF7F',
  danger: '#E8593D',
  warning: '#E8C93D',
  text: '#F4F1EA',
  textMuted: '#9AA5B1',
  textFaint: '#5B6672',
  overlay: 'rgba(0,0,0,0.5)',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radius = {
  sm: 8,
  md: 14,
  lg: 20,
  pill: 999,
};

export const typography = {
  h1: { fontSize: 30, fontWeight: '700' as const, color: colors.text },
  h2: { fontSize: 22, fontWeight: '700' as const, color: colors.text },
  h3: { fontSize: 17, fontWeight: '600' as const, color: colors.text },
  body: { fontSize: 15, fontWeight: '400' as const, color: colors.text },
  bodyMuted: { fontSize: 14, fontWeight: '400' as const, color: colors.textMuted },
  caption: { fontSize: 12, fontWeight: '500' as const, color: colors.textFaint },
  label: { fontSize: 13, fontWeight: '600' as const, color: colors.textMuted, letterSpacing: 0.4 },
};
