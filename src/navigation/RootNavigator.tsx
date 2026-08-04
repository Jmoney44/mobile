import { NavigationContainer, DarkTheme, Theme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { LoginScreen } from '../screens/LoginScreen';
import { LanguageSelectScreen } from '../screens/LanguageSelectScreen';
import { ReviewScreen } from '../screens/ReviewScreen';
import { MainTabs } from './MainTabs';
import { useAppStore } from '../state/useAppStore';
import { colors } from '../theme/theme';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const navTheme: Theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.bg,
    card: colors.bgElevated,
    border: colors.cardBorder,
    primary: colors.primary,
    text: colors.text,
  },
};

export function RootNavigator() {
  const isAuthenticated = useAppStore((s) => s.isAuthenticated);
  const selectedLanguageId = useAppStore((s) => s.selectedLanguageId);

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isAuthenticated ? (
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : !selectedLanguageId ? (
          <Stack.Screen name="LanguageSelect" component={LanguageSelectScreen} />
        ) : (
          <>
            <Stack.Screen name="MainTabs" component={MainTabs} />
            <Stack.Screen
              name="SwitchLanguage"
              component={LanguageSelectScreen}
              options={{ presentation: 'modal' }}
            />
            <Stack.Screen
              name="Review"
              component={ReviewScreen}
              options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
