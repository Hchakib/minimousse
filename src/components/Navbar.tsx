"use client";

import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const pill = ({ isActive }: { isActive: boolean }) =>
    "pill" + (isActive ? " active" : "");

  // États
  const [open, setOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropRef = useRef<HTMLLIElement | null>(null);
  const { pathname } = useLocation();

  // Fermer les menus quand la route change
  useEffect(() => {
    setOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  // Fermer si clic à l'extérieur
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!dropRef.current) return;
      if (!dropRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  // Empêcher le scroll quand le menu mobile est ouvert
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  return (
    <header className="nb pastel">
      <div className="nb__inner">
        {/* LOGO */}
        <NavLink to="/" className="brand" aria-label="Accueil">
          <span className="brand__logoWrap">
            <video
              src="/images/logo.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="brand__video"
            />
            <span className="brand__halo" />
          </span>
          <span className="brand__name">Mini Mousse</span>
        </NavLink>

        {/* NAV Desktop */}
        <nav aria-label="Navigation principale" className="nav">
          <ul className="pillgroup">
            <li><NavLink end to="/" className={pill}>Accueil</NavLink></li>
            <li><NavLink to="/jeux-gonflables" className={pill}>Jeux gonflables</NavLink></li>
            <li><NavLink to="/nos-machines" className={pill}>Nos machines</NavLink></li>

            {/* Dropdown Desktop */}
            <li
              className={"drop" + (open ? " is-open" : "")}
              ref={dropRef}
              onMouseEnter={() => setOpen(true)}
              onMouseLeave={() => setOpen(false)}
              onFocus={() => setOpen(true)}
              onBlur={(e) => {
                if (!dropRef.current?.contains(e.relatedTarget as Node)) setOpen(false);
              }}
            >
              <button
                className="pill pill--ghost drop__btn"
                aria-haspopup="true"
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setOpen(false);
                }}
              >
                More
                <svg width="14" height="14" viewBox="0 0 24 24" className="chev" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>

              <ul className="drop__menu" role="menu">
                <li><NavLink to="/nos-mascottes" role="menuitem" tabIndex={0}>Nos mascottes</NavLink></li>
                <li><NavLink to="/jeu-de-splash" role="menuitem" tabIndex={0}>Jeu de splash</NavLink></li>
                <li><NavLink to="/abris-pop" role="menuitem" tabIndex={0}>Abris pop</NavLink></li>
                <li><NavLink to="/planches-pagaies" role="menuitem" tabIndex={0}>Planches à pagaies</NavLink></li>
                <li><NavLink to="/jeux-adresses" role="menuitem" tabIndex={0}>Jeux d'adresses</NavLink></li>
                <li><NavLink to="/reglements" role="menuitem" tabIndex={0}>Règlements</NavLink></li>
              </ul>
            </li>
          </ul>
        </nav>

        {/* CTA + Menu Hamburger */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <NavLink to="/Reserver" className="nb__cta">Réserver</NavLink>

          {/* Menu Hamburger */}
          <button
            className={`hamburger ${mobileMenuOpen ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
            aria-expanded={mobileMenuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`}>
        <nav className="mobile-nav" aria-label="Navigation mobile">
          <NavLink to="/" className={pill} onClick={() => setMobileMenuOpen(false)}>Accueil</NavLink>
          <NavLink to="/jeux-gonflables" className={pill} onClick={() => setMobileMenuOpen(false)}>Jeux gonflables</NavLink>
          <NavLink to="/nos-machines" className={pill} onClick={() => setMobileMenuOpen(false)}>Nos machines</NavLink>

          <div className="mobile-dropdown">
            <NavLink to="/nos-mascottes" onClick={() => setMobileMenuOpen(false)}>Nos mascottes</NavLink>
            <NavLink to="/jeu-de-splash" onClick={() => setMobileMenuOpen(false)}>Jeu de splash</NavLink>
            <NavLink to="/abris-pop" onClick={() => setMobileMenuOpen(false)}>Abris pop</NavLink>
            <NavLink to="/planches-pagaies" onClick={() => setMobileMenuOpen(false)}>Planches à pagaies</NavLink>
            <NavLink to="/jeux-adresses" onClick={() => setMobileMenuOpen(false)}>Jeux d'adresses</NavLink>
            <NavLink to="/reglements" onClick={() => setMobileMenuOpen(false)}>Règlements</NavLink>
          </div>

          <NavLink to="/Reserver" className="pill" onClick={() => setMobileMenuOpen(false)} style={{ background: 'var(--green)', color: '#0a0a0a', marginTop: '16px' }}>
            Réserver Maintenant
          </NavLink>
        </nav>
      </div>
    </header>
  );
}