import { useState } from 'react';
import { Check, Copy, Download, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface FormState {
  name: string;
  email: string;
  message: string;
}

export default function ContactSection() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'fallback'>('idle');
  const [copied, setCopied] = useState(false);

  const validate = (): boolean => {
    const next: Partial<FormState> = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please share a brief message (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('submitting');

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          _subject: `Portfolio Inquiry from ${form.name.trim()}`,
        }),
      });
      if (!res.ok) throw new Error('Submission failed');
      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('fallback');
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-7xl border-t border-[#141517]/10 px-6 pt-20 pb-16 md:px-12 lg:px-20"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-[#141517] sm:text-4xl">
              Get in touch
            </h2>
            <p className="mt-3 max-w-md text-base leading-relaxed text-[#52555c]">
              {PROFILE.availability}. Reach out directly by email or use the form.
            </p>
          </div>

          <div className="mt-8 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-[#141517]/12 bg-[#ffffff] px-3.5 py-2 text-xs font-medium text-[#141517] transition-colors hover:border-[#1e40af]/50"
              >
                <Mail className="h-3.5 w-3.5 text-[#1e40af]" />
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#141517]/12 bg-[#ffffff] text-[#141517] transition-colors hover:bg-[#141517] hover:text-[#ffffff]"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 rounded-lg border border-[#141517]/12 bg-[#ffffff] px-3.5 py-2 text-xs font-medium text-[#141517] transition-colors hover:border-[#1e40af]/50"
              >
                <Phone className="h-3.5 w-3.5 text-[#1e40af]" />
                {PROFILE.phone}
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#141517]/12 bg-[#ffffff] px-3.5 py-2 text-xs font-medium text-[#141517] transition-colors hover:border-[#1e40af]/50"
              >
                <Linkedin className="h-3.5 w-3.5 text-[#1e40af]" />
                LinkedIn
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#141517]/12 bg-[#ffffff] px-3.5 py-2 text-xs font-medium text-[#141517] transition-colors hover:border-[#1e40af]/50"
              >
                <Github className="h-3.5 w-3.5 text-[#1e40af]" />
                GitHub
              </a>
            </div>

            <div className="pt-2">
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#141517]/15 bg-[#ffffff] px-4 py-2.5 text-xs font-semibold text-[#141517] transition-colors hover:bg-[#141517] hover:text-[#ffffff]"
              >
                <Download className="h-3.5 w-3.5" />
                Download Resume (MW.pdf)
              </a>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4 rounded-xl border border-[#141517]/10 bg-[#ffffff] p-6 sm:p-8 lg:col-span-7"
        >
          <div>
            <label htmlFor="contact-name" className="block text-xs font-semibold text-[#141517]">
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your full name"
              className="mt-1.5 w-full rounded-lg border border-[#141517]/15 bg-[#f8f8f6] px-3.5 py-2.5 text-sm text-[#141517] placeholder:text-[#52555c]/75 focus:border-[#1e40af] focus:bg-[#ffffff] focus:outline-none"
            />
            {errors.name && <p className="mt-1 text-xs text-[#b91c1c]">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-xs font-semibold text-[#141517]">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-lg border border-[#141517]/15 bg-[#f8f8f6] px-3.5 py-2.5 text-sm text-[#141517] placeholder:text-[#52555c]/75 focus:border-[#1e40af] focus:bg-[#ffffff] focus:outline-none"
            />
            {errors.email && <p className="mt-1 text-xs text-[#b91c1c]">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs font-semibold text-[#141517]">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell me about the role, project, or question..."
              className="mt-1.5 w-full resize-none rounded-lg border border-[#141517]/15 bg-[#f8f8f6] px-3.5 py-2.5 text-sm text-[#141517] placeholder:text-[#52555c]/75 focus:border-[#1e40af] focus:bg-[#ffffff] focus:outline-none"
            />
            {errors.message && <p className="mt-1 text-xs text-[#b91c1c]">{errors.message}</p>}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex items-center gap-2 rounded-lg bg-[#141517] px-5 py-2.5 text-sm font-medium text-[#ffffff] transition-colors hover:bg-[#1e40af] active:scale-[0.98] disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {status === 'submitting' ? 'Sending...' : 'Send Message'}
            </button>

            {status === 'sent' && (
              <p className="text-xs font-medium text-[#1e40af]">
                Message sent. Thank you for reaching out.
              </p>
            )}
            {status === 'fallback' && (
              <p className="text-xs text-[#52555c]">
                Direct form relay unavailable;{' '}
                <a
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                    `Portfolio Inquiry from ${form.name}`
                  )}&body=${encodeURIComponent(form.message)}`}
                  className="font-semibold text-[#1e40af] underline"
                >
                  send via your email client
                </a>
                .
              </p>
            )}
          </div>
        </form>
      </div>

      <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[#141517]/10 pt-6 text-xs text-[#52555c]">
        <span>
          © 2026 {PROFILE.name} · {PROFILE.location}
        </span>
        <a href="#home" className="font-medium text-[#141517] hover:text-[#1e40af]">
          Back to top
        </a>
      </footer>
    </section>
  );
}
