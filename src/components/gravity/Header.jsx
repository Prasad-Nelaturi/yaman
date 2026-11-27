// src/components/gravity/Header.jsx
import { useState, useEffect } from 'react';

const PHONE = '+91 70267 77993';
const PHONE_TEL = 'tel:+917026777993';

const NAV_LINKS = [
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Clients', href: '#clients', id: 'clients' },
  { label: 'Reviews', href: '#reviews', id: 'reviews' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function Header({ visible, onOpenDrawer }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  // Escape closes menu
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Scroll → frosted state + active section detection
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      // Find which section is currently in view
      const sections = NAV_LINKS.map((l) => {
        const el = document.getElementById(l.id);
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        return { id: l.id, top: rect.top, bottom: rect.bottom };
      }).filter(Boolean);

      const headerHeight = 120;
      const current = sections.find(
        (s) => s.top <= headerHeight && s.bottom > headerHeight
      );
      setActive(current ? current.id : '');
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`g-header ${visible ? 'visible' : ''} ${scrolled ? 'scrolled' : ''
          }`}
      >
        {/* Brand lockup */}
        <a
          className="wordmark brand-lockup"
          href="#home"
          onClick={handleLinkClick}
        >
          <span className="brand-main">YAMAN</span>
          <span className="brand-sub">Consultancy &amp; Manpower</span>
        </a>

        {/* Desktop nav */}
        <nav className="g-nav">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={active === l.id ? 'active' : ''}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="g-actions">
          <button
            className="glass-btn"
            onClick={onOpenDrawer}
            aria-label="Open studio controls"
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            >
              <line x1="4" y1="21" x2="4" y2="14" />
              <line x1="4" y1="10" x2="4" y2="3" />
              <line x1="12" y1="21" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12" y2="3" />
              <line x1="20" y1="21" x2="20" y2="16" />
              <line x1="20" y1="12" x2="20" y2="3" />
              <line x1="2" y1="14" x2="6" y2="14" />
              <line x1="10" y1="8" x2="14" y2="8" />
              <line x1="18" y1="16" x2="22" y2="16" />
            </svg>
          </button>

          <a
            className="phone-call-btn"
            href={PHONE_TEL}
            aria-label={`Call ${PHONE}`}
            title={`Call ${PHONE}`}
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </a>

          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          </button>
        </div>
      </header>

      {/* === MOBILE MENU OVERLAY === */}
      <div
        className={`mobile-menu-overlay ${menuOpen ? 'open' : ''}`}
        onClick={handleLinkClick}
      >
        <div className="mobile-menu-panel" onClick={(e) => e.stopPropagation()}>
          <div className="mobile-menu-head">
            <div className="brand-lockup brand-lockup--menu">
              <span className="brand-main">YAMAN</span>
              <span className="brand-sub">Consultancy &amp; Manpower</span>
            </div>
            <button
              className="mobile-menu-close"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="mobile-menu-links">
            {NAV_LINKS.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={handleLinkClick}
                className={`mobile-menu-link ${active === l.id ? 'active' : ''
                  }`}
                style={{
                  transitionDelay: menuOpen ? `${0.08 + i * 0.06}s` : '0s',
                }}
              >
                <span className="mobile-menu-index">0{i + 1}</span>
                <span className="mobile-menu-label">{l.label}</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17 17 7M7 7h10v10" />
                </svg>
              </a>
            ))}
          </nav>

          <div className="mobile-menu-footer">
            <p className="mobile-menu-kicker">[ Let's collaborate ]</p>
            <a
              href={PHONE_TEL}
              className="mobile-menu-cta mobile-menu-cta--icon"
              aria-label={`Call ${PHONE}`}
              onClick={handleLinkClick}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}