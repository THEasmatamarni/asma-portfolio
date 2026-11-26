import { useState } from 'react'
import type { ReactNode } from 'react'
import { Check, Copy, ExternalLink, Mail, MessageCircle, Phone } from 'lucide-react'
import { contact } from '../contact'
import { BrandIcon } from './Social'

export function ContactApp({ onChat }: { onChat: () => void }) {
  const [copied, setCopied] = useState<string | null>(null)
  const copy = async (key: string, value: string) => {
    try { await navigator.clipboard.writeText(value) } catch { /* clipboard blocked: the link still works */ }
    setCopied(key)
    window.setTimeout(() => setCopied(c => c === key ? null : c), 1600)
  }
  const rows: { key: string; icon: ReactNode; label: string; value: string; href: string; copyValue: string }[] = [
    { key: 'email', icon: <Mail size={17}/>, label: 'EMAIL', value: contact.email, href: `mailto:${contact.email}`, copyValue: contact.email },
    { key: 'phone', icon: <Phone size={17}/>, label: 'PHONE', value: contact.phone, href: `tel:${contact.phoneLink}`, copyValue: contact.phone },
    { key: 'linkedin', icon: <BrandIcon size={17}/>, label: 'LINKEDIN', value: 'linkedin.com/in/asma-tamarni', href: contact.linkedin, copyValue: contact.linkedin },
  ]
  return <div className="page-content contact-page">
    <div className="eyebrow">07 / OPEN A CONNECTION</div>
    <h2>Let's make something <em>happen.</em></h2>
    <p className="page-intro">I'm looking for an end-of-studies internship (PFE) in software engineering. Reach out, I answer fast.</p>
    <div className="contact-list">{rows.map(r => <div className="contact-card" key={r.key}>
      <span className="contact-icon">{r.icon}</span>
      <a href={r.href} target={r.key === 'linkedin' ? '_blank' : undefined} rel="noreferrer"><small>{r.label}</small><b>{r.value}</b></a>
      <button className="copy-btn" onClick={() => copy(r.key, r.copyValue)} aria-label={`Copy ${r.label.toLowerCase()}`}>{copied === r.key ? <><Check size={12}/> Copied!</> : <><Copy size={12}/> Copy</>}</button>
    </div>)}</div>
    <div className="contact-actions">
      <a className="primary-button" href={`mailto:${contact.email}?subject=${encodeURIComponent('PFE internship opportunity')}`}><Mail size={12}/> Write an email</a>
      <a className="text-button" href={contact.linkedin} target="_blank" rel="noreferrer"><BrandIcon size={13}/> Connect on LinkedIn</a>
      <button className="text-button" onClick={onChat}><MessageCircle size={12}/> Leave a note in The Chatbox</button>
      <a className="text-button" href={contact.github} target="_blank" rel="noreferrer"><ExternalLink size={12}/> GitHub</a>
    </div>
  </div>
}
