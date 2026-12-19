import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ReactLenis } from 'lenis/react';
import {
  Mail,
  Linkedin,
  Facebook,
  Download,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  GraduationCap,
  Globe,
  Smartphone,
  Monitor,
  Workflow,
} from 'lucide-react';

import { ScrollProgress } from './components/ui/scroll-progress';
import { ScrollReveal } from './components/ui/scroll-reveal';
import { AIChatbot } from './components/ui/ai-chatbot';
import { NavBar } from './components/nav-bar';
import { StatusBar } from './components/status-bar';
import { SectionHeader } from './components/section-header';
import { GhostMark } from './components/ghost-mark';
import {
  personalInfo,
  type Project,
  type ProjectCategory,
  type ProjectStatus,
} from './data/personal-information';
import { useTheme } from './hooks/use-theme-hook';

type Tone = 'type' | 'function' | 'string' | 'number' | 'keyword';

const toneText: Record<Tone, string> = {
  type: 'text-accent-type',
  function: 'text-accent-function',
  string: 'text-accent-string',
  number: 'text-accent-number',
  keyword: 'text-accent-keyword',
};

const toneVar: Record<Tone, string> = {
  type: 'var(--accent-type)',
  function: 'var(--accent-function)',
  string: 'var(--accent-string)',
  number: 'var(--accent-number)',
  keyword: 'var(--accent-keyword)',
};

const tonesInOrder: Tone[] = ['type', 'function', 'string', 'keyword', 'number'];

const statusTone: Record<ProjectStatus, Tone> = {
  Live: 'string',
  Beta: 'number',
  'Open source': 'function',
  Download: 'type',
  'In development': 'keyword',
};

const services = [
  {
    icon: Globe,
    title: 'Web applications',
    body: 'Platforms, dashboards and sites built on React, Node.js or Laravel, structured to keep growing after launch.',
  },
  {
    icon: Smartphone,
    title: 'Mobile apps',
    body: 'Cross-platform apps in Flutter and React Native, from OBD-II car diagnostics to community management.',
  },
  {
    icon: Monitor,
    title: 'Desktop apps',
    body: 'Windows tools built with Electron and Rust, like Stillwave for noise cancellation and Diskuick for SSD upkeep.',
  },
  {
    icon: Workflow,
    title: 'Automation',
    body: 'Custom scripts and tools that take over repetitive work like sales reporting and web scraping, so your team does not have to.',
  },
];

const categoryFilters: Array<'All' | ProjectCategory> = ['All', 'Web', 'Mobile', 'Desktop', 'Games', 'Tooling'];

