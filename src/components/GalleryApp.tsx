import { useMemo, useState } from 'react'
import { Play } from 'lucide-react'
import { galleryCats, media } from '../gallery'
import type { GalleryCat } from '../gallery'
import { Lightbox } from './Lightbox'

export function GalleryApp() {
  const [cat, setCat] = useState<GalleryCat | 'All'>('All')
  const [open, setOpen] = useState<number | null>(null)
  const items = useMemo(() => cat === 'All' ? media : media.filter(m => m.cat === cat), [cat])
  const filters: (GalleryCat | 'All')[] = ['All', ...galleryCats]
  return <div className="page-content gallery-app">
    <div className="eyebrow">03 / OUTSIDE THE IDE</div>
    <h2>Life in <em>frames.</em></h2>
    <p className="page-intro">Stages, hackathons, volunteering, late-night laptops and the people who make it all fun. Click any photo to open it.</p>
    <div className="chip-row">{filters.map(c => <button key={c} className={`chip ${cat === c ? 'on' : ''}`} onClick={() => setCat(c)}>{c}<small>{c === 'All' ? media.length : media.filter(m => m.cat === c).length}</small></button>)}</div>
    <div className="photo-grid">{items.map((m, i) => <button key={m.id} className={`photo-tile ${i % 6 === 0 ? 'wide' : ''}`} onClick={() => setOpen(i)} aria-label={m.title}>
      <img src={m.thumb} alt={m.title} loading="lazy" style={{ objectPosition: m.pos }}/>
      {m.kind === 'video' && <span className="play-badge"><Play size={16} fill="currentColor"/></span>}
      <span className="photo-cap"><b>{m.title}</b><small>{m.cat}</small></span>
    </button>)}</div>
    {open !== null && <Lightbox items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen}/>}
  </div>
}
