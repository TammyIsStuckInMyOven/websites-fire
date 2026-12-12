import { createArtwork, type Tile } from "./art"
import { createParticles, period } from "./particles"
import { clamp, lerp, smooth, step } from "./math"
const { PI, sin, cos, abs, sqrt, min, max } = Math,
  TAU = 2 * PI
const palettes = [
  ["#fffaf0", "#ece6da", "#dfc59a", "#b6bdc8", "#8995ad", "#cf945d", "#ffffff", "#545568"],
  ["#28262a", "#4d4951", "#926a3d", "#454e61", "#65718c", "#9d542c", "#141519", "#9e9da7"],
]
const newPose = () => ({ a: 0, b: 0, c: 0, d: 0, x: 0, y: 0 })
type Pose = ReturnType<typeof newPose>
type Options = { artwork: boolean; light: boolean }
export function createScene(art: HTMLCanvasElement, neko: HTMLButtonElement, stage: HTMLElement) {
  const context = art.getContext("2d")
  if (!context || !neko.parentElement) throw new Error("Canvas and neko are required")
  const ctx = context,
    berth = neko.parentElement
  const { wings, boat } = createArtwork()
  const { particles, flock, stars } = createParticles(wings, boat)
  let light = false,
    palette = palettes[0]
  let width = 0,
    height = 0,
    dpr = 1,
    sky = 0,
    narrow = false,
    artwork = false,
    scrollFade = 1,
    scrollOffset = 0
  let unit = 1,
    boatUnit = 1,
    mini = 1,
    margin = 0,
    pinX = 0,
    pinY = 0,
    nestX = 0,
    nestY = 0,
    helixHeight = 0,
    radius = 0,
    drift = 1
  function resize() {
    width = art.clientWidth
    height = art.clientHeight
    if (!width || !height) return
    dpr = min(max(1.55, window.devicePixelRatio || 1), 2.25, sqrt(2380000 / (width * height)))
    const w = Math.round(width * dpr),
      h = Math.round(height * dpr)
    if (art.width !== w || art.height !== h) {
      art.width = w
      art.height = h
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    narrow = window.matchMedia("(max-width: 860px)").matches
    const headroom = narrow ? 28 : 0
    const band = min(height * 0.54, max(196, min(313, width * 0.49))) + headroom
    sky = artwork ? height - 18 : narrow ? band : height
    stage.style.setProperty("--sky", band + "px")
    margin = artwork || narrow ? width * 0.49 : (width - 528) * 0.5
    const span = min(margin * (artwork ? 1.13 : narrow ? 0.938 : 0.86), sky * 0.935, artwork ? 630 : 510)
    unit = span / 332
    boatUnit = min(margin * (artwork ? 1.1 : narrow ? 1.08 : 0.86), (sky - headroom) * 0.85, 364) / 262
    pinX = width - margin * (artwork ? 0.65 : narrow ? 0.585 : 0.51)
    pinY = sky * (narrow && !artwork ? 0.535 : 0.455)
    nestX = margin * (artwork ? 0.64 : narrow ? 0.56 : 0.502)
    nestY = sky * (narrow && !artwork ? 0.52 : 0.475)
    helixHeight = (sky - headroom) * (artwork ? 0.8 : narrow ? 0.89 : 0.836)
    radius = min(margin * 0.28, helixHeight * 0.135)
    drift = max(0.48, min(1.25, helixHeight / 515))
    mini = min(51, max(19, min(sky * 0.154, width * 0.07))) / 320
    for (const p of particles) {
      const q = p.z
      p.baseX =
        margin *
        ((artwork ? 0.61 : narrow ? 0.555 : 0.49) +
          (narrow || artwork ? 0.104 : 0.181) * cos(q * PI) +
          0.03 * sin(8 * q))
      p.baseY = sky * 0.503 + (narrow && !artwork ? headroom * 0.35 : 0) + (q - 0.5) * helixHeight
      p.rad = radius * (0.91 + 0.09 * sin(q * PI))
    }
    adjustScroll()
  }
  function adjustScroll() {
    scrollOffset = window.scrollY
    scrollFade = narrow && !artwork ? 1 - step(0, sky * 0.82, scrollOffset) : 1
    art.style.opacity = String(scrollFade)
    measureSlot()
    if (!scrollFade) moveNeko(null)
  }

  const beacons = [
    [-92, -60, 2.5],
    [-128, -33, 1.45],
    [48, -96, 2.3],
    [-38, -82, 1.8],
    [116, -71, 1.5],
    [135, 23, 1.7],
    [-89, 11, 1.3],
    [78, -42, 1.3],
  ]
  const big = Array.from({ length: 5 }, newPose)
  function matrix(
    m: Pose,
    X: number,
    Y: number,
    scale: number,
    roll: number,
    pitch: number,
    yaw: number,
    angle: number,
    s: number,
  ) {
    // Orthographic projection of both wing hinges in the butterfly's body frame.
    const l = cos(angle) * s,
      z = sin(angle),
      tx = l * cos(yaw) + z * sin(yaw),
      tz = z * cos(yaw) - l * sin(yaw)
    const ty = tz * sin(pitch),
      cr = cos(roll) * scale,
      sr = sin(roll) * scale
    m.a = cr * tx - sr * ty
    m.b = sr * tx + cr * ty
    m.c = -sr * cos(pitch)
    m.d = cr * cos(pitch)
    m.x = X
    m.y = Y
    return m
  }
  function pose(t: number) {
    const age = t - 10,
      open = step(8.18, 10.58, t)
    const breath = sin(age * 2.62)
    const flap = (a: number, w: number) => Math.exp(-((age - a) ** 2) / (w * w))
    const stroke =
      1.02 * flap(1.91, 0.35) +
      0.82 * flap(2.7, 0.26) +
      1.1 * flap(4.32, 0.38) +
      0.83 * flap(5.08, 0.22) +
      0.68 * flap(6.63, 0.31)
    const lift = step(10.4, 11.53, t) * step(17.8, 16.2, t)
    const dy = lift * (-8 - 12 * sin(age * 1.88) - 8 * stroke)
    const dx = lift * (12 * sin(age * 1.14) - 5 * sin(age * 2.03))
    const roll = -0.115 + lift * (0.12 * sin(age * 1.42) - 0.092 * cos(age * 2.41))
    const pitch = 0.25 + 0.16 * cos(age * 1.88)
    const yaw = 0.1 * sin(age * 1.7) + 0.07
    const size = unit * (0.83 + 0.17 * open) * (1 + 0.028 * breath * lift)
    const X = pinX + dx * unit - (artwork ? 0.134 : narrow ? 0.053 : 0) * width * open * step(17.5, 15, t),
      Y = pinY + dy * unit
    for (let i = 0; i < 5; i++) {
      const side = i < 2 ? -1 : 1,
        lo = i % 2
      const theta =
        i === 4
          ? 0
          : 1.3 * (1 - open) + 0.12 + 0.1 * breath + stroke * (1 - 0.13 * lo) + lo * 0.085 + side * 0.035
      matrix(big[i], X, Y, size, roll, pitch, yaw, theta, side)
    }
  }
  // A lightly twisted flight corridor. Spins are timed separately for each insect.
  function updateFlock(t: number) {
    const span = pinX - nestX,
      amp = min(sky * 0.31, span * 0.51)
    for (const f of flock) {
      for (let k = 5; k >= 0; k--) {
        const h = t - k * 0.074
        const e = clamp((h - f.leave - 0.28) / (f.arrive - f.leave - 0.25))
        const v = clamp(smooth(e) + sin(PI * e) * (0.19 * f.xx + 0.027 * ((f.j % 6) - 2.5)))
        const a = f.phi + e * TAU * (1.02 + 0.19 * f.speed),
          rise = sin(PI * e)
        const twist = sin(v * TAU + 0.66 * f.band + f.turn)
        const spread = 0.45 + 0.55 * rise
        const x =
          lerp(pinX, nestX, v) + span * (0.084 * sin(a) + 0.036 * f.xx + 0.032 * sin(2.21 * a)) * spread
        let y =
          lerp(pinY, nestY, v) +
          amp * (0.64 * twist + 0.36 * cos(a) + 0.42 * f.yy + 0.08 * sin(a * 2.44)) * spread
        if (!narrow && !artwork && f.j % 3 === 0)
          y = lerp(y, max(28, sky * 0.06) + 15 * cos(a), step(0, 0.32, v) * step(1, 0.68, v))
        const pos = f.track[k]
        pos.x = max(23, min(width - 23, x))
        pos.y = max(23, min(sky - 23, y))
        // The last butterfly leaves the flock to pick up the signature.
        const handoff = f.j === 12 ? step(19.03, 20.89, h) : 0
        const guide = handoff > 0 ? pickup(h) : null
        if (guide) {
          const approach = 4 * handoff * (1 - handoff)
          pos.x = lerp(pos.x, guide.x, handoff) + approach * (narrow ? -0.035 * width : 0.02 * width)
          pos.y = lerp(pos.y, guide.y, handoff) - approach * min(68, sky * 0.17)
        }
        if (k) continue
        f.x = pos.x
        f.y = pos.y
        f.angle = -1.22 + 0.48 * cos(a) + 0.26 * sin(2 * a) + 0.32 * f.yy
        f.fold = 0.12 + 1.14 * (0.5 + 0.5 * sin(t * TAU * f.speed + f.phi)) ** 1.35
        f.z = (0.91 + 0.19 * sin(a)) * f.size * mini
        if (guide) {
          f.angle = lerp(f.angle, guide.angle, handoff)
          f.fold = lerp(f.fold, guide.fold, handoff)
          f.z = lerp(f.z, guide.z, handoff)
        }
      }
    }
  }

  // Measure the unmoving slot, never the translated button. Layout reads happen
  // on resize/scroll only. The actual button remains the click and focus target.

  let slotX = 0,
    slotY = 0,
    homeX = 0,
    homeY = 0,
    slotW = 60,
    restInk: number[] = []
  let hullX = 0,
    hullY = 0,
    hullA = 0,
    hullC = 1,
    hullD = 0
  function measureSlot() {
    const box = berth.getBoundingClientRect(),
      origin = art.getBoundingClientRect()
    slotX = box.left - origin.left + box.width / 2
    slotY = box.top - origin.top + box.height / 2
    slotW = max(1, box.width)
    homeX = artwork ? width * 0.69 : slotX
    homeY = artwork ? sky * 0.59 : max(-38, slotY)
    if (!artwork && !narrow && slotY < 0) homeX = lerp(slotX, margin * 0.78, step(0, -38, slotY))
    restInk = light ? [144, 144, 149] : [94, 94, 103]
  }
  function rock(t: number) {
    const bump = step(23.81, 24.14, t) * step(24.66, 24.14, t)
    hullX = nestX + boatUnit * 6 * sin(1.4 * (t - 24))
    hullY = nestY + boatUnit * (2.6 * sin(2.4 * t) + 3.8 * bump)
    hullA = 0.043 * sin(t * 2.1) + 0.018 * sin(t * 4.1) + 0.029 * bump
    hullC = boatUnit * cos(hullA)
    hullD = boatUnit * sin(hullA)
  }
  function pickup(t: number) {
    // First rest over the text, then lift by its two ears. The butterfly
    // releases the threads on the boat, curls back and takes it home.
    const out = step(21.52, 24.16, t),
      back = step(26.73, 29.18, t)
    const progress = out - back,
      passage = 4 * progress * (1 - progress)
    const onboard = step(23.89, 24.23, t) * step(26.83, 26.54, t)
    const dir = t < 25 ? 1 : -1
    const grip = step(21.03, 21.54, t) * step(24.44, 24.13, t) + step(26.21, 26.61, t) * step(29.51, 29.14, t)
    const taken = step(21.4, 22.08, t) * step(29.29, 28.66, t)
    const prominence = step(21.01, 21.57, t) * step(29.51, 29.14, t)
    const zoom = lerp(1, min(3.9, (148 * boatUnit) / slotW, max(1.24, 2.74 * boatUnit)), progress)
    const heading = lerp(0, hullA, progress) + passage * dir * (0.13 * sin(t * 4.2) - 0.08)
    const arch = min(104, max(39, sky * 0.175))
    const over = artwork || !narrow
    const bend = over ? -min(margin * 0.33, 136) : min(106, width * 0.224)
    const tipX = hullX + 18 * hullD,
      tipY = hullY - 18 * hullC
    // Clear the portrait from above and stay on the open side of the column.
    const travelX = lerp(homeX, tipX, progress) + passage * (bend + (dir - 1) * 9)
    // First rise clear of the avatar, then descend in the left margin.
    const gutter = !(artwork || narrow)
    const sideDistance = max(1, homeX - tipX - 2.45 * bend)
    const turnAt = min(0.46, 141 / sideDistance)
    const rise = 26 * step(0, 18 / sideDistance, progress)
    const travelY = gutter
      ? homeY - rise + (tipY - homeY + rise) * step(turnAt, 1, progress)
      : lerp(homeY, tipY, progress) - passage * arch
    const sway = sin(t * 5.1) * 4 * passage
    const px = travelX + sway,
      py = travelY + 2 * passage * sin(t * 4.3)
    const orbit = step(24.18, 25.03, t) * step(26.63, 25.67, t)
    const leave = step(29.32, 31.34, t)
    const size = min(79, max(42, boatUnit * 62))
    const hang = lerp(17 + size * 0.11, size * 0.38 + 10 * zoom, taken)
    const opening = step(20.12, 21.17, t)
    const dx = orbit * boatUnit * (85 + 15 * cos(4 * t))
    const dy = orbit * boatUnit * (-23 + 17 * sin(5 * t))
    const anchorY = max(min(homeY - 20, 6 + size * 0.49), py - hang + dy - 13 * (1 - opening))
    const x = lerp(travelX + dx, pinX, leave) + sin(PI * leave) * min(45, width * 0.06)
    const y = lerp(anchorY, pinY, leave) - sin(PI * leave) * min(46, sky * 0.13)
    const angle =
      -0.28 * (1 - opening) +
      0.08 * sin(t * 4) -
      0.16 * dir * passage +
      orbit * (0.35 * sin(t * 5) + 0.22) +
      0.97 * leave
    const fold = 0.11 + 1.08 * (0.5 + 0.5 * sin(t * 12.8 + 0.55 * sin(t * 5.3))) ** 1.4
    const z = (size / 320) * (1 + 0.16 * passage - 0.26 * orbit) * step(31.47, 30.51, t)
    return { x, y, z, fold, angle, px, py, heading, zoom, grip, onboard, prominence, taken, passage, leave }
  }
  function moveNeko(ride: ReturnType<typeof pickup> | null) {
    if (!ride) {
      if (neko.classList.contains("riding")) {
        neko.classList.remove("riding")
        neko.style.removeProperty("transform")
        neko.style.removeProperty("--passenger")
      }
      return
    }
    const show = artwork ? 1 : scrollFade
    // Hold the hover hit area on the moving button instead of a copy on the canvas.
    const px = lerp(slotX, ride.px, show),
      py = lerp(slotY, ride.py, show)
    const amount = ride.prominence * show
    const scale = lerp(1, ride.zoom, show)
    const tip = light ? [46, 40, 37] : [255, 242, 216]
    const ink = restInk.map((c, i) => Math.round(lerp(c, tip[i], amount)))
    neko.classList.add("riding")
    neko.style.setProperty("--passenger", "rgb(" + ink.join(",") + ")")
    neko.style.transform =
      "translate(" +
      (px - slotX) +
      "px," +
      (py - slotY) +
      "px) rotate(" +
      ride.heading * show +
      "rad) scale(" +
      scale +
      ")"
  }
  function flight(t: number) {
    if (t < 19.03 || t >= 31.47) {
      moveNeko(null)
      return
    }
    const ride = pickup(t)
    moveNeko(artwork || (t >= 21 && t < 29.55) ? ride : null)
    if (t < 21) return
    const { x, y, angle, z, fold, px, py, grip, heading, zoom, onboard } = ride
    if (grip > 0) {
      const starX = x - sin(angle) * 26 * z,
        starY = y + cos(angle) * 26 * z
      ctx.save()
      ctx.strokeStyle = palette[2]
      ctx.lineWidth = max(0.82, 0.78 * boatUnit)
      for (const side of [-1, 1]) {
        const offset = side * slotW * zoom * 0.233
        const tipX = px + offset * cos(heading) + 3.1 * zoom * sin(heading)
        const tipY = py + offset * sin(heading) - 3.1 * zoom * cos(heading)
        const knotX = lerp(starX, tipX, grip),
          knotY = lerp(starY, tipY, grip)
        ctx.globalAlpha = 0.82 * grip
        ctx.beginPath()
        ctx.moveTo(starX, starY)
        ctx.quadraticCurveTo(
          lerp(starX, knotX, 0.5) + side * 1.8,
          lerp(starY, knotY, 0.5) + 2.2,
          knotX,
          knotY,
        )
        ctx.stroke()
        star(knotX, knotY, max(1.45, 1.35 * zoom), grip, 0)
      }
      ctx.restore()
      const glint = step(21.3, 21.57, t) * step(22, 21.57, t) + step(28.86, 29.15, t) * step(29.46, 29.15, t)
      if (glint > 0) {
        halo(starX, starY, 16, glint * 0.35, 2)
        star(starX, starY, glint * 4, glint)
      }
    }
    // Two small type-like paws curl over the front fold.
    if (onboard > 0) {
      ctx.save()
      ctx.translate(hullX, hullY)
      ctx.rotate(hullA)
      ctx.scale(boatUnit, boatUnit)
      for (const s of [-1, 1]) {
        ctx.save()
        ctx.translate(s * 32, 13.2 + s * -1.5)
        ctx.rotate(-s * 0.2)
        ctx.lineCap = "round"
        ctx.beginPath()
        ctx.moveTo(-5.6, -1.2)
        ctx.bezierCurveTo(-5, 6, 5, 6, 5.6, -1.5)
        ctx.globalAlpha = onboard
        ctx.strokeStyle = "#5c5046"
        ctx.lineWidth = 4.4
        ctx.stroke()
        ctx.strokeStyle = "#fff0d5"
        ctx.lineWidth = 2.7
        ctx.stroke()
        ctx.restore()
      }
      ctx.restore()
    }
    // The approach until 21s is drawn with the rest of the flock.
    const fade = step(31.47, 30.9, t)
    const a = fade * (1 - (1 - visibility(x, y)) * step(29.6, 29.98, t))
    halo(x, y, 123 * z, 0.21 * a, 2)
    flier(x, y, z, angle, fold, a)
  }
  function drawBoat(t: number, strength: number) {
    const s = boatUnit
    // Tiny illuminated fragments in the water track the boat's reflection.
    ctx.save()
    ctx.translate(hullX, hullY + 56 * s)
    ctx.scale(s, s)
    ctx.lineCap = "round"
    for (let j = 0; j < 38; j++) {
      const v = j / 38,
        y = 1 + v * 48,
        w = (1 - v) * 56
      const x = sin(j * 34.65 + t * 1.7) * w + sin(t * 2.8 + j * 0.6) * 7
      ctx.lineWidth = 0.74 + 1.09 * (1 - v)
      ctx.strokeStyle = palette[j % 3 === 0 ? 2 : 3]
      ctx.globalAlpha = strength * (1 - v) * (0.48 + 0.24 * sin(j + t * 3.1))
      ctx.beginPath()
      ctx.moveTo(x - 3, y)
      ctx.lineTo(x + 4 + 12 * (1 - v), y)
      ctx.stroke()
    }
    for (let k = 0; k < 3; k++) {
      const v = (t * 0.43 + k / 3) % 1,
        r = 48 + v * 93
      ctx.beginPath()
      ctx.ellipse(0, 0, r, r * 0.101, 0, 0.1, PI - 0.11)
      ctx.globalAlpha = 0.56 * strength * sin(v * PI) * (1 - v * 0.6)
      ctx.strokeStyle = palette[k ? 3 : 2]
      ctx.lineWidth = 0.76
      ctx.stroke()
    }
    ctx.restore()
    plain(boat, hullX, hullY, s, hullA, strength)
    for (const [x, y, r] of beacons) {
      const tw = 0.5 + 0.48 * sin(t * 3.2 + x)
      star(nestX + x * s, nestY + y * s, r * (0.6 + 0.65 * tw) * s, strength * (0.54 + 0.46 * tw), 1)
    }
  }

  function visibility(x: number, y = sky) {
    if (narrow || artwork) return 1
    return (
      1 - 0.92 * step(margin - 50, margin + 2, min(x, width - x)) * step(20, 77, y + min(scrollOffset, 77))
    )
  }
  function stamp(t: Tile, m: Pose, a: number) {
    if (a <= 0.001) return
    ctx.save()
    ctx.globalAlpha = clamp(a)
    ctx.transform(m.a, m.b, m.c, m.d, m.x, m.y)
    ctx.drawImage(t.im, t.x, t.y, t.w, t.h)
    ctx.restore()
  }
  function plain(t: Tile, x: number, y: number, scale: number, rot: number, a: number) {
    const c = cos(rot) * scale,
      s = sin(rot) * scale
    stamp(t, { a: c, b: s, c: -s, d: c, x, y }, a)
  }
  function point(x: number, y: number, r: number, ink: number, a: number) {
    if (a < 0.005 || r <= 0) return
    ctx.globalAlpha = min(1, a)
    ctx.fillStyle = palette[ink]
    ctx.fillRect(x - r * 0.5, y - r * 0.5, r, r)
  }
  function halo(x: number, y: number, r: number, alpha: number, col = 2) {
    if (alpha <= 0.001 || r <= 0) return
    const g = ctx.createRadialGradient(x, y, 0, x, y, r),
      c = palette[col]
    g.addColorStop(0, c + "f0")
    g.addColorStop(0.2, c + "66")
    g.addColorStop(1, c + "00")
    ctx.globalAlpha = min(1, alpha)
    ctx.fillStyle = g
    ctx.fillRect(x - r, y - r, 2 * r, 2 * r)
  }
  function star(x: number, y: number, r: number, a: number, c = 0) {
    if (a < 0.001) return
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(r, r)
    ctx.fillStyle = palette[c]
    ctx.globalAlpha = clamp(a)
    ctx.beginPath()
    ctx.moveTo(0, -1.56)
    ctx.quadraticCurveTo(0.09, -0.09, 1, 0)
    ctx.quadraticCurveTo(0.09, 0.09, 0, 1.56)
    ctx.quadraticCurveTo(-0.09, 0.09, -1, 0)
    ctx.quadraticCurveTo(-0.09, -0.09, 0, -1.56)
    ctx.fill()
    ctx.restore()
  }
  const smallPose = newPose()
  function flier(x: number, y: number, size: number, roll: number, angle: number, a: number) {
    for (const side of [-1, 1]) {
      for (const k of [1, 0])
        stamp(wings[k], matrix(smallPose, x, y, size, roll, 0.3, 0.09, angle * (1 - k * 0.12), side), a)
    }
    stamp(wings[2], matrix(smallPose, x, y, size, roll, 0.3, 0.09, 0, 1), a)
  }
  // Each point has one home, one wing position and one destination on the boat.
  function particlesAt(t: number, texture: number, paper: number) {
    const spin = 0.53 * sin((TAU * t) / period) + 0.13 * sin((3 * TAU * t) / period)
    const pixel = min(1.4, max(0.7, sqrt(drift) * 1.09))
    let current = -1
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i],
        j = p.jitter
      let x = 0,
        y = 0,
        r = pixel * (0.72 + 1.08 * j),
        ink = 1,
        alpha = 1
      if (t < 8 || t > 27) {
        const angle = p.phase + spin,
          depth = p.strand * cos(angle)
        const hx = p.baseX + p.rad * (p.strand * sin(angle) + p.ax),
          hy = p.baseY + p.rad * (depth * 0.115 + p.ay)
        const strandColor = p.strand > 0 ? (j < 0.31 ? 2 : 0) : j < 0.28 ? 4 : 3
        const bright =
          (p.rung ? 0.77 : 0.78 + 0.19 * depth) *
          (0.33 + 0.67 * step(0, 0.1, min(p.z, 1 - p.z))) *
          (p.fog ? 0.42 : 1)
        if (t < p.depart || t >= p.home + 2.58) {
          x = hx
          y = hy
          ink = strandColor
          alpha = bright
          r *= p.rung ? 0.92 : 0.95 + 0.2 * depth
        } else if (t < 8) {
          const u = (t - p.depart) / p.duration
          if (u >= 1) continue
          const f = smooth(u),
            a = 4 * f * (1 - f),
            swirl = TAU * u + 6 * p.z
          x = lerp(hx, pinX, f) + a * drift * (p.wind * 25 + 15 * sin(swirl))
          y =
            lerp(hy, pinY, f) +
            a *
              (min(104, sky * 0.156) * (p.wave * 0.63 + sin(swirl) * 0.48) +
                drift * (p.off * 25 + p.strand * 17 * cos(swirl)))
          ink = j > 0.86 ? 0 : strandColor
          alpha = lerp(bright, 0.89, a) * visibility(x, y)
          r *= 0.99 - 0.28 * a
        } else if (t >= p.home) {
          const f = smooth((t - p.home) / 2.58),
            a = 4 * f * (1 - f),
            phi = p.phase + f * TAU
          const lx = p.l.x,
            ly = p.l.y
          x = lerp(hullX + lx * hullC - ly * hullD, hx, f) + a * radius * (0.78 * cos(phi) + p.wind * 0.28)
          y = lerp(hullY + ly * hullC + lx * hullD, hy, f) + a * radius * (0.7 * sin(phi) + p.off * 0.39)
          ink = f > j ? strandColor : p.l.c
          alpha = lerp(0.78, bright, f)
          r *= 0.89 + 0.11 * f
        }
        if (t < 8 || t >= p.home) {
          if (ink !== current) {
            ctx.fillStyle = palette[ink]
            current = ink
          }
          ctx.globalAlpha = clamp(alpha)
          ctx.fillRect(x - r * 0.5, y - r * 0.5, r, r)
          continue
        }
      }
      if (t < 8.01) continue
      if (t < p.bloom) continue
      const f = flock[p.group]
      if (t < p.release + 1.29) {
        const m = big[p.part === 2 ? 4 : p.part + (p.s < 0 ? 0 : 2)]
        const rise = step(p.bloom, p.bloom + p.delay, t)
        const vx = m.a * p.x + m.c * p.y,
          vy = m.b * p.x + m.d * p.y
        const burst = 4 * rise * (1 - rise)
        x = m.x + vx * rise + unit * burst * (p.off * 30 - p.y * 0.21)
        y = m.y + vy * rise + unit * burst * (p.wind * 22 + p.s * p.x * 0.19)
        ink = p.c
        r = (0.86 + 1.19 * j) * max(0.65, unit)
        const glimmer = step(15, 0, abs(p.x + abs(p.y) * 0.4 - (((t - 10.2) * 70) % 225)))
        const breaking = step(p.release - 0.51, p.release + 0.09, t)
        alpha = (0.26 + 0.7 * p.v) * (0.91 - 0.7 * texture * (1 - breaking) + 0.47 * glimmer)
        if (glimmer > 0.72 && j > 0.83) {
          r *= 1.34
          ink = 6
        }
        if (t > p.release) {
          const dissolve = step(p.release, p.release + 1.29, t),
            arc = 4 * dissolve * (1 - dissolve)
          const mx = p.miniX * cos(f.fold) * f.z,
            my = p.miniY * f.z
          x =
            lerp(x, f.x + mx * cos(f.angle) - my * sin(f.angle), dissolve) +
            arc * unit * (p.wind * 58 + sin(j * 10) * 17)
          y = lerp(y, f.y + my * cos(f.angle) + mx * sin(f.angle), dissolve) + arc * unit * (p.off * 53 - 22)
          alpha *= visibility(x, y) * (1 - 0.91 * dissolve)
          r *= 1 - 0.52 * dissolve
        }
      } else if (t < p.arrival) {
        // A few scales trail each small flier.
        if (j >= 0.19) continue
        const a = j / 0.19,
          phase = t * f.speed + 21 * p.off
        const shift = a * 5,
          k = shift | 0
        x = lerp(f.track[k].x, f.track[k + 1].x, shift - k) + (p.wind * 8 + sin(phase) * 4) * drift
        y = lerp(f.track[k].y, f.track[k + 1].y, shift - k) + (p.off * 8 + 5 * sin(a * 4 + phase)) * drift
        ink = j > 0.09 ? 2 : 3
        alpha = 0.72 * (1 - a) * (0.04 + visibility(x, y)) * step(f.leave + 0.91, f.leave + 1.44, t)
        r *= 0.91
      } else {
        const v = step(p.arrival, p.arrival + 1.18, t),
          arc = 4 * v * (1 - v)
        const lx = p.l.x,
          ly = p.l.y
        const sx = hullX + lx * hullC - ly * hullD,
          sy = hullY + ly * hullC + lx * hullD
        x = lerp(f.x, sx, v) + arc * boatUnit * (p.off * 37 - ly * 0.46)
        y = lerp(f.y, sy, v) + arc * boatUnit * (p.wind * 34 + lx * 0.46)
        r = (0.68 + j * 1.13) * max(0.65, boatUnit)
        alpha = (0.36 + 0.49 * p.l.v) * (0.18 + 0.82 * v) * (1 - (p.water ? 0.94 : 0.9) * paper)
        ink = p.l.c
      }
      if (alpha < 0.008) continue
      if (ink !== current) {
        ctx.fillStyle = palette[ink]
        current = ink
      }
      ctx.globalAlpha = clamp(alpha)
      ctx.fillRect(x - r * 0.5, y - r * 0.5, r, r)
    }
  }
  function paint(t: number) {
    if (!width || !height || scrollFade === 0) return
    ctx.clearRect(0, 0, width, height)
    const texture = step(9.31, 10.71, t) * step(17.1, 15.04, t)
    const paper = step(22.3, 24.11, t) * step(27.92, 27.03, t)
    if (t >= 19) rock(t)
    if (t >= 7.95 && t < 19.9) pose(t)
    if (t >= 15 && t < 25.42) updateFlock(t)
    if (t < 8.92 || t > 30.64) {
      const pulse = step(6.6, 7.66, t) * step(8.92, 7.96, t),
        a = t > 30 ? step(30.64, 31.47, t) : step(8.92, 8.31, t)
      const r = max(1.68, 2.23 * drift) * (1 + 0.09 * sin((t * TAU * 16) / period) + pulse * 0.78)
      halo(pinX, pinY, r * (6 + 6 * pulse), (0.62 + 0.23 * pulse) * a, 2)
      ctx.beginPath()
      ctx.arc(pinX, pinY, r, 0, TAU)
      ctx.globalAlpha = a
      ctx.fillStyle = palette[0]
      ctx.fill()
      star(pinX, pinY, r * 2.9 * pulse, a * pulse)
    }
    if (texture > 0) {
      for (const i of [1, 3, 0, 2, 4]) stamp(wings[i === 4 ? 2 : i % 2], big[i], texture * 0.953)
    }
    if (paper > 0) drawBoat(t, paper)
    particlesAt(t, texture, paper)
    if (t > 8 && t < 18.1) {
      const strength = step(8.2, 10, t) * step(18, 15.35, t)
      for (const p of stars) {
        const s = sin(t * p.twinkle + p.a)
        const x = pinX + (p.x + s * 8) * unit,
          y = pinY + (p.y + 13 * cos(t + p.q * TAU)) * unit
        if (p.q > 0.94) star(x, y, unit * (1.8 + 1.36 * s), strength * 0.75)
        else point(x, y, max(0.72, p.q * 1.8 * unit), p.q > 0.5 ? 2 : 3, strength * (0.19 + 0.16 * s))
      }
    }
    if (t > 15.4 && t < 24.9) {
      for (const f of flock) {
        if (f.j === 12 && t >= 21) continue
        const a = step(f.leave + 0.52, f.leave + 1.47, t) * step(f.arrive + 0.66, f.arrive, t)
        if (a <= 0.001) continue
        const v = f.j === 12 ? lerp(visibility(f.x, f.y), 1, step(19.08, 20.49, t)) : visibility(f.x, f.y)
        halo(f.x, f.y, 144 * f.z, v * a * 0.17)
        flier(f.x, f.y, f.z, f.angle, f.fold, a * (0.12 + 0.88 * v))
      }
    }
    flight(t)
    ctx.globalAlpha = 1
  }

  return {
    resize,
    adjustScroll,
    paint,
    configure(options: Options) {
      light = options.light
      palette = palettes[Number(light)]
      artwork = options.artwork
      resize()
    },
    get hidden() {
      return scrollFade === 0
    },
    get frameInterval() {
      return width <= 580 ? 22 : 15.3
    },
    dispose() {
      moveNeko(null)
      stage.style.removeProperty("--sky")
    },
  }
}
