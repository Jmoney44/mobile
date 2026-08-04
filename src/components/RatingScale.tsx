import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../theme/theme';

interface RatingScaleProps {
  value: number | null;
  onChange: (value: number) => void;
}

const SCORES = Array.from({ length: 10 }, (_, i) => i + 1);

function colorForScore(score: number) {
  if (score >= 8) return colors.success;
  if (score >= 5) return colors.warning;
  return colors.danger;
}

export function RatingScale({ value, onChange }: RatingScaleProps) {
  return (
    <View>
      <View style={styles.row}>
        {SCORES.map((score) => {
          const active = value === score;
          const c = colorForScore(score);
          return (
            <Pressable
              key={score}
              onPress={() => onChange(score)}
              style={[
                styles.chip,
                {
                  backgroundColor: active ? c : colors.card,
                  borderColor: active ? c : colors.cardBorder,
                },
              ]}
            >
              <Text style={[styles.chipText, { color: active ? '#0B0F14' : colors.textMuted }]}>{score}</Text>
            </Pressable>
          );
        })}
      </View>
      <View style={styles.captionRow}>
        <Text style={styles.caption}>Poor</Text>
        <Text style={styles.caption}>Perfect</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  chip: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipText: {
    fontSize: 13,
    fontWeight: '700',
  },
  captionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.xs,
  },
  caption: {
    fontSize: 11,
    color: colors.textFaint,
  },
});
