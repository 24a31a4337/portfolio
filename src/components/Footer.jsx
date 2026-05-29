import React from 'react';

export default function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-logo">Matireddy Mohan Surendra</div>
        <div className="footer-socials">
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
      <div className="footer-bottom">
        <p>&copy; 2026 Matireddy Mohan Surendra. All rights reserved.</p>
      </div>
    </footer>
  );
}
