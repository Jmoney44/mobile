import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, typography } from '../theme/theme';
import { useAppStore } from '../state/useAppStore';
import { Language } from '../data/types';
import { RootStackParamList } from '../navigation/types';

// Mounted under two different route names (initial "LanguageSelect" and the
// in-app "SwitchLanguage" modal), so it takes a route-agnostic nav prop.
interface Props {
  navigation: NativeStackNavigationProp<RootStackParamList>;
}

export function LanguageSelectScreen({ navigation }: Props) {
  const languages = useAppStore((s) => s.languages);
  const validator = useAppStore((s) => s.validator);
  const selectLanguage = useAppStore((s) => s.selectLanguage);

  const myLanguages = languages.filter((l) => validator?.languageIds.includes(l.id));
  const otherLanguages = languages.filter((l) => !validator?.languageIds.includes(l.id));

  const onPick = (language: Language) => {
    if (language.status !== 'active') return;
    selectLanguage(language.id);
    // Initial selection: RootNavigator swaps to the MainTabs screen set
    // declaratively once selectedLanguageId is set. Re-selection from the
    // in-app "Switch" modal: dismiss back to the already-mounted MainTabs.
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  const renderCard = (language: Language, locked: boolean) => (
    <Pressable
      key={language.id}
      onPress={() => onPick(language)}
      disabled={locked}
      style={({ pressed }) => [styles.card, { opacity: locked ? 0.5 : pressed ? 0.9 : 1 }]}
    >
      <LinearGradient
        colors={language.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.cardGradient}
      >
        <Text style={styles.cardEmoji}>{language.flagEmoji}</Text>
      </LinearGradient>
      <View style={styles.cardBody}>
        <Text style={styles.cardTitle}>{language.name}</Text>
        <Text style={styles.cardSubtitle}>{language.dialects.join(' · ')}</Text>
      </View>
      <View style={styles.cardRight}>
        {locked ? (
          <Ionicons name="lock-closed" size={16} color={colors.textFaint} />
        ) : (
          <>
            <Text style={styles.queueCount}>{language.queueCount}</Text>
            <Text style={styles.queueLabel}>in queue</Text>
          </>
        )}
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <Text style={typography.h2}>Choose a language</Text>
        <Text style={typography.bodyMuted}>
          Welcome back, {validator?.name.split(' ')[0]}. Pick where to focus today.
        </Text>
      </View>

      <FlatList
        data={[{ header: 'Your languages', items: myLanguages }, { header: 'Other languages', items: otherLanguages }]}
        keyExtractor={(item) => item.header}
        contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.xl }}
        renderItem={({ item }) =>
          item.items.length ? (
            <View style={{ marginBottom: spacing.lg }}>
              <Text style={styles.sectionHeader}>{item.header}</Text>
              {item.items.map((l) => renderCard(l, item.header === 'Other languages'))}
            </View>
          ) : null
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    gap: 4,
  },
  sectionHeader: {
    ...typography.label,
    marginBottom: spacing.sm,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: spacing.sm,
    marginBottom: spacing.sm,
  },
  cardGradient: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardEmoji: {
    fontSize: 24,
  },
  cardBody: {
    flex: 1,
    marginLeft: spacing.md,
  },
  cardTitle: {
    ...typography.h3,
  },
  cardSubtitle: {
    ...typography.bodyMuted,
    marginTop: 2,
    fontSize: 12,
  },
  cardRight: {
    alignItems: 'flex-end',
    paddingRight: spacing.xs,
  },
  queueCount: {
    ...typography.h3,
    color: colors.primary,
  },
  queueLabel: {
    ...typography.caption,
  },
});
