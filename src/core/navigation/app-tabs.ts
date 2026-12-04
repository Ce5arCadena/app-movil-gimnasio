import type { TabBarItem } from '@/shared/ui';

// Pestañas de la barra, en orden. Para sumar una (Medidas, Perfil) basta una entrada aquí y su
// archivo en app/(app)/(tabs). `routeName` es el nombre del archivo de la ruta.
export type AppTab = TabBarItem & { routeName: string };

export const APP_TABS: AppTab[] = [
  { key: 'home', routeName: 'index', label: 'Inicio', icon: 'home' },
  { key: 'attendance', routeName: 'attendance', label: 'Asistencia', icon: 'calendar' },
];
