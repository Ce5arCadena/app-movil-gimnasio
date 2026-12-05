import type { ComponentProps } from 'react';
import type { Tabs } from 'expo-router';

import { TabBar } from '@/shared/ui';

import { APP_TABS } from './app-tabs';

type TabBarRenderer = NonNullable<ComponentProps<typeof Tabs>['tabBar']>;
type AppTabBarProps = Parameters<TabBarRenderer>[0];

// Une la navegación con el dibujo de la barra: qué pestaña está activa y qué pasa al tocar una.
export function AppTabBar({ state, emitter, navigateToTab }: AppTabBarProps) {
  const activeRouteName = state.routes[state.index]?.name;
  const activeIndex = APP_TABS.findIndex((tab) => tab.routeName === activeRouteName);

  function handleSelect(index: number) {
    const tab = APP_TABS[index];
    const route = state.routes.find((candidate) => candidate.name === tab?.routeName);
    if (route === undefined) {
      return;
    }
    // También al tocar la pestaña activa: Expo Router puede reaccionar (por ejemplo, volver arriba).
    const event = emitter.emit({
      type: 'tabPress',
      target: route.key,
      canPreventDefault: true,
    });
    if (!event.defaultPrevented && index !== activeIndex) {
      navigateToTab(route.key);
    }
  }

  return <TabBar items={APP_TABS} activeIndex={activeIndex} onSelect={handleSelect} />;
}
