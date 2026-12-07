import { FormEvent, useEffect, useState } from "react"

type ProjectCategory = "All" | "Web" | "Systems" | "Assets"

interface Project {
  index: string
  name: string
  category: Exclude<ProjectCategory, "All">
  tagline: string
  description: string
  stack: string[]
  repoUrl: string
  liveUrl?: string
}

interface ExperienceItem {
  period: string
  role: string
  org: string
  detail: string
}

interface CourseItem {
  code: string
  title: string
  focus: string
}

const PROFILE = {
  name: "Abdullah Al Zubaidi",
  shortName: "A. Al Zubaidi",
  program: "BSc Biological Sciences",
  university: "University of Calgary",
  graduation: "Class of 2029",
  location: "Calgary, AB",
  photo: "https://i.imgur.com/uNks6y0.png",
  email: "abdullaaqeelalzubaidi@gmail.com",
  github: "https://github.com/TammyIsStuckInMyOven",
  githubHandle: "TammyIsStuckInMyOven",
  linkedin: "https://www.linkedin.com/in/abdulla-al-zubaidi-732852298/",
  instagram: "https://instagram.com/3qee.l",
  discord: "revidents",
  contactEndpoint: "https://formspree.io/f/xzzaplrj",
}

const PROJECTS: Project[] = [
  {
    index: "01",
    name: "sudo-proxy",
    category: "Systems",
    tagline: "Multi-platform CORS reverse proxy",
    description:
      "Lightweight HTTP reverse proxy built on Nitro and H3. Handles CORS preflight and header rewriting, with optional Cloudflare Turnstile and IP-bound HS256 JWT protection across Workers, AWS Lambda, Netlify Edge, and Docker.",
    stack: ["TypeScript", "Nitro", "H3", "jose", "Docker"],
    repoUrl: "https://github.com/TammyIsStuckInMyOven/sudo-proxy",
  },
  {
    index: "02",
    name: "Discord-Bot-main",
    category: "Systems",
    tagline: "Auto-sharded server management bot",
    description:
      "Modular Discord.js v14 bot powered by MongoDB and Lavalink with 30+ command modules spanning moderation, tickets, music playback, leveling, economy, giveaways, and webhook-based shard logging.",
    stack: ["Node.js", "Discord.js v14", "MongoDB", "Erela.js", "Docker"],
    repoUrl: "https://github.com/TammyIsStuckInMyOven/Discord-Bot-main",
  },
  {
    index: "03",
    name: "websites-fire",
    category: "Web",
    tagline: "Personal portfolio & academic site",
    description:
      "This site—designed with an editorial paper-and-ink layout, light/dark theme persistence, responsive typography, and an async Formspree contact flow.",
    stack: ["React 18", "TypeScript", "Vite", "Tailwind CSS"],
    repoUrl: "https://github.com/TammyIsStuckInMyOven/websites-fire",
    liveUrl: "https://abdullahalzubaidi.vercel.app",
  },
  {
    index: "04",
    name: "rotmgskinslib",
    category: "Assets",
    tagline: "1,385 indexed RotMG character sprites",
    description:
      "Curated static library of 1,385 transparent PNG character skins for Realm of the Mad God, structured under deterministic <id>-<class>-<name>.png paths for easy lookup in bots and web tools.",
    stack: ["1,385 PNG Assets", "Static Web", "Asset Indexing"],
    repoUrl: "https://github.com/TammyIsStuckInMyOven/rotmgskinslib",
  },
]

