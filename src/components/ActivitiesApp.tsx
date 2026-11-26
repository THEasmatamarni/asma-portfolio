import { useMemo, useState } from 'react'
import { activities } from '../experience'
import { mediaById } from '../gallery'
import type { MediaItem } from '../gallery'
import { Lightbox } from './Lightbox'

export function ActivitiesApp() {
  const [activeId, setActiveId] = useState(activities[0].id)
  const [open, setOpen] = useState<number | null>(null)
  const active = activities.find(a => a.id === activeId) ?? activities[0]
  const moments = useMemo(() => active.moments.map(id => mediaById(id)).filter((m): m is MediaItem => m !== undefined), [active])
  return <div className="page-content activities-app">
    <div className="eyebrow">04 / BEYOND THE CODE</div>
    <h2>What I do when I'm <em>not coding.</em></h2>
    <p className="page-intro">Volunteering, leadership, hackathons and a few stages. Pick one to see what I did, what it taught me and the best moments.</p>
    <div className="split">
      <nav className="tab-list" aria-label="Activities">{activities.map(a => <button key={a.id} className={`tab-item ${a.id === activeId ? 'on' : ''}`} onClick={() => { setActiveId(a.id); setOpen(null) }}><span className="tab-emoji">{a.emoji}</span><span><b>{a.name}</b><small>{a.when}</small></span></button>)}</nav>
      <section className="detail" key={active.id}>
        <span className="detail-role">{active.role}</span>
        <h3>{active.name}</h3>
        <p className="detail-summary">{active.summary}</p>
        <div className="tag-row">{active.tags.map(t => <span key={t}>{t}</span>)}</div>
        <h4>What I did</h4>
        <ul className="dot-list">{active.did.map(x => <li key={x}>{x}</li>)}</ul>
        <h4>What I learned</h4>
        <ul className="star-list">{active.learned.map(x => <li key={x}>{x}</li>)}</ul>
        <h4>Best moments</h4>
        {moments.length > 0
          ? <div className="moment-strip">{moments.map((m, i) => <button key={m.id} onClick={() => setOpen(i)} aria-label={m.title}><img src={m.thumb} alt={m.title} loading="lazy" style={{ objectPosition: m.pos }}/></button>)}</div>
          : <p className="small-note">Photos coming soon ✿</p>}
      </section>
    </div>
    {open !== null && <Lightbox items={moments} index={open} onClose={() => setOpen(null)} onIndex={setOpen}/>}
  </div>
}