function linkLabel(p: Project) {
  if (!p.link) return null;
  if (p.status === 'Download') return 'Download';
  if (p.status === 'Beta') return 'Get the beta';
  if (p.link.includes('github.com')) return 'View on GitHub';
  return 'Visit site';
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const tone = tonesInOrder[index % tonesInOrder.length];
  const label = linkLabel(project);
  const sTone = statusTone[project.status];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-border-strong hover:shadow-[0_24px_50px_-28px_rgb(var(--glow)/0.5)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-bg-inset">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.projectName} screenshot`}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center gap-3"
            style={{
              background: `radial-gradient(ellipse at 50% 35%, color-mix(in oklab, ${toneVar[tone]} 24%, transparent), transparent 70%)`,
            }}
          >
            <GhostMark size={44} className={`${toneText[tone]} motion-safe:animate-float`} />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-subtle">
              Preview coming soon
            </span>
          </div>
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-surface/70 to-transparent" />
        <span
          className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-border bg-bg-elevated/80 px-2.5 py-1 font-mono text-[11px] backdrop-blur ${toneText[sTone]}`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          {project.status}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-subtle">{project.category}</p>
        <h3 className="font-display mt-1.5 text-2xl leading-tight text-fg">
          {project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="after:absolute after:inset-0 after:content-['']"
            >
              {project.projectName}
            </a>
          ) : (
            project.projectName
          )}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-fg-muted">{project.description}</p>

        {project.tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {project.tags.map((t) => (
              <li
                key={t}
                className="rounded-md border border-border bg-bg-inset px-2 py-0.5 font-mono text-[11px] text-fg-muted"
              >
                {t}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto pt-5">
          {label ? (
            <span className={`inline-flex items-center gap-1.5 text-sm font-semibold ${toneText[tone]}`}>
              {label}
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          ) : (
            <span className="text-sm text-fg-subtle">Details coming soon</span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function App() {
  const getIconUrl = (icon: string) =>
    `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon}/${icon}-original.svg`;

  const skillCategories = [
    { key: 'languages', title: 'Languages', items: personalInfo.technicalSkills.languages },
    { key: 'frontend', title: 'Frontend', items: personalInfo.technicalSkills.frontend },
    { key: 'backend', title: 'Backend', items: personalInfo.technicalSkills.backend },
    { key: 'mobile', title: 'Mobile & desktop', items: personalInfo.technicalSkills.mobile },
    { key: 'database', title: 'Databases', items: personalInfo.technicalSkills.database },
  ];

  const techCount = skillCategories.reduce((n, c) => n + c.items.length, 0);
  const { theme } = useTheme();
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');

  const projects = personalInfo.projects;
  const counts = useMemo(() => {
    const map: Record<string, number> = { All: projects.length };
    for (const p of projects) map[p.category] = (map[p.category] ?? 0) + 1;
    return map;
  }, [projects]);
  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <main className="bg-bg text-fg min-h-screen overflow-x-clip">
      <ReactLenis root />
      <ScrollProgress />

      {/* Ambient fog behind everything */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="motion-safe:animate-drift absolute -top-40 left-[8%] h-[34rem] w-[34rem] rounded-full bg-accent-type/[0.09] blur-[130px]" />
        <div className="motion-safe:animate-drift absolute top-[35%] -right-40 h-[30rem] w-[30rem] rounded-full bg-accent-function/[0.08] blur-[130px] [animation-delay:-9s]" />
        <div className="motion-safe:animate-drift absolute -bottom-40 left-[20%] h-[28rem] w-[28rem] rounded-full bg-accent-string/[0.06] blur-[130px] [animation-delay:-16s]" />
      </div>

      <NavBar />
      <AIChatbot />

      {/* Hero */}
      <section
        id="home"
        className="relative z-10 flex min-h-screen items-center px-4 pb-16 pt-28 sm:px-6"
      >
        <div className="mx-auto grid w-full max-w-5xl items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-8">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3.5 py-1.5 text-xs text-fg-muted backdrop-blur"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-string opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-string" />
              </span>
              Available for new projects
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display mt-6 text-[2.9rem] leading-[1.02] sm:text-7xl lg:text-[5.2rem]"
            >
              Web and mobile apps that{' '}
              <em
                className="not-italic bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    'linear-gradient(100deg, var(--accent-type), var(--accent-function) 55%, var(--accent-string))',
                }}
              >
                stay with
              </em>{' '}
              your users.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-fg-muted sm:text-lg"
            >
              I&apos;m Glenson, a full-stack developer in Cagayan de Oro. I take ideas from rough sketch to shipped
              product, and automate the repetitive work around it.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-accent-type px-6 py-3.5 text-sm font-semibold text-bg shadow-[0_0_36px_-6px_rgb(var(--glow)/0.55)] transition-all duration-300 hover:shadow-[0_0_46px_-4px_rgb(var(--glow)/0.75)]"
              >
                Start a project
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-border-strong px-6 py-3.5 text-sm font-semibold text-fg transition-colors duration-300 hover:bg-surface-hover"
              >
                See my work
              </a>
              <a
                href="/Ansin_Glenson_CV.pdf"
                download
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-2 py-3 text-sm text-fg-muted transition-colors hover:text-fg"
              >
                <Download size={15} />
                Resume
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="mt-12 font-mono text-xs leading-relaxed text-fg-subtle"
            >
              React · Node.js · TypeScript · Laravel · Flutter
            </motion.p>
          </div>

          {/* Apparition portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto w-full max-w-[19rem] lg:max-w-none"
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-6 top-10 bottom-0 rounded-full bg-accent-type/25 blur-[70px]"
            />
            <div className="motion-safe:animate-float relative">
              <div
                className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-3xl border border-border-strong bg-surface"
                style={{
                  WebkitMaskImage: 'linear-gradient(to bottom, #000 62%, transparent 100%)',
                  maskImage: 'linear-gradient(to bottom, #000 62%, transparent 100%)',
                }}
              >
                <AnimatePresence mode="sync">
                  <motion.img
                    key={theme}
                    width="1000"
                    height="1000"
                    alt={personalInfo.name}
                    src={theme === 'dark' ? personalInfo.photo.dark : personalInfo.photo.light}
                    className={`absolute inset-0 h-full w-full object-cover ${
                      theme === 'light' ? 'object-[50%_24%] scale-[1.14]' : ''
                    }`}
                    initial={{ opacity: 0, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, filter: 'blur(10px)' }}
                    transition={{ duration: 0.7, ease: 'easeInOut' }}
                  />
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative z-10 px-4 pb-24 pt-8 sm:px-6 sm:pb-32">
        <div className="mx-auto max-w-5xl">
          <SectionHeader
            eyebrow="About"
            title="Code is how I turn ideas into things people use."
          />

          <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            <ScrollReveal delay={0.1}>
              <div className="space-y-5 text-base leading-relaxed text-fg-muted sm:text-lg">
                <p>{personalInfo.about.paragraph1}</p>
                <p>{personalInfo.about.paragraph2}</p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="rounded-2xl border border-border bg-surface/80 p-6 backdrop-blur">
                <dl className="space-y-5">
                  <div className="flex gap-3">
                    <MapPin size={18} className="mt-0.5 shrink-0 text-accent-type" />
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-subtle">Based in</dt>
                      <dd className="mt-1 text-sm text-fg">{personalInfo.location}</dd>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <GraduationCap size={18} className="mt-0.5 shrink-0 text-accent-function" />
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-subtle">Studied at</dt>
                      <dd className="mt-1 text-sm text-fg">{personalInfo.university}</dd>
                    </div>
                  </div>
                </dl>
                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-6">
                  <div>
                    <p className="font-display text-4xl text-fg">{projects.length}</p>
                    <p className="mt-1 text-xs text-fg-subtle">projects built</p>
                  </div>
                  <div>
                    <p className="font-display text-4xl text-fg">{techCount}</p>
                    <p className="mt-1 text-xs text-fg-subtle">technologies used</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="relative z-10 px-4 pb-24 sm:px-6 sm:pb-32">
        <div className="mx-auto max-w-5xl">
          <SectionHeader
            eyebrow="What I do"
            title="Four ways I can help your team ship."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ icon: Icon, title, body }, i) => (
              <ScrollReveal key={title} delay={0.08 * i}>
                <div className="group h-full rounded-2xl border border-border bg-surface/80 p-6 backdrop-blur transition-colors duration-300 hover:border-border-strong">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent-type/25 bg-accent-type/10 text-accent-type transition-colors duration-300 group-hover:bg-accent-type/20">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-display mt-5 text-2xl text-fg">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">{body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="relative z-10 px-4 pb-24 sm:px-6 sm:pb-32">
        <div className="mx-auto max-w-5xl">
          <SectionHeader
            eyebrow="Selected work"
            title="Things I've built and shipped."
            description="Live products, downloadable apps and open source tools. Screenshots for the newer projects are on their way."
          />

          <div
            role="group"
            aria-label="Filter projects by category"
            className="mt-10 flex flex-wrap gap-2"
          >
            {categoryFilters
              .filter((c) => counts[c])
              .map((c) => {
                const on = filter === c;
                return (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setFilter(c)}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors duration-200 ${
                      on
                        ? 'border-accent-type/50 bg-accent-type/15 text-fg'
                        : 'border-border text-fg-muted hover:border-border-strong hover:text-fg'
                    }`}
                  >
                    {c}
                    <span className="font-mono text-[11px] text-fg-subtle">{counts[c]}</span>
                  </button>
                );
              })}
          </div>

          <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((p) => (
                <ProjectCard key={p.projectName} project={p} index={projects.indexOf(p)} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Skills */}
      <section id="tech-stack" className="relative z-10 px-4 pb-24 sm:px-6 sm:pb-32">
        <div className="mx-auto max-w-5xl">
          <SectionHeader
            eyebrow="Toolbox"
            title="The stack behind the work."
            description="Tools I reach for to take a product from first commit to production."
          />

          <ScrollReveal delay={0.1}>
            <div className="mt-12 divide-y divide-border border-y border-border">
              {skillCategories.map((category) => (
                <div
                  key={category.key}
                  className="grid gap-4 py-6 sm:grid-cols-[11rem_1fr] sm:gap-8"
                >
                  <h3 className="font-display text-2xl text-fg">{category.title}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {category.items.map(({ name, icon }) => (
                      <li
                        key={name}
                        className="group flex items-center gap-2 rounded-lg border border-border bg-surface/80 px-3 py-1.5 transition-colors duration-300 hover:border-border-strong hover:bg-surface-hover"
                      >
                        <img
                          src={getIconUrl(icon)}
                          alt=""
                          loading="lazy"
                          className="h-4 w-4 transition-transform duration-300 group-hover:scale-110"
                        />
                        <span className="text-sm text-fg-muted group-hover:text-fg">{name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative z-10 px-4 pb-24 sm:px-6 sm:pb-28">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <div className="relative overflow-hidden rounded-3xl border border-border-strong bg-surface/80 px-6 py-14 text-center backdrop-blur sm:px-12 sm:py-20">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-0 h-72 w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-type/20 blur-[100px]"
              />
              <GhostMark size={40} className="relative mx-auto text-accent-type motion-safe:animate-float" />
              <h2 className="font-display relative mx-auto mt-6 max-w-2xl text-4xl leading-[1.05] sm:text-6xl">
                Have something worth building?
              </h2>
              <p className="relative mx-auto mt-5 max-w-lg text-base leading-relaxed text-fg-muted sm:text-lg">
                Send a short note about what you need. I&apos;ll read it, think it through, and reply with next steps.
              </p>
              <div className="relative mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href="mailto:ansin.glenson01@gmail.com"
                  className="group inline-flex items-center gap-2.5 rounded-xl bg-accent-type px-6 py-3.5 text-sm font-semibold text-bg shadow-[0_0_36px_-6px_rgb(var(--glow)/0.55)] transition-all duration-300 hover:shadow-[0_0_46px_-4px_rgb(var(--glow)/0.75)]"
                >
                  <Mail size={16} />
                  ansin.glenson01@gmail.com
                </a>
                <a
                  href="https://linkedin.com/in/glenson-ansin-8862752b3/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-border-strong px-5 py-3.5 text-sm font-semibold text-fg transition-colors duration-300 hover:bg-surface-hover"
                >
                  <Linkedin size={16} />
                  LinkedIn
                </a>
                <a
                  href="https://www.facebook.com/glenson.ansin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-border-strong px-5 py-3.5 text-sm font-semibold text-fg transition-colors duration-300 hover:bg-surface-hover"
                >
                  <Facebook size={16} />
                  Facebook
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <div className="relative z-10">
        <StatusBar />
      </div>
    </main>
  );
}

export default App;
