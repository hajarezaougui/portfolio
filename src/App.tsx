import { useState } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import { ArrowDown, Github, Linkedin, Mail, MapPin, Menu, X } from 'lucide-react'
import { hackathon, site } from './data/site'
import { skills } from './data/skills'
import Projects from './components/Projects'
import { Icon } from './components/Visual'

const nav = [['about','About'],['skills','Skills'],['projects','Projects'],['hackathon','Hackathon'],['contact','Contact']]

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: .5 }}>
        <h2 className="mb-10 text-3xl font-bold tracking-tight text-white">{title}<span className="mt-3 block h-1 w-12 rounded bg-accent" /></h2>
        {children}
      </motion.div>
    </section>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-ink/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main navigation">
        <a href="#home" className="font-bold text-white">HE<span className="text-accent">.</span></a>
        <ul className="hidden gap-7 text-sm md:flex">{nav.map(([id, l]) => <li key={id}><a href={`#${id}`} className="text-soft transition hover:text-white">{l}</a></li>)}</ul>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </nav>
      {open && <ul className="border-t border-line bg-ink px-5 py-3 md:hidden">{nav.map(([id, l]) => <li key={id}><a onClick={() => setOpen(false)} href={`#${id}`} className="block py-2.5 text-soft">{l}</a></li>)}</ul>}
    </header>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-ink">Skip to content</a>
      <Header />
      <main>
        <section id="home" className="relative overflow-hidden">
          <div className="pointer-events-none absolute -right-40 top-1/2 h-[640px] w-[640px] -translate-y-1/2 rounded-full bg-accent/10 blur-3xl" aria-hidden />
          <div className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-5 pb-16 pt-28 sm:px-8 md:grid-cols-[1.15fr,1fr] md:gap-16">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }} className="order-2 md:order-1">
              <h1 className="font-display text-6xl leading-[1.02] tracking-tight text-white sm:text-7xl lg:text-8xl">{site.name}</h1>
              <p className="mt-6 text-xl font-medium text-slate-100">{site.title}</p>
              <p className="mt-1 text-lg text-accent">{site.tagline}</p>
              <p className="mt-6 max-w-xl text-soft">{site.intro[0]}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#projects" className="btn btn-primary"><ArrowDown className="h-4 w-4" />View Projects</a>
                <a href="#contact" className="btn btn-ghost"><Mail className="h-4 w-4" />Contact Me</a>
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="ml-2 rounded-full border border-line p-2.5 text-soft transition hover:text-white"><Linkedin className="h-5 w-5" /></a>
                <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-full border border-line p-2.5 text-soft transition hover:text-white"><Github className="h-5 w-5" /></a>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .7, delay: .1 }} className="order-1 mx-auto w-64 sm:w-80 md:order-2 md:w-full md:max-w-md">
              <div className="relative aspect-square">
                <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-full border border-accent/50" aria-hidden />
                <div className="absolute inset-0 overflow-hidden rounded-full bg-[#eceae4] ring-1 ring-line">
                  <img src={site.profilePhoto} alt="Portrait of Hajar Ezaougui" width={1092} height={1092} fetchPriority="high" className="h-full w-full scale-[1.08] object-cover" />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <Section id="about" title="About Me">
          <div className="max-w-3xl">
            <div className="space-y-4 text-slate-300">
              <p>I am a fifth-year engineering student in Robotics and Connected Objects at ENIAD, Berkane.</p>
              <p>My interest in AI and intelligent systems has grown through academic projects, from federated learning for IoT security to multi-agent LLM workflows, computer vision and ROS 2 robotics.</p>
              <p>I like working where software, hardware and intelligent algorithms meet.</p>
              <div className="flex flex-wrap gap-2 pt-2">{site.interests.map(i => <span key={i} className="tag">{i}</span>)}</div>
            </div>
          </div>
        </Section>

        <Section id="skills" title="Technical Skills">
          <div className="grid gap-6 md:grid-cols-2">
            {skills.map((s, i) => (
              <div key={s.title} className={`card p-6 ${i === 0 ? 'md:col-span-2' : ''}`}>
                <h3 className="mb-4 flex items-center gap-3 font-semibold text-white"><span className="rounded-lg bg-accent/15 p-2"><Icon name={s.icon} className="h-5 w-5 text-accent" /></span>{s.title}</h3>
                <ul className="flex flex-wrap gap-2">{s.items.map(t => <li key={t} className="tag">{t}</li>)}</ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects"><Projects /></Section>

        <Section id="hackathon" title="Hackathon">
          <article className="card p-6 sm:p-8">
            <p className="text-sm text-accent">{hackathon.meta}</p>
            <h3 className="mt-1 text-xl font-semibold text-white">{hackathon.title}</h3>
            <div className="mt-4 max-w-3xl space-y-3 text-slate-300">{hackathon.description.map(t => <p key={t}>{t}</p>)}</div>
            <h4 className="mt-6 text-sm font-semibold text-white">Skills demonstrated</h4>
            <ul className="mt-3 flex flex-wrap gap-2">{hackathon.skills.map(t => <li key={t} className="tag">{t}</li>)}</ul>
            <p className="mt-6 text-sm text-soft">Event: {hackathon.event}</p>
          </article>
        </Section>

        <Section id="contact" title="Contact">
          <div className="card p-8 sm:p-10">
            <p className="max-w-2xl text-lg text-slate-200">I would be glad to discuss projects in AI, computer vision and robotics. Feel free to get in touch.</p>
            <ul className="mt-6 space-y-3 text-slate-300">
              <li className="flex items-center gap-3"><Mail className="h-5 w-5 text-accent" /><a className="hover:text-white" href={`mailto:${site.email}`}>{site.email}</a></li>
              <li className="flex items-center gap-3"><Linkedin className="h-5 w-5 text-accent" /><a className="hover:text-white" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn profile</a></li>
              <li className="flex items-center gap-3"><Github className="h-5 w-5 text-accent" /><a className="hover:text-white" href={site.github} target="_blank" rel="noopener noreferrer">GitHub profile</a></li>
              <li className="flex items-center gap-3"><MapPin className="h-5 w-5 text-accent" />{site.location}</li>
            </ul>
            <a href={`mailto:${site.email}?subject=Portfolio%20contact`} className="btn btn-primary mt-8"><Mail className="h-4 w-4" />Send me an email</a>
          </div>
        </Section>
      </main>
      <footer className="border-t border-line px-5 py-8 text-center text-sm text-soft">© {new Date().getFullYear()} {site.name}</footer>
    </MotionConfig>
  )
}
