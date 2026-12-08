import { useState } from 'react'
import './Navbar.css'

const Navbar = () => {
  const links = ['About', 'Experience', 'Skills', 'Contact']
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="bg-aubergine sticky top-0 z-30 shadow-lg animate-slide-down">
      <nav className="relative flex justify-between items-center p-4 max-w-6xl mx-auto">
        <button className="font-display text-xl font-bold text-white whitespace-nowrap">
          Shahitha Begum<span className="text-aqua">.</span>
        </button>

        {/* Laptop / tablet: links in one row */}
        <div className="hidden md:flex gap-4 items-center">
          {links.map((link) => (
            <button key={link} className="text-[#E6DEFA] hover:text-aqua transition-colors">
              {link}
            </button>
          ))}
          <a href="/Shahitha_Begum_Resume.pdf" download className="bg-aqua text-aubergine px-4 py-2 rounded-full font-semibold hover:scale-110 transition-transform duration-300">Resume ↓</a>
        </div>

        {/* Phone: ☰ button */}
        <button
          type="button"
          aria-label="Menu"
          className="md:hidden w-10 h-10 rounded-lg border border-white/30 text-white text-xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        {/* Phone: dropdown menu */}
        {menuOpen && (
          <div className="md:hidden absolute left-4 right-4 top-full mt-2 bg-aubergine rounded-2xl shadow-xl p-2 flex flex-col">
            {links.map((link) => (
              <button
                key={link}
                className="text-left px-4 py-3 rounded-lg text-[#E6DEFA] hover:bg-white/10 hover:text-aqua"
                onClick={() => setMenuOpen(false)}
              >
                {link}
              </button>
            ))}
            <a href="/Shahitha_Begum_Resume.pdf" download className="mt-2 text-center bg-aqua text-aubergine px-4 py-3 rounded-xl font-semibold">Resume ↓</a>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Navbar
