import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent as ReactPointerEvent, FormEvent } from 'react'
import {
  Camera, Code2, FileText, Folder, Mail, Minus, MessageCircle,
  Terminal, UserRound, BriefcaseBusiness, X,
  Maximize2, Volume2, VolumeX, Heart, Sparkles, Power, BookOpen, Download, ExternalLink, Users, Music2,
} from 'lucide-react'
import { projects } from './projects'
import { academicPath, learned } from './academics'
import { activities, jobs } from './experience'
import { contact } from './contact'
import { GalleryApp } from './components/GalleryApp'
import { ActivitiesApp } from './components/ActivitiesApp'
import { ProfessionalApp } from './components/ProfessionalApp'
import { ResumeApp } from './components/ResumeApp'
import { ContactApp } from './components/ContactApp'
import { ProjectsApp } from './components/ProjectsApp'
import { Toolbox } from './components/Toolbox'
import { TerminalApp } from './components/Terminal'
import { Typewriter, GreetingSticker, SparkleTrail, StarField, CountUp, burst } from './components/Fx'
import { FavoritesApp } from './components/FavoritesApp'

type AppId = 'welcome' | 'about' | 'projects' | 'terminal' | 'gallery' | 'activities' | 'professional' | 'skills' | 'resume' | 'contact' | 'chat' | 'reports' | 'favorites'
type Win = { id: AppId; x: number; y: number; w: number; h: number; z: number; minimized: boolean; maximized: boolean }

const appInfo: Record<AppId, { title: string; icon: typeof UserRound; subtitle: string }> = {
  welcome: { title: 'Welcome.txt', icon: FileText, subtitle: 'a little introduction' },
  about: { title: 'about.exe', icon: UserRound, subtitle: 'the human behind the code' },
  projects: { title: 'My Projects', icon: Folder, subtitle: 'things I have built' },
  terminal: { title: 'Terminal', icon: Terminal, subtitle: 'type help to explore' },
  gallery: { title: 'Gallery', icon: Camera, subtitle: 'life outside the screen' },
  activities: { title: 'Activities', icon: Users, subtitle: 'volunteering, hackathons & more' },
  professional: { title: 'Professional', icon: BriefcaseBusiness, subtitle: 'internships & teaching' },
  skills: { title: 'Toolbox', icon: Code2, subtitle: 'technologies & tools' },
  resume: { title: 'Resume.pdf', icon: FileText, subtitle: 'the formal version' },
  contact: { title: 'Contact.exe', icon: Mail, subtitle: 'say hello' },
  reports: { title: 'Reports', icon: BookOpen, subtitle: 'project reports (PDF)' },
  favorites: { title: 'Favorites', icon: Music2, subtitle: 'music & books' },
  chat: { title: 'The Chatbox', icon: MessageCircle, subtitle: 'little conversations & your private inbox' },
}
const desktopApps: AppId[] = ['about', 'projects', 'reports', 'activities', 'professional', 'gallery', 'skills', 'terminal', 'resume', 'contact', 'chat', 'favorites']
function defaultSize(id: AppId) {
  const vw = window.innerWidth
  const vh = window.innerHeight
  const base: Record<string, [number, number]> = { welcome: [580, 560], chat: [920, 720], resume: [780, 720], terminal: [740, 520], contact: [720, 560], favorites: [660, 620] }
  const [bw, bh] = base[id] ?? [880, 660]
  return { w: Math.min(bw, vw - 32), h: Math.min(bh, vh - 96) }
}

function playClick(enabled: boolean) {
  if (!enabled) return
  try {
    const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioContextClass) return
    const ctx = new AudioContextClass()
    const osc = ctx.createOscillator(); const gain = ctx.createGain()
    osc.type = 'sine'; osc.frequency.setValueAtTime(660, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.055)
    gain.gain.setValueAtTime(0.035, ctx.currentTime); gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.09)
    osc.connect(gain); gain.connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime + 0.09)
    osc.onended = () => void ctx.close()
  } catch { /* Audio is an optional enhancement. */ }
}

