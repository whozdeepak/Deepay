'use client';

import { useState } from 'react';
import { CheckCircle2, Mail, Send } from 'lucide-react';
import { BRAND_DOMAIN } from '@/lib/constants';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Question');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    const mailtoHref = `mailto:hello@${BRAND_DOMAIN}?subject=${encodeURIComponent(
      `[${subject}] from ${name.trim()}`
    )}&body=${encodeURIComponent(`Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`)}`;

    return (
      <div className="card p-6 text-center sm:p-8">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-[#138808] dark:bg-emerald-500/20 dark:text-[#4ade80]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-lg font-extrabold text-[#0b1e5b] dark:text-white">
          Message Prepared!
        </h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Thank you, <strong>{name}</strong>. Click below to send your message directly via your
          email app, or email us anytime at{' '}
          <a href={`mailto:hello@${BRAND_DOMAIN}`} className="font-semibold text-[#ff6f00] underline">
            hello@{BRAND_DOMAIN}
          </a>
          .
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <a href={mailtoHref} className="btn-green text-xs sm:text-sm">
            <Mail className="h-4 w-4" />
            Send via Email App
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName('');
              setEmail('');
              setMessage('');
            }}
            className="btn-outline text-xs sm:text-sm"
          >
            Write Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-4 p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#0b1e5b] dark:text-slate-200">
            Your Name
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Aarav Sharma"
            className="input-field"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#0b1e5b] dark:text-slate-200">
            Email Address
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="input-field"
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-bold text-[#0b1e5b] dark:text-slate-200">
          Topic
        </label>
        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="input-field"
        >
          <option value="General Question">General Question</option>
          <option value="Account or Login Help">Account or Login Help</option>
          <option value="Feature Suggestion">Feature Suggestion</option>
          <option value="Privacy & Data Request">Privacy &amp; Data Request</option>
          <option value="Partnerships & Feedback">Partnerships &amp; Feedback</option>
        </select>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-bold text-[#0b1e5b] dark:text-slate-200">
          Message
        </label>
        <textarea
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can we help you today?"
          className="input-field resize-y"
        />
      </div>

      <button type="submit" className="btn-primary w-full justify-center sm:w-auto">
        <Send className="h-4 w-4" />
        Send Message
      </button>
    </form>
  );
}
