import React, { useState, useEffect } from 'react';

export default function Navbar({ theme, toggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  // Compute dynamic styling for scrolled state matching reference script.js
  const navStyle = scrolled
    ? {
        background: theme === 'light' ? 'rgba(248, 250, 252, 0.95)' : 'rgba(15, 23, 42, 0.95)',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
      }
    : {};

  return (
    <nav className="navbar" style={navStyle}>
      <div className="logo" onClick={() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        closeMenu();
      }}>
        MS.
      </div>
      
      <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
        <li><a href="#home" onClick={closeMenu}>Home</a></li>
        <li><a href="#about" onClick={closeMenu}>About</a></li>
        <li><a href="#projects" onClick={closeMenu}>Projects</a></li>
        <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
      </ul>

      <div className="nav-actions">
        <button
          id="theme-toggle"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="Toggle Dark/Light Mode"
        >
          {theme === 'dark' ? (
            <i className="fas fa-sun"></i>
          ) : (
            <i className="fas fa-moon"></i>
          )}
        </button>

        <a
          href="#resume"
          onClick={(e) => {
            e.preventDefault();
            window.print();
          }}
          className="btn-primary resume-btn"
        >
          <i className="fas fa-download"></i> Resume
        </a>

        <div className={`hamburger ${isOpen ? 'toggle' : ''}`} onClick={toggleMenu}>
          <div className="line1"></div>
          <div className="line2"></div>
          <div className="line3"></div>
        </div>
      </div>
    </nav>
  );
}
