

export default function Hero() {
  return (
    <header id="home" className="hero section">
      <div className="hero-content">
        <p className="greeting">Hi, I'm</p>
        <h1 className="name">
          Sathwik Chandraraju <span className="highlight"></span>
        </h1>
        <h2 className="role">B.Tech AI Student &amp; Java Developer</h2>
        <p className="hero-description">
          Building smart digital experiences with code and creativity. I am a passionate B.Tech
          Artificial Intelligence student focused on Java development, AI/ML, and modern web
          technologies, creating interactive web applications that solve real-world problems.
        </p>
        <div className="hero-buttons">
          <a href="#projects" className="btn-primary">View My Work</a>
          <a href="#contact" className="btn-secondary">Let's Talk</a>
        </div>
        <div className="social-links">
          <a
            href="https://www.linkedin.com/in/sathwik-chandraraju-769885217?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <i className="fab fa-linkedin"></i>
          </a>
          <a
            href="https://github.com/24a31a4337"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <i className="fab fa-github"></i>
          </a>
          <a href="mailto:satwikmani7@gmail.com" aria-label="Email">
            <i className="fas fa-envelope"></i>
          </a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="blob-shape"></div>
        {/* Render a premium avatar initials graphic since a custom image file is not present */}
        <div className="hero-avatar-placeholder">
          <div className="hero-avatar-initials">CS</div>
          <div className="hero-avatar-subtitle">Developer</div>
        </div>
      </div>
    </header>
  );
}
