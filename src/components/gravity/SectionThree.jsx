// src/components/gravity/SectionThree.jsx
export default function SectionThree() {
    return (
        <section className="g-section section-three" id="about">
            <div className="interactive">
                <div className="mono-label reveal">[ 03 — Form ]</div>
                <h2 className="section-heading reveal" style={{ transitionDelay: '0.1s' }}>
                    Chaos, then clarity.
                </h2>
            </div>
            <div className="shape-bottom interactive">
                <p className="body-copy reveal" style={{ transitionDelay: '0.15s' }}>
                    Out of free-fall, the field reassembles — every profile finding its
                    place in a single solution. Move your cursor through it and watch
                    the order ripple, scatter, and recover.
                </p>
                <div className="hint-pill reveal" style={{ transitionDelay: '0.28s' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 2v6m0 0a3 3 0 1 0-3-3m3 3a3 3 0 1 1 3-3" />
                    </svg>
                    <span>Swipe through it</span>
                </div>
            </div>
        </section>
    );
}