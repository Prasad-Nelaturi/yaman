import { useEffect } from 'react';

export function useGravityScroll(setProgress) {
    useEffect(() => {
        let scrollTarget = window.scrollY;
        let scrollActual = window.scrollY;
        let scrolling = false;

        const smoothScroll = () => {
            scrollActual += (scrollTarget - scrollActual) * 0.09;
            if (Math.abs(scrollTarget - scrollActual) < 0.5) {
                scrollActual = scrollTarget;
                scrolling = false;
            }
            window.scrollTo(0, scrollActual);
            if (scrolling) requestAnimationFrame(smoothScroll);
        };

        const onWheel = (e) => {
            if (Math.abs(e.deltaY) < 1) return;
            e.preventDefault();
            scrollTarget = Math.max(
                0,
                Math.min(
                    document.documentElement.scrollHeight - window.innerHeight,
                    scrollTarget + e.deltaY
                )
            );
            if (!scrolling) {
                scrolling = true;
                smoothScroll();
            }
        };

        const onScroll = () => {
            if (!scrolling) scrollTarget = window.scrollY;
            setProgress(window.scrollY / (window.innerHeight || 1));
        };

        window.addEventListener('wheel', onWheel, { passive: false });
        window.addEventListener('scroll', onScroll, { passive: true });

        return () => {
            window.removeEventListener('wheel', onWheel);
            window.removeEventListener('scroll', onScroll);
        };
    }, [setProgress]);
}