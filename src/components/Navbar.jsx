
import { useState } from "react";

import { Bus, Menu, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { Link, NavLink, useNavigate } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
const navigate = useNavigate();

  const navStyle = ({ isActive }) =>
    isActive
      ? "text-blue-600 font-semibold"
      : "text-slate-600 hover:text-blue-600 transition";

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

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
         {user ? (
  user.role === "admin" ? (
    <NavLink to="/admin" className={navStyle}>
      Admin Dashboard
    </NavLink>
  ) : (
    <>
      <NavLink to="/dashboard" className={navStyle}>Dashboard</NavLink>
      <NavLink to="/bus-pass" className={navStyle}>My Bus Pass</NavLink>
      <NavLink to="/route" className={navStyle}>My Route</NavLink>
      <NavLink to="/payments" className={navStyle}>Payments</NavLink>
      <NavLink to="/profile" className={navStyle}>Profile</NavLink>
    </>
  )
) : (
  <>
    <NavLink to="/" className={navStyle}>Home</NavLink>
    <a href="/#features" className="text-slate-600 hover:text-blue-600">Features</a>
    <a href="/#about" className="text-slate-600 hover:text-blue-600">About</a>
  </>
)}
        </div>

        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <button
              onClick={() => {
         logout();
           navigate("/");
               }}
            >
              Logout
            </button>
          ) : (
            <>
              <Link to="/login" className="font-medium text-slate-700 hover:text-blue-600">
                Login
              </Link>
              <Link to="/register" className="bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition">
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-slate-800"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden border-t border-slate-200 px-6 py-5 flex flex-col gap-5">
          {user ? (
  <>
    {user.role === "admin" ? (
      <Link to="/admin" onClick={() => setMenuOpen(false)}>
        Admin Dashboard
      </Link>
    ) : (
      <>
        <Link to="/dashboard" onClick={() => setMenuOpen(false)}>Dashboard</Link>
        <Link to="/bus-pass" onClick={() => setMenuOpen(false)}>My Bus Pass</Link>
        <Link to="/route" onClick={() => setMenuOpen(false)}>My Route</Link>
        <Link to="/payments" onClick={() => setMenuOpen(false)}>Payments</Link>
        <Link to="/profile" onClick={() => setMenuOpen(false)}>Profile</Link>
      </>
    )}
    <button onClick={() => {
      logout();
      setMenuOpen(false);
      navigate("/");
    }}>
      Logout
    </button>
  </>
) : (
  <>
    <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
    <a href="/#features" onClick={() => setMenuOpen(false)}>Features</a>
    <a href="/#about" onClick={() => setMenuOpen(false)}>About</a>
    <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
    <Link to="/register" onClick={() => setMenuOpen(false)}>Get Started</Link>
  </>
)}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
