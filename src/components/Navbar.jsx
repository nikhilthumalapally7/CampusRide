import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Bus, Menu, X } from 'lucide-react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navStyle = ({ isActive }) =>
    isActive
      ? 'text-blue-600 font-semibold'
      : 'text-slate-600 hover:text-blue-600 transition'

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        <Link to="/" className="flex items-center gap-3">
          <div className="bg-blue-600 text-white p-2.5 rounded-xl">
            <Bus size={26} />
          </div>

          <span className="text-2xl font-bold text-slate-900">
            Campus<span className="text-blue-600">Ride</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/" className={navStyle}>
            Home
          </NavLink>

          <Link to="/#features" className="text-slate-600 hover:text-blue-600">
            Features
          </Link>

          <Link to="/#about" className="text-slate-600 hover:text-blue-600">
            About
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Link
            to="/login"
            className="font-medium text-slate-700 hover:text-blue-600"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition"
          >
            Get Started
          </Link>
        </div>

        <button
          className="md:hidden text-slate-800"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-slate-200 px-6 py-5 flex flex-col gap-5">

          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>

          <Link to="/#features" onClick={() => setMenuOpen(false)}>
            Features
          </Link>

          <Link to="/#about" onClick={() => setMenuOpen(false)}>
            About
          </Link>

          <Link to="/login" onClick={() => setMenuOpen(false)}>
            Login
          </Link>

          <Link
            to="/register"
            onClick={() => setMenuOpen(false)}
            className="bg-blue-600 text-white text-center py-3 rounded-lg"
          >
            Get Started
          </Link>

        </div>
      )}
    </nav>
  )
}

export default Navbar