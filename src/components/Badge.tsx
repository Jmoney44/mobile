import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../theme/theme';

interface BadgeProps {
  label: string;
  tone?: 'neutral' | 'success' | 'warning' | 'danger' | 'accent';
}

const tones = {
  neutral: { bg: 'rgba(154,165,177,0.15)', text: colors.textMuted },
  success: { bg: 'rgba(63,191,127,0.15)', text: colors.success },
  warning: { bg: 'rgba(232,201,61,0.15)', text: colors.warning },
  danger: { bg: 'rgba(232,89,61,0.15)', text: colors.danger },
  accent: { bg: 'rgba(61,165,232,0.15)', text: colors.accent },
};

export function Badge({ label, tone = 'neutral' }: BadgeProps) {
  const t = tones[tone];
  return (
    <View style={[styles.base, { backgroundColor: t.bg }]}>
      <Text style={[styles.label, { color: t.text }]}>{label}</Text>
    </View>
  );
}

export function confidenceTone(confidence: number): BadgeProps['tone'] {
  if (confidence >= 0.8) return 'success';
  if (confidence >= 0.6) return 'warning';
  return 'danger';
}

const styles = StyleSheet.create({
  base: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.pill,
    alignSelf: 'flex-start',
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },
});
