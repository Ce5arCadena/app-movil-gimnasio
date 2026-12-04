export const duration = {
  instant: 120,
  fast: 180,
  base: 280,
  slow: 420,
  chart: 900,
  // Retraso entre elementos que entran en cascada.
  stagger: 60,
} as const;

export type DurationName = keyof typeof duration;

type Bezier = readonly [number, number, number, number];

export const easing: Record<'standard' | 'emphasized' | 'exit', Bezier> = {
  standard: [0.2, 0.8, 0.2, 1],
  emphasized: [0.2, 0.9, 0.25, 1],
  exit: [0.4, 0, 1, 1],
};

export const spring = {
  tab: { damping: 16, stiffness: 220, mass: 0.9 },
  press: { damping: 20, stiffness: 400 },
  pop: { damping: 12, stiffness: 260 },
} as const;

// Más allá de este número de elementos la cascada se vuelve lenta.
export const MAX_STAGGER_ITEMS = 8;
