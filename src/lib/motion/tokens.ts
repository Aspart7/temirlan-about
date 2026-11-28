/**
 * Single source of truth for motion durations, easings, and physics.
 * Animated properties strictly stay on compositor-friendly transform, opacity, and clip-path.
 */
export const MOTION_DURATIONS = {
  xs: 120,
  sm: 200,
  md: 360,
  lg: 600,
  scan: 900,
  sheenPeriod: 6000,
} as const;

export const MOTION_EASINGS = {
  outExpo: "cubic-bezier(0.16, 1, 0.3, 1)",
  inOut: "cubic-bezier(0.65, 0, 0.35, 1)",
} as const;

export const MOTION_SPRING = {
  stiffness: 260,
  damping: 26,
} as const;

export const MAX_CONCURRENT_ANIMATIONS = 3;
export const MAX_CANVAS_DPR = 1.5;
export const REDUCED_MOTION_STORAGE_KEY = "temirlan_reduce_motion";
