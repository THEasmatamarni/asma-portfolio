import { useState } from 'react'
import { BookOpen, Database, ExternalLink, Leaf, Pill, Smartphone, Terminal, TrendingUp } from 'lucide-react'
import { projects } from '../projects'
import type { Project } from '../projects'

const icons: Record<Project['icon'], typeof Terminal> = { terminal: Terminal, pill: Pill, leaf: Leaf, phone: Smartphone, chart: TrendingUp, database: Database }

export function ProjectsApp({ onOpenReport }: { onOpenReport: (id: string) => void }) {
  const areas = Array.from(new Set(projects.map(p => p.area)))
  const [area, setArea] = useState<string>('All')
  const shown = area === 'All' ? projects : projects.filter(p => p.area === area)
  return <div className="page-content">
    <div className="eyebrow">02 / SELECTED WORK</div>
    <h2>Things I've <em>built.</em></h2>
    <p className="page-intro">Academic projects from Java to DevOps. Each one comes with its report or slides, so you can see how I design, build and document.</p>
    <div className="chip-row">{['All', ...areas].map(a => <button key={a} className={`chip ${area === a ? 'on' : ''}`} onClick={() => setArea(a)}>{a}</button>)}</div>
    <div className="project-list">{shown.map(p => { const Icon = icons[p.icon]; return <article className="project-card" key={p.id}>
      <div className="project-number">{p.num}</div>
      <div className="project-copy"><span className="project-type">{p.type}</span><h3>{p.title}</h3><span className="project-context">{p.context}</span><p>{p.blurb}</p>
        <div className="tag-row">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
        <div className="project-actions">
          {p.report && <button className="report-btn" onClick={() => onOpenReport(p.id)}><BookOpen size={12}/> {p.report.kind === 'Slides' ? 'View the slides' : 'Read the report'}</button>}
          {p.links?.map(l => <a key={l.href} className="report-btn ghost" href={l.href} target="_blank" rel="noreferrer"><ExternalLink size={12}/> {l.label}</a>)}
        </div></div>
      <div className={`project-visual ${p.visual}`}><Icon size={38}/><span>{p.visualLabel}</span><small>{p.visualSub}</small></div>
    </article> })}</div>
    <p className="small-note">Reports and slides are in French. Live demos and screenshots can be added per project in src/projects.ts.</p>
  </div>
}
