import { useState } from 'react'
import { Bot, Brain, Circle, Cpu, Hand, Network, Route, ScanEye, ShieldCheck, Wrench, type LucideIcon } from 'lucide-react'
import { images } from '../data/images'

export function Icon({ name, className }: { name: string; className?: string }) {
  const map: Record<string, LucideIcon> = { Bot, Brain, Cpu, Hand, Network, Route, ScanEye, ShieldCheck, Wrench }
  const C = map[name] ?? Circle
  return <C className={className} />
}

/** Project visual. Falls back to an icon panel if the image cannot be loaded. */
export default function Visual({ id, icon, className = '' }: { id: string; icon: string; className?: string }) {
  const img = images[id]
  const [failed, setFailed] = useState(false)
  const show = !!img?.src && !failed
  return (
    <figure className={`relative overflow-hidden bg-gradient-to-br from-[#14223f] to-[#0d1630] ${className}`}>
      {show ? (
        <img src={img.src} alt={img.alt} loading="lazy" decoding="async" onError={() => setFailed(true)}
          className={`h-full w-full ${img.fit === 'contain' ? 'object-contain' : 'object-cover'}`} style={img.position ? { objectPosition: img.position } : undefined} />
      ) : (
        <div className="grid-bg flex h-full w-full items-center justify-center" role="img" aria-label={img?.alt ?? 'Project illustration'}>
          <div className="absolute h-40 w-40 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative rounded-2xl border border-accent/30 bg-ink/60 p-5"><Icon name={icon} className="h-10 w-10 text-accent" /></div>
        </div>
      )}
    </figure>
  )
}
