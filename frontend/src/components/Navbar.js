import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const NAV = [
  { id:'home',label:'HOME',icon:'ri-home-4-line' },
  { id:'about',label:'ABOUT',icon:'ri-user-line' },
  { id:'skills',label:'SKILLS',icon:'ri-code-s-slash-line' },
  { id:'projects',label:'PROJECTS',icon:'ri-folder-3-line' },
  { id:'experience',label:'XP',icon:'ri-briefcase-4-line' },
  { id:'services',label:'SERVICES',icon:'ri-service-line' },
  { id:'contact',label:'CONTACT',icon:'ri-message-3-line' },
];

export default function Navbar({ active }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const nav = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior:'smooth' });
  };

  return (
    <header className={`nav-hud ${scrolled ? 'scrolled' : ''}`}>
      {/* Logo */}
      <div className="nav-logo" onClick={() => nav('home')}>
        <div className="logo-hex">
          <span>MA</span>
        </div>
        <div className="logo-info">
          <span className="logo-name">MAHAR AZIZULLAH SIAL</span>
          <span className="logo-sub">AI_ENGINEER</span>
        </div>
      </div>

      {/* Nav links */}
      <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {NAV.map(({ id, label, icon }) => (
          <button
            key={id}
            className={`nav-item ${active === id ? 'active' : ''}`}
            onClick={() => nav(id)}
          >
            <i className={icon} />
            <span>{label}</span>
            {active === id && <div className="nav-indicator" />}
          </button>
        ))}
      </nav>

      <div className="nav-right">
        <Link to="/admin/login" className="btn btn-ghost nav-admin">
          <i className="ri-shield-keyhole-line" /> ADMIN
        </Link>
        <button className={`hamburger ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(!menuOpen)}>
          <span/><span/><span/>
        </button>
      </div>
    </header>
  );
}