const EXPERIENCE: ExperienceItem[] = [
  {
    period: "Jun 2026 — Present",
    role: "Teacher",
    org: "Kumon Canada",
    detail:
      "Instructing K–12 students across structured math and reading curricula, adapting pacing to build independent problem-solving habits.",
  },
  {
    period: "Apr 2026 — Present",
    role: "Event Assistant",
    org: "BMO Centre",
    detail:
      "Supporting high-volume live event operations, guest logistics, and venue coordination at Calgary's primary convention centre.",
  },
  {
    period: "Sep 2025 — Present",
    role: "Math & Science Tutor",
    org: "Tutor Doctor",
    detail:
      "Delivering individualized one-on-one academic coaching in mathematics and sciences. Recipient of the Youngest Tutor Award (Oct 2025).",
  },
  {
    period: "Jul 2024 — Feb 2026",
    role: "Customer Service Representative",
    org: "Calgary Co-op",
    detail:
      "Managed front-line store operations, customer support, and fast-paced team coordination.",
  },
  {
    period: "Apr 2023 — Jun 2025",
    role: "Teaching Assistant Intern",
    org: "Horizon Leadership Academy",
    detail:
      "Assisted instructors with lesson execution, classroom support, and one-on-one student mentorship over two academic years.",
  },
  {
    period: "High School",
    role: "Founder & President",
    org: "Ernest Manning STEM Council",
    detail:
      "Founded and led the school's student STEM Council, organizing workshops, peer study sessions, and science outreach events.",
  },
]

const COURSEWORK: CourseItem[] = [
  {
    code: "BIOL 311",
    title: "Principles of Genetics",
    focus: "Yeast genetics, Mendelian & molecular inheritance, experimental crosses, quantitative lab analysis.",
  },
  {
    code: "BIOL 371",
    title: "Comparative Biology of Plants & Animals",
    focus: "Evolutionary morphology, physiological adaptations, and comparative organismal systems.",
  },
  {
    code: "CHEM 351",
    title: "Organic Chemistry I",
    focus: "Reaction mechanisms, TLC/Rf analysis, recrystallization, melting-point purity, and formal lab reporting.",
  },
]

const TECH_GROUPS = [
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "HTML5", "CSS3"],
  },
  {
    label: "Frameworks & Runtime",
    items: ["React", "Next.js", "Node.js", "Vite", "Nitro / H3", "Tailwind CSS"],
  },
  {
    label: "Data & Tooling",
    items: ["MongoDB", "Docker", "Cloudflare Workers", "Vercel", "Git & GitHub"],
  },
]

const NAV_ITEMS = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "background", label: "Background" },
  { id: "contact", label: "Contact" },
] as const

function ArrowUpRight({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.5 11.5L11.5 4.5M6 4.5h5.5V10" />
    </svg>
  )
}

function SunIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4" aria-hidden="true">
      <circle cx="10" cy="10" r="3.5" />
      <path
        strokeLinecap="round"
        d="M10 2.5v1.75M10 15.75v1.75M4.7 4.7l1.24 1.24M14.06 14.06l1.24 1.24M2.5 10h1.75M15.75 10h1.75M4.7 15.3l1.24-1.24M14.06 5.94l1.24-1.24"
      />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16.5 11.75A6.5 6.5 0 0 1 8.25 3.5a6.5 6.5 0 1 0 8.25 8.25Z"
      />
    </svg>
  )
}

