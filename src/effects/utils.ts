export function clamp(value: number | undefined, fallback: number): number {
  const normalized = Number.isFinite(value) ? value as number : fallback;
  return Math.min(100, Math.max(0, normalized));
}
