export function toOptionalNumber(v: string): number | undefined {
  const s = String(v ?? "").trim();
  if (!s) return undefined;
  const n = Number(s);
  return Number.isFinite(n) ? n : undefined;
}

export function clampNumber(n: number, min: number, max?: number) {
  let x = n;
  if (x < min) x = min;
  if (typeof max === "number" && x > max) x = max;
  return x;
}