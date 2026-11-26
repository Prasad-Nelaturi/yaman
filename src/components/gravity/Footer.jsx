// src/components/gravity/Footer.jsx
const PHONE = '+91 70267 77993';
const PHONE_TEL = 'tel:+917026777993';

export default function Footer() {
    return (
        <footer className="g-footer" id="contact">
            <div className="glow one" />
            <div className="glow two" />

            {/* === Marquee === */}
            <div className="marquee">
                <div className="marquee-track">
                    {[0, 1].map((set) => (
                        <div className="marquee-set" key={set} aria-hidden={set === 1}>
                            <span className="marquee-word">Less noise</span>
                            <i className="marquee-dot" />
                            <span className="marquee-word">More talent</span>
                            <i className="marquee-dot" />
                            <span className="marquee-word">Hire with weight</span>
                            <i className="marquee-dot" />
                            <span className="marquee-word">Let's build</span>
                            <i className="marquee-dot" />
                        </div>
                    ))}
                </div>
            </div>

            {/* === Main body === */}
            <div className="footer-body">
                <div className="footer-grid">
                    {/* LEFT — Brand + CTA */}
                    <div className="footer-cta reveal">
                        <div className="footer-kicker">[ Let's collaborate ]</div>

                        <a className="brand-lockup brand-lockup--footer" href="#home">
                            <span className="brand-main">YAMAN</span>
                            <span className="brand-sub">Consultancy &amp; Manpower</span>
                        </a>

                        <p className="footer-tagline">
                            Less noise. More talent. Built with weight.
                        </p>

                        {/* Two icon-only buttons — phone + email */}
                        <div className="footer-actions">
                            <a
                                className="footer-icon-btn footer-icon-btn--phone"
                                href={PHONE_TEL}
                                aria-label={`Call ${PHONE}`}
                                title={`Call ${PHONE}`}
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                                    stroke="currentColor" strokeWidth="1.9"
                                    strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                </svg>
                            </a>
                            <a
                                className="footer-icon-btn footer-icon-btn--email"
                                href="mailto:hello@yaman.co"
                                aria-label="Email hello@yaman.co"
                                title="Email hello@yaman.co"
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                                    stroke="currentColor" strokeWidth="1.9"
                                    strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="2" y="4" width="20" height="16" rx="3" />
                                    <path d="m22 7-10 6L2 7" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* RIGHT — Link columns */}
                    <div className="link-columns">
                        <div className="link-col reveal">
                            <h3>Services</h3>
                            <a href="#services">
                                Talent Placement
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path d="M7 17 17 7M7 7h10v10" />
                                </svg>
                            </a>
                            <a href="#services">
                                Executive Search
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path d="M7 17 17 7M7 7h10v10" />
                                </svg>
                            </a>
                            <a href="#services">
                                Global Staffing
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path d="M7 17 17 7M7 7h10v10" />
                                </svg>
                            </a>
                            <a href="#services">
                                Workforce Analytics
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path d="M7 17 17 7M7 7h10v10" />
                                </svg>
                            </a>
                        </div>

                        <div className="link-col reveal" style={{ transitionDelay: '0.08s' }}>
                            <h3>Company</h3>
                            <a href="#about">
                                Story
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path d="M7 17 17 7M7 7h10v10" />
                                </svg>
                            </a>
                            <a href="#clients">
                                Clients
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path d="M7 17 17 7M7 7h10v10" />
                                </svg>
                            </a>
                            <a href="#about">
                                Process
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path d="M7 17 17 7M7 7h10v10" />
                                </svg>
                            </a>
                            <a href="#contact">
                                Contact
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path d="M7 17 17 7M7 7h10v10" />
                                </svg>
                            </a>
                        </div>

                        <div className="link-col reveal" style={{ transitionDelay: '0.16s' }}>
                            <h3>Social</h3>
                            <a href="https://twitter.com/" target="_blank" rel="noreferrer">
                                Twitter
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path d="M7 17 17 7M7 7h10v10" />
                                </svg>
                            </a>
                            <a href="https://instagram.com/" target="_blank" rel="noreferrer">
                                Instagram
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path d="M7 17 17 7M7 7h10v10" />
                                </svg>
                            </a>
                            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
                                LinkedIn
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path d="M7 17 17 7M7 7h10v10" />
                                </svg>
                            </a>
                            <a href="https://dribbble.com/" target="_blank" rel="noreferrer">
                                Dribbble
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path d="M7 17 17 7M7 7h10v10" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>

                {/* === Bottom bar === */}
                <div className="bottom-bar">
                    <div className="bottom-brand">
                        <strong>YAMAN</strong>
                        <i className="blue-dot" />
                        <small>© 2026 Yaman Consultancy &amp; Manpower — All rights reserved.</small>
                    </div>

                    <div className="socials">
                        <a href="https://twitter.com/" aria-label="Twitter" target="_blank" rel="noreferrer">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.6 22H2.4l7.3-8.4L1.8 2h6.5l4.5 6.8L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" />
                            </svg>
                        </a>
                        <a href="https://instagram.com/" aria-label="Instagram" target="_blank" rel="noreferrer">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                                <rect x="3" y="3" width="18" height="18" rx="5" />
                                <circle cx="12" cy="12" r="4" />
                                <circle cx="18" cy="6" r="1" fill="currentColor" />
                            </svg>
                        </a>
                        <a href="https://linkedin.com/" aria-label="LinkedIn" target="_blank" rel="noreferrer">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M5.2 3a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.3 9h3.8v12H3.3V9Zm6.2 0h3.6v1.6h.1c.5-.9 1.7-1.9 3.6-1.9 3.8 0 4.5 2.5 4.5 5.7V21h-3.8v-5.8c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V21H9.5V9Z" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}