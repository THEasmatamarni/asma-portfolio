import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { MediaItem } from '../gallery'

export function Lightbox({ items, index, onClose, onIndex }: { items: MediaItem[]; index: number; onClose: () => void; onIndex: (i: number) => void }) {
  const item = items[index]
  const prev = () => onIndex((index - 1 + items.length) % items.length)
  const next = () => onIndex((index + 1) % items.length)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })
  if (!item) return null
  return createPortal(
    <div className="lightbox" onClick={onClose} role="dialog" aria-modal="true" aria-label={item.title}>
      <button className="lb-close" onClick={onClose} aria-label="Close"><X size={18}/></button>
      {items.length > 1 && <button className="lb-nav lb-prev" onClick={e => { e.stopPropagation(); prev() }} aria-label="Previous"><ChevronLeft size={22}/></button>}
      <figure onClick={e => e.stopPropagation()}>
        {item.kind === 'video'
          ? <video key={item.id} src={item.src} poster={item.thumb} controls autoPlay playsInline/>
          : <img key={item.id} src={item.src} alt={item.title}/>}
        <figcaption><b>{item.title}</b><span>{item.caption}</span><small>{index + 1} / {items.length}</small></figcaption>
      </figure>
      {items.length > 1 && <button className="lb-nav lb-next" onClick={e => { e.stopPropagation(); next() }} aria-label="Next"><ChevronRight size={22}/></button>}
    </div>,
    document.body,
  )
}
