// src/components/gravity/HeroSection.jsx
export default function HeroSection({ revealed }) {
    return (
        <section className={`g-section hero-section ${revealed ? 'revealed' : ''}`} id="home">
            <div className="hero-row interactive">
                <div className="hero-left">
                    <div className="eyebrow">[ Consultancy & Manpower ]</div>
                    <h1 className="hero-h1">Less noise. More talent.</h1>
                </div>
                <div className="hero-right">
                    <p>We build futures that remove friction and amplify human potential.</p>
                    <div className="credit">© 2026 — Yaman Consultancy & Manpower</div>
                    <div className="scrollcue">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M12 5v14m-7-7 7 7 7-7" />
                        </svg>
                        Scroll
                    </div>
                </div>
            </div>
        </section>
    );
}