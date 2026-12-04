const Navbar = () => {
  return (
    <header className="bg-cream text-ink sticky top-0 z-30 border-b border-line animate-slide-down">
      <nav className="flex justify-between p-4">
        <button className="font-display text-xl font-bold">Shahitha Begum<span className="text-rose">.</span></button>
        <div className="flex gap-4 items-center" >
          <button className="text-soft hover:text-rose transition-colors">About</button>
          <button className="text-soft hover:text-rose transition-colors">Experience</button>
          <button className="text-soft hover:text-rose transition-colors">Skills</button>
          <button className="text-soft hover:text-rose transition-colors">Contact</button>
          <a href="#" className="bg-rose text-cream px-4 py-2 rounded-full font-semibold">Resume ↓</a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
