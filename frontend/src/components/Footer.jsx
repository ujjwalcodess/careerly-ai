import { Globe, Mail, Share2 } from 'lucide-react'

function Footer() {
  return (
    <footer className="flex flex-col md:flex-row items-center justify-between gap-4 border-t border-slate-800 px-6 py-6 text-slate-400">
      <p>© 2026 Careerly AI</p>
      <div className="flex gap-6">
        <a href="#">Privacy</a>
        <a href="#">Contact</a>
      </div>
      <div className="flex gap-4">
        <Globe />
        <Mail />
        <Share2 />
      </div>
    </footer>
  )
}

export default Footer
