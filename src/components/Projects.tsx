import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, Info, X } from 'lucide-react'
import { Cat, Project, categoryLabels, projects } from '../data/projects'
import Visual from './Visual'

const filters: { key: 'all' | Cat; label: string }[] = [{ key: 'all', label: 'All Projects' }, ...(Object.keys(categoryLabels) as Cat[]).map(k => ({ key: k, label: categoryLabels[k] }))]

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="mt-6"><h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-accent">{title}</h3>{children}</section>
}
const List = ({ items }: { items: string[] }) => <ul className="list-disc space-y-1.5 pl-5 text-slate-300">{items.map(i => <li key={i}>{i}</li>)}</ul>

function Modal({ p, onClose }: { p: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey) }
  }, [onClose])
  return (
    <motion.div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div role="dialog" aria-modal="true" aria-labelledby="pm-title" onClick={e => e.stopPropagation()}
        className="card max-h-[92vh] w-full max-w-3xl overflow-y-auto !bg-panel" initial={{ y: 40 }} animate={{ y: 0 }} exit={{ y: 40 }}>
        <div className="relative">
          <Visual id={p.id} icon={p.icon} className="aspect-video w-full" />
          <button ref={closeRef} onClick={onClose} aria-label="Close project details" className="absolute right-3 top-3 rounded-full bg-black/60 p-2 hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"><X className="h-5 w-5" /></button>
        </div>
        <div className="p-6 sm:p-8">
          <p className="text-sm text-accent">{p.categoryLabel}</p>
          <h2 id="pm-title" className="mt-1 text-2xl font-bold text-white">{p.title}</h2>
          {p.notice && <p className="mt-4 flex gap-2 rounded-xl border border-accent/30 bg-accent/10 p-3 text-sm text-slate-200"><Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{p.notice}</p>}
          <Block title="Overview"><p className="text-slate-300">{p.overview}</p></Block>
          <Block title="Problem and objectives"><p className="text-slate-300">{p.problem}</p></Block>
          <Block title="Technologies used"><div className="flex flex-wrap gap-2">{p.technologies.map(t => <span key={t} className="tag">{t}</span>)}</div></Block>
          <Block title="Technical implementation"><List items={p.implementation} /></Block>
          <Block title="My personal contribution"><List items={p.contribution} /></Block>
          <Block title="Results and demonstrations"><p className="text-slate-300">{p.results}</p></Block>
          {p.github && <a className="btn btn-ghost mt-6" href={p.github} target="_blank" rel="noopener noreferrer"><ExternalLink className="h-4 w-4" />GitHub repository</a>}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState<'all' | Cat>('all')
  const [open, setOpen] = useState<Project | null>(null)
  const list = projects.filter(p => filter === 'all' || p.categories.includes(filter))
  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {filters.map(f => (
          <button key={f.key} onClick={() => setFilter(f.key)} aria-pressed={filter === f.key}
            className={`rounded-full border px-4 py-2 text-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent ${filter === f.key ? 'border-accent bg-accent text-ink font-semibold' : 'border-line text-soft hover:bg-white/5'}`}>{f.label}</button>
        ))}
      </div>
      <motion.div layout className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map(p => (
            <motion.article layout key={p.id} initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .96 }} className="card flex flex-col overflow-hidden">
              <Visual id={p.id} icon={p.icon} className="aspect-video w-full" />
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-medium text-accent">{p.categoryLabel}</p>
                <h3 className="mt-1 text-lg font-semibold text-white">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm text-soft">{p.short}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">{p.tags.map(t => <span key={t} className="tag">{t}</span>)}</div>
                <button onClick={() => setOpen(p)} className="btn btn-ghost mt-5 self-start" aria-label={`View details: ${p.title}`}>View Details</button>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>{open && <Modal p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </>
  )
}
