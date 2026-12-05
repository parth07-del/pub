import {Check, Copy, Github, Linkedin, Mail, MapPin, Send} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {useState, type FormEvent} from 'react';
import {PORTFOLIO_DATA} from '../data/portfolio';

export function ContactSection() {
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const mailtoComposeHref = `mailto:${PORTFOLIO_DATA.personal.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${name || 'Visitor'}`,
  )}&body=${encodeURIComponent(
    `${message}\n\nReply to: ${name} (${email})`,
  )}`;

  const {linkedinUrl, githubUrl} = PORTFOLIO_DATA.personal;

  return (
    <section id="contact" className="relative z-10 py-14 pb-20 sm:py-16 sm:pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={prefersReduced ? false : {opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 'some'}}
          transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
          className="mb-8"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2563EB] dark:text-[#00D9FF]">
            Get in Touch
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B1120] dark:text-[#F8FAFC] sm:text-3xl [text-wrap:balance]">
            Contact
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Direct Contact Details */}
          <motion.div
            initial={prefersReduced ? false : {opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 'some'}}
            transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-between rounded-2xl border border-[#CBD5E1]/80 bg-white/85 p-6 shadow-[0_10px_30px_rgba(15,23,42,0.06)] backdrop-blur-md dark:border-[#38BDF8]/15 dark:bg-[#0B1124]/65 dark:shadow-none lg:col-span-5"
          >
            <div>
              <h3 className="font-display text-xl font-semibold text-[#0B1120] dark:text-[#F8FAFC]">
                Let&apos;s Connect
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                Open to discussing technology, AI &amp; ML projects,
                cybersecurity ideas, and collaborative learning.
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 dark:border-[#38BDF8]/15 dark:bg-[#050814]/65">
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#00D9FF]" />
                    <a
                      href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                      className="truncate text-sm font-medium text-[#0B1120] transition-colors hover:text-[#2563EB] dark:text-[#E2E8F0] dark:hover:text-[#00D9FF]"
                    >
                      {PORTFOLIO_DATA.personal.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-[#CBD5E1] px-2.5 text-xs font-medium text-[#475569] transition-colors hover:border-[#2563EB]/60 hover:text-[#0B1120] dark:border-[#38BDF8]/20 dark:text-[#CBD5E1] dark:hover:border-[#00D9FF]/60 dark:hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#00D9FF]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-sm text-[#334155] dark:border-[#38BDF8]/15 dark:bg-[#050814]/65 dark:text-[#CBD5E1]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#00D9FF]" />
                  <span>{PORTFOLIO_DATA.personal.location}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3 border-t border-[#E2E8F0] pt-5 dark:border-[#38BDF8]/15">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2 text-xs font-semibold text-[#0B1120] transition-colors hover:border-[#2563EB]/60 hover:text-[#2563EB] dark:border-[#38BDF8]/25 dark:bg-[#050814]/70 dark:text-[#E2E8F0] dark:hover:border-[#00D9FF]/60 dark:hover:text-[#00D9FF]"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>

              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2 text-xs font-semibold text-[#0B1120] transition-colors hover:border-[#2563EB]/60 hover:text-[#2563EB] dark:border-[#38BDF8]/25 dark:bg-[#050814]/70 dark:text-[#E2E8F0] dark:hover:border-[#00D9FF]/60 dark:hover:text-[#00D9FF]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            </div>
          </motion.div>

          {/* Interactive Message Form */}
          <motion.div
            initial={prefersReduced ? false : {opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 'some'}}
            transition={{duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="rounded-2xl border border-[#CBD5E1]/80 bg-white/85 p-6 shadow-[0_10px_30px_rgba(15,23,42,0.06)] backdrop-blur-md dark:border-[#38BDF8]/15 dark:bg-[#0B1124]/65 dark:shadow-none lg:col-span-7"
          >
            {submitted ? (
              <div className="flex h-full flex-col items-start justify-center py-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#2563EB]/30 bg-[#2563EB]/10 text-[#2563EB] dark:border-[#00D9FF]/40 dark:bg-[#2563EB]/20 dark:text-[#00D9FF]">
                  <Check className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-[#0B1120] dark:text-[#F8FAFC]">
                  Message Ready to Send
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                  Thank you, {name}. You can send this note directly using your
                  default email app or start a new message below.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoComposeHref}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send via Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="inline-flex min-h-[42px] items-center rounded-lg border border-[#CBD5E1] px-4 py-2 text-sm font-semibold text-[#475569] transition-colors hover:text-[#0B1120] dark:border-[#38BDF8]/25 dark:text-[#CBD5E1] dark:hover:text-white"
                  >
                    Write Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B1120] placeholder-[#94A3B8] outline-none transition-colors focus:border-[#2563EB] dark:border-[#38BDF8]/20 dark:bg-[#050814]/80 dark:text-[#F8FAFC] dark:placeholder-[#64748B] dark:focus:border-[#00D9FF]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B1120] placeholder-[#94A3B8] outline-none transition-colors focus:border-[#2563EB] dark:border-[#38BDF8]/20 dark:bg-[#050814]/80 dark:text-[#F8FAFC] dark:placeholder-[#64748B] dark:focus:border-[#00D9FF]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your message or project inquiry..."
                    className="w-full resize-none rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B1120] placeholder-[#94A3B8] outline-none transition-colors focus:border-[#2563EB] dark:border-[#38BDF8]/20 dark:bg-[#050814]/80 dark:text-[#F8FAFC] dark:placeholder-[#64748B] dark:focus:border-[#00D9FF]"
                  />
                </div>

                <div className="flex items-center justify-end">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(37,99,235,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
