import { Mail } from 'lucide-react'
import { PdfViewer } from './PdfViewer'

export function ResumeApp({ onContact }: { onContact: () => void }) {
  return <div className="page-content resume-page">
    <div className="eyebrow">06 / THE FORMAL VERSION</div>
    <h2>One-page <em>overview.</em></h2>
    <p className="page-intro">Everything on one page: education, projects, internships, volunteering and skills.</p>
    <PdfViewer file="resume/Asma_Tamarni_CV.pdf" title="Asma Tamarni — resume" tall/>
    <div className="resume-cta"><span>Looking for a PFE intern? Let's talk.</span><button className="primary-button" onClick={onContact}><Mail size={12}/> Contact me</button></div>
  </div>
}
