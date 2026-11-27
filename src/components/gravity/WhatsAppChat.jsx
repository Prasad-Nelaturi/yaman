// src/components/gravity/WhatsAppChat.jsx
import { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Phone, Sparkles } from 'lucide-react';

const PHONE = '917026777993'; // no + or spaces for wa.me
const PHONE_DISPLAY = '+91 70267 77993';

const PRESET_MESSAGES = [
    {
        emoji: '💼',
        label: "I'm hiring — need manpower",
        message: "Hi Yaman, I'm looking to hire talent. Can you help with manpower supply?",
    },
    {
        emoji: '🎓',
        label: 'I want training & placement',
        message: 'Hi Yaman, I want to enroll in your training & placement program.',
    },
    {
        emoji: '🧭',
        label: 'I need career advice',
        message: "Hi Yaman, I'd like to book a career advice session.",
    },
    {
        emoji: '🌍',
        label: 'Global staffing inquiry',
        message: 'Hi Yaman, I need help with global staffing / cross-border hiring.',
    },
];

export default function WhatsAppChat() {
    const [open, setOpen] = useState(false);
    const [pulse, setPulse] = useState(true);
    const [hasInteracted, setHasInteracted] = useState(false);
    const panelRef = useRef(null);

    // Auto-stop the pulse after first interaction OR after 8 seconds
    useEffect(() => {
        const t = setTimeout(() => setPulse(false), 8000);
        return () => clearTimeout(t);
    }, []);

    // Lock body scroll on mobile when open
    useEffect(() => {
        if (open && window.innerWidth < 768) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [open]);

    // Close on Escape
    useEffect(() => {
        const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    // Close when clicking outside (desktop)
    useEffect(() => {
        if (!open) return;
        const onClick = (e) => {
            if (panelRef.current && !panelRef.current.contains(e.target)) {
                // Don't close if clicking the FAB
                if (!e.target.closest('.wa-fab')) setOpen(false);
            }
        };
        // Delay to avoid closing on the same click that opened it
        const t = setTimeout(() => document.addEventListener('mousedown', onClick), 100);
        return () => {
            clearTimeout(t);
            document.removeEventListener('mousedown', onClick);
        };
    }, [open]);

    const openWhatsApp = (text) => {
        setHasInteracted(true);
        setPulse(false);
        const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank', 'noopener,noreferrer');
        setOpen(false);
    };

    const openWhatsAppBlank = () => {
        openWhatsApp("Hi Yaman, I'd like to know more about your services.");
    };

    return (
        <>
            {/* Chat panel */}
            <div
                ref={panelRef}
                className={`wa-panel ${open ? 'wa-panel--open' : ''}`}
                role="dialog"
                aria-hidden={!open}
                aria-label="Chat with Yaman via WhatsApp"
            >
                {/* Header */}
                <div className="wa-head">
                    <div className="wa-head-left">
                        <div className="wa-avatar">
                            <svg viewBox="0 0 32 32" width="22" height="22" fill="currentColor" aria-hidden="true">
                                <path d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.1 1.6 5.9L4 28l7.3-1.6c1.7 1 3.7 1.5 5.7 1.5h.1c6.6 0 12-5.4 12-12S22.6 3 16 3zm0 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-4.3.9.9-4.2-.2-.4c-1-1.6-1.5-3.4-1.5-5.3 0-5.5 4.5-10 10-10s10 4.5 10 10-4.5 10-10 10z" />
                                <path d="M22.5 18.7c-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.8.2s-.9 1.1-1.1 1.3c-.2.2-.4.3-.7.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.4.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.2-.8-1.9-1.1-2.6-.3-.7-.5-.6-.7-.6h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.3 5.2 4.5 3 .1 2.5.4 3.4.4.8 0 2.6-1.1 2.9-2.1.4-1 .4-1.9.3-2.1 0-.1-.2-.2-.4-.3z" />
                            </svg>
                        </div>
                        <div className="wa-head-text">
                            <strong>Yaman Support</strong>
                            <span>
                                <i className="wa-online-dot" /> Online · replies in minutes
                            </span>
                        </div>
                    </div>
                    <button
                        className="wa-close"
                        onClick={() => setOpen(false)}
                        aria-label="Close chat"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Messages */}
                <div className="wa-body">
                    <div className="wa-msg wa-msg--in">
                        <p>
                            👋 Hi there! I'm Yaman's WhatsApp assistant.
                            <br />
                            Pick a topic below or type your own message.
                        </p>
                        <span className="wa-time">Just now</span>
                    </div>

                    <div className="wa-quick-label">Quick replies</div>

                    <div className="wa-presets">
                        {PRESET_MESSAGES.map((p, i) => (
                            <button
                                key={i}
                                className="wa-preset"
                                onClick={() => openWhatsApp(p.message)}
                                style={{ transitionDelay: open ? `${0.05 + i * 0.05}s` : '0s' }}
                            >
                                <span className="wa-preset-emoji">{p.emoji}</span>
                                <span className="wa-preset-label">{p.label}</span>
                                <Send size={13} className="wa-preset-send" />
                            </button>
                        ))}
                    </div>

                    <div className="wa-phone-display">
                        <Phone size={13} />
                        <span>Or call: {PHONE_DISPLAY}</span>
                    </div>
                </div>

                {/* Footer — free-text send */}
                <button className="wa-footer" onClick={openWhatsAppBlank}>
                    <span>Start a conversation</span>
                    <span className="wa-footer-icon">
                        <Send size={15} />
                    </span>
                </button>
            </div>

            {/* Floating action button */}
            <button
                className={`wa-fab ${open ? 'wa-fab--open' : ''} ${pulse && !hasInteracted ? 'wa-fab--pulse' : ''}`}
                onClick={() => {
                    setOpen(!open);
                    setHasInteracted(true);
                    setPulse(false);
                }}
                aria-label="Chat with us on WhatsApp"
            >
                {open ? <X size={24} /> : (
                    <>
                        <svg viewBox="0 0 32 32" width="26" height="26" fill="currentColor" aria-hidden="true">
                            <path d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.1 1.6 5.9L4 28l7.3-1.6c1.7 1 3.7 1.5 5.7 1.5h.1c6.6 0 12-5.4 12-12S22.6 3 16 3zm0 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-4.3.9.9-4.2-.2-.4c-1-1.6-1.5-3.4-1.5-5.3 0-5.5 4.5-10 10-10s10 4.5 10 10-4.5 10-10 10z" />
                            <path d="M22.5 18.7c-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.8.2s-.9 1.1-1.1 1.3c-.2.2-.4.3-.7.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.4.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.2-.8-1.9-1.1-2.6-.3-.7-.5-.6-.7-.6h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.3 5.2 4.5 3 .1 2.5.4 3.4.4.8 0 2.6-1.1 2.9-2.1.4-1 .4-1.9.3-2.1 0-.1-.2-.2-.4-.3z" />
                        </svg>
                        <span className="wa-fab-badge">
                            <Sparkles size={10} />
                        </span>
                    </>
                )}
            </button>

            {/* Backdrop for mobile */}
            {open && <div className="wa-backdrop" onClick={() => setOpen(false)} aria-hidden="true" />}
        </>
    );
}