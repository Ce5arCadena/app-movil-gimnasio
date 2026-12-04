// Medidas base de componentes (en puntos, para un ancho de 390). Se escalan con useScaledSize.
export const sizes = {
  buttonHeight: 56,
  // Botón pequeño: no baja del área táctil mínima.
  buttonSmallHeight: 44,
  fieldMinHeight: 52,
  iconSm: 16,
  iconMd: 18,
  iconLg: 20,
  iconXl: 22,
  icon: 24,
  avatarSm: 36,
  avatarMd: 48,
  avatarLg: 112,
  tabBarHeight: 66,
  // Separación entre la barra de pestañas y el borde inferior seguro.
  tabBarGap: 18,
  fabWidth: 66,
  fabHeight: 74,
} as const;

// Aire entre elementos flotantes (barra y botón de asistencia) y el contenido.
const FLOATING_MARGIN = 16;

// Espacio que las pantallas reservan abajo para que la barra no tape el último elemento.
// El botón flotante nace en TAB_CLEARANCE (sobre la barra). Son medidas base: la pantalla las escala igual que la barra y suma el área segura.
export const TAB_CLEARANCE = sizes.tabBarGap + sizes.tabBarHeight + FLOATING_MARGIN;
export const FAB_CLEARANCE = TAB_CLEARANCE + sizes.fabHeight + FLOATING_MARGIN;
