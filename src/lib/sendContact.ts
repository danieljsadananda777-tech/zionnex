import { siteConfig } from '../data/siteConfig';

export type ContactFields = { name: string; email: string; phone: string; subject: string; message: string };

export type DeliveryMode = 'formsubmit' | 'web3forms' | 'formspree' | 'mailto';

/** Which delivery method is actually usable with the current configuration. */
export function deliveryMode(): DeliveryMode {
  const c = siteConfig.contactForm;
  if (c.provider === 'web3forms') return c.web3formsAccessKey.trim() ? 'web3forms' : 'mailto';
  if (c.provider === 'formspree') return c.formspreeId.trim() ? 'formspree' : 'mailto';
  return c.provider;
}

export function buildMailto(f: ContactFields) {
  const subject = f.subject.trim() || `Website enquiry from ${f.name.trim()}`;
  const details = [`Name: ${f.name.trim()}`, `Email: ${f.email.trim()}`];
  if (f.phone.trim()) details.push(`Phone: ${f.phone.trim()}`);
  const body = details.join('\n') + '\n\n' + f.message.trim();
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const isTrue = (v: unknown) => v === true || v === 'true';

async function readJson(res: Response): Promise<Record<string, unknown>> {
  try {
    return (await res.json()) as Record<string, unknown>;
  } catch {
    return {};
  }
}

/**
 * Sends the form through the configured email service.
 * Resolves only when the service confirms acceptance; otherwise throws an Error with the reason.
 * `honeypot` is a hidden field humans never fill — if it has a value we silently drop the message.
 */
export async function sendContact(f: ContactFields, honeypot: string): Promise<void> {
  const mode = deliveryMode();
  const subject = `[ZionNex Website] ${f.subject.trim()}`;
  const json = { 'Content-Type': 'application/json', Accept: 'application/json' };

  if (mode === 'formsubmit') {
    const res = await fetch(`https://formsubmit.co/ajax/${siteConfig.email}`, {
      method: 'POST',
      headers: json,
      body: JSON.stringify({
        name: f.name, email: f.email, phone: f.phone || '-', subject: f.subject, message: f.message,
        _subject: subject, _replyto: f.email, _template: 'table', _captcha: 'false', _honey: honeypot,
      }),
    });
    const data = await readJson(res);
    if (!res.ok || !isTrue(data.success)) {
      throw new Error(typeof data.message === 'string' ? data.message : `Service error (${res.status})`);
    }
    return;
  }

  if (mode === 'web3forms') {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: json,
      body: JSON.stringify({
        access_key: siteConfig.contactForm.web3formsAccessKey.trim(),
        subject, from_name: 'ZionNex Website',
        name: f.name, email: f.email, phone: f.phone || '-', message: f.message, 'Enquiry subject': f.subject,
        botcheck: honeypot,
      }),
    });
    const data = await readJson(res);
    if (!res.ok || !isTrue(data.success)) {
      throw new Error(typeof data.message === 'string' ? data.message : `Service error (${res.status})`);
    }
    return;
  }

  if (mode === 'formspree') {
    if (honeypot) return;
    const res = await fetch(`https://formspree.io/f/${siteConfig.contactForm.formspreeId.trim()}`, {
      method: 'POST',
      headers: json,
      body: JSON.stringify({ ...f, _subject: subject, _replyto: f.email }),
    });
    if (!res.ok) {
      const data = await readJson(res);
      const errs = Array.isArray(data.errors) ? (data.errors as { message?: string }[]).map((e) => e.message).join(', ') : '';
      throw new Error(errs || `Service error (${res.status})`);
    }
    return;
  }

  throw new Error('No email service configured');
}
