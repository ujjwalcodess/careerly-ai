import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, UserCircle } from 'lucide-react'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/login', label: 'Login' },
]

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="border-b border-slate-800 px-6 py-4">
      <div className="flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-cyan-400">Careerly AI</Link>
        <div className="hidden md:flex gap-8 text-slate-300">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="hover:text-cyan-400">{l.label}</Link>
          ))}
        </div>
        <div className="flex gap-3 text-slate-300">
          <UserCircle />
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            <Menu />
          </button>
        </div>
      </div>
      {open && (
        <div className="mt-4 flex flex-col gap-3 text-slate-300 md:hidden">
          {links.map((l) => (
            <Link key={l.to} to={l.to}>{l.label}</Link>
          ))}
        </div>
      )}
    </nav>
  )
}

export default Navbar
