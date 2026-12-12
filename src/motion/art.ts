import { randomSource } from "./math"
const { PI } = Math,
  TAU = PI * 2
type Paint = string | CanvasGradient
export type Tile = ReturnType<typeof tile>
export type Sample = { x: number; y: number; v: number; c: number }
function tile(x: number, y: number, w: number, h: number, d = 3) {
  const im = document.createElement("canvas")
  im.width = w * d
  im.height = h * d
  const context = im.getContext("2d", { willReadFrequently: true })
  if (!context) throw new Error("No 2D canvas available")
  const pen = context
  pen.scale(d, d)
  pen.translate(-x, -y)
  function draw(path: string, fill: Paint | null, stroke?: Paint, line = 1) {
    const shape = new Path2D(path)
    if (fill) {
      pen.fillStyle = fill
      pen.fill(shape)
    }
    if (stroke) {
      pen.lineWidth = line
      pen.strokeStyle = stroke
      pen.stroke(shape)
    }
    return shape
  }
  function oval(
    x: number,
    y: number,
    w: number,
    h: number,
    a: number,
    fill: Paint,
    stroke?: Paint,
    line = 1,
  ) {
    pen.beginPath()
    pen.ellipse(x, y, w, h, a, 0, TAU)
    if (fill) {
      pen.fillStyle = fill
      pen.fill()
    }
    if (stroke) {
      pen.strokeStyle = stroke
      pen.lineWidth = line
      pen.stroke()
    }
  }
  function gradient(ax: number, ay: number, bx: number, by: number, colors: string[]) {
    const g = pen.createLinearGradient(ax, ay, bx, by)
    colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v))
    return g
  }
  pen.lineCap = pen.lineJoin = "round"
  return { im, pen, x, y, w, h, d, draw, oval, gradient }
}
export function createArtwork() {
  const rng = randomSource(12576271),
    rand = () => 2 * rng() - 1
  // Four hinged lobes. All the venation, cell windows, eyes and scallops are drawn
  // in local wing coordinates, then sampled to give every scale a flight path.
  const upperEdge =
    "M2 -6 C16 -38 56 -81 106 -100 C124 -107 145 -111 159 -110 C164 -109 158 -96 156 -90 Q150 -85 152 -76 Q144 -72 145 -63 Q136 -60 137 -50 Q128 -46 128 -36 Q117 -34 117 -24 Q107 -24 106 -15 Q97 -14 93 -7 Q83 -7 78 0 Q68 0 61 5 Q43 10 23 8 L3 5Z"
  const lowerEdge =
    "M3 0 C28 -4 67 -6 95 -15 Q111 -9 111 2 Q104 6 106 16 Q97 21 99 29 Q89 33 90 42 Q79 45 82 57 Q73 63 81 77 C87 89 98 104 97 115 Q93 120 88 112 C83 103 72 83 62 77 Q53 71 47 82 Q37 81 33 72 Q27 78 20 70 Q11 68 10 53 L5 32Z"
  function makeWing(upper: boolean) {
    const t = upper ? tile(-3, -116, 170, 134) : tile(-3, -21, 122, 145)
    const { pen: g, draw, oval, gradient } = t
    const pearl = "#fff4d8",
      silver = "#e1e5ea",
      honey = "#d9af70",
      dark = "#1b1b22"
    const outline = upper ? upperEdge : lowerEdge
    const base = upper
      ? gradient(12, -4, 134, -97, ["#292832", "#635f61", "#c3b89e", "#5d5860", "#17171e", "#23232c"])
      : gradient(20, 2, 52, 80, ["#262330", "#7a8392", "#3c4152", "#15161f", "#34313b"])
    const clip = draw(outline, base, pearl, 1.35)
    g.save()
    g.clip(clip)
    const vein = (p: string, w = 1.5) => {
      draw(p, null, "#15151b", w + 1.45)
      draw(p, null, "#e4d3ac", w * 0.38)
    }
    const cell = (p: string, fill: Paint) => {
      draw(p, fill, "#191921", 2.25)
      draw(p, null, "#f8e6bf", 0.42)
    }
    if (upper) {
      const sun = gradient(4, 2, 125, -87, ["#473e43", "#d6ac72", "#ffedc0", "#ffe9be", "#a8a19b"])
      const frost = gradient(30, 0, 83, -73, ["#655359", "#d69d64", "#fbdea7", "#f8eddb"])
      cell("M6 -6 Q33 -54 99 -89 Q89 -80 79 -63 Q74 -59 68 -60 Q39 -37 6 -6Z", sun)
      cell("M7 -5 Q40 -38 67 -55 Q78 -54 68 -39 C46 -26 25 -15 7 -5Z", sun)
      cell("M5 0 Q38 -19 66 -34 Q74 -34 66 -23 Q39 -9 5 0Z", frost)
      cell("M6 3 C30 -3 57 -14 68 -19 Q76 -19 70 -10 Q48 2 6 3Z", sun)
      cell("M83 -65 Q94 -88 114 -96 Q119 -97 113 -90 Q101 -75 83 -65Z", sun)
      cell("M74 -44 Q74 -52 81 -60 Q104 -75 120 -88 Q126 -90 119 -79 Q100 -54 74 -44Z", frost)
      cell("M73 -38 Q98 -50 110 -63 Q118 -68 114 -57 Q101 -37 77 -31 Q71 -30 73 -38Z", sun)
      cell("M75 -26 Q96 -30 105 -41 Q111 -45 108 -37 Q98 -22 78 -20 Q72 -19 75 -26Z", frost)
      cell("M76 -17 Q93 -17 100 -25 Q103 -24 98 -18 Q91 -11 76 -11Z", sun)
      draw("M11 -26 C59 -88 135 -111 157 -107 C104 -100 44 -63 11 -26Z", pearl)
      const specks = [
        [143, -96, 9, 3, -0.68],
        [134, -83, 7.2, 3, -0.81],
        [125, -69, 5, 3, -0.96],
        [120, -55, 5, 2.9, -1],
        [115, -43, 4.2, 2.5, -1],
        [109, -31, 3.7, 2.4, -0.84],
        [102, -21, 3, 1.8, -0.84],
        [93, -12, 3.2, 1.6, -0.65],
        [80, -6, 3, 1.3, -0.42],
      ]
      for (const [x, y, w, h, a] of specks) oval(x, y, w, h, a, pearl)
      const rim = [
        [154, -94],
        [149, -80],
        [142, -67],
        [134, -54],
        [125, -40],
        [114, -28],
        [104, -18],
        [92, -10],
        [78, -3],
        [61, 2],
      ]
      for (const [i, [x, y]] of rim.entries()) {
        oval(x - 2, y - 1, 2.75, 1.16, i < 5 ? -1.09 : -0.56, i % 3 ? silver : honey)
        oval(x - 4, y - 5, 1, 0.85, 0, "#ffdfb0")
      }
      for (const p of [
        "M5 -5 Q36 -43 70 -58 Q98 -72 139 -103",
        "M5 -3 Q39 -19 70 -38 Q100 -53 139 -88",
        "M6 -1 Q49 -10 72 -27 L120 -49",
        "M6 3 Q46 -2 74 -16 L111 -32",
        "M73 -60 Q75 -52 69 -38 L71 -26 L74 -17",
      ])
        vein(p, 0.91)
    } else {
      const ice = gradient(4, 4, 33, 59, ["#605961", "#ded2bf", "#e5e5e9", "#979fb2", "#596276"])
      const fog = gradient(47, -5, 88, 38, ["#ad9273", "#e4d4bc", "#9dacc1", "#566278"])
      const cells = [
        "M11 8 Q15 38 22 51 Q29 58 31 51 Q30 32 11 8Z",
        "M14 7 Q29 22 35 48 Q45 56 48 43 Q39 24 14 7Z",
        "M18 6 Q47 16 52 42 Q57 47 64 37 Q64 21 18 6Z",
        "M18 4 Q53 13 69 31 Q79 32 82 24 Q71 10 18 4Z",
        "M18 3 Q59 4 86 18 Q96 15 94 9 Q73 1 18 3Z",
        "M21 1 Q72 1 96 4 Q105 0 98 -5 Q71 -8 21 1Z",
      ]
      cells.forEach((p, i) => cell(p, i < 3 ? ice : fog))
      for (const [x, y, r, a] of [
        [100, 9, 4, 0],
        [93, 22, 5, 0.4],
        [84, 34, 5, 0.5],
        [75, 45, 4.7, 0.68],
        [64, 56, 5, 0.92],
        [50, 64, 6, 1],
        [33, 65, 5, 1.5],
        [19, 59, 3, 1.6],
      ]) {
        oval(x, y, r * 1.12, r * 0.76, a, "#11131d", honey, 0.72)
        oval(x + 1, y + 1, r * 0.79, r * 0.6, a, "#bdcbe0")
        oval(x - 1, y - 1, r * 0.91, r * 0.58, a, dark)
        oval(x + 0.8, y + 1, r * 0.31, r * 0.18, a, pearl)
      }
      for (const [x, y, r] of [
        [42, 67, 9.4],
        [71, 48, 6.8],
      ]) {
        oval(x, y, r, r * 1.08, 0.3, "#d98e55", "#ffdf9f", 0.87)
        oval(x + 0.4, y - 1, r * 0.8, r * 0.89, 0.38, "#201e25")
        oval(x + 1, y, r * 0.56, r * 0.54, 0.4, "#9faec3")
        oval(x + 0.5, y - 1, r * 0.44, r * 0.46, 0, "#191922")
        oval(x - 0.8, y - 2, r * 0.18, r * 0.14, 0, "white")
      }
      draw("M66 64 Q82 79 96 113 Q78 86 66 64", "#c3c9d1")
      draw("M60 69 Q74 72 93 111", null, honey, 0.92)
      for (const p of [
        "M6 3 Q30 29 34 59",
        "M8 4 Q42 22 51 57",
        "M8 3 Q54 9 67 40",
        "M12 2 Q62 6 89 27",
        "M18 1 Q72 -1 101 8",
      ])
        vein(p, 0.8)
    }
    // Irregular rows of fine scales fan out along the veins.
    g.globalCompositeOperation = "source-atop"
    for (let i = 0; i < 18300; i++) {
      const x = rng() * 161,
        y = upper ? -110 + rng() * 120 : -17 + 132 * rng(),
        a = Math.atan2(y, x)
      g.globalAlpha = 0.13 + 0.5 * rng()
      oval(x, y, rng() * 0.91 + 0.14, 0.08 + rng() * 0.25, a, rng() < 0.48 ? "#0b0b10" : pearl)
    }
    g.restore()
    draw(outline, null, "#f4e7c9", 0.66)
    return t
  }
  function makeBody() {
    const t = tile(-43, -65, 86, 122),
      { pen: g, draw, oval, gradient } = t
    for (const s of [-1, 1]) {
      g.save()
      g.scale(s, 1)
      draw("M1 -14 Q3 -42 19 -59 Q22 -63 24 -62", null, "#e0d4bc", 0.86)
      oval(23, -61, 3.7, 1.1, -0.66, "#ffe8b8")
      draw("M2 -6 Q9 -16 14 -18 L20 -31 M3 -2 L13 6 L19 21 M3 2 L10 14 L12 27", null, "#aa9076", 0.72)
      g.restore()
    }
    draw(
      "M-2 2 C-5 12 -2 38 0 43 C4 36 4 12 2 1Z",
      gradient(-4, 0, 4, 0, ["#51444a", "#ddd3b7", "#332e32", "#ecd99e"]),
      "#e6d3a7",
      0.82,
    )
    for (let y = 5; y < 39; y += 3.6) draw("M-2 " + y + "q2 1.5 4 0", null, "#362f34", 1.1)
    oval(
      0,
      -3,
      4.4,
      12,
      0,
      gradient(-5, 0, 5, 0, ["#f8daa0", "#857569", "#211e21", "#947654", "#f9e3ae"]),
      "#ecd3a1",
      0.56,
    )
    oval(0, -16, 3.95, 4, 0, "#272225", "#f3d7a8", 0.72)
    for (const s of [-1, 1]) oval(s * 2.8, -16, 1, 1.7, 0, "#d6c5a3")
    return t
  }
  const wings = [makeWing(true), makeWing(false), makeBody()]

  // A folded paper boat. The facets share edges so the passenger, folds and
  // loose particles all follow the same rocking motion.
  function paperBoat() {
    const t = tile(-134, -24, 268, 92, 3),
      { pen: g, draw, gradient } = t
    const rim = "#ffedc4"
    const face = (
      path: string,
      coords: [number, number, number, number],
      colors: string[],
      edge = "#e9dac3",
      line = 0.72,
    ) => draw(path, gradient(...coords, colors), edge, line)
    face(
      "M-126 -17 L-26 16 L126 -19 L0 47Z",
      [-120, -16, 115, 0],
      ["#d8c9b5", "#786959", "#645950", "#978575", "#f2e6cd"],
    )
    face("M-126 -17 L-70 0 L0 30 L-71 20Z", [-115, -10, -53, 35], ["#fff9ed", "#cec4b2", "#a69176"])
    face("M126 -19 L66 -1 L-8 31 L80 12Z", [85, -10, 30, 26], ["#eddbc1", "#b0a18e", "#655f63"])
    face(
      "M-101 -3 L16 29 L98 -5 L29 49 L-51 44Z",
      [-40, -3, 0, 40],
      ["#726967", "#38343a", "#7e7061"],
      "#cbb591",
    )
    face("M-126 -17 L15 30 L-54 56Z", [-96, -11, -49, 58], ["#fff8e9", "#e0d7c7", "#b4b3b7", "#8c8b94"], rim)
    face("M-54 56 L15 30 L54 54 L-10 58Z", [-51, 57, 12, 31], ["#ddc9ae", "#bcab9d", "#776c69"])
    face("M126 -19 L54 54 L-54 56Z", [9, 23, 89, 64], ["#fff8df", "#f1e4cd", "#c6b494", "#e5c499"], rim)
    draw("M-126 -17 L-54 56 L-13 39 Z", "#fff6d918")
    draw("M126 -19 L9 46 L-54 56Z", "#ffffff35")
    draw("M-122 -15 L9 30 M-51 55 L122 -17", null, "#fff9eb", 1.1)
    draw("M-98 -1 L-54 49 M64 37 L105 -2", null, "#675f642f", 0.67)
    g.save()
    g.globalCompositeOperation = "source-atop"
    for (let i = 0; i < 16300; i++) {
      const x = rand() * 127,
        y = -20 + rng() * 81
      g.globalAlpha = 0.05 + 0.27 * rng()
      g.fillStyle = rng() < 0.5 ? "#fffdef" : "#65544b"
      g.fillRect(x, y, 0.22 + 1.3 * rng(), 0.24 + 0.28 * rng())
    }
    g.restore()
    return t
  }
  return { wings, boat: paperBoat() }
}
// Local point lists keep the fine paint and the moving specks registered.
export function sample(tile: Tile, count: number, rng: () => number): Sample[] {
  const { im, pen, x, y, w, h, d } = tile,
    rgba = pen.getImageData(0, 0, im.width, im.height).data
  const list: Sample[] = []
  for (let i = 0; i < 650000 && list.length < count; i++) {
    const a = rng() * w,
      b = rng() * h,
      k = 4 * (((b * d) | 0) * im.width + ((a * d) | 0))
    if (!rgba[k + 3]) continue
    const r = rgba[k],
      g = rgba[k + 1],
      blue = rgba[k + 2],
      v = (r + g + blue) / 765
    if (rng() > ((0.12 + 0.88 * v) * rgba[k + 3]) / 255) continue
    list.push({
      x: x + a,
      y: y + b,
      c: blue > r + 5 ? (v > 0.6 ? 3 : 4) : r > blue + 66 ? 5 : r > blue + 33 ? 2 : v > 0.82 ? 0 : 1,
      v,
    })
  }
  return list
}
