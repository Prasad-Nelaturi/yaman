// src/components/gravity/SectionTwo.jsx
export default function SectionTwo() {
    return (
        <section className="g-section section-two" id="services">
            <div className="two-grid interactive">
                <div>
                    <div className="mono-label reveal">[ 02 — Placement ]</div>
                    <h2 className="section-heading reveal" style={{ transitionDelay: '0.1s' }}>
                        When roles<br />click into place.
                    </h2>
                    <p className="body-copy reveal" style={{ transitionDelay: '0.2s' }}>
                        Keep scrolling and the field discovers its purpose. Every candidate
                        obeys real market dynamics — mass, momentum, fit — landing in the
                        right role and settling into the right team until the hire finally
                        feels inevitable.
                    </p>
                </div>
                <div className="stats reveal" style={{ transitionDelay: '0.25s' }}>
                    <div className="stat-card">
                        <div className="stat-inner">
                            <div className="stat-meta">
                                <span className="index">01</span>
                                <span>Engine · AI Match · 4 signals</span>
                                <i className="dot" />
                            </div>
                            <div className="stat-value">98% placement fit at scale</div>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-inner">
                            <div className="stat-meta">
                                <span className="index">02</span>
                                <span>Retention</span>
                                <i className="dot" />
                            </div>
                            <div className="stat-value">0.87 — sticky</div>
                            <div className="stat-desc">Candidates stay 3.2 years on average</div>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-inner">
                            <div className="stat-meta">
                                <span className="index">03</span>
                                <span>Placements</span>
                                <i className="dot" />
                            </div>
                            <div className="stat-value">Real-time global</div>
                            <div className="stat-desc">Across 40+ countries</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}