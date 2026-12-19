import { paint } from "./scene.js"

const byId = id => document.getElementById(id)
const canvas = document.querySelector("canvas")
const slider = byId("rate")
const play = byId("play")
const cat = byId("cat")
const theme = byId("theme")
const face = byId("face")
const number = byId("number")
const root = document.documentElement

function setTheme(light) {
  root.classList.toggle("light", light)
  theme.textContent = light ? "Dark" : "Light"
  document.querySelector('meta[name="theme-color"]').content = light ? "#ffffff" : "#09090b"
}
try { setTheme(localStorage.getItem("theme") === "light") } catch { setTheme(false) }
theme.onclick = () => {
  const light = !root.classList.contains("light")
  setTheme(light)
  try { localStorage.setItem("theme", light ? "light" : "dark") } catch {}
}

let petTimer
function pet() {
  clearTimeout(petTimer)
  cat.textContent = "(=^ω^=) ♡"
  petTimer = setTimeout(() => { cat.textContent = "(=^･ω･^=)" }, 1400)
}
cat.onclick = cat.onpointerenter = pet
document.addEventListener("visibilitychange", () => {
  clearTimeout(petTimer)
  cat.textContent = document.hidden ? "(=-ω-=) zzz" : "(=^･ω･^=)"
})

async function load(file) {
  const response = await fetch(file)
  if (!response.ok) throw new Error(file)
  return response.json()
}
load("./latest.json").then(release => {
  byId("version").textContent = "· v" + release.version
  byId("hash").textContent = release.sha256
}).catch(() => { byId("hash").textContent = "Checksum unavailable. Reload to retry." })

paint(canvas, 0)
const styles = await load("./styles.json")
let mode = "Classic"
let colour = "Adaptive"
let playing = !matchMedia("(prefers-reduced-motion: reduce)").matches
let elapsed = 0
let previous = 0
let animation
const examples = [120, 180, 270, 335, 24, 52]

function show() {
  const fps = Number(slider.value)
  const index = styles.cutoffs.filter(limit => fps > limit).length
  const blink = {Classic: .16, Sleepy: .65, Chaos: .1}[mode]
  const blinking = playing && elapsed % 5 > 5 - blink
  const flash = playing && index === 5 && elapsed % 1.6 < .32
  const expression = styles.personalities[mode][flash ? 4 : index]
  face.textContent = blinking && index !== 5 ? "(=-ω-=)" : expression
  face.style.color = styles.colors[colour] || (flash ? "#fff1a3" : styles.adaptive[index])
  number.textContent = fps
  slider.setAttribute("aria-valuetext", fps + " FPS, " + expression)
}

function options(group, choices, select) {
  const buttons = Object.keys(choices).map((name, i) => {
    const button = document.createElement("button")
    button.setAttribute("aria-pressed", String(i === 0))
    if (group === "colours") {
      button.setAttribute("aria-label", name)
      button.title = name
      button.style.setProperty("--swatch", choices[name] || "conic-gradient(#ffaec8,#ffda85,#a5edcb,#99dfff,#c9baff,#ffaec8)")
    } else {
      button.textContent = name
    }
    button.onclick = () => {
      for (const item of buttons) item.setAttribute("aria-pressed", String(item === button))
      select(name)
      byId("hint").textContent = "In the tray menu, choose " + mode + " and " + colour + " to match this preview."
      show()
    }
    byId(group).append(button)
    return button
  })
}
options("modes", styles.personalities, name => { mode = name })
options("colours", styles.colors, name => { colour = name })

function tick(time) {
  if (time - previous >= 60) {
    elapsed += Math.min(.12, (time - previous) / 1000)
    previous = time
    const frame = Math.floor(elapsed / 2.4) % examples.length
    slider.value = examples[frame] + Math.round(Math.sin(elapsed * 4) * 3)
    paint(canvas, elapsed)
    show()
  }
  animation = requestAnimationFrame(tick)
}

function setPlayback(active) {
  cancelAnimationFrame(animation)
  playing = active
  play.textContent = active ? "Pause" : "Play"
  play.setAttribute("aria-label", play.textContent + " FPS preview")
  if (active) animation = requestAnimationFrame(tick)
  show()
}
slider.oninput = () => setPlayback(false)
play.onclick = () => setPlayback(!playing)
setPlayback(playing)
