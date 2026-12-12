import { createScene } from "./scene"
import { period } from "./particles"

export function mountAnimation(
  canvas: HTMLCanvasElement,
  neko: HTMLButtonElement,
  stage: HTMLElement,
  onTime: (time: number) => void,
) {
  const scene = createScene(canvas, neko, stage)
  let time = 0,
    frame = 0,
    playing = false,
    previous = 0

  function render() {
    scene.paint(time)
    onTime(time)
  }
  function tick(now: number) {
    const elapsed = now - previous
    if (!previous || elapsed >= scene.frameInterval) {
      if (previous) time = (time + Math.min(120, elapsed) / 1000) % period
      previous = now
      render()
    }
    frame = requestAnimationFrame(tick)
  }
  function schedule() {
    const active = playing && !document.hidden && !scene.hidden
    if (active && !frame) {
      previous = 0
      frame = requestAnimationFrame(tick)
    } else if (!active && frame) {
      cancelAnimationFrame(frame)
      frame = 0
    }
  }
  function resize() {
    scene.resize()
    render()
    schedule()
  }
  function scroll() {
    scene.adjustScroll()
    if (!frame) render()
    schedule()
  }
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  observer.observe(neko)
  window.addEventListener("scroll", scroll, { passive: true })
  document.addEventListener("visibilitychange", schedule)
  return {
    update(dark: boolean, expanded: boolean) {
      scene.configure({ light: !dark, artwork: expanded })
      render()
      schedule()
    },
    play(active: boolean) {
      playing = active
      schedule()
    },
    seek(seconds: number) {
      time = seconds
      previous = 0
      render()
    },
    dispose() {
      cancelAnimationFrame(frame)
      observer.disconnect()
      document.removeEventListener("visibilitychange", schedule)
      window.removeEventListener("scroll", scroll)
      scene.dispose()
    },
  }
}
