import { sample, type Sample, type Tile } from "./art"
import { randomSource } from "./math"
const { PI, sin, cos, min, max, hypot } = Math,
  TAU = 2 * PI
export const period = 33
export function createParticles(wings: Tile[], boat: Tile) {
  const count = 5200
  const particles: ReturnType<typeof makeParticle>[] = []
  const flock: ReturnType<typeof makeFlier>[] = []

  // Keep the original wing sampling and choreography independent of the finale.
  const sampleRandom = randomSource(204401713)
  const fore = sample(wings[0], 1460, sampleRandom),
    hind = sample(wings[1], 990, sampleRandom),
    torso = sample(wings[2], 300, sampleRandom)
  const landing = sample(boat, 4220, sampleRandom)
  for (let i = 0; i < 980; i++) {
    const v = sampleRandom(),
      y = 55 + v * v * 45,
      x = (sampleRandom() * 2 - 1) * (22 + 108 * (1 - v))
    landing.push({ x, y, c: sampleRandom() < 0.72 ? 2 : 3, v: 1 - v })
  }
  if (landing.length !== count || fore.length + hind.length !== 2450 || torso.length !== 300)
    throw Error("Incomplete samples")
  function shuffle(list: number[]) {
    for (let i = list.length - 1; i > 0; i--) {
      const j = (rng() * (i + 1)) | 0
      ;[list[i], list[j]] = [list[j], list[i]]
    }
    return list
  }
  const rng = randomSource(235434983),
    rand = () => rng() * 2 - 1
  const permutation = shuffle(Array.from({ length: count }, (_, i) => i))
  const landingOrder = shuffle(Array.from({ length: count }, (_, i) => i))
  function makeFlier(j: number) {
    const band = j % 2 === 0 ? 1 : -1
    return {
      j,
      band,
      track: Array.from({ length: 6 }, () => ({ x: 0, y: 0 })),
      speed: 1.35 + rng() * 1.2,
      phi: TAU * rng(),
      turn: rng(),
      xx: rand(),
      yy: rand(),
      leave: 15.12 + (j === 12 ? 1.62 : (j % 6) * 0.26 + (j > 5 ? 0.11 : 0)),
      arrive: 21.15 + (j === 12 ? 2.06 : (j % 6) * 0.39) + rng() * 0.4,
      size: 0.67 + rng() * 0.56,
      x: 0,
      y: 0,
      z: 0,
      angle: 0,
      fold: 0,
    }
  }
  for (let j = 0; j < 13; j++) flock.push(makeFlier(j))
  function makeParticle(i: number, s: number, part: number, dot: Sample) {
    const index = permutation[i],
      li = landingOrder[i],
      l = landing[li]
    const { x, y, v, c } = dot
    const z = index / count,
      rung = index % 5 === 0,
      level = Math.floor(z * 35)
    const start = Math.ceil((level * count) / (5 * 35)),
      end = Math.ceil(((level + 1) * count) / (5 * 35))
    const strand = rung ? (2 * (index / 5 - start + 0.5)) / (end - start) - 1 : index % 2 ? 1 : -1
    const q = rung ? (level + 0.5) / 35 : z
    const scatter = rung ? 0.004 : rng() < 0.15 ? 0.105 : 0.026
    const group =
      part === 2
        ? 12
        : (s < 0 ? 0 : 6) + (part === 0 ? min(3, max(0, Math.floor((160 - x) / 36))) : y > 45 ? 4 : 5)
    const h = fore[(index * 7) % fore.length],
      k = hind[(index * 17) % hind.length],
      m = i % 3 ? k : h
    const radius = hypot(x, y) / 190
    const release = flock[group].leave + 0.38 * rng()
    return {
      baseX: 0,
      baseY: 0,
      rad: 0,
      s,
      part,
      x,
      y,
      v,
      c,
      z: q,
      rung,
      strand,
      ax: rand() * scatter,
      ay: rand() * scatter,
      fog: scatter > 0.06,
      phase: TAU * (1.704 * q + 0.136 * q * q) - 0.08,
      off: rand(),
      wind: rand(),
      jitter: rng(),
      wave: sin(q * TAU * 2.32),
      depart: 1.29 + q * 3.84 + rand() * 0.21,
      duration: 2.22 + rng() * 0.47,
      bloom: 7.99 + 0.55 * radius + 0.27 * rng(),
      delay: 0.91 + 0.57 * radius + 0.32 * rng(),
      group,
      release,
      miniX: m.x * (index % 2 ? 1 : -1),
      miniY: m.y,
      arrival: flock[group].arrive + 0.4 * rng(),
      l,
      water: li >= 4220,
      home: 27.38 + 1.9 * (1 - q) + rng() * 0.54,
    }
  }
  function register(s: number, part: number, list: Sample[]) {
    for (const dot of list) particles.push(makeParticle(particles.length, s, part, dot))
  }
  for (const s of [-1, 1]) {
    register(s, 0, fore)
    register(s, 1, hind)
  }
  register(1, 2, torso)
  const stars = Array.from({ length: 76 }, (_, i) => {
    const a = TAU * rng(),
      r = 127 + rng() * 52
    return { x: r * cos(a), y: r * sin(a) * 0.85, q: rng(), a, twinkle: 1.5 + rng() * 2.1 }
  })
  return { particles, flock, stars }
}
