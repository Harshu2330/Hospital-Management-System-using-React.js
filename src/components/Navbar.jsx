import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMobile = () => setIsOpen(false);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <div className="navbar__brand">
          <span className="brand__logo">HMS</span>
          <span className="brand__name">AI</span>
        </div>

        <nav className={`navbar__nav ${isOpen ? 'is-open' : ''}`}>
          <a href="#home" onClick={closeMobile}>Home</a>
          <a href="#features" onClick={closeMobile}>Features</a>
          <a href="#about" onClick={closeMobile}>About</a>
          <a href="#whyus" onClick={closeMobile}>Why Us</a>
          <a href="#contact" onClick={closeMobile}>Contact</a>
          <a onClick={() => { closeMobile(); navigate('/signup'); }}>Signup</a>
        </nav>

        <div className="navbar__actions">
          <button
            className="btn-primary navbar__login"
            onClick={() => { setIsOpen(false); navigate('/login'); }}
          >
            Login
          </button>
          <button className={`hamburger ${isOpen ? 'is-active' : ''}`} onClick={() => setIsOpen(v => !v)} aria-label="Toggle navigation">
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;


