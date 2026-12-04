// Cargando, error y vacío se usan a pantalla completa o dentro de una tarjeta o de un scroll.
// Lado base del recuadro del ícono en los estados de error y vacío.
export const STATE_TILE_SIZE = 56;

export type StateLayout = 'screen' | 'inline';

export const stateLayoutClass: Record<StateLayout, string> = {
  screen: 'flex-1 items-center justify-center gap-sm p-lg',
  inline: 'items-center gap-sm py-md',
};
