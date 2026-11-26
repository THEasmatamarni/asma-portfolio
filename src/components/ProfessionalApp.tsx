import { useState } from 'react'
import { ChevronDown, ExternalLink, GraduationCap } from 'lucide-react'
import { jobs } from '../experience'
import type { Job } from '../experience'

function Details({ job }: { job: Job }) {
  return <div className="job-details">
    <h4>What I did</h4>
    <ul className="dot-list">{job.did.map(x => <li key={x}>{x}</li>)}</ul>
    <h4>What I learned</h4>
    <ul className="star-list">{job.learned.map(x => <li key={x}>{x}</li>)}</ul>
  </div>
}

export function ProfessionalApp() {
  const hero = jobs.find(j => j.highlight)
  const others = jobs.filter(j => !j.highlight)
  const [heroOpen, setHeroOpen] = useState(true)
  const [openId, setOpenId] = useState<string | null>(null)
  return <div className="page-content professional-app">
    <div className="eyebrow">05 / PROFESSIONAL</div>
    <h2>Where I've <em>worked & taught.</em></h2>
    <p className="page-intro">Two web internships, and a teaching experience I'm especially proud of.</p>
    {hero && <article className="hero-job">
      <span className="hero-kicker"><GraduationCap size={13}/> HIGHLIGHT · TEACHING EXPERIENCE</span>
      <h3>{hero.org}</h3>
      <span className="hero-role">{hero.role}</span>
      <p>{hero.summary}</p>
      <div className="tag-row light">{hero.tags.map(t => <span key={t}>{t}</span>)}</div>
      <div className="hero-actions">
        {hero.link && <a className="hero-btn" href={hero.link.href} target="_blank" rel="noreferrer"><ExternalLink size={12}/> {hero.link.label}</a>}
        <button className="hero-btn ghost" onClick={() => setHeroOpen(v => !v)} aria-expanded={heroOpen}>{heroOpen ? 'Hide details' : 'What I did & learned'} <ChevronDown size={12} className={heroOpen ? 'flip' : ''}/></button>
      </div>
      {heroOpen && <Details job={hero}/>}
    </article>}
    <h3 className="section-title">Internships <span>✦ click to expand</span></h3>
    <div className="job-list">{others.map(j => <article key={j.id} className={`job-card ${openId === j.id ? 'open' : ''}`}>
      <button className="job-head" onClick={() => setOpenId(openId === j.id ? null : j.id)} aria-expanded={openId === j.id}>
        <span><b>{j.org}</b><small>{j.role} · {j.when}</small></span><ChevronDown size={15} className={openId === j.id ? 'flip' : ''}/>
      </button>
      {openId === j.id && <div className="job-body"><p>{j.summary}</p><div className="tag-row">{j.tags.map(t => <span key={t}>{t}</span>)}</div><Details job={j}/></div>}
    </article>)}</div>
  </div>
}
