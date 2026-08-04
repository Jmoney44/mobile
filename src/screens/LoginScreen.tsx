import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../components/Button';
import { colors, radius, spacing, typography } from '../theme/theme';
import { useAppStore } from '../state/useAppStore';

export function LoginScreen() {
  const login = useAppStore((s) => s.login);
  const [email, setEmail] = useState('efe.okonta@example.com');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      login();
    }, 500);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <View style={styles.hero}>
          <LinearGradient
            colors={[colors.primary, colors.primaryDark]}
            style={styles.logoMark}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Ionicons name="language" size={30} color="#1A1206" />
          </LinearGradient>
          <Text style={styles.title}>Dala Translate</Text>
          <Text style={styles.subtitle}>Validator</Text>
          <Text style={styles.tagline}>
            Review AI-generated translations. Protect the language. Every correction becomes gold data.
          </Text>
        </View>

        <View style={styles.form}>
          <Text style={typography.label}>EMAIL</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            placeholder="you@example.com"
            placeholderTextColor={colors.textFaint}
            autoCapitalize="none"
            keyboardType="email-address"
          />
          <Text style={[typography.label, { marginTop: spacing.md }]}>PASSWORD</Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            style={styles.input}
            placeholder="••••••••"
            placeholderTextColor={colors.textFaint}
            secureTextEntry
          />

          <Button
            label="Sign In"
            onPress={handleLogin}
            loading={loading}
            style={{ marginTop: spacing.xl }}
          />
          <Button
            label="Continue with Google"
            onPress={handleLogin}
            variant="secondary"
            style={{ marginTop: spacing.sm }}
            icon={<Ionicons name="logo-google" size={16} color={colors.text} />}
          />
        </View>

        <Text style={styles.footer}>
          Verified linguists only · Applications reviewed by the Dala team
        </Text>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingHorizontal: spacing.lg,
    justifyContent: 'space-between',
  },
  hero: {
    alignItems: 'center',
    marginTop: spacing.xxl,
  },
  logoMark: {
    width: 64,
    height: 64,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  title: {
    ...typography.h1,
  },
  subtitle: {
    ...typography.bodyMuted,
    marginTop: 2,
    textTransform: 'uppercase',
    letterSpacing: 2,
    fontSize: 12,
  },
  tagline: {
    ...typography.bodyMuted,
    textAlign: 'center',
    marginTop: spacing.lg,
    lineHeight: 21,
    paddingHorizontal: spacing.md,
  },
  form: {
    marginTop: spacing.xl,
  },
  input: {
    backgroundColor: colors.card,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
    color: colors.text,
    marginTop: spacing.xs,
    fontSize: 15,
  },
  footer: {
    ...typography.caption,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
});