function SectionHeading({
  number,
  title,
  subtitle,
}: {
  number: string
  title: string
  subtitle?: string
}) {
  return (
    <div className="mb-10 flex flex-col gap-2 border-b border-stone-200 pb-5 dark:border-stone-800 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <span className="font-mono text-xs tracking-wider text-pine dark:text-pine-dark">
          {number}
        </span>
        <h2 className="mt-1 font-serif text-3xl font-medium tracking-tight text-stone-900 dark:text-stone-100 sm:text-4xl">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="max-w-sm text-sm text-stone-600 dark:text-stone-400">
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default function PortfolioPage() {
  const [dark, setDark] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All")
  const [copiedField, setCopiedField] = useState<string | null>(null)
  const [imgFailed, setImgFailed] = useState(false)

  // Contact form state
  const [formState, setFormState] = useState<"idle" | "submitting" | "sent" | "error">("idle")
  const [senderName, setSenderName] = useState("")
  const [senderEmail, setSenderEmail] = useState("")
  const [message, setMessage] = useState("")

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"))
  }, [])

  const toggleTheme = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle("dark", next)
    try {
      localStorage.setItem("theme", next ? "dark" : "light")
    } catch {
      // ignore storage errors
    }
  }

  const copyText = async (key: string, value: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value)
      } else {
        const ta = document.createElement("textarea")
        ta.value = value
        ta.style.position = "fixed"
        ta.style.left = "-9999px"
        document.body.appendChild(ta)
        ta.focus()
        ta.select()
        document.execCommand("copy")
        document.body.removeChild(ta)
      }
      setCopiedField(key)
      window.setTimeout(() => setCopiedField(null), 1800)
    } catch {
      setCopiedField(null)
    }
  }

  const handleContactSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) return
    setFormState("submitting")
    try {
      const res = await fetch(PROFILE.contactEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: senderName,
          email: senderEmail,
          message,
        }),
      })
      if (res.ok) {
        setFormState("sent")
        setSenderName("")
        setSenderEmail("")
        setMessage("")
      } else {
        setFormState("error")
      }
    } catch {
      setFormState("error")
    }
  }

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory)

  const year = new Date().getFullYear()

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#141413] antialiased transition-colors duration-200 dark:bg-[#0E0F0E] dark:text-[#F2F1EC]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FAFAF8]/90 backdrop-blur-md dark:border-stone-800/80 dark:bg-[#0E0F0E]/90">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3.5 sm:px-8">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-sm font-medium tracking-tight text-stone-900 dark:text-stone-100"
          >
            <span className="h-2 w-2 rounded-full bg-pine dark:bg-pine-dark" aria-hidden="true" />
            <span>{PROFILE.name}</span>
          </a>

          <div className="flex items-center gap-1 sm:gap-6">
            <nav className="hidden items-center gap-6 text-sm text-stone-600 dark:text-stone-400 sm:flex">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="transition-colors hover:text-stone-950 dark:hover:text-stone-100"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-stone-200 text-stone-600 transition-colors hover:border-stone-300 hover:text-stone-900 dark:border-stone-800 dark:text-stone-400 dark:hover:border-stone-700 dark:hover:text-stone-100"
            >
              {dark ? <SunIcon /> : <MoonIcon />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-stone-200 text-stone-600 dark:border-stone-800 dark:text-stone-400 sm:hidden"
            >
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" d="M5 5l10 10M15 5L5 15" />
                ) : (
                  <path strokeLinecap="round" d="M3.5 6h13M3.5 10h13M3.5 14h13" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <nav className="border-t border-stone-200 bg-[#FAFAF8] px-5 py-3 dark:border-stone-800 dark:bg-[#0E0F0E] sm:hidden">
            <div className="flex flex-col gap-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1 text-stone-700 dark:text-stone-300"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        {/* Hero */}
        <section className="bg-editorial-grid border-b border-stone-200 dark:border-stone-800">
          <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
              {/* Left Column — Editorial Intro */}
              <div className="lg:col-span-7">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-pine dark:text-pine-dark">
                  {PROFILE.program} &middot; {PROFILE.university}
                </p>

                <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.12] tracking-tight text-stone-950 dark:text-stone-50 sm:text-5xl lg:text-[3.35rem]">
                  Biology student &amp; developer building practical tools for the web.
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-stone-600 dark:text-stone-400">
                  I&rsquo;m <span className="font-medium text-stone-900 dark:text-stone-100">{PROFILE.name}</span>, a
                  second-year Biological Sciences undergraduate in {PROFILE.location}. Outside the lab, I build
                  TypeScript web apps, reverse proxies, and automation bots&mdash;and teach K&ndash;12 math and science.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-md bg-stone-900 px-4 py-2.5 text-sm font-medium text-stone-50 transition-colors hover:bg-pine dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-pine-dark"
                  >
                    <span>Selected Projects</span>
                    <span aria-hidden="true">&darr;</span>
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-md border border-stone-300 bg-white px-4 py-2.5 text-sm font-medium text-stone-800 transition-colors hover:border-stone-900 dark:border-stone-700 dark:bg-[#161716] dark:text-stone-200 dark:hover:border-stone-400"
                  >
                    Get in touch
                  </a>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-stone-200/80 pt-6 text-sm text-stone-600 dark:border-stone-800 dark:text-stone-400">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-stone-950 dark:hover:text-stone-100"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-stone-950 dark:hover:text-stone-100"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight />
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1 transition-colors hover:text-stone-950 dark:hover:text-stone-100"
                  >
                    <span>Email</span>
                    <ArrowUpRight />
                  </a>
                </div>
              </div>

              {/* Right Column — Framed Portrait & Ledger */}
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-lg border border-stone-200 bg-white dark:border-stone-800 dark:bg-[#161716]">
                  <div className="flex items-center gap-4 border-b border-stone-200 p-5 dark:border-stone-800">
                    {!imgFailed ? (
                      <img
                        src={PROFILE.photo}
                        alt={PROFILE.name}
                        referrerPolicy="no-referrer"
                        onError={() => setImgFailed(true)}
                        className="h-16 w-16 shrink-0 rounded-md object-cover ring-1 ring-stone-200 dark:ring-stone-700"
                      />
                    ) : (
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-md bg-stone-100 font-serif text-xl font-medium text-stone-700 dark:bg-stone-800 dark:text-stone-300">
                        AA
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="truncate font-medium text-stone-900 dark:text-stone-100">
                        {PROFILE.name}
                      </p>
                      <p className="truncate text-sm text-stone-500 dark:text-stone-400">
                        {PROFILE.university} &middot; {PROFILE.graduation}
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-pine dark:text-pine-dark">
                        {PROFILE.location}
                      </p>
                    </div>
                  </div>

                  <dl className="divide-y divide-stone-200 text-sm dark:divide-stone-800">
                    <div className="flex items-baseline justify-between gap-4 px-5 py-3">
                      <dt className="font-mono text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400">
                        Degree
                      </dt>
                      <dd className="text-right text-stone-800 dark:text-stone-200">
                        BSc Biological Sciences
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 px-5 py-3">
                      <dt className="font-mono text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400">
                        Currently
                      </dt>
                      <dd className="text-right text-stone-800 dark:text-stone-200">
                        Kumon &middot; Tutor Doctor &middot; BMO
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 px-5 py-3">
                      <dt className="font-mono text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400">
                        Focus
                      </dt>
                      <dd className="text-right text-stone-800 dark:text-stone-200">
                        Life Sciences, Web &amp; Tooling
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 px-5 py-3">
                      <dt className="font-mono text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400">
                        Seeking
                      </dt>
                      <dd className="text-right font-medium text-pine dark:text-pine-dark">
                        Summer 2027 Research
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <SectionHeading
              number="01 / WORK"
              title="Selected Projects"
              subtitle="Public repositories covering web applications, edge proxies, Discord automation, and game asset tooling."
            />

            {/* Filter Bar */}
            <div className="mb-8 flex flex-wrap items-center gap-2">
              {(["All", "Systems", "Web", "Assets"] as ProjectCategory[]).map((cat) => {
                const active = activeCategory === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-md px-3 py-1.5 font-mono text-xs transition-colors ${
                      active
                        ? "bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-950"
                        : "border border-stone-200 bg-white text-stone-600 hover:border-stone-400 hover:text-stone-900 dark:border-stone-800 dark:bg-[#161716] dark:text-stone-400 dark:hover:border-stone-600 dark:hover:text-stone-100"
                    }`}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {filteredProjects.map((project) => (
                <article
                  key={project.name}
                  className="group flex flex-col justify-between rounded-lg border border-stone-200 bg-white p-6 transition-colors hover:border-stone-400 dark:border-stone-800 dark:bg-[#161716] dark:hover:border-stone-600"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-stone-400 dark:text-stone-500">
                        {project.index} &middot; {project.category}
                      </span>
                      <div className="flex items-center gap-3 text-xs font-medium">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-pine transition-opacity hover:opacity-75 dark:text-pine-dark"
                          >
                            <span>Live</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-stone-600 transition-colors hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100"
                        >
                          <span>Source</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      </div>
                    </div>

                    <h3 className="mt-3 font-serif text-2xl font-medium tracking-tight text-stone-900 dark:text-stone-100">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:underline hover:decoration-stone-400 hover:underline-offset-4"
                      >
                        {project.name}
                      </a>
                    </h3>
                    <p className="mt-1 text-sm font-medium text-stone-500 dark:text-stone-400">
                      {project.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-1.5 border-t border-stone-100 pt-4 dark:border-stone-800/80">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded bg-stone-100 px-2 py-0.5 font-mono text-[11px] text-stone-700 dark:bg-stone-800/80 dark:text-stone-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Experience */}
        <section
          id="experience"
          className="scroll-mt-20 border-t border-stone-200 bg-white py-20 dark:border-stone-800 dark:bg-[#121312] sm:py-24"
        >
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <SectionHeading
              number="02 / EXPERIENCE"
              title="Teaching, Operations & Leadership"
              subtitle="Roles spanning STEM education, student mentorship, and high-volume event operations in Calgary."
            />

            <ol className="divide-y divide-stone-200 dark:divide-stone-800">
              {EXPERIENCE.map((item) => (
                <li
                  key={`${item.org}-${item.role}`}
                  className="grid grid-cols-1 gap-2 py-6 first:pt-0 last:pb-0 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="sm:col-span-4">
                    <p className="font-mono text-xs text-stone-500 dark:text-stone-400">
                      {item.period}
                    </p>
                    <p className="mt-1 text-sm font-medium text-stone-900 dark:text-stone-100">
                      {item.org}
                    </p>
                  </div>
                  <div className="sm:col-span-8">
                    <h3 className="text-base font-medium text-stone-900 dark:text-stone-100">
                      {item.role}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Background: Coursework & Tech Stack */}
        <section id="background" className="scroll-mt-20 border-t border-stone-200 py-20 dark:border-stone-800 sm:py-24">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <SectionHeading
              number="03 / BACKGROUND"
              title="Academic & Technical Foundation"
              subtitle="Bridging undergraduate biological sciences coursework with full-stack software development."
            />

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              {/* Academic Coursework */}
              <div className="lg:col-span-7">
                <h3 className="font-mono text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  Selected University of Calgary Coursework
                </h3>
                <div className="mt-4 divide-y divide-stone-200 rounded-lg border border-stone-200 bg-white dark:divide-stone-800 dark:border-stone-800 dark:bg-[#161716]">
                  {COURSEWORK.map((course) => (
                    <div key={course.code} className="p-5">
                      <div className="flex flex-wrap items-baseline gap-2.5">
                        <span className="font-mono text-xs font-medium text-pine dark:text-pine-dark">
                          {course.code}
                        </span>
                        <h4 className="text-sm font-medium text-stone-900 dark:text-stone-100">
                          {course.title}
                        </h4>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                        {course.focus}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Stack */}
              <div className="lg:col-span-5">
                <h3 className="font-mono text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  Software &amp; Tooling
                </h3>
                <div className="mt-4 space-y-5 rounded-lg border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-[#161716]">
                  {TECH_GROUPS.map((group) => (
                    <div key={group.label}>
                      <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                        {group.label}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="rounded border border-stone-200 bg-[#FAFAF8] px-2.5 py-1 font-mono text-xs text-stone-800 dark:border-stone-700/80 dark:bg-[#0E0F0E] dark:text-stone-200"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="scroll-mt-20 border-t border-stone-200 bg-white py-20 dark:border-stone-800 dark:bg-[#121312] sm:py-24"
        >
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <SectionHeading
              number="04 / CONTACT"
              title="Get in Touch"
              subtitle="Open to undergraduate research opportunities, collaborations, and software projects."
            />

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              {/* Direct Channels */}
              <div className="space-y-6 lg:col-span-5">
                <p className="text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                  Whether you&rsquo;re reaching out about a research lab placement, a software project, or tutoring,
                  feel free to email directly or send a note through the form.
                </p>

                <dl className="divide-y divide-stone-200 border-y border-stone-200 text-sm dark:divide-stone-800 dark:border-stone-800">
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="font-mono text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      Email
                    </dt>
                    <dd className="flex items-center gap-2">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="truncate text-stone-900 underline decoration-stone-300 underline-offset-4 hover:decoration-stone-900 dark:text-stone-100 dark:decoration-stone-700 dark:hover:decoration-stone-200"
                      >
                        {PROFILE.email}
                      </a>
                      <button
                        type="button"
                        onClick={() => copyText("email", PROFILE.email)}
                        className="rounded border border-stone-200 px-2 py-0.5 font-mono text-[11px] text-stone-600 hover:border-stone-400 dark:border-stone-700 dark:text-stone-400"
                      >
                        {copiedField === "email" ? "Copied" : "Copy"}
                      </button>
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="font-mono text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      GitHub
                    </dt>
                    <dd>
                      <a
                        href={PROFILE.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-stone-900 hover:text-pine dark:text-stone-100 dark:hover:text-pine-dark"
                      >
                        <span>@{PROFILE.githubHandle}</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="font-mono text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      LinkedIn
                    </dt>
                    <dd>
                      <a
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-stone-900 hover:text-pine dark:text-stone-100 dark:hover:text-pine-dark"
                      >
                        <span>Abdulla Al Zubaidi</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="font-mono text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      Discord
                    </dt>
                    <dd className="flex items-center gap-2">
                      <span className="font-mono text-xs text-stone-800 dark:text-stone-200">
                        {PROFILE.discord}
                      </span>
                      <button
                        type="button"
                        onClick={() => copyText("discord", PROFILE.discord)}
                        className="rounded border border-stone-200 px-2 py-0.5 font-mono text-[11px] text-stone-600 hover:border-stone-400 dark:border-stone-700 dark:text-stone-400"
                      >
                        {copiedField === "discord" ? "Copied" : "Copy"}
                      </button>
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="font-mono text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      Instagram
                    </dt>
                    <dd>
                      <a
                        href={PROFILE.instagram}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-stone-900 hover:text-pine dark:text-stone-100 dark:hover:text-pine-dark"
                      >
                        <span>@3qee.l</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Async Formspree Form */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleContactSubmit}
                  className="space-y-4 rounded-lg border border-stone-200 bg-[#FAFAF8] p-6 dark:border-stone-800 dark:bg-[#161716]"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-xs uppercase tracking-wider text-stone-600 dark:text-stone-400"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-pine focus:outline-none dark:border-stone-700 dark:bg-[#0E0F0E] dark:text-stone-100 dark:placeholder:text-stone-500 dark:focus:border-pine-dark"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-xs uppercase tracking-wider text-stone-600 dark:text-stone-400"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-pine focus:outline-none dark:border-stone-700 dark:bg-[#0E0F0E] dark:text-stone-100 dark:placeholder:text-stone-500 dark:focus:border-pine-dark"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-xs uppercase tracking-wider text-stone-600 dark:text-stone-400"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="What are you working on?"
                      className="mt-1.5 w-full resize-y rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-pine focus:outline-none dark:border-stone-700 dark:bg-[#0E0F0E] dark:text-stone-100 dark:placeholder:text-stone-500 dark:focus:border-pine-dark"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={formState === "submitting"}
                      className="inline-flex items-center justify-center rounded-md bg-stone-900 px-5 py-2.5 text-sm font-medium text-stone-50 transition-colors hover:bg-pine disabled:opacity-60 dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-pine-dark"
                    >
                      {formState === "submitting" ? "Sending..." : "Send Message"}
                    </button>

                    {formState === "sent" && (
                      <p className="text-sm font-medium text-pine dark:text-pine-dark">
                        Message sent—thanks for reaching out.
                      </p>
                    )}
                    {formState === "error" && (
                      <p className="text-sm text-red-600 dark:text-red-400">
                        Something went wrong. Please email directly instead.
                      </p>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-200 py-8 dark:border-stone-800">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-2 px-5 text-xs text-stone-500 dark:text-stone-400 sm:flex-row sm:items-center sm:px-8">
          <p>&copy; {year} {PROFILE.name}</p>
          <p className="font-mono">
            {PROFILE.location} &middot; Built with React, TypeScript &amp; Tailwind
          </p>
        </div>
      </footer>
    </div>
  )
}
