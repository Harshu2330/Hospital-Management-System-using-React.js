import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__col">
          <div className="footer__brand"><span>HMS</span> AI</div>
          <p>Modern, secure, AI-enhanced hospital operations platform.</p>
        </div>
        <div className="footer__col">
          <h4>Quick Links</h4>
          <nav className="footer__links">
            <a href="#home">Home</a>
            <a href="#features">Features</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
        <div className="footer__col">
          <h4>Follow</h4>
          <div className="footer__social">
            <a href="#" aria-label="Twitter">𝕏</a>
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="Facebook">f</a>
          </div>
        </div>
      </div>
      <div className="footer__bottom">
        © {new Date().getFullYear()} HMS AI. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;


