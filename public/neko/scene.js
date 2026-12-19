// Draw the landscape once. Only the fireflies, stars and lake reflections move.
const width = 360
const height = 135
const water = 92
const moon = 116
const base = document.createElement("canvas")
base.width = width
base.height = height
const ctx = base.getContext("2d")
let seed = 678
function random() {
  seed = seed * 16807 % 2147483647
  return seed / 2147483647
}

function gradient(y, bottom, entries) {
  const fill = ctx.createLinearGradient(0, y, 0, bottom)
  for (const [stop, colour] of entries) fill.addColorStop(stop, colour)
  ctx.fillStyle = fill
  ctx.fillRect(0, y, width, bottom - y)
}

function pine(x, bottom, h, colour) {
  ctx.fillStyle = colour
  ctx.fillRect(x, bottom - h, 1, h)
  for (let y = 2; y < h * .91; y++) {
    const radius = Math.floor(y * .16 * (.58 + (y % (h / 5)) / (h / 5) * .65))
    ctx.fillRect(x - radius, bottom - h + y, 2 * radius + 1, 1)
  }
}

gradient(0, water, [[0,"#191d40"], [.36,"#514984"], [.66,"#ac7199"], [.9,"#fda684"], [1,"#ffcf9e"]])
for (let i = 0; i < 130; i++) {
  ctx.fillStyle = i % 4 ? "#d9ddff73" : "#fffacf"
  ctx.fillRect(Math.floor(random()*width), Math.floor(random()*54), 1, 1)
}
for (let r = 34; r >= 11; r -= 4) {
  ctx.beginPath()
  ctx.arc(moon, 46, r, 0, Math.PI * 2)
  ctx.fillStyle = "#ffda9f0b"
  ctx.fill()
}
for (let y = -10; y <= 10; y++) {
  const half = Math.round(Math.sqrt(105 - y * y))
  ctx.fillStyle = "#ffedc4"
  ctx.fillRect(moon - half, 46 + y, half * 2 + 1, 1)
}
for (let i = 0; i < 32; i++) {
  const x = Math.round(random()*width)
  const y = 48 + Math.round(random()*28)
  ctx.fillStyle = "#ffc0a839"
  ctx.fillRect(x, y, 5 + Math.round(random()*40), 1)
  ctx.fillRect(x + 6, y - 1, 4 + Math.round(random()*14), 1)
}

function ridge(points, colour, trees) {
  let segment = 1
  for (let x = 0; x < width; x++) {
    if (x > points[segment][0]) segment++
    const [left, a] = points[segment - 1]
    const [right, b] = points[segment]
    const y = Math.round(a + (x - left) / (right - left) * (b - a)
      + Math.sin(x*.23) + 1.2*Math.cos(x*.48) + random()*1.6)
    ctx.fillStyle = colour
    ctx.fillRect(x,y,1,water-y)
    if (trees && random() < .32) pine(x,y+2,Math.ceil(random()*trees)+3,colour)
  }
}
ridge([[0,55],[25,64],[63,51],[107,76],[142,62],[159,67],[206,43],[267,69],[312,53],[360,61]],"#805d86")
ridge([[0,45],[52,69],[75,66],[120,83],[170,72],[190,75],[258,44],[291,57],[321,49],[360,40]],"#514774")
ridge([[0,63],[45,68],[104,88],[150,85],[224,68],[265,72],[310,58],[360,55]],"#38375d",6)
ridge([[0,53],[57,80],[94,89],[176,91],[245,77],[291,83],[360,48]],"#25294a",10)
gradient(water, height, [[0,"#bd8296"], [.28,"#645785"], [1,"#202441"]])
for (let y = water; y < height; y++) {
  const depth = y - water
  const shift = Math.round((random() - .5) * (5 + depth / 3))
  ctx.globalAlpha = .5
  ctx.drawImage(base, 0, water - depth - 1, width, 1, shift, y, width, 1)
  ctx.globalAlpha = 1
  ctx.fillStyle = "#f9af914a"
  ctx.fillRect(moon - Math.round(random()*24), y, Math.ceil(random()*32), 1)
}
for (let x = 0; x < width; x++) {
  const y = Math.round(114 + Math.sin(x*.11) + Math.min(x, width-x)*.32 + Math.cos(x*.24)*2)
  if (y >= height) continue
  ctx.fillStyle = "#10162c"
  ctx.fillRect(x,y,1,height-y)
  if (random() < .24) pine(x,y+3,Math.round(random()*24)+6,"#10162c")
}
for (const [x,h] of [[2,89],[15,66],[27,78],[47,46],[308,48],[333,76],[350,92],[359,67]]) {
  pine(x,135,h,"#0c1225")
}

export function paint(canvas, t) {
  const screen = canvas.getContext("2d")
  screen.drawImage(base, 0, 0)
  for (let i = 0; i < 35; i++) {
    const pulse = Math.sin(i * 18 + t * 2)
    screen.globalAlpha = .5 + .45 * pulse
    screen.fillStyle = "#ffdf9c"
    screen.fillRect(moon + Math.round(Math.sin(i * 5 + t * .7) * (5 + i * .52)), 93 + i, 1 + i % 7, 1)
    screen.fillStyle = "#fff8bd"
    screen.fillRect(Math.round((i*67)%width + Math.sin(i+t)*2), Math.round(98 + i%26 + Math.cos(i+t)*3), 1, 1)
    screen.fillRect((i*97)%width, (i*73)%45, 1, 1)
  }
  screen.globalAlpha = 1
}
