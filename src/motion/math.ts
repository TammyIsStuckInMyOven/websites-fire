export function randomSource(seed: number) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return seed / 4294967296
  }
}
export const lerp = (a: number, b: number, f: number) => a + (b - a) * f
export const clamp = (value: number) => Math.min(1, Math.max(0, value))
export function smooth(value: number) {
  const u = clamp(value)
  return u * u * (3 - 2 * u)
}
export const step = (from: number, to: number, value: number) => smooth((value - from) / (to - from))
