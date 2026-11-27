// src/components/gravity/ReviewsSection.jsx
import { useRef, useState, useEffect, useCallback } from 'react';
import { Star, Quote, ArrowLeft, ArrowRight } from 'lucide-react';

const REVIEWS = [
    {
        name: 'Priya Raman',
        role: 'HR Director · TechNova',
        rating: 5,
        text: 'Yaman found us three senior engineers in under two weeks. Their screening was sharper than our own — every candidate was a real fit, not just a resume match.',
        initials: 'PR',
        accent: '#3b9df6',
    },
    {
        name: 'Arjun Mehta',
        role: 'COO · GrowthLabs',
        rating: 5,
        text: 'We scaled from 12 to 60 people in six months with Yaman handling every hire. The workforce analytics alone changed how we plan headcount.',
        initials: 'AM',
        accent: '#0e2ac5',
    },
    {
        name: 'Sneha Iyer',
        role: 'Founder · Bloom Studio',
        rating: 5,
        text: "As a small studio we worried big agencies wouldn't care. Yaman treated our two hires like a C-suite search — same rigor, same follow-up.",
        initials: 'SI',
        accent: '#38bdf8',
    },
    {
        name: 'Rahul Verma',
        role: 'VP Engineering · Zenith',
        rating: 4,
        text: 'Compliance, contracts, onboarding — all handled. The candidate retention after 12 months was 100%. Genuinely rare in staffing.',
        initials: 'RV',
        accent: '#5175ff',
    },
    {
        name: 'Meera Krishnan',
        role: 'Talent Lead · Orbit Corp',
        rating: 5,
        text: 'Their executive search team understood our culture on the first call. Two director placements, both still with us three years later.',
        initials: 'MK',
        accent: '#2ba5ff',
    },
    {
        name: 'Karthik Subramani',
        role: 'CEO · Vertex Health',
        rating: 5,
        text: 'We needed 40 healthcare staff across 6 cities in a month. Yaman delivered in 18 days — ahead of schedule, above quality bar.',
        initials: 'KS',
        accent: '#3b9df6',
    },
    {
        name: 'Ananya Pillai',
        role: 'Head of Ops · Meridian',
        rating: 5,
        text: 'Their global staffing desk handled visas, contracts, and payroll across 4 countries. We felt like they had a whole team on our account.',
        initials: 'AP',
        accent: '#0e2ac5',
    },
];

// 3 copies for seamless infinite loop
const LOOP = [...REVIEWS, ...REVIEWS, ...REVIEWS];

