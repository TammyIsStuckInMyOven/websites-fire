import { useEffect, useRef, useState } from "react"
import PortfolioScene from "./motion/PortfolioScene"

type PortfolioProject = {
  name: string
  description: string
  label: string
  url: string
  external?: boolean
}

const PROJECTS: PortfolioProject[] = [
  {
    name: "neko fps",
    description: "A Windows FPS counter with a tiny cat that reacts to your frame rate.",
    label: "/neko",
    url: "https://abdulla.one/neko/",
  },
  {
    name: "tunnels",
    description: "Find an indoor route across UCalgary, a study spot, or a room you can book.",
    label: "/tunnels",
    url: "https://abdulla.one/tunnels/",
  },
  {
    name: "drivebox",
    description: "Private clip and file host backed by Google Drive with short links and resumable uploads.",
    label: "/drivebox",
    url: "https://abdulla.one/drivebox",
  },
  {
    name: "koi",
    description: "Six hard reaction, aim, memory, and tracking games with global leaderboards.",
    label: "/koi",
    url: "https://abdulla.one/koi/",
  },
  {
    name: "thin section",
    description: "Mitosis microscope game — spot the right stage of the cell cycle in onion root tips.",
    label: "/thin",
    url: "https://abdulla.one/thin/",
  },
  {
    name: "GitHub",
    description: "Source code for these apps along with proxies, bots, and smaller tools.",
    label: "github ↗",
    url: "https://github.com/TammyIsStuckInMyOven",
    external: true,
  },
]

function ProjectRow({ project }: { project: PortfolioProject }) {
  const { name, url, label, description, external } = project
  return (
    <li className="focus-item">
      <a
        href={url}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        className="group/item block -mx-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-zinc-100/80 dark:hover:bg-zinc-900/80"
      >
        <div className="flex items-baseline justify-between gap-4">
          <span className="text-sm font-medium text-zinc-900 group-hover/item:underline group-hover/item:underline-offset-4 dark:text-zinc-100">
            {name}
          </span>
          <span className="shrink-0 font-mono text-xs text-zinc-400 transition-colors group-hover/item:text-zinc-700 dark:text-zinc-500 dark:group-hover/item:text-zinc-300">
            {label}
          </span>
        </div>
        <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">{description}</p>
      </a>
    </li>
  )
}

const EXPERIENCE = [
  { date: "2026 – now", role: "Teacher", org: "Kumon Canada" },
  { date: "2026 – now", role: "Event Assistant", org: "BMO Centre" },
  { date: "2025 – now", role: "Tutor (Youngest Tutor Award)", org: "Tutor Doctor" },
  { date: "2024 – 2026", role: "Customer Service Rep", org: "Calgary Co-op" },
  { date: "2023 – 2025", role: "Teaching Assistant Intern", org: "Horizon Leadership Academy" },
  { date: "High school", role: "Founder & President", org: "Ernest Manning STEM Council" },
]

const COMPLETED_COURSES = [
  { term: "Winter 2026", code: "MATH 211", title: "Linear Methods I", note: "100%" },
  { term: "Winter 2026", code: "CHEM 203", title: "General Chemistry: Change & Equilibrium" },
  { term: "Winter 2026", code: "BIOL 213", title: "Ecology, Evolution, and Biosphere" },
  { term: "Winter 2026", code: "CPSC 217", title: "Intro to Computer Science for Multidisciplinary Studies I" },
  { term: "Winter 2026", code: "RELS 200", title: "Religious Myths & Worldviews" },
  { term: "Fall 2025", code: "MATH 265", title: "University Calculus I" },
  { term: "Fall 2025", code: "CHEM 201", title: "General Chemistry: Structure & Bonding" },
  { term: "Fall 2025", code: "BIOL 211", title: "Biomolecules & Cellular Systems" },
  { term: "Fall 2025", code: "SOCI 201", title: "Introduction to Sociology" },
]

