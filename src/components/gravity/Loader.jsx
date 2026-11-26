// src/components/gravity/Loader.jsx
import { useEffect, useState } from 'react';

export default function Loader({ onComplete }) {
    const [value, setValue] = useState(0);
    const [leaving, setLeaving] = useState(false);

    useEffect(() => {
        let raf;
        let last = performance.now();
        let done = false;

        const tick = (now) => {
            const dt = Math.min(0.05, (now - last) / 1000);
            last = now;
            if (!done) {
                setValue((prev) => {
                    const ceiling = 100;
                    let next = prev + (ceiling - prev) * 6 * dt;
                    if (next >= 99.4) next = 100;
                    return next;
                });
            }
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);

        const timer = setTimeout(() => {
            done = true;
            setLeaving(true);
            setTimeout(() => onComplete(), 520);
        }, 1800);

        return () => {
            cancelAnimationFrame(raf);
            clearTimeout(timer);
        };
    }, [onComplete]);

    return (
        <div className={`g-loader ${leaving ? 'leaving' : ''}`}>
            <div className="loader-content">
                <div className="loader-status loader-item">
                    {value >= 100 ? 'Entering orbit' : 'Calibrating talent field'}
                </div>
                <div className="progress-track loader-item">
                    <div className="progress-fill" style={{ width: `${value}%` }} />
                </div>
                <div className="loader-count loader-item">
                    {String(Math.floor(value)).padStart(3, '0')}%
                </div>
            </div>
        </div>
    );
}