function App() {
  const [windows, setWindows] = useState<Win[]>(() => { const sz = defaultSize('welcome'); return [{ id: 'welcome', x: Math.max(12, (window.innerWidth - sz.w) / 2), y: Math.max(58, (window.innerHeight - 48 - sz.h) / 2), w: sz.w, h: sz.h, z: 2, minimized: false, maximized: false }] })
  const [topZ, setTopZ] = useState(2)
  const [sound, setSound] = useState(false)
  const [startOpen, setStartOpen] = useState(false)
  const [clock, setClock] = useState(new Date())
  const [terminalLines, setTerminalLines] = useState<string[]>(['ASMA SYSTEM [Version 1.0.0]', '(c) Asma Tamarni. All curious minds welcome.', '', 'Type `help` to see available commands.'])
  const [mobileApp, setMobileApp] = useState<AppId | null>(null)
  const [chatConversation, setChatConversation] = useState('girls')
  const [reportId, setReportId] = useState(projects.find(p => p.report)?.id ?? '')
  const dragRef = useRef<{ id: AppId; sx: number; sy: number; ox: number; oy: number } | null>(null)
  const resizeRef = useRef<{ id: AppId; sx: number; sy: number; ow: number; oh: number } | null>(null)

  useEffect(() => { const timer = window.setInterval(() => setClock(new Date()), 1000); return () => window.clearInterval(timer) }, [])
  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (dragRef.current) {
        const d = dragRef.current
        setWindows(ws => ws.map(w => w.id === d.id ? { ...w, x: Math.max(0, Math.min(window.innerWidth - 180, d.ox + e.clientX - d.sx)), y: Math.max(0, Math.min(window.innerHeight - 110, d.oy + e.clientY - d.sy)) } : w))
      }
      if (resizeRef.current) {
        const r = resizeRef.current
        setWindows(ws => ws.map(w => w.id === r.id ? { ...w, w: Math.max(300, Math.min(window.innerWidth - w.x, r.ow + e.clientX - r.sx)), h: Math.max(230, Math.min(window.innerHeight - 66 - w.y, r.oh + e.clientY - r.sy)) } : w))
      }
    }
    const up = () => { dragRef.current = null; resizeRef.current = null }
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up)
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up) }
  }, [])

  const openApp = (id: AppId) => {
    playClick(sound); setStartOpen(false); setMobileApp(id)
    setTopZ(z => z + 1)
    setWindows(ws => {
      const found = ws.find(w => w.id === id)
      if (found) return ws.map(w => w.id === id ? { ...w, minimized: false, z: topZ + 1 } : w)
      const offset = (ws.length % 5) * 28
      const { w, h } = defaultSize(id)
      return [...ws, { id, x: Math.max(16, Math.min((window.innerWidth - w) / 2 + offset, window.innerWidth - w - 8)), y: Math.max(18, Math.min((window.innerHeight - 48 - h) / 2 + offset, window.innerHeight - h - 60)), w, h, z: topZ + 1, minimized: false, maximized: false }]
    })
  }
  const focus = (id: AppId) => { setTopZ(z => z + 1); setWindows(ws => ws.map(w => w.id === id ? { ...w, z: topZ + 1, minimized: false } : w)) }
  const updateWindow = (id: AppId, patch: Partial<Win>) => setWindows(ws => ws.map(w => w.id === id ? { ...w, ...patch } : w))
  const runTerminal = (raw: string) => {
    const [cmd = '', ...rest] = raw.trim().toLowerCase().split(/\s+/)
    const arg = rest.join(' ')
    const appCommands: Record<string, AppId> = { about: 'about', projects: 'projects', reports: 'reports', favorites: 'favorites', playlist: 'favorites', books: 'favorites', music: 'favorites', activities: 'activities', professional: 'professional', gallery: 'gallery', skills: 'skills', resume: 'resume', contact: 'contact', chat: 'chat' }
    const appFor = (key: string): AppId | null => Object.prototype.hasOwnProperty.call(appCommands, key) ? appCommands[key] : null
    if (cmd === 'clear') { setTerminalLines([]); return }
    let out: string[]
    let target: AppId | null = null
    if (cmd === 'help') out = ['Available commands:', '  about         meet Asma', '  projects      selected work', '  reports       project reports (PDF)', '  activities    AIESEC, hackathons, volunteering', '  professional  internships & teaching', '  gallery       photos & videos', '  favorites     music & books (optional extra)', '  skills        the toolbox', '  resume        the one-page CV', '  contact       get in touch', '  open <app>    open any app', '  ls · whoami · date · clear']
    else if (cmd === 'ls') out = ['about  projects  reports  activities  professional  gallery  skills  resume  contact  chat  favorites']
    else if (cmd === 'whoami') out = ['asma: software engineering student at FST, looking for a PFE internship']
    else if (cmd === 'date') out = [new Date().toString()]
    else if (cmd === 'open') { target = appFor(arg); out = target ? [`Opening ${appInfo[target].title} ...`] : ['Usage: open <app>  (try `ls`)'] }
    else if (cmd === 'sudo' && arg === 'hire asma') { target = 'resume'; out = ['[sudo] password for recruiter: ********', 'Access granted ✔', 'Opening the resume. Good choice ✿'] }
    else if (cmd === 'contact') { target = 'contact'; out = [`Email: ${contact.email}`, `Phone: ${contact.phone}`, `LinkedIn: ${contact.linkedin}`] }
    else if (appFor(cmd)) { target = appFor(cmd); out = [`Opening ${target ? appInfo[target].title : cmd} ...`] }
    else out = [`Command not found: ${cmd}. Type help.`]
    setTerminalLines(lines => [...lines, `> ${raw}`, ...out, ''])
    if (target) openApp(target)
  }

  const beginDrag = (e: ReactPointerEvent<HTMLDivElement>, win: Win) => {
    if ((e.target as HTMLElement).closest('button')) return
    if (win.maximized) return
    focus(win.id); dragRef.current = { id: win.id, sx: e.clientX, sy: e.clientY, ox: win.x, oy: win.y }
  }
  const beginResize = (e: ReactPointerEvent<HTMLDivElement>, win: Win) => {
    e.stopPropagation(); focus(win.id); resizeRef.current = { id: win.id, sx: e.clientX, sy: e.clientY, ow: win.w, oh: win.h }
  }

  return <main className="desktop-shell">
    <SparkleTrail/>
    <div className="wallpaper" aria-hidden="true"/>
    <StarField/>
    <header className="desktop-heading"><div className="system-mark"><span className="system-dot"/> ASMA.exe <span className="system-version">PERSONAL DESKTOP · v1.0</span></div><div className="header-note">a little corner of the internet <Heart size={13} fill="currentColor"/></div></header>

    <section className="desktop-icons" aria-label="Desktop applications">
      {desktopApps.map((id, index) => { const Icon = appInfo[id].icon; return <button className="desktop-icon" key={id} onClick={() => openApp(id)} style={{ '--icon-order': index } as CSSProperties}>
        <span className="icon-art"><Icon size={25} strokeWidth={1.8}/><span className="icon-sparkle">✦</span></span><span className="desktop-icon-label">{appInfo[id].title}</span>
      </button> })}
        </section>

    {windows.filter(w => !w.minimized).map(win => {
      const info = appInfo[win.id]; const Icon = info.icon
      const style: CSSProperties = win.maximized ? { left: 12, top: 58, width: 'calc(100% - 24px)', height: 'calc(100% - 126px)', zIndex: win.z } : { left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z }
      return <section className={`app-window ${win.id === 'welcome' ? 'welcome-window' : ''}`} key={win.id} style={style} onPointerDown={() => focus(win.id)}>
        <div className="window-titlebar" onPointerDown={e => beginDrag(e, win)}>
          <div className="window-title"><span className="title-icon"><Icon size={14}/></span><span>{info.title}</span><span className="window-subtitle">— {info.subtitle}</span></div>
          <div className="window-controls"><button aria-label="Minimize" onClick={() => updateWindow(win.id, { minimized: true })}><Minus size={13}/></button><button aria-label="Maximize" onClick={() => updateWindow(win.id, { maximized: !win.maximized })}><Maximize2 size={12}/></button><button className="close-control" aria-label="Close" onClick={() => setWindows(ws => ws.filter(w => w.id !== win.id))}><X size={13}/></button></div>
        </div>
        <div className="window-content">{renderContent(win.id, terminalLines, runTerminal, openApp, chatConversation, setChatConversation, reportId, setReportId)}</div>
        {!win.maximized && <div className="resize-handle" onPointerDown={e => beginResize(e, win)} aria-label="Resize window"/>}
      </section>
    })}

    {mobileApp && <div className="mobile-app-overlay" onClick={() => setMobileApp(null)}><div className="mobile-app-sheet" onClick={e => e.stopPropagation()}><div className="mobile-sheet-head"><span>{appInfo[mobileApp].title}</span><button onClick={() => setMobileApp(null)} aria-label="Close"><X size={18}/></button></div>{renderContent(mobileApp, terminalLines, runTerminal, openApp, chatConversation, setChatConversation, reportId, setReportId)}</div></div>}

    {startOpen && <div className="start-menu"><div className="start-menu-brand"><span className="brand-avatar">A.</span><div><b>ASMA.exe</b><small>software engineer in progress ✿</small></div></div><div className="start-menu-label">PINNED APPLICATIONS</div><div className="start-menu-grid">{[...desktopApps].map(id => { const Icon = appInfo[id].icon; return <button key={id} onClick={() => openApp(id)}><Icon size={18}/><span>{appInfo[id].title}</span></button> })}</div><div className="start-menu-foot"><span>✦ available for PFE internship</span><Power size={15}/></div></div>}

    <footer className="taskbar"><button className={`start-button ${startOpen ? 'active' : ''}`} onClick={() => { playClick(sound); setStartOpen(v => !v) }}><span className="start-flower">✿</span><span>start</span></button><div className="taskbar-divider"/><div className="taskbar-apps">{windows.map(w => { const Icon = appInfo[w.id].icon; return <button key={w.id} className={`taskbar-app ${!w.minimized ? 'running' : ''}`} onClick={() => { if (!w.minimized && windows.filter(x => !x.minimized).sort((a,b)=>b.z-a.z)[0]?.id === w.id) updateWindow(w.id, { minimized: true }); else focus(w.id) }} title={appInfo[w.id].title}><Icon size={16}/><span>{appInfo[w.id].title}</span></button> })}</div><div className="taskbar-spacer"/><button className="sound-button" title={sound ? 'Mute sound effects' : 'Enable sound effects'} onClick={() => setSound(v => !v)}>{sound ? <Volume2 size={16}/> : <VolumeX size={16}/>}</button><div className="clock"><span>{clock.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span><small>{clock.toLocaleDateString([], { day: '2-digit', month: 'short' })}</small></div></footer>

    <div className="desktop-hint"><Sparkles size={12}/> double-click an icon to explore <span>·</span> single click works too</div>
  </main>
}

