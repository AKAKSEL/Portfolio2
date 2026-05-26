import profilePic from '../assets/profilee.jpg';

function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <div className="hero-pill">Full Stack Developer</div>
        <h1 className="hero-title">
          Axl <span className="highlight">Tag-at</span>
        </h1>
        <p className="hero-desc">
          I build modern, responsive, and scalable web applications to bring innovative ideas to life on the web.
        </p>
      </div>

      <div className="hero-image-container">
        <div className="hero-image">
          <img src={profilePic} alt="Axl Tag-at" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