export default function PortfolioPage() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"))
  const nekoRef = useRef<HTMLButtonElement>(null)
  const [copied, setCopied] = useState(false)
  const [imgError, setImgError] = useState(false)
  const [neko, setNeko] = useState("(=^･ω･^=)")
  const nekoTimerRef = useRef<number | null>(null)
  const nekoClickIdxRef = useRef(0)

  const setNekoTemp = (face: string, holdMs?: number) => {
    setNeko(face)
    if (nekoTimerRef.current) window.clearTimeout(nekoTimerRef.current)
    if (holdMs) {
      nekoTimerRef.current = window.setTimeout(() => {
        if (!document.hidden) setNeko("(=^･ω･^=)")
      }, holdMs)
    }
  }

  useEffect(() => {
    const onVis = () => {
      setNekoTemp(document.hidden ? "(=-ω-=) zzz" : "(=^･ω･^=)")
    }
    document.addEventListener("visibilitychange", onVis)
    return () => {
      document.removeEventListener("visibilitychange", onVis)
      if (nekoTimerRef.current) window.clearTimeout(nekoTimerRef.current)
    }
  }, [])

  const toggleTheme = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle("dark", next)
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next ? "#09090b" : "#ffffff")
    try {
      localStorage.setItem("theme", next ? "dark" : "light")
    } catch {
      // ignore
    }
  }

  const copyDiscord = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText("revidents")
      } else {
        const ta = document.createElement("textarea")
        ta.value = "revidents"
        ta.style.position = "fixed"
        ta.style.left = "-9999px"
        document.body.appendChild(ta)
        ta.focus()
        ta.select()
        document.execCommand("copy")
        document.body.removeChild(ta)
      }
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <PortfolioScene dark={dark} nekoRef={nekoRef}>
      <main className="mx-auto max-w-xl px-6 py-16 sm:py-24">
        {/* Header / Intro */}
        <header className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            {!imgError ? (
              <img
                src="/avatar.jpg"
                alt="Abdullah Al Zubaidi"
                onError={() => setImgError(true)}
                className="h-14 w-14 rounded-full object-cover ring-1 ring-zinc-200 dark:ring-zinc-800"
              />
            ) : (
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-zinc-100 text-sm font-medium text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400">
                AA
              </div>
            )}
            <div>
              <span className="neko-berth">
                <button
                  ref={nekoRef}
                  aria-label="Say hello to the neko"
                  type="button"
                  onClick={() => {
                    const faces = ["(=^-ω-^=)", "(=^◡^=)", "(^･o･^)ﾉ”", "(=^･ｪ･^=)"]
                    const next = faces[nekoClickIdxRef.current % faces.length]
                    nekoClickIdxRef.current += 1
                    setNekoTemp(next, 2200)
                  }}
                  onMouseEnter={() => {
                    if (neko === "(=^･ω･^=)") setNeko("(=^･ｪ･^=)")
                  }}
                  onMouseLeave={() => {
                    if (neko === "(=^･ｪ･^=)") setNeko("(=^･ω･^=)")
                  }}
                  className="block cursor-pointer select-none font-mono text-[11px] leading-none text-zinc-400 opacity-80 transition-colors hover:text-zinc-900 hover:opacity-100 dark:text-zinc-500 dark:hover:text-zinc-100"
                >
                  {neko}
                </button>
              </span>
              <h1 className="text-lg font-medium tracking-tight text-zinc-950 dark:text-zinc-50">
                Abdullah Al Zubaidi
              </h1>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Biological Sciences @ UCalgary &middot; Calgary, AB
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="mt-1 text-xs text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            {dark ? "light" : "dark"}
          </button>
        </header>

        <p className="mt-8 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
          Second-year BSc Biological Sciences student at the University of Calgary (2025&ndash;2029).
          Outside of class I build small web apps and tools, and teach math and science.
        </p>

        {/* Projects */}
        <section className="mt-12">
          <h2 className="text-xs font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            Projects
          </h2>
          <ul className="focus-list mt-3 space-y-1">
            {PROJECTS.map((project) => (
              <ProjectRow key={project.name} project={project} />
            ))}
          </ul>
        </section>

        {/* Experience */}
        <section className="mt-12">
          <h2 className="text-xs font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            Experience
          </h2>
          <ul className="focus-list mt-4 space-y-3 text-sm">
            {EXPERIENCE.map((item) => (
              <li
                key={`${item.org}-${item.role}`}
                className="focus-item flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <span className="w-28 shrink-0 text-xs tabular-nums text-zinc-400 dark:text-zinc-500">
                  {item.date}
                </span>
                <span className="text-zinc-800 dark:text-zinc-200">
                  {item.role}{" "}
                  <span className="text-zinc-400 dark:text-zinc-500">&middot; {item.org}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Stack & Coursework */}
        <section className="mt-12 space-y-3 text-sm">
          <h2 className="text-xs font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            Currently
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400">
            <span className="text-zinc-900 dark:text-zinc-200">Coursework:</span>{" "}
            BIOL 311 (Genetics), BIOL 371 (Comparative Biology), CHEM 351 (Organic Chemistry I), RELS 203 (Asian Religions).
          </p>
          <p className="text-zinc-600 dark:text-zinc-400">
            <span className="text-zinc-900 dark:text-zinc-200">Stack:</span>{" "}
            TypeScript, JavaScript, Python, React, Next.js, Node.js, Tailwind CSS, Cloudflare Workers, MongoDB, Docker.
          </p>

          <details className="group pt-2">
            <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 text-xs text-zinc-400 transition-colors hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-300">
              <span className="inline-block text-[10px] transition-transform group-open:rotate-90">▸</span>
              <span>completed courses</span>
            </summary>
            <ul className="focus-list mt-3 space-y-2 text-sm">
              {COMPLETED_COURSES.map((c) => (
                <li
                  key={c.code}
                  className="focus-item flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-6"
                >
                  <span className="w-24 shrink-0 text-xs tabular-nums text-zinc-400 dark:text-zinc-500">
                    {c.code}
                  </span>
                  <span className="text-zinc-700 dark:text-zinc-300">
                    {c.title}
                    {c.note && (
                      <span className="ml-2 text-xs text-zinc-400 dark:text-zinc-500">
                        ({c.note})
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </details>
        </section>

        {/* Links */}
        <footer className="mt-14 border-t border-zinc-200 pt-8 text-sm dark:border-zinc-800">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-zinc-600 dark:text-zinc-400">
            <a
              href="mailto:abdullaaqeelalzubaidi@gmail.com"
              className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
            >
              Email
            </a>
            <a
              href="https://github.com/TammyIsStuckInMyOven"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/abdulla-al-zubaidi-732852298/"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
            >
              LinkedIn
            </a>
            <a
              href="https://instagram.com/3qee.l"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
            >
              Instagram
            </a>
            <button
              type="button"
              onClick={copyDiscord}
              className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
            >
              Discord: revidents {copied ? "(copied)" : ""}
            </button>
          </div>
          <p className="mt-6 text-xs text-zinc-400 dark:text-zinc-600">
            &copy; {new Date().getFullYear()} Abdullah Al Zubaidi
          </p>
        </footer>
      </main>
    </PortfolioScene>
  )
}
