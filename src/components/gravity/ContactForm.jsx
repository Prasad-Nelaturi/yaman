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

const EMPTY_FORM = { name: '', phone: '', service: '', message: '' };

/* ---------------- helpers ---------------- */

// Keep digits only, max 10
function cleanPhone(raw = '') {
  return raw.replace(/\D/g, '').slice(0, 10);
}

// Format as "98765 43210"
function formatPhone(raw = '') {
  const d = cleanPhone(raw);
  if (d.length <= 5) return d;
  return `${d.slice(0, 5)} ${d.slice(5)}`;
}

function buildWhatsAppUrl({ name, phone, service, message }) {
  const lines = [
    `Hi, I'd like to enquire about: ${service}`,
    `Name: ${name.trim()}`,
    `Phone: +91 ${formatPhone(phone)}`,
    message.trim() ? `Message: ${message.trim()}` : null,
  ].filter(Boolean);

  return `https://wa.me/${PHONE}?text=${encodeURIComponent(lines.join('\n'))}`;
}

// Anchor click avoids the window.open(..., 'noopener') → null quirk
function openWhatsApp(url) {
  const a = document.createElement('a');
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  document.body.appendChild(a);
  a.click();
  a.remove();
}

const inputClass = (hasError) =>
  `w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900
   placeholder:text-slate-400 outline-none transition
   focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-50 ${
     hasError
       ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
       : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-100'
   }`;

/* ---------------- component ---------------- */

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  const submitting = status === 'submitting';

  const update = (field) => (event) => {
    const value =
      field === 'phone' ? cleanPhone(event.target.value) : event.target.value;

    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
    if (status === 'error' || status === 'success') setStatus('idle');
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (form.phone.length !== 10)
      next.phone = 'Enter a valid 10-digit mobile number.';
    if (!form.service) next.service = 'Please select a service.';

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (submitting) return;
    if (!validate()) return;

    setStatus('submitting');

    try {
      openWhatsApp(buildWhatsAppUrl(form));
      setStatus('success');
      setForm(EMPTY_FORM);
      setErrors({});
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="mx-auto w-full max-w-2xl rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
      <header className="mb-6">
        <h2 className="text-xl font-semibold text-slate-900">Get in touch</h2>
        <p className="mt-1 text-sm text-slate-600">
          Share a few details and we&apos;ll continue the conversation on WhatsApp.
        </p>
      </header>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Name */}
        <div>
          <label
            htmlFor="cf-name"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Full name
          </label>
          <input
            id="cf-name"
            type="text"
            value={form.name}
            onChange={update('name')}
            autoComplete="name"
            placeholder="e.g. Priya Sharma"
            disabled={submitting}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'cf-name-error' : undefined}
            className={inputClass(errors.name)}
          />
          {errors.name && (
            <p id="cf-name-error" className="mt-1.5 text-xs text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label
            htmlFor="cf-phone"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Mobile number
          </label>
          <div className="flex">
            <span className="inline-flex items-center rounded-l-lg border border-r-0 border-slate-300 bg-slate-50 px-3 text-sm text-slate-600">
              +91
            </span>
            <input
              id="cf-phone"
              type="tel"
              inputMode="numeric"
              value={formatPhone(form.phone)}
              onChange={update('phone')}
              autoComplete="tel-national"
              placeholder="98765 43210"
              disabled={submitting}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'cf-phone-error' : undefined}
              className={`${inputClass(errors.phone)} rounded-l-none`}
            />
          </div>
          {errors.phone && (
            <p id="cf-phone-error" className="mt-1.5 text-xs text-red-600">
              {errors.phone}
            </p>
          )}
        </div>

        {/* Service */}
        <div>
          <label
            htmlFor="cf-service"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            How can we help?
          </label>
          <select
            id="cf-service"
            value={form.service}
            onChange={update('service')}
            disabled={submitting}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? 'cf-service-error' : undefined}
            className={inputClass(errors.service)}
          >
            <option value="">Select a service…</option>
            {SERVICES.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
          {errors.service && (
            <p id="cf-service-error" className="mt-1.5 text-xs text-red-600">
              {errors.service}
            </p>
          )}
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="cf-message"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Message <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <textarea
            id="cf-message"
            value={form.message}
            onChange={update('message')}
            rows={4}
            maxLength={500}
            placeholder="Tell us a little about what you need…"
            disabled={submitting}
            className={`${inputClass(false)} resize-y`}
          />
          <p className="mt-1 text-right text-xs text-slate-400">
            {form.message.length}/500
          </p>
        </div>

        {/* Feedback banners */}
        {status === 'success' && (
          <div
            role="status"
            className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              WhatsApp opened in a new tab with your message pre-filled. If it
              didn&apos;t open, call us on {PHONE_DISPLAY}.
            </span>
          </div>
        )}

        {status === 'error' && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              We couldn&apos;t open WhatsApp. Please allow pop-ups or reach us
              directly at {PHONE_DISPLAY}.
            </span>
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600
                     px-5 py-3 text-sm font-semibold text-white transition
                     hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2
                     focus-visible:ring-indigo-500 focus-visible:ring-offset-2
                     disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Opening WhatsApp…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Send on WhatsApp
            </>
          )}
        </button>

        <p className="text-center text-xs text-slate-500">
          Opens WhatsApp with your details pre-filled. Nothing is sent until you
          press send there.
        </p>
      </form>
    </section>
  );
}