export default function ReviewsSection() {
    const trackRef = useRef(null);
    const wrapRef = useRef(null);
    const offsetRef = useRef(0);
    const rafRef = useRef(null);
    const pausedRef = useRef(false);
    const resumeTimerRef = useRef(null);
    const cycleWidthRef = useRef(0);
    const isDraggingRef = useRef(false);
    const dragStartXRef = useRef(0);
    const dragStartOffsetRef = useRef(0);
    const [cardWidth, setCardWidth] = useState(360);

    // ⭐ Core loop — wraps invisibly
    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;

        const measure = () => {
            const card = track.querySelector('.review-card');
            if (!card) return;
            const w = card.offsetWidth + 20; // 20 = gap
            setCardWidth(w);
            cycleWidthRef.current = w * REVIEWS.length;

            // Start at the beginning of the MIDDLE copy so we can scroll both ways
            if (offsetRef.current === 0) {
                offsetRef.current = cycleWidthRef.current;
                track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
            }
        };
        measure();

        const ro = new ResizeObserver(measure);
        ro.observe(track);

        let last = performance.now();
        const speed = 60;

        const tick = (now) => {
            const dt = Math.min(64, now - last) / 1000;
            last = now;

            const cycle = cycleWidthRef.current;

            if (!pausedRef.current && !isDraggingRef.current && cycle > 0) {
                offsetRef.current += speed * dt;

                // ⭐ Wrap invisibly: if we've scrolled past 2 full cycles, subtract 1 cycle
                // This keeps the user in the "middle" copy and hides the reset.
                if (offsetRef.current >= cycle * 2) {
                    offsetRef.current -= cycle;
                } else if (offsetRef.current < 0) {
                    offsetRef.current += cycle;
                }

                track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
            } else if (cycle > 0) {
                // Keep transform in sync even when paused
                if (offsetRef.current >= cycle * 2) offsetRef.current -= cycle;
                else if (offsetRef.current < 0) offsetRef.current += cycle;
                track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
            }

            rafRef.current = requestAnimationFrame(tick);
        };

        rafRef.current = requestAnimationFrame(tick);

        return () => {
            cancelAnimationFrame(rafRef.current);
            ro.disconnect();
        };
    }, []);

    const pause = useCallback(() => {
        pausedRef.current = true;
        clearTimeout(resumeTimerRef.current);
    }, []);

    const resume = useCallback(() => {
        clearTimeout(resumeTimerRef.current);
        resumeTimerRef.current = setTimeout(() => {
            pausedRef.current = false;
        }, 800);
    }, []);

    const goToOffset = (target, duration = 500) => {
        const track = trackRef.current;
        const cycle = cycleWidthRef.current;
        if (!track || cycle === 0) return;

        // Wrap target into the middle copy range so it's a short move
        let current = offsetRef.current;
        let delta = target - current;

        // If target is more than half a cycle away, wrap by a cycle
        if (delta > cycle / 2) delta -= cycle;
        if (delta < -cycle / 2) delta += cycle;

        offsetRef.current = current + delta;

        // Snap-back if out of bounds
        while (offsetRef.current >= cycle * 2) offsetRef.current -= cycle;
        while (offsetRef.current < 0) offsetRef.current += cycle;

        track.style.transition = `transform ${duration}ms cubic-bezier(0.16,1,0.3,1)`;
        track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;

        setTimeout(() => {
            track.style.transition = '';
        }, duration + 20);
    };

    const scrollByCard = (dir) => {
        pause();
        const step = cardWidth;
        const target = offsetRef.current + dir * step;
        goToOffset(target, 500);

        resumeTimerRef.current = setTimeout(() => {
            pausedRef.current = false;
        }, 2000);
    };

    // === Drag support ===
    const onPointerDown = (e) => {
        if (e.button !== 0) return;
        isDraggingRef.current = true;
        dragStartXRef.current = e.clientX;
        dragStartOffsetRef.current = offsetRef.current;
        pause();
    };

    const onPointerMove = (e) => {
        if (!isDraggingRef.current) return;
        const dx = e.clientX - dragStartXRef.current;
        const cycle = cycleWidthRef.current;
        let next = dragStartOffsetRef.current - dx;

        if (cycle > 0) {
            while (next >= cycle * 2) next -= cycle;
            while (next < 0) next += cycle;
        }
        offsetRef.current = next;

        const track = trackRef.current;
        if (track) {
            track.style.transform = `translate3d(-${next}px, 0, 0)`;
        }
    };

    const onPointerUp = () => {
        if (!isDraggingRef.current) return;
        isDraggingRef.current = false;
        resume();
    };

    return (
        <section className="reviews-section" id="reviews">
            <div className="reviews-container">
                {/* Head row */}
                <div className="reviews-head-row">
                    <div className="reviews-head reveal">
                        <div className="mono-label">[ 05 — Reviews ]</div>
                        <h2 className="section-heading reviews-heading">
                            What clients say<br />about Yaman.
                        </h2>
                        <p className="body-copy reviews-sub">
                            Real stories from companies we've helped build teams that last.
                            Verified across 500+ engagements.
                        </p>
                    </div>

                    <div className="reviews-side reveal">
                        <div className="reviews-aggregate">
                            <div className="reviews-stars">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="reviews-star" fill="currentColor" />
                                ))}
                            </div>
                            <div className="reviews-aggregate-text">
                                <strong>4.9 / 5</strong>
                                <span>from 500+ verified client reviews</span>
                            </div>
                        </div>

                        <div className="reviews-arrows">
                            <button
                                type="button"
                                className="reviews-arrow"
                                onClick={() => scrollByCard(-1)}
                                onMouseEnter={pause}
                                onMouseLeave={resume}
                                aria-label="Previous reviews"
                            >
                                <ArrowLeft size={18} />
                            </button>
                            <button
                                type="button"
                                className="reviews-arrow"
                                onClick={() => scrollByCard(1)}
                                onMouseEnter={pause}
                                onMouseLeave={resume}
                                aria-label="Next reviews"
                            >
                                <ArrowRight size={18} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Carousel */}
                <div
                    className="reviews-viewport"
                    ref={wrapRef}
                    onMouseEnter={pause}
                    onMouseLeave={resume}
                    onTouchStart={pause}
                    onTouchEnd={resume}
                >
                    <div className="reviews-fade reviews-fade--left" aria-hidden="true" />
                    <div className="reviews-fade reviews-fade--right" aria-hidden="true" />

                    <div className="reviews-track-wrap">
                        <div
                            className="reviews-track"
                            ref={trackRef}
                            role="list"
                            aria-label="Client reviews"
                            onPointerDown={onPointerDown}
                            onPointerMove={onPointerMove}
                            onPointerUp={onPointerUp}
                            onPointerCancel={onPointerUp}
                            onPointerLeave={onPointerUp}
                        >
                            {LOOP.map((r, i) => (
                                <article
                                    key={i}
                                    className="review-card"
                                    role="listitem"
                                    style={{ '--accent': r.accent }}
                                >
                                    <Quote className="review-quote" strokeWidth={1.4} />

                                    <div className="review-stars">
                                        {[...Array(5)].map((_, s) => (
                                            <Star
                                                key={s}
                                                className={`review-star ${s < r.rating ? 'filled' : 'empty'}`}
                                                fill={s < r.rating ? 'currentColor' : 'none'}
                                                strokeWidth={1.4}
                                            />
                                        ))}
                                    </div>

                                    <p className="review-text">"{r.text}"</p>

                                    <div className="review-footer">
                                        <div
                                            className="review-avatar"
                                            style={{
                                                background: `linear-gradient(135deg, ${r.accent}, ${r.accent}cc)`,
                                            }}
                                        >
                                            {r.initials}
                                        </div>
                                        <div className="review-meta">
                                            <strong>{r.name}</strong>
                                            <span>{r.role}</span>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}