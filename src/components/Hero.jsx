import React from 'react';

export default function Hero() {
  return (
    <header id="home" className="hero section">
      <div className="hero-content">
        <p className="greeting">Hi, I'm</p>
        <h1 className="name">
          Matireddy Mohan <span className="highlight">Surendra</span>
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
            href="https://linkedin.com/in/mohan-surendra-matireddy"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <i className="fab fa-linkedin"></i>
          </a>
          <a
            href="https://github.com/MohanSurendra"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <i className="fab fa-github"></i>
          </a>
          <a href="mailto:matireddymogan@gmail.com" aria-label="Email">
            <i className="fas fa-envelope"></i>
          </a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="blob-shape"></div>
        {/* Render a premium avatar initials graphic since a custom image file is not present */}
        <div className="hero-avatar-placeholder">
          <div className="hero-avatar-initials">MS</div>
          <div className="hero-avatar-subtitle">Developer</div>
        </div>
      </div>
    </header>
  );
}
