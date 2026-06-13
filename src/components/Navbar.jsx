function Navbar() {
  return (
    <header className="navbar">
      {/* The logo shows the app name on the left side. */}
      <div className="logo">BookExplorer</div>

      {/* Simple page links for the one-page layout. */}
      <nav>
        <a href="#home">Home</a>
        <a href="#features">Features</a>
        <a href="#about">About</a>
        <a href="#footer">Contact</a>
      </nav>
    </header>
  );
}

export default Navbar;
