import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from "react"
import type { mountAnimation } from "./playback"
import "./motion.css"

const chapters = [
  { name: "DNA", at: 0, start: 0 },
  { name: "Butterfly", at: 10.9, start: 7.98 },
  { name: "Flight", at: 18.8, start: 16.65 },
  { name: "Neko", at: 19.8, start: 19.8 },
  { name: "Boat", at: 25.3, start: 24.1 },
]
type Player = ReturnType<typeof mountAnimation>
type Props = { dark: boolean; nekoRef: RefObject<HTMLButtonElement>; children: ReactNode }

export default function PortfolioScene({ dark, nekoRef, children }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const [player, setPlayer] = useState<Player | null>(null)
  const [unavailable, setUnavailable] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [playing, setPlaying] = useState(() => !matchMedia("(prefers-reduced-motion: reduce)").matches)
  const [chapter, setChapter] = useState(0)

  // Loading and drawing are independent of React updates to the page or the neko.
  useEffect(() => {
    let disposed = false
    let active: Player | undefined
    let current = 0
    import("./playback")
      .then(({ mountAnimation }) => {
        if (disposed || !canvas.current || !nekoRef.current || !stage.current) return
        active = mountAnimation(canvas.current, nekoRef.current, stage.current, (time) => {
          let next = 0
          while (time < 28.7 && next + 1 < chapters.length && time >= chapters[next + 1].start) next++
          if (next !== current) {
            current = next
            setChapter(next)
          }
        })
        setPlayer(active)
      })
      .catch((error) => {
        if (!disposed) setUnavailable(true)
        console.warn("Portfolio animation unavailable", error)
      })
    return () => {
      disposed = true
      active?.dispose()
    }
  }, [nekoRef])

  useLayoutEffect(() => {
    player?.update(dark, expanded)
  }, [player, dark, expanded])
  useEffect(() => {
    player?.play(playing)
  }, [player, playing])
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)")
    const reduce = () => {
      if (preference.matches) setPlaying(false)
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExpanded(false)
    }
    preference.addEventListener("change", reduce)
    document.addEventListener("keydown", escape)
    return () => {
      preference.removeEventListener("change", reduce)
      document.removeEventListener("keydown", escape)
    }
  }, [])
  const label = expanded ? "Show portfolio" : "View animation alone"
  return (
    <div
      ref={stage}
      className="portfolio min-h-screen bg-white text-zinc-900 antialiased dark:bg-zinc-950 dark:text-zinc-100"
      data-expanded={expanded}
      data-motion={!unavailable}
    >
      <canvas ref={canvas} className="flight-canvas" aria-hidden="true" />
      {children}
      {player && (
        <nav className="motion-controls" aria-label="Animation controls">
          {expanded && (
            <div className="chapters">
              {chapters.map(({ name, at }, i) => (
                <button
                  type="button"
                  key={name}
                  aria-current={chapter === i ? "true" : undefined}
                  onClick={() => player.seek(at)}
                >
                  {name}
                </button>
              ))}
            </div>
          )}
          <button
            type="button"
            className="playback"
            aria-label={playing ? "Pause animation" : "Play animation"}
            onClick={() => setPlaying((value) => !value)}
          >
            <svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true">
              <path d={playing ? "M4 2h2.5v12H4zm5.5 0H12v12H9.5z" : "M4 1.5 14 8 4 14.5Z"} />
            </svg>
            <span>{playing ? "Pause" : "Play"}</span>
          </button>
          <button
            type="button"
            className="expand"
            aria-label={label}
            title={label}
            aria-pressed={expanded}
            onClick={() => setExpanded((value) => !value)}
          >
            <svg
              viewBox="0 0 18 18"
              width="15"
              height="15"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.4"
              fill="none"
              aria-hidden="true"
            >
              <path
                d={expanded ? "M7 2v5H2m14 0h-5V2m0 14v-5h5M2 11h5v5" : "M2 7V2h5m4 0h5v5m0 4v5h-5m-4 0H2v-5"}
              />
            </svg>
          </button>
        </nav>
      )}
    </div>
  )
}
