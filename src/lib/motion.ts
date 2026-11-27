/**
 * Shared motion tokens.
 *
 * One easing family across the whole site is what makes motion feel designed
 * rather than assembled. `organic` is a long, soft decelerate — things arrive
 * and settle, like a leaf touching down.
 */

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_ORGANIC: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EASE_IN_OUT: [number, number, number, number] = [0.65, 0, 0.35, 1];

export const SPRING = {
  stiffness: 170,
  damping: 20,
  mass: 0.6,
} as const;

export const SPRING_SOFT = {
  stiffness: 90,
  damping: 22,
  mass: 0.8,
} as const;

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE },
  },
};
