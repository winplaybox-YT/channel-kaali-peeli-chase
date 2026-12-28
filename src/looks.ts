/** Look rotation, copied from Winplaybox/Remotion channels/looks.ts. Posts before LOOKS_FROM keep no look. */
export const LOOK = {
  from: "2026-11-22",
  signature: "taxi-pop",
  rotation: ["taxi-pop", "mumbai-night", "taxi-pop", "mumbai-monsoon", "taxi-pop", "crt-arcade", "mumbai-night"],
} as const;

/** The look for post n on `date`. */
export function lookFor(n: number, date: string): string | undefined {
  if (date < LOOK.from || n < 1) return undefined;
  return LOOK.rotation[(n - 1) % LOOK.rotation.length];
}
