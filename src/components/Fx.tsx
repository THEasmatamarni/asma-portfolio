import { useEffect, useMemo, useRef, useState } from 'react'

export function Typewriter({ text, speed = 22 }: { text: string; speed?: number }) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [n, setN] = useState(reduce ? text.length : 0)
  useEffect(() => {
    if (n >= text.length) return
    const t = window.setTimeout(() => setN(n + 1), speed)
    return () => window.clearTimeout(t)
  }, [n, text, speed])
  return <span>{text.slice(0, n)}<span className={`caret ${n >= text.length ? 'done' : ''}`}>|</span></span>
}

const greetings = ['HELLO!', 'BONJOUR!', 'مرحبا!', 'AHLAN!']
export function GreetingSticker() {
  const [i, setI] = useState(0)
  return <button type="button" className="sticker" title="Click me" onClick={e => { setI((i + 1) % greetings.length); burst(e.clientX, e.clientY) }}>{greetings[i]}</button>
}

export function SparkleTrail() {
  const host = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.matchMedia('(pointer: coarse)').matches) return
    let last = 0
    const root = document.documentElement
    const onMove = (e: PointerEvent) => {
      root.style.setProperty('--px', String(e.clientX / window.innerWidth - 0.5))
      root.style.setProperty('--py', String(e.clientY / window.innerHeight - 0.5))
      const now = performance.now()
      if (now - last < 70 || !host.current) return
      last = now
      const s = document.createElement('span')
      s.className = 'spark'
      s.textContent = Math.random() > 0.5 ? '✦' : '✧'
      s.style.left = `${e.clientX}px`
      s.style.top = `${e.clientY}px`
      s.style.color = Math.random() > 0.5 ? '#f4d447' : '#e7a8c6'
      s.style.setProperty('--dx', `${(Math.random() - 0.5) * 30}px`)
      host.current.appendChild(s)
      window.setTimeout(() => s.remove(), 800)
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])
  return <div ref={host} className="spark-layer" aria-hidden="true"/>
}

export function burst(x: number, y: number) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const host = document.querySelector('.spark-layer')
  if (!host) return
  const glyphs = ['✦', '✿', '✧', '♡']
  const colors = ['#f4d447', '#e7a8c6', '#b9a6ff', '#ffffff']
  for (let i = 0; i < 16; i++) {
    const s = document.createElement('span')
    s.className = 'confetti'
    s.textContent = glyphs[i % 4]
    s.style.left = `${x}px`
    s.style.top = `${y}px`
    s.style.color = colors[i % 4]
    const a = (Math.PI * 2 * i) / 16 + Math.random() * 0.4
    const d = 50 + Math.random() * 70
    s.style.setProperty('--tx', `${Math.cos(a) * d}px`)
    s.style.setProperty('--ty', `${Math.sin(a) * d}px`)
    host.appendChild(s)
    window.setTimeout(() => s.remove(), 900)
  }
}

export function CountUp({ to, ms = 900 }: { to: number; ms?: number }) {
  const [v, setV] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(to); return }
    const start = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / ms)
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [to, ms])
  return <>{v}</>
}

export function StarField() {
  const stars = useMemo(() => Array.from({ length: 44 }, (_, i) => ({
    id: i, x: (i * 37.7 + (i % 5) * 11) % 100, y: (i * 61.3 + (i % 7) * 9) % 100, s: 1 + (i % 3), d: (i % 9) * 0.7, t: 2.5 + (i % 4),
  })), [])
  return <div className="starfield" aria-hidden="true">
    {stars.map(st => <i key={st.id} style={{ left: `${st.x}%`, top: `${st.y}%`, width: st.s, height: st.s, animationDelay: `${st.d}s`, animationDuration: `${st.t}s` }}/>)}
    <span className="shooting-star"/>
  </div>
}
