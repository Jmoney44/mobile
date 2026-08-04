import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, typography } from '../theme/theme';
import { useAppStore } from '../state/useAppStore';
import { Badge, confidenceTone } from '../components/Badge';
import { Button } from '../components/Button';
import { RatingScale } from '../components/RatingScale';
import { RootStackParamList } from '../navigation/types';
import { TaskType } from '../data/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Review'>;

const taskTypeLabels: Record<TaskType, string> = {
  direct_translation: 'Direct translation',
  proverb: 'Proverb',
  idiom: 'Idiom',
  greeting: 'Greeting',
  dialogue: 'Dialogue',
  domain_specific: 'Domain-specific',
};

export function ReviewScreen({ route, navigation }: Props) {
  const { sampleId } = route.params;
  const samples = useAppStore((s) => s.samples);
  const languages = useAppStore((s) => s.languages);
  const submitValidation = useAppStore((s) => s.submitValidation);
  const queueForLanguage = useAppStore((s) => s.queueForLanguage);

  const sample = samples.find((s) => s.id === sampleId)!;
  const language = languages.find((l) => l.id === sample.targetLanguageId);

  const [rating, setRating] = useState<number | null>(null);
  const [isCorrecting, setIsCorrecting] = useState(false);
  const [correctionText, setCorrectionText] = useState(sample.generatedText);
  const [comment, setComment] = useState('');

  const canSubmit = rating !== null && (!isCorrecting || correctionText.trim().length > 0);

  const advance = () => {
    const remaining = queueForLanguage(sample.targetLanguageId);
    if (remaining.length > 0) {
      navigation.replace('Review', { sampleId: remaining[0].id });
    } else {
      navigation.goBack();
    }
  };

  const handleApproveFlow = () => {
    if (rating === null) return;
    submitValidation({ sampleId: sample.id, rating, decision: 'approved', comment: comment || undefined });
    advance();
  };

  const handleCorrectSubmit = () => {
    if (rating === null || !correctionText.trim()) return;
    submitValidation({
      sampleId: sample.id,
      rating,
      decision: 'corrected',
      correctionText: correctionText.trim(),
      comment: comment || undefined,
    });
    advance();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.closeButton}>
          <Ionicons name="close" size={22} color={colors.text} />
        </Pressable>
        <Text style={typography.h3}>
          {language?.flagEmoji} {language?.name} · {sample.dialect}
        </Text>
        <View style={{ width: 22 }} />
      </View>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={styles.tagRow}>
            <Badge label={taskTypeLabels[sample.taskType]} tone="accent" />
            <Badge label={`${Math.round(sample.confidence * 100)}% model confidence`} tone={confidenceTone(sample.confidence)} />
          </View>

          {sample.context ? <Text style={styles.contextNote}>{sample.context}</Text> : null}

          <View style={styles.block}>
            <Text style={typography.label}>SOURCE (ENGLISH)</Text>
            <Text style={styles.sourceText}>{sample.sourceText}</Text>
          </View>

          <View style={styles.block}>
            <Text style={typography.label}>AI-GENERATED TRANSLATION</Text>
            <Text style={styles.generatedText}>{sample.generatedText}</Text>
          </View>

          {isCorrecting && (
            <View style={styles.block}>
              <Text style={typography.label}>YOUR CORRECTION</Text>
              <TextInput
                value={correctionText}
                onChangeText={setCorrectionText}
                style={styles.correctionInput}
                multiline
                placeholder="Write the correct translation..."
                placeholderTextColor={colors.textFaint}
              />
            </View>
          )}

          <View style={styles.block}>
            <Text style={typography.label}>RATE THIS TRANSLATION</Text>
            <View style={{ marginTop: spacing.sm }}>
              <RatingScale value={rating} onChange={setRating} />
            </View>
          </View>

          <View style={styles.block}>
            <Text style={typography.label}>COMMENT (OPTIONAL)</Text>
            <TextInput
              value={comment}
              onChangeText={setComment}
              style={styles.commentInput}
              placeholder="Notes for the data team..."
              placeholderTextColor={colors.textFaint}
              multiline
            />
          </View>
        </ScrollView>

        <View style={styles.footer}>
          {!isCorrecting ? (
            <View style={styles.footerRow}>
              <Button
                label="Needs correction"
                variant="secondary"
                onPress={() => setIsCorrecting(true)}
                style={{ flex: 1 }}
                icon={<Ionicons name="create-outline" size={16} color={colors.text} />}
              />
              <Button
                label="Approve"
                variant="success"
                onPress={handleApproveFlow}
                disabled={!canSubmit}
                style={{ flex: 1 }}
                icon={<Ionicons name="checkmark" size={18} color="#052414" />}
              />
            </View>
          ) : (
            <View style={styles.footerRow}>
              <Button
                label="Cancel"
                variant="secondary"
                onPress={() => setIsCorrecting(false)}
                style={{ flex: 1 }}
              />
              <Button
                label="Submit correction"
                variant="primary"
                onPress={handleCorrectSubmit}
                disabled={!canSubmit}
                style={{ flex: 1 }}
              />
            </View>
          )}
        </View>
      </KeyboardAvoidingView>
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
  },
  closeButton: {
    padding: spacing.xs,
  },
  scroll: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  tagRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: spacing.sm,
  },
  contextNote: {
    ...typography.bodyMuted,
    fontStyle: 'italic',
    marginBottom: spacing.md,
  },
  block: {
    marginBottom: spacing.lg,
  },
  sourceText: {
    ...typography.h3,
    marginTop: spacing.xs,
  },
  generatedText: {
    ...typography.body,
    marginTop: spacing.xs,
    backgroundColor: colors.card,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    lineHeight: 22,
  },
  correctionInput: {
    ...typography.body,
    marginTop: spacing.xs,
    backgroundColor: colors.card,
    borderColor: colors.primary,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  commentInput: {
    ...typography.body,
    marginTop: spacing.xs,
    backgroundColor: colors.card,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    minHeight: 60,
    textAlignVertical: 'top',
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.cardBorder,
  },
  footerRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
});
