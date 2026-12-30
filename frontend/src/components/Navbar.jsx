import { Menu, UserCircle } from 'lucide-react'

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
      <span className="text-xl font-bold text-cyan-400">Careerly AI</span>
      <div className="hidden md:flex gap-8 text-slate-300">
        <a href="/" className="hover:text-cyan-400">Home</a>
        <a href="#features" className="hover:text-cyan-400">Features</a>
        <a href="/about" className="hover:text-cyan-400">About</a>
      </div>
      <div className="flex gap-3 text-slate-300">
        <UserCircle />
        <Menu className="md:hidden" />
      </div>
    </nav>
  )
}

export default Navbar
