const Navbar = () => {
    const links = ['About', 'Experience', 'Skills', 'Contact']
  return (
    <header className="bg-aubergine sticky top-0 z-30 shadow-lg animate-slide-down">
      <nav className="flex justify-between p-4 max-w-6xl mx-auto">
        <button className="font-display text-xl font-bold text-white">Shahitha Begum<span className="text-aqua">.</span></button>
        <div className="flex gap-4 items-center" >
            {links.map((link) => (
            <button key={link} className="text-[#E6DEFA] hover:text-aqua transition-colors">
              {link}
            </button>
          ))}
          <a href="#" className="bg-aqua text-aubergine px-4 py-2 rounded-full font-semibold hover:scale-110 transition-transform duration-300">Resume ↓</a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
