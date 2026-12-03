import { Suspense, lazy, useState } from 'react';
import { Check, Copy, Download, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { WebGLErrorBoundary } from './three/WebGLErrorBoundary';

const ContactSculptureScene = lazy(() => import('./three/ContactSculptureScene'));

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
          _subject: `AUREUM Portfolio Inquiry from ${form.name.trim()}`,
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
      className="relative mx-auto w-full max-w-7xl overflow-hidden px-6 pt-16 pb-28 md:px-12 lg:px-20"
    >
      <div className="relative overflow-hidden rounded-[2rem] border border-[#1c1b18]/14 bg-[#ede7dc]/75 p-8 shadow-[0_28px_70px_rgba(28,27,24,0.08)] sm:p-12 lg:p-16">
        <WebGLErrorBoundary fallback={null}>
          <Suspense fallback={null}>
            <ContactSculptureScene />
          </Suspense>
        </WebGLErrorBoundary>

        <div className="relative z-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <span className="font-mono-arch text-xs tracking-[0.2em] text-[#9a7b4f] uppercase">
                06 / CONTACT
              </span>
              <h2 className="font-display mt-3 text-4xl leading-[0.98] font-semibold tracking-tight text-[#1c1b18] sm:text-5xl">
                LET&apos;S CREATE SOMETHING{' '}
                <span className="italic text-[#6e5430]">MEANINGFUL.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#57534a]">
                {PROFILE.availability} · Based in {PROFILE.location}.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#1c1b18]/15 bg-[#fcfaf5] px-4 py-2.5 text-xs font-medium text-[#1c1b18] transition-colors hover:border-[#9a7b4f]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#9a7b4f]" />
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1c1b18]/15 bg-[#fcfaf5] text-[#1c1b18] transition-colors hover:bg-[#1c1b18] hover:text-[#fcfaf5]"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#1c1b18]/15 bg-[#fcfaf5] px-4 py-2.5 text-xs font-medium text-[#1c1b18] transition-colors hover:border-[#9a7b4f]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#9a7b4f]" />
                  {PROFILE.phone}
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#1c1b18]/15 bg-[#fcfaf5] px-4 py-2.5 text-xs font-medium text-[#1c1b18] transition-colors hover:border-[#9a7b4f]"
                >
                  <Linkedin className="h-3.5 w-3.5 text-[#9a7b4f]" />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#1c1b18]/15 bg-[#fcfaf5] px-4 py-2.5 text-xs font-medium text-[#1c1b18] transition-colors hover:border-[#9a7b4f]"
                >
                  <Github className="h-3.5 w-3.5 text-[#9a7b4f]" />
                  GitHub
                </a>
              </div>

              <div className="pt-2">
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1c1b18] px-5 py-3 text-xs font-semibold tracking-wider text-[#fcfaf5] uppercase transition-colors hover:bg-[#6e5430]"
                >
                  <Download className="h-4 w-4" />
                  Download Resume (MW.pdf)
                </a>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-4 rounded-3xl border border-[#1c1b18]/12 bg-[#fcfaf5]/92 p-6 backdrop-blur-sm sm:p-8 lg:col-span-7"
          >
            <div>
              <label htmlFor="contact-name" className="font-mono-arch block text-xs text-[#57534a] uppercase">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your full name"
                className="mt-1.5 w-full rounded-2xl border border-[#1c1b18]/15 bg-[#f6f2ea] px-4 py-3 text-sm text-[#1c1b18] focus:border-[#9a7b4f] focus:outline-none"
              />
              {errors.name && <p className="mt-1 text-xs text-[#8c3b2b]">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="contact-email" className="font-mono-arch block text-xs text-[#57534a] uppercase">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-2xl border border-[#1c1b18]/15 bg-[#f6f2ea] px-4 py-3 text-sm text-[#1c1b18] focus:border-[#9a7b4f] focus:outline-none"
              />
              {errors.email && <p className="mt-1 text-xs text-[#8c3b2b]">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="contact-message" className="font-mono-arch block text-xs text-[#57534a] uppercase">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about the role, project, or collaboration..."
                className="mt-1.5 w-full resize-none rounded-2xl border border-[#1c1b18]/15 bg-[#f6f2ea] px-4 py-3 text-sm text-[#1c1b18] focus:border-[#9a7b4f] focus:outline-none"
              />
              {errors.message && <p className="mt-1 text-xs text-[#8c3b2b]">{errors.message}</p>}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center gap-2 rounded-full bg-[#1c1b18] px-6 py-3 text-sm font-medium text-[#fcfaf5] transition-colors hover:bg-[#6e5430] disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>

              {status === 'sent' && (
                <p className="font-mono-arch text-xs text-[#6e5430]">
                  Thank you — your message has been delivered.
                </p>
              )}
              {status === 'fallback' && (
                <p className="text-xs text-[#57534a]">
                  Direct form relay unavailable;{' '}
                  <a
                    href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                      `Portfolio Inquiry from ${form.name}`
                    )}&body=${encodeURIComponent(form.message)}`}
                    className="font-semibold text-[#6e5430] underline"
                  >
                    click here to send via email client
                  </a>
                  .
                </p>
              )}
            </div>
          </form>
        </div>
      </div>

      <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#1c1b18]/12 pt-6 text-xs text-[#57534a]">
        <span className="font-mono-arch">
          © 2026 {PROFILE.name} · {PROFILE.brand} DIGITAL ARCHITECTURE
        </span>
        <span className="font-mono-arch">LESS INTERFACE. MORE EXPERIENCE.</span>
      </footer>
    </section>
  );
}
