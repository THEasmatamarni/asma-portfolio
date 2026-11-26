import { useEffect, useState } from 'react'
import { Download, ExternalLink, FileText } from 'lucide-react'

export function PdfViewer({ file, title, tall = false }: { file: string; title: string; tall?: boolean }) {
  const url = `${import.meta.env.BASE_URL}${file}`.replace(/\/{2,}/g, '/')
  const [state, setState] = useState<'checking' | 'yes' | 'no'>('checking')
  useEffect(() => {
    let alive = true
    setState('checking')
    fetch(url, { method: 'HEAD' })
      .then(r => { if (alive) setState(r.ok && (r.headers.get('content-type') ?? '').includes('pdf') ? 'yes' : 'no') })
      .catch(() => { if (alive) setState('no') })
    return () => { alive = false }
  }, [url])
  if (state === 'checking') return <p className="small-note">Loading…</p>
  if (state === 'no') return <div className="resume-placeholder"><FileText size={38}/><h3>{file}</h3><p>Document coming soon.</p></div>
  return <>
    <div className="report-actions">
      <a className="primary-button" href={url} target="_blank" rel="noreferrer"><ExternalLink size={12}/> Open in new tab</a>
      <a className="text-button" href={url} download><Download size={12}/> Download PDF</a>
    </div>
    <iframe className={`pdf-frame ${tall ? 'tall' : ''}`} title={title} src={`${url}#view=FitH`}/>
    <p className="small-note pdf-mobile-note">Tap “Open in new tab” to read the PDF on your phone.</p>
  </>
}
