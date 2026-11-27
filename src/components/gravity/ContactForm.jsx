// src/components/gravity/ContactForm.jsx
import { useState } from 'react';
import { Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

const PHONE = '917026777993';
const PHONE_DISPLAY = '+91 70267 77993';

const SERVICES = [
    'Training & Placement',
    'Career Advice',
    'Manpower Supply',
    'Executive Search',
    'Workforce Consulting',
    'Global Mobility',
    'Other',
];

// ⭐ Strip everything except digits, then limit to last 10
function cleanPhone(raw) {
    return raw.replace(/\D/g, '').slice(-10);
}

// ⭐ Format as +91 98765 43210 (only if 10 digits)
function formatPhone(digits) {
    if (digits.length === 0) return '';
    if (digits.length <= 5) return digits;
    return `${digits.slice(0, 5)} ${digits.slice(5)}`;
}

// ⭐ Validate email — proper regex
function isValidEmail(email) {
    return /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email);
}

export default function ContactForm() {
    const [form, setForm] = useState({
        name: '',
        email: '',
        phone: '',      // stored as 10 digits only
        service: '',
        message: '',
    });
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState('idle'); // idle | submitting | success | error

    const update = (field, value) => {
        setForm((f) => ({ ...f, [field]: value }));
        if (errors[field]) setErrors((e) => ({ ...e, [field]: '' }));
        if (status === 'error') setStatus('idle');
    };

    // ⭐ Phone input handler — cleans + limits to 10
    const handlePhoneChange = (e) => {
        const digits = cleanPhone(e.target.value);
        update('phone', digits);
    };

    const validate = () => {
        const e = {};

        // Name
        if (!form.name.trim()) e.name = 'Please enter your name';
        else if (form.name.trim().length < 2) e.name = 'Name is too short';

        // Phone — MUST be exactly 10 digits
        if (!form.phone.trim()) {
            e.phone = 'Phone number is required';
        } else if (!/^\d{10}$/.test(form.phone)) {
            e.phone = 'Phone must be exactly 10 digits';
        } else if (!/^[6-9]/.test(form.phone)) {
            e.phone = 'Indian mobile numbers start with 6, 7, 8, or 9';
        }

        // Email — optional, but if filled MUST be valid
        if (form.email.trim() && !isValidEmail(form.email.trim())) {
            e.email = 'Enter a valid email (e.g. you@company.com)';
        }

        // Message
        if (!form.message.trim()) e.message = 'Message is required';
        else if (form.message.trim().length < 10) {
            e.message = 'Tell us a bit more (10+ characters)';
        }

        return e;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const eObj = validate();
        setErrors(eObj);
        if (Object.keys(eObj).length > 0) {
            setStatus('error');
            return;
        }

        setStatus('submitting');

        // Compose WhatsApp message
        const lines = [
            `*New Inquiry — Yaman Consultancy*`,
            ``,
            `*Name:* ${form.name.trim()}`,
            form.email.trim() ? `*Email:* ${form.email.trim()}` : '',
            `*Phone:* +91 ${formatPhone(form.phone)}`,
            form.service ? `*Service:* ${form.service}` : '',
            ``,
            `*Message:*`,
            form.message.trim(),
        ].filter(Boolean);

        const text = lines.join('\n');
        const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

        setTimeout(() => {
            setStatus('success');
            setTimeout(() => {
                window.open(url, '_blank', 'noopener,noreferrer');
                setStatus('idle');
                setForm({ name: '', email: '', phone: '', service: '', message: '' });
            }, 600);
        }, 400);
    };

    return (
        <div className="contact-form-wrap">
            {/* Header */}
            <div className="contact-form-head">
                <div className="mono-label">[ Contact Us ]</div>
                <h2 className="contact-form-title">
                    Let's build your<br />next team.
                </h2>
                <p className="contact-form-sub">
                    Fill the form and we'll open WhatsApp with your details pre-filled.
                    Replies within minutes during business hours.
                </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="contact-form" noValidate>
                <div className="contact-form-row">
                    <div className="contact-field">
                        <label htmlFor="cf-name">Your name *</label>
                        <input
                            id="cf-name"
                            type="text"
                            value={form.name}
                            onChange={(e) => update('name', e.target.value)}
                            placeholder="e.g. Prasad Nelaturi"
                            className={errors.name ? 'has-error' : ''}
                            autoComplete="name"
                            maxLength={60}
                        />
                        {errors.name && <span className="cf-err">{errors.name}</span>}
                    </div>

                    <div className="contact-field">
                        <label htmlFor="cf-phone">Phone / WhatsApp *</label>
                        <div className="cf-phone-wrap">
                            <span className="cf-phone-prefix">+91</span>
                            <input
                                id="cf-phone"
                                type="tel"
                                inputMode="numeric"
                                value={formatPhone(form.phone)}
                                onChange={handlePhoneChange}
                                placeholder="98765 43210"
                                className={`cf-phone-input ${errors.phone ? 'has-error' : ''}`}
                                autoComplete="tel-national"
                                maxLength={11} /* 10 digits + 1 space */
                            />
                        </div>
                        {errors.phone && <span className="cf-err">{errors.phone}</span>}
                        <span className="cf-hint">
                            {form.phone.length}/10 digits
                        </span>
                    </div>
                </div>

                <div className="contact-form-row">
                    <div className="contact-field">
                        <label htmlFor="cf-email">
                            Email <span className="cf-optional">(optional)</span>
                        </label>
                        <input
                            id="cf-email"
                            type="email"
                            value={form.email}
                            onChange={(e) => update('email', e.target.value)}
                            placeholder="you@company.com"
                            className={errors.email ? 'has-error' : ''}
                            autoComplete="email"
                            maxLength={80}
                        />
                        {errors.email && <span className="cf-err">{errors.email}</span>}
                    </div>

                    <div className="contact-field">
                        <label htmlFor="cf-service">Service interested in</label>
                        <select
                            id="cf-service"
                            value={form.service}
                            onChange={(e) => update('service', e.target.value)}
                        >
                            <option value="">Select a service…</option>
                            {SERVICES.map((s) => (
                                <option key={s} value={s}>{s}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="contact-field">
                    <label htmlFor="cf-message">How can we help? *</label>
                    <textarea
                        id="cf-message"
                        rows={5}
                        value={form.message}
                        onChange={(e) => update('message', e.target.value)}
                        placeholder="Tell us about the role, team size, timeline, or what you're looking for…"
                        className={errors.message ? 'has-error' : ''}
                        maxLength={500}
                    />
                    <div className="cf-count">{form.message.length} / 500</div>
                    {errors.message && <span className="cf-err">{errors.message}</span>}
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    className={`cf-submit ${status === 'submitting' ? 'is-loading' : ''} ${status === 'success' ? 'is-success' : ''
                        }`}
                    disabled={status === 'submitting'}
                >
                    {status === 'submitting' ? (
                        <>
                            <Loader2 size={16} className="cf-spin" />
                            Opening WhatsApp…
                        </>
                    ) : status === 'success' ? (
                        <>
                            <CheckCircle2 size={16} />
                            Opening WhatsApp…
                        </>
                    ) : (
                        <>
                            Send via WhatsApp
                            <Send size={15} />
                        </>
                    )}
                </button>

                {status === 'error' && (
                    <div className="cf-error-banner">
                        <AlertCircle size={14} />
                        Please fix the errors above.
                    </div>
                )}

                <p className="cf-note">
                    Or call directly: <a href={`tel:+${PHONE}`}>{PHONE_DISPLAY}</a>
                </p>
            </form>
        </div>
    );
}