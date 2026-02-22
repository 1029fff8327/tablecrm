export function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

export function roundToStep(n: number, step: number) {
  return Math.round(n / step) * step;
}

export function isNumeric(v: string) {
  return v.trim() !== "" && !Number.isNaN(Number(v));
}