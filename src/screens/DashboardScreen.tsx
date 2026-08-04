import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, typography } from '../theme/theme';
import { useAppStore } from '../state/useAppStore';
import { languageStats, weeklyGrowth, badges } from '../data/stats';
import { Button } from '../components/Button';

const DAY_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export function DashboardScreen() {
  const validator = useAppStore((s) => s.validator);
  const records = useAppStore((s) => s.records);
  const languages = useAppStore((s) => s.languages);
  const logout = useAppStore((s) => s.logout);

  const session = useMemo(() => {
    const approved = records.filter((r) => r.decision === 'approved').length;
    const corrected = records.filter((r) => r.decision === 'corrected').length;
    const avgRating = records.length
      ? records.reduce((sum, r) => sum + r.rating, 0) / records.length
      : 0;
    return { approved, corrected, total: records.length, avgRating };
  }, [records]);

  const maxGrowth = Math.max(...weeklyGrowth);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.profileRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{validator?.avatarInitials}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={typography.h3}>{validator?.name}</Text>
            <Text style={typography.bodyMuted}>{validator?.rank}</Text>
          </View>
          <View style={styles.streak}>
            <Ionicons name="flame" size={16} color={colors.primary} />
            <Text style={styles.streakText}>{validator?.streakDays}d</Text>
          </View>
        </View>

        <View style={styles.statGrid}>
          <StatCard label="All-time reviewed" value={String(validator?.totalValidated ?? 0)} />
          <StatCard label="Trust score" value={`${Math.round((validator?.trustScore ?? 0) * 100)}%`} />
          <StatCard label="This session" value={String(session.total)} />
          <StatCard
            label="Avg. rating given"
            value={session.total ? session.avgRating.toFixed(1) : '—'}
          />
        </View>

        <SectionTitle title="This session" />
        <View style={styles.sessionRow}>
          <View style={[styles.sessionPill, { borderColor: colors.success }]}>
            <Text style={[styles.sessionPillValue, { color: colors.success }]}>{session.approved}</Text>
            <Text style={styles.sessionPillLabel}>Approved</Text>
          </View>
          <View style={[styles.sessionPill, { borderColor: colors.primary }]}>
            <Text style={[styles.sessionPillValue, { color: colors.primary }]}>{session.corrected}</Text>
            <Text style={styles.sessionPillLabel}>Corrected</Text>
          </View>
        </View>

        <SectionTitle title="Weekly activity" />
        <View style={styles.chartCard}>
          <View style={styles.chartRow}>
            {weeklyGrowth.map((v, i) => (
              <View key={i} style={styles.chartBarWrap}>
                <View
                  style={[
                    styles.chartBar,
                    { height: 8 + (v / maxGrowth) * 60, backgroundColor: i === weeklyGrowth.length - 1 ? colors.primary : colors.cardBorder },
                  ]}
                />
                <Text style={styles.chartLabel}>{DAY_LABELS[i]}</Text>
              </View>
            ))}
          </View>
        </View>

        <SectionTitle title="Languages" />
        <View style={styles.chartCard}>
          {languageStats.map((stat) => {
            const language = languages.find((l) => l.id === stat.languageId);
            return (
              <View key={stat.languageId} style={styles.langRow}>
                <Text style={styles.langEmoji}>{language?.flagEmoji}</Text>
                <View style={{ flex: 1 }}>
                  <View style={styles.langHeaderRow}>
                    <Text style={styles.langName}>{language?.name}</Text>
                    <Text style={styles.langCount}>{stat.validated} reviewed</Text>
                  </View>
                  <View style={styles.progressTrack}>
                    <View
                      style={[
                        styles.progressFill,
                        { width: `${Math.round(stat.approvalRate * 100)}%` },
                      ]}
                    />
                  </View>
                </View>
              </View>
            );
          })}
        </View>

        <SectionTitle title="Badges" />
        <View style={styles.badgeRow}>
          {badges.map((b) => (
            <View key={b.id} style={[styles.badge, { opacity: b.earned ? 1 : 0.35 }]}>
              <Ionicons name={b.icon} size={22} color={colors.primary} />
              <Text style={styles.badgeLabel}>{b.label}</Text>
            </View>
          ))}
        </View>

        <Button
          label="Log out"
          variant="outline"
          onPress={logout}
          style={{ marginTop: spacing.xl }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.statCard}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function SectionTitle({ title }: { title: string }) {
  return <Text style={[typography.label, { marginTop: spacing.lg, marginBottom: spacing.sm }]}>{title.toUpperCase()}</Text>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  scroll: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontWeight: '700',
    color: '#1A1206',
    fontSize: 18,
  },
  streak: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.card,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  streakText: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 12,
  },
  statGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  statCard: {
    flexBasis: '47%',
    flexGrow: 1,
    backgroundColor: colors.card,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  statValue: {
    ...typography.h2,
  },
  statLabel: {
    ...typography.bodyMuted,
    fontSize: 12,
    marginTop: 2,
  },
  sessionRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  sessionPill: {
    flex: 1,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
    backgroundColor: colors.card,
  },
  sessionPillValue: {
    fontSize: 22,
    fontWeight: '800',
  },
  sessionPillLabel: {
    ...typography.caption,
    marginTop: 2,
  },
  chartCard: {
    backgroundColor: colors.card,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  chartRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 90,
  },
  chartBarWrap: {
    alignItems: 'center',
    gap: 6,
  },
  chartBar: {
    width: 14,
    borderRadius: 4,
  },
  chartLabel: {
    ...typography.caption,
  },
  langRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  langEmoji: {
    fontSize: 20,
  },
  langHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  langName: {
    ...typography.body,
    fontWeight: '600',
  },
  langCount: {
    ...typography.caption,
  },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.bgElevated,
    overflow: 'hidden',
  },
  progressFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.accent,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  badge: {
    width: '23%',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.card,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
  },
  badgeLabel: {
    ...typography.caption,
    textAlign: 'center',
  },
});
