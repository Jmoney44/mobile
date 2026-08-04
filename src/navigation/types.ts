import { NavigatorScreenParams } from '@react-navigation/native';

export type MainTabParamList = {
  Queue: undefined;
  Dashboard: undefined;
};

export type RootStackParamList = {
  Login: undefined;
  LanguageSelect: undefined;
  MainTabs: NavigatorScreenParams<MainTabParamList>;
  SwitchLanguage: undefined;
  Review: { sampleId: string };
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
