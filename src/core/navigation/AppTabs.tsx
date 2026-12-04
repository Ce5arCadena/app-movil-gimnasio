import { Tabs } from 'expo-router';

import { useThemeColor } from '@/shared/theme';

import { AppTabBar } from './AppTabBar';
import { APP_TABS } from './app-tabs';

// Layout de las pantallas con barra inferior.
export function AppTabs() {
  const backgroundColor = useThemeColor('bg');

  return (
    <Tabs
      tabBar={(props) => <AppTabBar {...props} />}
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor } }}
    >
      {APP_TABS.map((tab) => (
        <Tabs.Screen key={tab.key} name={tab.routeName} options={{ title: tab.label }} />
      ))}
    </Tabs>
  );
}
