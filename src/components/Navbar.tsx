const Navbar = () => {
    const links = ['About', 'Experience', 'Skills', 'Contact']
  return (
    <header className="bg-cream text-ink sticky top-0 z-30 border-b border-line animate-slide-down">
      <nav className="flex justify-between p-4 max-w-6xl mx-auto">
        <button className="font-display text-xl font-bold">Shahitha Begum<span className="text-rose">.</span></button>
        <div className="flex gap-4 items-center" >
            {links.map((link) => (
            <button key={link} className="text-soft hover:text-rose transition-colors">
              {link}
            </button>
          ))}
          <a href="#" className="bg-rose text-cream px-4 py-2 rounded-full font-semibold">Resume ↓</a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
