// src/pages/GravityHome.jsx
import { useState, useRef, useEffect } from 'react';
import Scene from '../components/gravity/Scene';
import Loader from '../components/gravity/Loader';
import Header from '../components/gravity/Header';
import HeroSection from '../components/gravity/HeroSection';
import SectionTwo from '../components/gravity/SectionTwo';
import SectionThree from '../components/gravity/SectionThree';
import SectionFour from '../components/gravity/SectionFour';
import Footer from '../components/gravity/Footer';
import PaletteDrawer from '../components/gravity/PaletteDrawer';
import { useGravityScroll } from '../hooks/useGravityScroll';
import ReviewsSection from '../components/gravity/ReviewsSection';
import WhatsAppChat from '../components/gravity/WhatsAppChat';
import ContactForm from '../components/gravity/ContactForm';

export default function GravityHome() {
    const [paletteId, setPaletteId] = useState('roseGold');
    const [started, setStarted] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [progress, setProgress] = useState(0);
    const containerRef = useRef(null);
    const gradientRef = useRef(null);

    useGravityScroll(setProgress);

    // Background gradient reacts to scroll
    useEffect(() => {
        if (!gradientRef.current) return;
        const stage = progress > 1.55 ? 2 : progress > 0.7 ? 1 : 0;
        const bgs = [
            'radial-gradient(circle at center,#ffffff 0%,#ecefff 35%,#c2d1ff 100%)',
            'radial-gradient(circle at center,#ffffff 0%,#fbffe5 38%,#e8ff9c 100%)',
            'radial-gradient(circle at center,#ffffff 0%,#fff0f1 38%,#ffd1d5 100%)',
        ];
        gradientRef.current.style.background = bgs[stage];
    }, [progress]);

    // Reveal-on-scroll
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) =>
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.classList.add('in');
                        observer.unobserve(e.target);
                    }
                }),
            { threshold: 0.45 }
        );
        document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <>
            <div ref={gradientRef} className="gradient-bg" />
            <div ref={containerRef} className="webgl-layer">
                <Scene
                    paletteId={paletteId}
                    started={started}
                    progress={progress}
                    containerRef={containerRef}
                    gradientRef={gradientRef}
                />
            </div>

            {!started && <Loader onComplete={() => setStarted(true)} />}

            <Header
                visible={started}
                onOpenDrawer={() => setDrawerOpen(true)}
            />

            <main>
                <HeroSection revealed={started} />
                <SectionTwo />
                <SectionThree />
                <SectionFour />
                <ReviewsSection />

                <section
                    id="contact"
                    className="g-section contact-section"
                    style={{
                        pointerEvents: 'auto',
                        position: 'relative',
                        zIndex: 15,
                        paddingTop: '120px',
                        paddingBottom: '140px',
                    }}
                >
                    <ContactForm />
                </section>

            </main>

            <Footer />

            <PaletteDrawer
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
                selected={paletteId}
                onSelect={setPaletteId}
            />

            <WhatsAppChat />
        </>
    );
}