import { useState } from 'react'
import { projects } from '../projects'
import { skillGroups } from '../skills'

export function Toolbox({ onOpenReport }: { onOpenReport: (id: string) => void }) {
  const [selected, setSelected] = useState<string | null>(null)
  const skill = skillGroups.flatMap(g => g.skills).find(s => s.name === selected)
  const used = skill ? projects.filter(p => skill.projects.includes(p.id)) : []
  return <div className="page-content">
    <div className="eyebrow">08 / MY TOOLBOX</div>
    <h2>Tools of the <em>trade.</em></h2>
    <p className="page-intro">Click a skill to see where I've used it.</p>
    <div className="skill-groups">{skillGroups.map(g => <div key={g.title}><h3>{g.title}</h3><div className="skill-pills">{g.skills.map(s => <button key={s.name} className={`skill-pill ${selected === s.name ? 'on' : ''}`} onClick={() => setSelected(selected === s.name ? null : s.name)}>{s.name}</button>)}</div></div>)}</div>
    {skill && <div className="skill-detail" key={skill.name}>
      <b>{skill.name}</b>
      {used.length > 0
        ? <><span>Used in:</span><div className="proof-row">{used.map(p => <button key={p.id} className="proof-chip" onClick={() => onOpenReport(p.id)}>{p.short} ↗</button>)}</div></>
        : <p>{skill.note ?? 'Studied in class and used in coursework. Ask me about it ✿'}</p>}
    </div>}
  </div>
}
