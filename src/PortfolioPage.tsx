import { useEffect, useRef, useState } from "react"
import PortfolioScene from "./motion/PortfolioScene"

const PROJECTS = [
  {
    name: "drivebox",
    description: "Zero-compression private file host backed by Google Drive (5 TB) with KV short links, Discord embeds, expiring links, and per-user access keys.",
    meta: "Cloudflare Workers · KV · Drive API",
    url: "https://drivebox.idwhatname.workers.dev",
    study: {
      title: "Picking up a dropped upload",
      problem: "If a connection drops near the end of a large clip, the browser and Google Drive can disagree about how much made it through.",
      solution: "I use the byte count Drive confirms. As long as the tab stays open, the upload can resume from there. If a batch fails, retrying skips the files that already finished.",
    },
  },
  {
    name: "sudo-proxy",
    description: "Multi-platform CORS reverse proxy with header rewriting and optional Turnstile auth.",
    meta: "TypeScript · Nitro · H3",
    url: "https://github.com/TammyIsStuckInMyOven/sudo-proxy",
    study: {
      title: "One proxy across several hosts",
      problem: "Browsers sometimes ask a server for permission before sending the actual request. Handling that check separately on each host would mean maintaining several versions of the same logic.",
      solution: "I put the permission check and header rules in one TypeScript handler. Nitro lets me use that handler on Cloudflare Workers, in a Node app, or inside Docker.",
    },
  },
  {
    name: "websites-fire",
    description: "The source for this site, including the 5,200 particles that turn a DNA helix into a butterfly.",
    meta: "React · TypeScript · Canvas",
    url: "https://github.com/TammyIsStuckInMyOven/websites-fire",
    study: {
      title: "Keeping the butterfly in flight",
      problem: "Try switching themes while the butterfly is moving. Its colors change, but it keeps going from the same spot.",
      solution: "I gave the animation its own clock. React handles the buttons and theme, while Canvas draws the particles. That lets you play with the cat without restarting the 33-second loop.",
    },
  },
]

const SIDE_PROJECTS = [
  {
    name: "Discord-Bot-main",
    description: "Auto-sharded Discord.js v14 server bot with MongoDB and 30+ moderation, music, and utility modules.",
    meta: "Node.js · Discord.js · MongoDB",
    url: "https://github.com/TammyIsStuckInMyOven/Discord-Bot-main",
    study: {
      title: "Finding the command that failed",
      problem: "A ticket command and a music request can fail for very different reasons. With more than 30 command categories, I wanted to know where to start looking.",
      solution: "I grouped related commands into modules and split the bot’s connections into groups called shards. Separate logs for commands, errors and shards help narrow down what happened.",
    },
  },
  {
    name: "rotmgskinslib",
    description: "Curated sprite library of 1,385 Realm of the Mad God character skins in PNG format.",
    meta: "1,385 PNGs · Static Web",
    url: "https://github.com/TammyIsStuckInMyOven/rotmgskinslib",
    study: {
      title: "Two skins with the same name",
      problem: "Both the Warrior and the Knight have a Cyber Cop skin. A filename like cyber-cop.png leaves out which one you want.",
      solution: "I included the ID, class and skin name in each filename. A tool can tell 10081-warrior-cyber-cop.png from 10085-knight-cyber-cop.png just by reading the path.",
    },
  },
]

function ProjectRow({ project }: { project: (typeof PROJECTS)[number] }) {
  const { name, url, meta, description, study } = project
  return (
    <li className="focus-item">
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        className="group/item block -mx-3 rounded-lg px-3 pt-2 transition-colors hover:bg-zinc-100/80 dark:hover:bg-zinc-900/80"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
          <span className="text-sm font-medium text-zinc-900 group-hover/item:underline group-hover/item:underline-offset-4 dark:text-zinc-100">
            {name}
          </span>
          <span className="text-xs text-zinc-500 max-[450px]:w-full dark:text-zinc-400">{meta}</span>
        </div>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{description}</p>
      </a>
      <details name="project-studies" className="group/study">
        <summary
          aria-label={`Case study for ${name}`}
          className="flex w-fit cursor-pointer list-none items-center gap-2 py-2.5 text-xs text-zinc-600 hover:text-zinc-900 group-open/study:text-zinc-900 sm:py-1.5 dark:text-zinc-400 dark:hover:text-zinc-200 dark:group-open/study:text-zinc-200 [&::-webkit-details-marker]:hidden"
        >
          Case study
          <span aria-hidden="true" className="size-1.5 rotate-45 border-b border-r border-current transition-transform group-open/study:rotate-[225deg]" />
        </summary>
        <div className="mt-2 space-y-2 border-l border-zinc-300 pl-4 text-sm leading-[22px] text-zinc-600 dark:border-zinc-700 dark:text-zinc-300 [overflow-wrap:anywhere]">
          <h3 className="font-medium text-zinc-900 dark:text-zinc-100">{study.title}</h3>
          <p>{study.problem}</p>
          <p>{study.solution}</p>
        </div>
      </details>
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
          Outside of class I build small web apps, reverse proxies, and automation tools, and teach math and science.
        </p>

        {/* Projects */}
        <section className="mt-14">
          <h2 className="text-xs font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            Projects
          </h2>
          <ul className="focus-list mt-4 space-y-5">
            {PROJECTS.map((project) => (
              <ProjectRow key={project.name} project={project} />
            ))}
          </ul>

          <details className="group mt-5">
            <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 text-xs text-zinc-400 transition-colors hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-300">
              <span className="inline-block text-[10px] transition-transform group-open:rotate-90">▸</span>
              <span>side projects for fun</span>
            </summary>
            <ul className="focus-list mt-3 space-y-4">
              {SIDE_PROJECTS.map((project) => (
                <ProjectRow key={project.name} project={project} />
              ))}
            </ul>
          </details>
        </section>

        {/* Experience */}
        <section className="mt-14">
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
        <section className="mt-14 space-y-3 text-sm">
          <h2 className="text-xs font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            Currently
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400">
            <span className="text-zinc-900 dark:text-zinc-200">Coursework:</span>{" "}
            BIOL 311 (Genetics), BIOL 371 (Comparative Biology), CHEM 351 (Organic Chemistry I), RELS 203 (Asian Religions).
          </p>
          <p className="text-zinc-600 dark:text-zinc-400">
            <span className="text-zinc-900 dark:text-zinc-200">Stack:</span>{" "}
            TypeScript, JavaScript, Python, React, Next.js, Node.js, Tailwind CSS, MongoDB, Docker.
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
        <footer className="mt-16 border-t border-zinc-200 pt-8 text-sm dark:border-zinc-800">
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
