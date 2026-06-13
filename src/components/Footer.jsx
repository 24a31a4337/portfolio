

export default function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-logo"> Sathwik Chandraraju</div>
        <div className="footer-socials">
          <a
            href="https://www.linkedin.com/in/sathwik-chandraraju-769885217?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <i className="fab fa-linkedin"></i>
          </a>
          <a
            href="https://github.com/24a31a4337s"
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
      <div className="footer-bottom">
        <p>&copy; 2026 Sathwik Chandraraju. All rights reserved.</p>
      </div>
    </footer>
  );
}
