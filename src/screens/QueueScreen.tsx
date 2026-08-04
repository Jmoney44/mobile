import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import React, { useMemo } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, typography } from '../theme/theme';
import { useAppStore } from '../state/useAppStore';
import { Badge, confidenceTone } from '../components/Badge';
import { Button } from '../components/Button';
import { SyntheticSample, TaskType } from '../data/types';
import { RootStackParamList, MainTabParamList } from '../navigation/types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Queue'>,
  NativeStackScreenProps<RootStackParamList>
>;

const taskTypeLabels: Record<TaskType, string> = {
  direct_translation: 'Direct translation',
  proverb: 'Proverb',
  idiom: 'Idiom',
  greeting: 'Greeting',
  dialogue: 'Dialogue',
  domain_specific: 'Domain-specific',
};

export function QueueScreen({ navigation }: Props) {
  const languages = useAppStore((s) => s.languages);
  const selectedLanguageId = useAppStore((s) => s.selectedLanguageId);
  const queueForLanguage = useAppStore((s) => s.queueForLanguage);
  const records = useAppStore((s) => s.records);

  const language = languages.find((l) => l.id === selectedLanguageId);
  const queue = useMemo(
    () => (selectedLanguageId ? queueForLanguage(selectedLanguageId) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selectedLanguageId, records.length]
  );

  const openReview = (sample: SyntheticSample) => {
    navigation.navigate('Review', { sampleId: sample.id });
  };

  const switchLanguage = () => {
    navigation.getParent<any>()?.navigate('SwitchLanguage');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <View>
          <Text style={typography.bodyMuted}>Validation queue</Text>
          <Text style={typography.h2}>
            {language?.flagEmoji} {language?.name}
          </Text>
        </View>
        <Pressable onPress={switchLanguage} style={styles.switchButton}>
          <Ionicons name="swap-horizontal" size={16} color={colors.text} />
          <Text style={styles.switchLabel}>Switch</Text>
        </Pressable>
      </View>

      {queue.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="checkmark-done-circle" size={56} color={colors.success} />
          <Text style={[typography.h3, { marginTop: spacing.md }]}>Queue clear</Text>
          <Text style={[typography.bodyMuted, { textAlign: 'center', marginTop: spacing.xs }]}>
            You've reviewed everything available for {language?.name} right now. New items appear as
            the model generates more candidates.
          </Text>
        </View>
      ) : (
        <>
          <View style={styles.ctaWrap}>
            <Button label={`Review next (${queue.length} waiting)`} onPress={() => openReview(queue[0])} />
          </View>
          <FlatList
            data={queue}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.xl }}
            renderItem={({ item }) => (
              <Pressable style={styles.item} onPress={() => openReview(item)}>
                <View style={{ flex: 1 }}>
                  <View style={styles.tagRow}>
                    <Badge label={taskTypeLabels[item.taskType]} tone="accent" />
                    <Badge label={item.dialect} />
                    <Badge
                      label={`${Math.round(item.confidence * 100)}% confidence`}
                      tone={confidenceTone(item.confidence)}
                    />
                  </View>
                  <Text style={styles.itemSource} numberOfLines={2}>
                    {item.sourceText}
                  </Text>
                  <Text style={styles.itemGenerated} numberOfLines={1}>
                    {item.generatedText}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.textFaint} />
              </Pressable>
            )}
          />
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
  switchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.card,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    paddingHorizontal: spacing.sm,
    paddingVertical: 8,
    borderRadius: radius.pill,
  },
  switchLabel: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '600',
  },
  ctaWrap: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    gap: spacing.sm,
  },
  tagRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: spacing.xs,
    flexWrap: 'wrap',
  },
  itemSource: {
    ...typography.body,
    fontWeight: '600',
  },
  itemGenerated: {
    ...typography.bodyMuted,
    marginTop: 2,
    fontStyle: 'italic',
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
});