function renderContent(id: AppId, terminalLines: string[], runTerminal: (raw: string) => void, openApp: (id: AppId) => void, chatConversation: string, setChatConversation: (id: string) => void, reportId: string, setReportId: (id: string) => void) {
  switch (id) {
    case 'welcome': return <div className="welcome-content"><div className="welcome-topline"><span className="tiny-label">✦ WELCOME TO MY DESKTOP</span><GreetingSticker/></div><h1>I'm Asma Tamarni<span className="yellow">.</span> <span className="wave">✿</span></h1><p className="welcome-lead">The <strong>software engineer</strong> you're searching for.</p><div className="chat-quote"><span className="chat-quote-who"><MessageCircle size={11}/> my chatbot describes me as</span><p>“<Typewriter text="I live somewhere between ambition, creativity, curiosity, and a constant desire to become more."/>”</p></div><div className="availability" onClick={e => burst(e.clientX, e.clientY)} title="Click for confetti"><span className="availability-dot"/><div><b>Currently looking for a PFE internship</b><small>Let's build something meaningful together.</small></div><span className="arrow">↗</span></div><div className="welcome-actions"><button className="primary-button" onClick={() => openApp('projects')}>Explore my work <span>↗</span></button><button className="text-button" onClick={() => openApp('about')}>My academic path →</button></div><div className="welcome-footer">MADE WITH CURIOSITY & A LITTLE PIXEL DUST <span>♡</span></div></div>
    case 'about': return <div className="page-content about-page"><div className="eyebrow">01 / ACADEMIC CAREER</div><h2>From Bizerte to <em>software engineer.</em></h2><p className="page-intro">Three chapters, one direction: understand how things work, then build them properly.</p><div className="stat-row">{[[projects.length, 'projects'], [projects.filter(p => p.report).length, 'reports'], [activities.length, 'activities'], [jobs.length, 'work experiences']].map(([n, label]) => <div key={label}><b><CountUp to={Number(n)}/></b><span>{label}</span></div>)}</div><div className="path">{academicPath.map(step => <div className="path-step" key={step.level}><span className="path-level">{step.level} · {step.years}</span><h3>{step.title}</h3><small>{step.place}</small><p>{step.text}</p></div>)}</div><h3 className="section-title">What I learned <span>✦ skills unlocked</span></h3><div className="learn-grid">{learned.map(item => <div className="learn-card" key={item.title}><span className="learn-icon">{item.icon}</span><b>{item.title}</b><p>{item.text}</p><div className="proof-row">{item.proof.map(pid => { const pr = projects.find(x => x.id === pid); return pr ? <button key={pid} className="proof-chip" onClick={() => { setReportId(pid); openApp('reports') }}>{pr.short} ↗</button> : null })}</div></div>)}</div><div className="soft-callout">Next level: an end-of-studies internship (PFE) where I can build for real users. ✿</div></div>
    case 'projects': return <ProjectsApp onOpenReport={(id: string) => { setReportId(id); openApp('reports') }}/>
    case 'terminal': return <TerminalApp lines={terminalLines} onRun={runTerminal}/>
    case 'gallery': return <GalleryApp/>
    case 'activities': return <ActivitiesApp/>
    case 'professional': return <ProfessionalApp/>
    case 'skills': return <Toolbox onOpenReport={(id: string) => { setReportId(id); openApp('reports') }}/>
    case 'favorites': return <FavoritesApp/>
    case 'resume': return <ResumeApp onContact={() => openApp('contact')}/>
    case 'reports': return <ReportsApp activeId={reportId} setActiveId={setReportId}/>
    case 'chat': return <ChatApp activeId={chatConversation} setActiveId={setChatConversation}/>;
    case 'contact': return <ContactApp onChat={() => openApp('chat')}/>
  }
}


