import { useEffect, useRef, useState } from "react"
import PortfolioScene from "./motion/PortfolioScene"

type PortfolioProject = {
  name: string
  description: string
  meta: string
  url: string
  study: {
    title: string
    challenge: string
    approach: string
    outcome: string
    flow: [string, string, string]
  }
}

const PROJECTS: PortfolioProject[] = [
  {
    name: "drivebox",
    description: "Zero-compression private file host backed by Google Drive (5 TB) with KV short links, Discord embeds, expiring links, and per-user access keys.",
    meta: "Cloudflare Workers · KV · Drive API",
    url: "https://drivebox.idwhatname.workers.dev",
    study: {
      title: "Making my Streamable-style clip host handle paused uploads",
      challenge: "I wanted people to upload and share video clips. Large uploads could pause or get interrupted, so I needed a way for them to continue without sending the whole file again.",
      approach: "The browser uploads in chunks to a resumable Google Drive session. When the upload resumes, the Worker checks how many bytes Drive accepted and continues from that point. Batch retries skip files that already finished.",
      outcome: "An interrupted upload can continue in the same open tab from its saved position, so people do not have to start that clip over.",
      flow: ["Browser sends chunks", "Worker checks offset", "Drive confirms bytes"],
    },
  },
  {
    name: "sudo-proxy",
    description: "Multi-platform CORS reverse proxy with header rewriting and optional Turnstile auth.",
    meta: "TypeScript · Nitro · H3",
    url: "https://github.com/TammyIsStuckInMyOven/sudo-proxy",
    study: {
      title: "Route browser requests through one configurable proxy",
      challenge: "A browser request can be stopped by a CORS preflight before it reaches its destination. Requests also need selected headers forwarded and the response headers adjusted on the way back.",
      approach: "A shared H3 route handles preflight requests, checks optional Turnstile or signed-token access, filters request headers, then forwards the response with adjusted headers.",
      outcome: "One handler contains the request flow. Nitro provides build targets for Cloudflare Workers, Node, and other runtimes.",
      flow: ["Browser request", "H3 proxy route", "Destination response"],
    },
  },
  {
    name: "websites-fire",
    description: "The source for this site, including the 5,200 particles that turn a DNA helix into a butterfly.",
    meta: "React · TypeScript · Canvas",
    url: "https://github.com/TammyIsStuckInMyOven/websites-fire",
    study: {
      title: "Choreograph a 33-second particle animation",
      challenge: "The portfolio animation moves through several distinct forms. Each particle needs a repeatable path so those shapes assemble in time with the scene.",
      approach: "A seeded random source creates 5,200 particles and their choreography. The scene draws a helix, releases the butterfly into a flock, then brings the particles back to form a paper boat.",
      outcome: "The same inputs produce the same animation sequence, so its timing and transitions stay in sync from one playthrough to the next.",
      flow: ["DNA helix", "Butterfly flock", "Paper boat"],
    },
  },
]

const SIDE_PROJECTS: PortfolioProject[] = [
  {
    name: "Discord-Bot-main",
    description: "Auto-sharded Discord.js v14 server bot with MongoDB and 30+ moderation, music, and utility modules.",
    meta: "Node.js · Discord.js · MongoDB",
    url: "https://github.com/TammyIsStuckInMyOven/Discord-Bot-main",
    study: {
      title: "Organize a large Discord bot as it starts up",
      challenge: "A bot with many command categories and event handlers needs a predictable way to load its features and report problems.",
      approach: "A shard manager starts the bot processes. Each bot process loads command and event modules, while separate webhook logs report command, shard, and error activity.",
      outcome: "Startup, feature loading, and runtime reporting each have a distinct place in the project, making the system easier to inspect.",
      flow: ["Shard manager", "Bot processes", "Command & event modules"],
    },
  },
  {
    name: "rotmgskinslib",
    description: "Curated sprite library of 1,385 Realm of the Mad God character skins in PNG format.",
    meta: "1,385 PNGs · Static Web",
    url: "https://github.com/TammyIsStuckInMyOven/rotmgskinslib",
    study: {
      title: "Find the right sprite among 1,385 skins",
      challenge: "Different character classes can have skins with the same display name. Searching by the name alone can point to the wrong sprite.",
      approach: "Each filename includes the skin ID, character class, and skin name, such as 10081-warrior-cyber-cop.png.",
      outcome: "A person or script can identify the exact asset from its filename, then serve the PNG directly from the static library.",
      flow: ["Skin ID", "Character class", "Named PNG"],
    },
  },
]

function ProjectRow({ project }: { project: PortfolioProject }) {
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
        <div className="mt-2 border-l border-zinc-300 pl-4 dark:border-zinc-700">
          <h3 className="text-sm font-medium leading-5 text-zinc-900 dark:text-zinc-100">{study.title}</h3>
          <div className="mt-3 grid grid-cols-1 gap-x-3 gap-y-1.5 text-sm leading-[21px] [overflow-wrap:anywhere] sm:grid-cols-[5.5rem_minmax(0,1fr)] sm:gap-y-2">
            <span className="pt-0.5 text-[10px] font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Challenge</span>
            <p className="text-zinc-600 dark:text-zinc-300">{study.challenge}</p>
            <span className="pt-0.5 text-[10px] font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Approach</span>
            <p className="text-zinc-600 dark:text-zinc-300">{study.approach}</p>
            <span className="pt-0.5 text-[10px] font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Outcome</span>
            <p className="text-zinc-600 dark:text-zinc-300">{study.outcome}</p>
          </div>
          <ol aria-label={`${name} workflow`} className="mt-4 mb-2 flex items-center gap-2 text-[10px] leading-4 text-zinc-500 dark:text-zinc-400">
            {study.flow.map((step, index) => (
              <li key={step} className="flex min-w-0 flex-1 items-center gap-2">
                <span className="min-w-0 leading-4">{step}</span>
                {index < study.flow.length - 1 && <span aria-hidden="true" className="h-px min-w-2 flex-1 bg-zinc-300 dark:bg-zinc-700" />}
              </li>
            ))}
          </ol>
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
