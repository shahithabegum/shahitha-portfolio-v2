import { useState } from 'react'
import './Navbar.css'

const Navbar = () => {
  const links = ['About', 'Experience', 'Skills', 'Contact']
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="bg-aubergine sticky top-0 z-30 shadow-lg animate-slide-down">
      <nav className="relative flex justify-between items-center p-4 max-w-6xl mx-auto">
        <button
          aria-label="Shahitha Begum, back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-11 h-11 grid place-items-center rounded-xl bg-linear-to-br from-lilac to-[#9F86EC] text-aubergine font-display font-bold text-lg shadow-md hover:rotate-6 transition-transform"
        >
          SB
        </button>

        {/* Laptop / tablet: links in one row */}
        <div className="hidden md:flex gap-4 items-center">
          {links.map((link) => (
            <button key={link} className="text-[#E6DEFA] hover:text-lilac transition-colors">
              {link}
            </button>
          ))}
          <a href="/Shahitha_Begum_Resume.pdf" download className="bg-lilac text-aubergine px-4 py-2 rounded-full font-semibold hover:scale-110 transition-transform duration-300">Resume ↓</a>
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
                className="text-left px-4 py-3 rounded-lg text-[#E6DEFA] hover:bg-white/10 hover:text-lilac"
                onClick={() => setMenuOpen(false)}
              >
                {link}
              </button>
            ))}
            <a href="/Shahitha_Begum_Resume.pdf" download className="mt-2 text-center bg-lilac text-aubergine px-4 py-3 rounded-xl font-semibold">Resume ↓</a>
          </div>
        )}
      </nav>
      {/* Shine line under the navbar */}
      <div className="h-0.5 bg-linear-to-r from-[#8B6CF0] via-lilac to-[#B9A6F0]"></div>
    </header>
  )
}

export default Navbar