function usePdfAvailable(file: string) {
  const [state, setState] = useState<'checking' | 'yes' | 'no'>('checking')
  useEffect(() => {
    let alive = true
    setState('checking')
    // On a static host a missing file falls back to index.html, so we check the content type.
    fetch(file, { method: 'HEAD' })
      .then(r => { if (alive) setState(r.ok && (r.headers.get('content-type') ?? '').includes('pdf') ? 'yes' : 'no') })
      .catch(() => { if (alive) setState('no') })
    return () => { alive = false }
  }, [file])
  return state
}

function ReportsApp({ activeId, setActiveId }: { activeId: string; setActiveId: (id: string) => void }) {
  const withReports = projects.filter(p => p.report)
  const active = withReports.find(p => p.id === activeId) ?? withReports[0]
  const report = active?.report
  const url = report ? `${import.meta.env.BASE_URL}reports/${report.file}`.replace(/\/{2,}/g, '/') : ''
  const available = usePdfAvailable(url)
  if (!active || !report) return <div className="page-content"><div className="eyebrow">REPORTS</div><h2>Nothing here <em>yet.</em></h2></div>
  return <div className="page-content reports-app">
    <div className="eyebrow">REPORTS / {withReports.length} DOCUMENTS</div>
    <h2>Project <em>reports.</em></h2>
    <div className="report-tabs" role="tablist">{withReports.map(p => <button key={p.id} role="tab" aria-selected={p.id === active.id} className={p.id === active.id ? 'selected' : ''} onClick={() => setActiveId(p.id)}><FileText size={13}/> {p.short}</button>)}</div>
    <div className="report-meta"><b>{report.title}</b><small>{report.kind === 'Slides' ? 'SLIDES' : 'REPORT'} · {report.lang === 'FR' ? 'FRENCH' : 'ENGLISH'} · {active.context.toUpperCase()}</small><p>{report.summary}</p></div>
    {available === 'yes' && <>
      <div className="report-actions"><a className="primary-button" href={url} target="_blank" rel="noreferrer"><ExternalLink size={12}/> Open in new tab</a><a className="text-button" href={url} download><Download size={12}/> Download PDF</a></div>
      <iframe className="pdf-frame" title={report.title} src={`${url}#view=FitH`}/>
      <p className="small-note pdf-mobile-note">Tap “Open in new tab” to read the PDF on your phone.</p>
    </>}
    {available === 'checking' && <p className="small-note">Loading report…</p>}
    {available === 'no' && <div className="resume-placeholder"><FileText size={38}/><h3>{report.file}</h3><p>Report coming soon.</p><span>ADD THE PDF TO /public/reports/</span></div>}
  </div>
}

