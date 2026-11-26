import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent } from 'react'

export const terminalCommands = ['help', 'about', 'projects', 'reports', 'activities', 'professional', 'gallery', 'skills', 'favorites', 'resume', 'contact', 'chat', 'ls', 'whoami', 'date', 'clear', 'open', 'sudo hire asma']

export function TerminalApp({ lines, onRun }: { lines: string[]; onRun: (raw: string) => void }) {
  const [value, setValue] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [cursor, setCursor] = useState(-1)
  const end = useRef<HTMLDivElement>(null)
  useEffect(() => { end.current?.scrollIntoView({ block: 'nearest' }) }, [lines])
  const submit = (raw: string) => {
    const v = raw.trim()
    if (!v) return
    setHistory(h => [v, ...h]); setCursor(-1); setValue(''); onRun(v)
  }
  const onKeyDown = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      const next = Math.min(cursor + 1, history.length - 1)
      if (history[next] !== undefined) { setCursor(next); setValue(history[next]) }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const next = cursor - 1
      if (next < 0) { setCursor(-1); setValue('') } else { setCursor(next); setValue(history[next] ?? '') }
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const matches = terminalCommands.filter(c => c.startsWith(value.toLowerCase()))
      if (matches.length === 1) setValue(matches[0])
    }
  }
  return <div className="terminal-body">
    <div className="terminal-welcome">ASMA SHELL [Version 1.1.0]<br/>Copyright (c) Asma Tamarni. All curious minds welcome.<br/><span className="terminal-tip">Tip: Tab completes, ↑ ↓ browse history, or click a command below.</span><br/><br/></div>
    {lines.map((line, i) => <div key={i} className="terminal-line">{line || '\u00a0'}</div>)}
    <div className="terminal-chips">{['help', 'projects', 'activities', 'professional', 'gallery', 'resume', 'sudo hire asma'].map(c => <button key={c} type="button" onClick={() => submit(c)}>{c}</button>)}</div>
    <form className="terminal-form" onSubmit={e => { e.preventDefault(); submit(value) }}>
      <span>asma@desktop:~$</span>
      <input autoFocus value={value} onChange={e => setValue(e.target.value)} onKeyDown={onKeyDown} aria-label="Terminal command" autoCapitalize="off" autoCorrect="off" spellCheck={false}/>
      <button type="submit">↵</button>
    </form>
    <div ref={end}/>
  </div>
}
