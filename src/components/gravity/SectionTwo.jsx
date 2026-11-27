// src/components/gravity/SectionTwo.jsx
import {
    GraduationCap,
    Compass,
    Users,
    Briefcase,
    Target,
    Globe,
} from 'lucide-react';

const SERVICES = [
    {
        icon: GraduationCap,
        num: '01',
        title: 'Training & Placement',
        desc: 'End-to-end skilling programs designed with industry veterans. Live projects, mock interviews, and direct placement into partner companies.',
        metric: '92%',
        metricLabel: 'placements within 90 days',
        accent: '#3b9df6',
    },
    {
        icon: Compass,
        num: '02',
        title: 'Career Advice',
        desc: 'One-on-one career coaching from senior consultants. Resume rewrites, LinkedIn optimization, and negotiation strategy that gets you the offer.',
        metric: '4.9★',
        metricLabel: 'rated by 2,000+ candidates',
        accent: '#2F69FF',
    },
    {
        icon: Users,
        num: '03',
        title: 'Manpower Supply',
        desc: 'Bulk staffing across IT, healthcare, manufacturing, and logistics. Vetted talent pools, on-demand scaling, and full compliance handling.',
        metric: '5,000+',
        metricLabel: 'workers deployed across 40+ cities',
        accent: '#0e2ac5',
    },
    {
        icon: Briefcase,
        num: '04',
        title: 'Executive Search',
        desc: 'C-suite and director-level mandates executed with discretion. Board-level networks, deep-market mapping, and 100% confidential outreach.',
        metric: '14 days',
        metricLabel: 'average time to shortlist',
        accent: '#1d67d8',
    },
    {
        icon: Target,
        num: '05',
        title: 'Workforce Consulting',
        desc: 'Talent audits, org design, and compensation benchmarking. Data-driven insights to fix retention, improve diversity, and plan succession.',
        metric: '38%',
        metricLabel: 'avg. drop in hiring cost',
        accent: '#2ba5ff',
    },
    {
        icon: Globe,
        num: '06',
        title: 'Global Mobility',
        desc: 'Cross-border deployment with visa, payroll, and compliance support. Seamless onboarding for international teams and remote-first workers.',
        metric: '2 countries',
        metricLabel: 'active operations',
        accent: '#5175ff',
    },
];

export default function SectionTwo() {
    return (
        <section className="g-section section-two" id="services">
            <div className="two-grid interactive">
                {/* LEFT — Headline */}
                <div>
                    <div className="mono-label reveal">[ 02 — Services ]</div>
                    <h2 className="section-heading reveal" style={{ transitionDelay: '0.1s' }}>
                        Six disciplines.<br />One partner.
                    </h2>
                    <p className="body-copy reveal" style={{ transitionDelay: '0.2s' }}>
                        From training fresh graduates to placing C-suite leaders — Yaman
                        covers the entire talent lifecycle. Every service is powered by
                        real market data, a live candidate network, and consultants who
                        have actually hired at scale.
                    </p>

                    <div className="reveal services-cta-row" style={{ transitionDelay: '0.28s' }}>
                        <a href="#contact" className="services-cta">
                            Talk to a consultant
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" strokeWidth="2"
                                strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </a>
                        <span className="services-note">Free 30-min discovery call</span>
                    </div>
                </div>

                {/* RIGHT — Stats (kept from original) */}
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

            {/* ⭐ Services grid below */}
            <div className="services-grid reveal" style={{ transitionDelay: '0.35s' }}>
                {SERVICES.map((s, i) => (
                    <article
                        key={s.num}
                        className="service-card"
                        style={{
                            '--accent': s.accent,
                            transitionDelay: `${0.05 + i * 0.06}s`,
                        }}
                    >
                        <div className="service-top">
                            <span className="service-num">{s.num}</span>
                            <span className="service-icon">
                                <s.icon size={20} strokeWidth={1.8} />
                            </span>
                        </div>

                        <h3 className="service-title">{s.title}</h3>
                        <p className="service-desc">{s.desc}</p>

                        <div className="service-metric">
                            <strong>{s.metric}</strong>
                            <span>{s.metricLabel}</span>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}