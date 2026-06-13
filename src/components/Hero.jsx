function Hero() {
  return (
    <section className="hero" id="home">
      {/* The main heading explains the goal of BookExplorer. */}
      <div className="hero-content">
        <p className="hero-eyebrow">BookExplorer</p>
        <h1>Discover Your Next Favorite Book</h1>
        <p className="hero-copy">
          BookExplorer helps you find new reads, save favorites, and build a
          better reading habit in one easy place.
        </p>

        {/* This button jumps to the features section. */}
        <a className="button" href="#features">
          Explore Books
        </a>
      </div>

      <aside className="hero-card">
        <h2>Student-Friendly Picks</h2>
        <p>Simple reading suggestions to help you start your book journey.</p>
      </aside>
    </section>
  );
}

export default Hero;
