'use client';

import Script from 'next/script';
import { useState } from 'react';

// reCAPTCHA v3 runs invisibly: on submit we ask Google for a token tied to the
// "contact" action, then send it to /api/contact where the score is verified.
declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      execute: (siteKey: string, opts: { action: string }) => Promise<string>;
    };
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? '';

const INTERESTS = [
  'New website',
  'Website redesign',
  'Branding & logo',
  'Online store / payments',
  'Booking system',
  'Integrations',
  'Custom software / automation',
  'Pilot Light',
  'Tech help & support',
  'Something else / not sure',
];

type Status = 'idle' | 'submitting' | 'success' | 'error';

function getToken(): Promise<string> {
  return new Promise((resolve, reject) => {
    const g = window.grecaptcha;
    if (!g || !SITE_KEY) return reject(new Error('recaptcha-unavailable'));
    g.ready(() => g.execute(SITE_KEY, { action: 'contact' }).then(resolve).catch(reject));
  });
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [tried, setTried] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      setTried(true);
      form.querySelector<HTMLElement>(':invalid')?.focus();
      return;
    }
    setError('');
    setStatus('submitting');

    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

    const payload = {
      name: data.name,
      email: data.email,
      phone: data.phone,
      interest: data.interest,
      message: data.message,
      company: data.company,
    };

    try {
      let token = '';
      try {
        token = await getToken();
      } catch {
        throw new Error('Spam protection isn’t ready yet. Please refresh and try again.');
      }

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, token }),
      });
      const body = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !body.ok) throw new Error(body.error || 'Something went wrong. Please try again.');

      setStatus('success');
      setTried(false);
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  }

  if (status === 'success') {
    return (
      <div className="reach-sent" role="status">
        <h2>Message sent!</h2>
        <p>We&apos;ll get back to you within 24 hours.</p>
        <button type="button" onClick={() => setStatus('idle')} className="btn btn-line">Send another</button>
      </div>
    );
  }

  return (
    <>
      {SITE_KEY && (
        <Script src={`https://www.google.com/recaptcha/api.js?render=${SITE_KEY}`} strategy="afterInteractive" />
      )}

      <form onSubmit={handleSubmit} noValidate data-tried={tried || undefined} className="reach-form">
        <label>
          Name
          <input name="name" type="text" required autoComplete="name" aria-describedby="name-error" />
          <span id="name-error">Please add your name.</span>
        </label>
        <label>
          Email
          <input name="email" type="email" required pattern="[^\s@]+@[^\s@]+\.[^\s@]+" autoComplete="email" aria-describedby="email-error" />
          <span id="email-error">Please add an email we can reply to.</span>
        </label>
        <label>
          Phone (optional)
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
        <label>
          What can we help with?
          <select name="interest" defaultValue={INTERESTS[0]}>
            {INTERESTS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
        <label className="reach-wide">
          Tell us about your business
          <textarea name="message" required rows={6} aria-describedby="message-error" />
          <span id="message-error">Please tell us a little about your business.</span>
        </label>

        {/* Honeypot — visually hidden; bots fill it, humans don't. */}
        <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
          <label>
            Company
            <input name="company" type="text" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        {status === 'error' && <p className="reach-wide reach-error" role="alert">{error}</p>}

        <button type="submit" disabled={status === 'submitting'} className="btn btn-ember reach-wide">
          {status === 'submitting' ? 'Sending…' : 'Send message'}
        </button>

        <p className="reach-wide reach-small">
          Protected by reCAPTCHA. The Google{' '}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a> and{' '}
          <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">Terms of Service</a> apply.
        </p>
      </form>
    </>
  );
}
