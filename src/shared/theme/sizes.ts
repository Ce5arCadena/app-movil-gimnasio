// Medidas base de componentes (en puntos, para un ancho de 390). Se escalan con useScaledSize.
export const sizes = {
  buttonHeight: 56,
  // Botón pequeño: no baja del área táctil mínima.
  buttonSmallHeight: 44,
  fieldMinHeight: 52,
  // Campo de varias líneas (notas): unas tres líneas visibles.
  multilineFieldMinHeight: 112,
  iconSm: 16,
  iconMd: 18,
  iconLg: 20,
  iconXl: 22,
  icon: 24,
  avatarSm: 36,
  avatarMd: 48,
  avatarLg: 112,
  // Filas de lista (datos y acciones del perfil): recuadro, su ícono, aire hasta el texto y alto mínimo.
  rowTile: 32,
  rowTileIcon: 17,
  rowGap: 12,
  detailRowMinHeight: 52,
  actionRowMinHeight: 56,
  tabBarHeight: 66,
  // Separación entre la barra de pestañas y el borde inferior seguro.
  tabBarGap: 18,
  fabWidth: 66,
  fabHeight: 74,
  // Botón flotante extendido (ícono + texto): se compacta a un cuadrado de extendedFabHeight.
  extendedFabHeight: 58,
  extendedFabWidth: 196,
  // Selector de dos a cuatro opciones con indicador deslizante.
  segmentedHeight: 44,
} as const;

// Aire entre elementos flotantes (barra y botón de asistencia) y el contenido.
const FLOATING_MARGIN = 16;

// Espacio que las pantallas reservan abajo para que la barra no tape el último elemento.
// El botón flotante nace en TAB_CLEARANCE (sobre la barra). Son medidas base: la pantalla las escala igual que la barra y suma el área segura.
export const TAB_CLEARANCE = sizes.tabBarGap + sizes.tabBarHeight + FLOATING_MARGIN;
export const FAB_CLEARANCE = TAB_CLEARANCE + sizes.fabHeight + FLOATING_MARGIN;