const chatThreads = [
  { id: 'girls', name: 'the girls 💅', subtitle: 'friends · fictional chat', avatar: 'G', messages: [
    ['Maya', 'Asma said she is going to sleep early tonight.', '21:04'],
    ['Lina', 'HAHAHAHA she has a deadline tomorrow.', '21:05'],
    ['Maya', 'She also said that yesterday.', '21:05'],
    ['Asma', 'I am literally in this group 😭', '21:06'],
    ['Lina', 'Good. Then you can confirm we are right.', '21:06'],
    ['Maya', 'Anyway, brunch this weekend? No laptops allowed.', '21:07'],
  ]},
  { id: 'family', name: 'family group 🏡', subtitle: 'family · fictional chat', avatar: '♡', messages: [
    ['Mom', 'Are you coming home for lunch?', '12:13'],
    ['Asma', 'I have work to do, I will see.', '12:14'],
    ['Dad', 'I asked if you are coming for lunch, not for your thesis defense.', '12:15'],
    ['Sibling', 'Save me the dessert if she says no.', '12:16'],
    ['Asma', 'I AM COMING 😂', '12:17'],
  ]},
  { id: 'debug', name: 'the chaos department', subtitle: 'coding friends · fictional chat', avatar: '</>', messages: [
    ['Youssef', 'The code works.', '00:42'],
    ['Nour', 'Amazing. Do not touch it.', '00:43'],
    ['Youssef', 'I already pushed to main.', '00:43'],
    ['Asma', 'WE NEED TO TALK.', '00:44'],
    ['Nour', 'Everybody stay calm. Nobody open GitHub.', '00:44'],
    ['Youssef', 'Too late. There are 37 merge conflicts.', '00:45'],
  ]},
  { id: 'thoughts', name: 'random thoughts ☁️', subtitle: 'late-night notes · fictional chat', avatar: '✦', messages: [
    ['Asma', 'Do you ever watch a film and then think about it for three business days?', '23:18'],
    ['Asma', 'Anyway, one more chapter before bed.', '23:21'],
    ['Asma', 'Update: it is 2 AM.', '02:03'],
    ['Asma', 'The chapter was worth it.', '02:04'],
  ]},
]

