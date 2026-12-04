const Navbar = () => {
  return (
    <header className="bg-cream text-ink">
      <nav className="flex justify-between p-4">
        <button className="font-display text-xl font-bold">Shahitha Begum<span className="text-rose">.</span></button>
        <div className="flex gap-4 items-center" >
          <button>About</button>
          <button>Experience</button>
          <button>Skills</button>
          <button>Contact</button>
          <a href="#" className="bg-rose text-cream px-4 py-2 rounded-full font-semibold">Resume ↓</a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
