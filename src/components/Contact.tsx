import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { CONTACT_DATA, SOCIAL_LINKS } from '../data/portfolioData';
import { SocialIcon } from './Icons';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  botcheck: string;
}

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; text: string }
  | { status: 'error'; text: string };

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
  botcheck: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Section 07: Two-column contact split with direct channels, copy-email action, and verified form delivery. */
export function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim() ?? '';
  const hasWeb3FormsKey = web3FormsKey.length > 0;
  const connectLinks = SOCIAL_LINKS.filter((link) => link.id !== 'email');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback safely if clipboard permissions are restricted
      window.location.href = `mailto:${CONTACT_DATA.email}`;
    }
  };

  const validateForm = (): string | null => {
    if (!values.name.trim()) return 'Please enter your name.';
    if (!EMAIL_PATTERN.test(values.email.trim())) return 'Please enter a valid email address.';
    if (!values.subject.trim()) return 'Please enter a subject.';
    if (values.message.trim().length < 10) {
      return 'Please enter a message of at least 10 characters.';
    }
    return null;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (values.botcheck) return;

    const validationError = validateForm();
    if (validationError) {
      setSubmitState({ status: 'error', text: validationError });
      return;
    }

    if (!hasWeb3FormsKey) {
      const mailtoSubject = encodeURIComponent(values.subject.trim());
      const mailtoBody = encodeURIComponent(
        `Hi Himanshu,\n\n${values.message.trim()}\n\n—\nFrom: ${values.name.trim()} (${values.email.trim()})`
      );
      window.location.href = `mailto:${CONTACT_DATA.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
      setSubmitState({
        status: 'success',
        text: `Opened your email app pre-filled to ${CONTACT_DATA.email}.`,
      });
      return;
    }

    setSubmitState({ status: 'submitting' });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          from_name: 'Himanshu Gupta Portfolio',
        }),
      });

      const data = (await response.json()) as { success?: boolean; message?: string };

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to send message right now.');
      }

      setValues(INITIAL_VALUES);
      setSubmitState({
        status: 'success',
        text: "Thanks for reaching out! Your message has been sent and I'll reply shortly.",
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Something went wrong sending your message.';
      setSubmitState({
        status: 'error',
        text: `${message} You can email me directly at ${CONTACT_DATA.email}.`,
      });
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-white/10 bg-[#0D0D12] px-4 py-20 sm:px-6 md:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Details & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <div className="mb-3 inline-flex items-center gap-2.5 font-mono text-xs font-medium tracking-[0.14em] text-violet-400 uppercase">
                <span className="h-px w-6 bg-violet-500/70" aria-hidden="true" />
                <span>{CONTACT_DATA.eyebrow}</span>
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {CONTACT_DATA.title}
              </h2>

              <p className="mt-4 max-w-md text-base leading-relaxed text-zinc-400 sm:text-[17px]">
                {CONTACT_DATA.subtitle}
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#121218] p-4">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-violet-500/30 bg-violet-500/10">
                      <Mail className="h-4 w-4 text-violet-300" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-zinc-500 uppercase">Email</p>
                      <a
                        href={`mailto:${CONTACT_DATA.email}`}
                        className="block break-all text-xs font-medium text-zinc-100 transition-colors hover:text-violet-300 sm:text-sm"
                      >
                        {CONTACT_DATA.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-[#09090C] px-3 font-mono text-xs text-zinc-300 transition-colors hover:border-violet-500/50 hover:text-white"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#121218] p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-violet-500/30 bg-violet-500/10">
                    <MapPin className="h-4 w-4 text-violet-300" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-zinc-500 uppercase">Location</p>
                    <p className="text-sm font-medium text-zinc-100">{CONTACT_DATA.location}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <p className="mb-3 font-mono text-xs tracking-wider text-zinc-500 uppercase">
                Connect Online
              </p>
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                {connectLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-[#121218] px-3.5 text-xs font-medium text-zinc-300 transition-colors hover:border-violet-500/50 hover:bg-[#181820] hover:text-white sm:h-11 sm:px-4 sm:text-sm"
                  >
                    <SocialIcon id={link.id} className="h-4 w-4 text-violet-300" />
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-card top-accent-line rounded-2xl p-6 sm:p-8"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl font-bold text-white">Send a Message</h3>
                {!hasWeb3FormsKey && (
                  <span className="rounded-md border border-white/10 bg-[#09090C] px-2.5 py-1 font-mono text-[11px] text-zinc-400">
                    Opens pre-filled email draft
                  </span>
                )}
              </div>

              {/* Honeypot field against automated spam */}
              <input
                type="checkbox"
                name="botcheck"
                tabIndex={-1}
                autoComplete="off"
                checked={Boolean(values.botcheck)}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, botcheck: e.target.checked ? '1' : '' }))
                }
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-zinc-300 sm:text-sm"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={values.name}
                    onChange={(e) => setValues((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Recruiter / Hiring Manager"
                    className="h-11 w-full rounded-lg border border-white/10 bg-[#09090C] px-3.5 text-base text-white placeholder-zinc-600 transition-colors focus:border-violet-500 focus:outline-none sm:text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-zinc-300 sm:text-sm"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={values.email}
                    onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="name@company.com"
                    className="h-11 w-full rounded-lg border border-white/10 bg-[#09090C] px-3.5 text-base text-white placeholder-zinc-600 transition-colors focus:border-violet-500 focus:outline-none sm:text-sm"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-zinc-300 sm:text-sm"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(e) => setValues((prev) => ({ ...prev, subject: e.target.value }))}
                  placeholder=".NET Backend / Full Stack Role Inquiry"
                  className="h-11 w-full rounded-lg border border-white/10 bg-[#09090C] px-3.5 text-base text-white placeholder-zinc-600 transition-colors focus:border-violet-500 focus:outline-none sm:text-sm"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-zinc-300 sm:text-sm"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(e) => setValues((prev) => ({ ...prev, message: e.target.value }))}
                  placeholder="Share details about the role, project, or opportunity..."
                  className="w-full resize-y rounded-lg border border-white/10 bg-[#09090C] p-3.5 text-base text-white placeholder-zinc-600 transition-colors focus:border-violet-500 focus:outline-none sm:text-sm"
                />
              </div>

              {submitState.status === 'error' && (
                <div
                  role="alert"
                  className="mt-4 flex items-start gap-2.5 rounded-lg border border-rose-500/35 bg-rose-500/10 p-3 text-xs text-rose-200 sm:text-sm"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
                  <span>{submitState.text}</span>
                </div>
              )}

              {submitState.status === 'success' && (
                <div
                  role="status"
                  className="mt-4 flex items-start gap-2.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 p-3 text-xs text-emerald-200 sm:text-sm"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{submitState.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitState.status === 'submitting'}
                className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#8B5CF6] px-6 text-sm font-semibold text-white shadow-lg shadow-violet-950/40 transition-colors hover:bg-[#7C3AED] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitState.status === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{hasWeb3FormsKey ? 'Send Message' : 'Send via Email App'}</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