function ChatApp({ activeId, setActiveId }: { activeId: string; setActiveId: (id: string) => void }) {
  const [visitorName, setVisitorName] = useState('')
  const [visitorMessage, setVisitorMessage] = useState('')
  const [sendState, setSendState] = useState('')
  const [sending, setSending] = useState(false)
  const active = chatThreads.find(t => t.id === activeId) ?? chatThreads[0]


  async function sendPrivateMessage(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const name = visitorName.trim();
    const message = visitorMessage.trim();

    if (!name || !message) {
      setSendState('Please add your name and a message.');
      return;
    }

    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
    const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

    if (!supabaseUrl || !anonKey) {
      setSendState('Private inbox is not connected yet.');
      return;
    }

    setSending(true);
    setSendState('');

    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        'apikey': anonKey,
        'Prefer': 'return=minimal',
      };

      // Legacy anon keys are JWTs.
      // New publishable keys are not JWTs.
      if (anonKey.startsWith('eyJ')) {
        headers['Authorization'] = `Bearer ${anonKey}`;
      }

      const response = await fetch(
          `${supabaseUrl.replace(/\/$/, '')}/rest/v1/visitor_messages`,
          {
            method: 'POST',
            headers,
            body: JSON.stringify({
              name,
              message,
            }),
          }
      );

      if (!response.ok) {
        const details = await response.text();

        console.error('Supabase error:', {
          status: response.status,
          details,
        });

        throw new Error(
            `Supabase error (${response.status}): ${details}`
        );
      }

      setVisitorName('');
      setVisitorMessage('');

      setSendState(
          'Your message was sent privately. Thank you for stopping by! ♡'
      );

    } catch (error) {
      console.error('Message submission failed:', error);

      setSendState(
          error instanceof Error
              ? error.message
              : 'Something went wrong. Please try again.'
      );

    } finally {
      setSending(false);
    }
  }


  return <div className="chat-app">
    <div className="chat-intro"><div><span className="eyebrow">A LITTLE CORNER OF THE INTERNET</span><h2>Say <em>hello.</em> <span>✿</span></h2></div><span className="chat-online"><i/> online-ish</span></div>
    <p className="chat-disclaimer">The group chats below are fictional little scenes, written for fun — not real private conversations.</p>
    <div className="chat-layout">
      <aside className="chat-sidebar"><div className="chat-sidebar-title">MESSAGES <span>✦</span></div>
        {chatThreads.map(thread => <button key={thread.id} className={`chat-thread ${activeId === thread.id ? 'selected' : ''}`} onClick={() => setActiveId(thread.id)}><span className="chat-avatar">{thread.avatar}</span><span className="chat-thread-copy"><b>{thread.name}</b><small>{thread.subtitle}</small></span></button>)}
        <div className="chat-private-label"><LockIcon/> PRIVATE INBOX</div>
        <div className="chat-private-note">Leave me a note below. Only I can access submitted messages.</div>
      </aside>
      <section className="chat-conversation"><div className="chat-conversation-head"><span className="chat-avatar">{active.avatar}</span><div><b>{active.name}</b><small>{active.subtitle}</small></div><span className="chat-dots">•••</span></div>
        <div className="chat-messages">{active.messages.map((m, i) => <div className={`chat-message ${m[0] === 'Asma' ? 'mine' : ''}`} key={`${active.id}-${i}`}><span className="chat-sender">{m[0]}</span><div className="chat-bubble">{m[1]}</div><small>{m[2]}</small></div>)}</div>
        <div className="chat-scripted-footer">✦ a tiny fictional snapshot ✦</div>
      </section>
    </div>
    <form className="visitor-message-form" onSubmit={sendPrivateMessage}>
      <div className="visitor-form-heading"><div><b>Write me a private message</b><small>Internship opportunity, idea, question, or just a hello.</small></div><span>♡</span></div>
      <div className="visitor-form-fields"><input value={visitorName} onChange={e => setVisitorName(e.target.value)} placeholder="Your name" maxLength={80} required/><textarea value={visitorMessage} onChange={e => setVisitorMessage(e.target.value)} placeholder="Type your message..." maxLength={3000} rows={3} required/></div>
      <div className="visitor-form-bottom"><small><LockIcon/> Private · not visible to other visitors</small><button type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send message ↗'}</button></div>
      {sendState && <p className="chat-send-state" role="status">{sendState}</p>}
    </form>
  </div>
}

function LockIcon() { return <span className="lock-icon" aria-hidden="true">▣</span> }

export default App
