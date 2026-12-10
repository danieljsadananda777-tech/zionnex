import { useState, type FormEvent } from 'react';
import { Send, Mail, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { buildMailto, deliveryMode, sendContact, type ContactFields } from '../lib/sendContact';

type Fields = ContactFields;
type Status =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'mailto' }
  | { kind: 'sent' }
  | { kind: 'error'; message: string };

const empty: Fields = { name: '', email: '', phone: '', subject: '', message: '' };

const inputCls =
  'w-full rounded-xl border border-white/10 bg-navy-950/60 px-4 py-3.5 text-[15px] text-white placeholder:text-mist/40 transition focus:border-cyan focus:outline-none focus:ring-4 focus:ring-cyan/15';

/**
 * Contact form. Delivery method is set in `siteConfig.contactForm` (see src/lib/sendContact.ts).
 * A success message is shown only after the email service confirms it accepted the message.
 */
export default function ContactForm() {
  const [f, setF] = useState<Fields>(empty);
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const mode = deliveryMode();
  const endpoint = mode !== 'mailto';

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => setF((p) => ({ ...p, [k]: e.target.value }));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!e.currentTarget.reportValidity()) return;

    if (!endpoint) {
      window.location.href = buildMailto(f);
      setStatus({ kind: 'mailto' });
      return;
    }

    setStatus({ kind: 'sending' });
    try {
      await sendContact(f, honeypot);
      setStatus({ kind: 'sent' });
      setF(empty);
    } catch (err) {
      setStatus({ kind: 'error', message: err instanceof Error ? err.message : 'Something went wrong.' });
    }
  }

  return (
    <form onSubmit={onSubmit} className="gradient-border rounded-[28px] p-6 shadow-[0_24px_60px_-30px_rgba(7,20,38,0.35)] sm:p-9" noValidate={false}>
      <h3 className="text-2xl font-extrabold tracking-tight text-white">Send us a message</h3>
      <p className="mt-2 text-sm text-mist/60">
        {endpoint
          ? 'Fill in the form and we will get back to you.'
          : 'Submitting opens your email app with this message ready to send to us.'}
      </p>

      {/* Spam trap: hidden from people, bots tend to fill it in */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} className="hidden" aria-hidden="true" />

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-white">Full Name <span className="text-cyan">*</span></span>
          <input required autoComplete="name" value={f.name} onChange={set('name')} className={inputCls} placeholder="Your full name" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-white">Email <span className="text-cyan">*</span></span>
          <input required type="email" autoComplete="email" value={f.email} onChange={set('email')} className={inputCls} placeholder="you@example.com" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-white">Phone</span>
          <input type="tel" autoComplete="tel" value={f.phone} onChange={set('phone')} className={inputCls} placeholder="+91 ..." pattern="[0-9+\(\)\s\-]{7,20}" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-white">Subject <span className="text-cyan">*</span></span>
          <input required value={f.subject} onChange={set('subject')} className={inputCls} placeholder="How can we help?" />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-2 block text-sm font-semibold text-white">Message <span className="text-cyan">*</span></span>
          <textarea required rows={5} value={f.message} onChange={set('message')} className={`${inputCls} resize-y`} placeholder="Tell us about your idea or requirement..." />
        </label>
      </div>

      <button type="submit" disabled={status.kind === 'sending'} className="btn-primary mt-7 w-full disabled:opacity-70 sm:w-auto">
        {status.kind === 'sending' ? (
          <><Loader2 size={17} className="animate-spin" /> Sending…</>
        ) : endpoint ? (
          <><Send size={17} /> Send Message</>
        ) : (
          <><Mail size={17} /> Send via Email</>
        )}
      </button>

      <div aria-live="polite" className="mt-5 text-sm">
        {status.kind === 'mailto' && (
          <p className="flex items-start gap-2.5 rounded-xl bg-white/5 p-4 text-mist/85 ring-1 ring-cyan/20">
            <Mail size={18} className="mt-0.5 shrink-0 text-cyan" />
            <span>
              Your email app should now be open with the message ready — please press <strong>Send</strong> there to deliver it.
              If nothing opened, email us directly at{' '}
              <a className="font-semibold text-cyan underline-offset-4 hover:underline" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
            </span>
          </p>
        )}
        {status.kind === 'sent' && (
          <p className="flex items-start gap-2.5 rounded-xl bg-emerald-400/10 p-4 text-emerald-200 ring-1 ring-emerald-400/30">
            <CheckCircle2 size={18} className="mt-0.5 shrink-0" /> Thank you — your message has been received. We will get back to you soon.
          </p>
        )}
        {status.kind === 'error' && (
          <p className="flex items-start gap-2.5 rounded-xl bg-red-400/10 p-4 text-red-200 ring-1 ring-red-400/30">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <span>
              Your message could not be sent ({status.message}). Please try again, or email us at{' '}
              <a className="font-semibold underline" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
            </span>
          </p>
        )}
      </div>
    </form>
  );
}
