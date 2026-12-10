import { FormEvent, useState } from "react";
import { LuCheck, LuCopy, LuDownload, LuMail, LuMapPin, LuPhone, LuSend } from "react-icons/lu";
import { FaFacebookF, FaGithub, FaLinkedinIn, FaWhatsapp, FaXTwitter } from "react-icons/fa6";
import cvFile from "../assets/pdf/Ravindu-Dinushan-CV.pdf";
import { Reveal } from "../components/Reveal";
import { SectionHeader } from "../components/SectionHeader";
import { profile } from "../data/portfolioData";

const inputClass =
  "w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-[#070b12] border border-slate-200 dark:border-white/10 text-[15px] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 hover:border-slate-300 dark:hover:border-white/20 focus:bg-white dark:focus:bg-[#090e18] focus:outline-none focus:border-emerald-500 dark:focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/20 dark:focus:ring-emerald-400/20 transition-all duration-200";
const labelClass =
  "block text-xs font-mono uppercase tracking-[0.14em] text-slate-600 dark:text-slate-300 mb-2";
const smallBtn =
  "w-9 h-9 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/[0.04] flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-500/40 transition-colors shrink-0";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard unavailable — ignore
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(subject.trim() || `Portfolio Inquiry from ${name.trim()}`);
    const mailBody = encodeURIComponent(
      `Hi Ravindu,\n\n${message.trim()}\n\nBest regards,\n${name.trim()}\n${email.trim()}`
    );
    window.location.href = `mailto:${profile.email}?subject=${mailSubject}&body=${mailBody}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section
      id="contact"
      className="relative py-12 sm:py-16 lg:py-20 section-band border-t border-slate-200/80 dark:border-white/[0.07]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Get in Touch"
            title="Let's build something"
            highlight="impactful together"
            description="Whether you are hiring for a Software Engineer role, planning an enterprise integration, or need a full-stack product delivered end-to-end — let's connect."
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          <Reveal className="lg:col-span-5 space-y-4">
            {/* Email */}
            <div className="rounded-2xl card-surface card-surface-hover p-5 sm:p-6 flex items-center justify-between gap-3">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                  <LuMail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                    Email
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-[15px] sm:text-base font-semibold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors block truncate mt-0.5"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>
              <button type="button" onClick={() => handleCopy(profile.email, "email")} aria-label="Copy email address" title="Copy email" className={smallBtn}>
                {copiedField === "email" ? <LuCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> : <LuCopy className="w-4 h-4" />}
              </button>
            </div>

            {/* Phone */}
            <div className="rounded-2xl card-surface card-surface-hover p-5 sm:p-6 flex items-center justify-between gap-3">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                  <LuPhone className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={profile.phoneHref}
                    className="text-[15px] sm:text-base font-semibold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors block mt-0.5"
                  >
                    {profile.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={profile.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message on WhatsApp"
                  title="Chat on WhatsApp"
                  className="w-9 h-9 rounded-xl border border-emerald-500/30 bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4" />
                </a>
                <button type="button" onClick={() => handleCopy(profile.phone, "phone")} aria-label="Copy phone number" title="Copy phone" className={smallBtn}>
                  {copiedField === "phone" ? <LuCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> : <LuCopy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Location */}
            <div className="rounded-2xl card-surface p-5 sm:p-6 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                <LuMapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                  Location
                </p>
                <p className="text-[15px] sm:text-base font-semibold text-slate-900 dark:text-white mt-0.5">
                  {profile.location}
                </p>
                <p className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {profile.workModes}
                </p>
              </div>
            </div>

            {/* CV + Socials */}
            <div className="rounded-2xl card-surface p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[15px] font-semibold text-slate-900 dark:text-white">Need my full CV?</p>
                  <p className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 mt-0.5">Updated 2026 PDF resume</p>
                </div>
                <a
                  href={cvFile}
                  download="Ravindu-Dinushan-CV.pdf"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300 transition-colors shrink-0"
                >
                  <LuDownload className="w-4 h-4" />
                  <span>Download</span>
                </a>
              </div>

              <div className="pt-4 border-t border-slate-200/80 dark:border-white/[0.08] flex items-center gap-2.5">
                {[
                  { label: "GitHub", href: profile.github, icon: FaGithub },
                  { label: "LinkedIn", href: profile.linkedin, icon: FaLinkedinIn },
                  { label: "X", href: profile.twitter, icon: FaXTwitter },
                  { label: "Facebook", href: profile.facebook, icon: FaFacebookF },
                ].map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex-1 h-10 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/[0.04] flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-500/40 hover:bg-emerald-500/10 transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={90} className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="h-full rounded-2xl card-surface p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                    Send a Direct Message
                  </h3>
                  <p className="text-[15px] text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                    Share your project requirements or role details — this prepares a formatted email ready to send straight to my inbox.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className={labelClass}>Your Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Doe"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className={labelClass}>Your Email</label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@company.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className={labelClass}>Subject</label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Software Engineering Opportunity / Project Inquiry"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className={labelClass}>Message</label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the role, project scope, or how I can help..."
                    className={`${inputClass} resize-none`}
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-[15px] font-semibold bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300 shadow-glow-sm hover:shadow-glow-md transition-all duration-200"
                >
                  <LuSend className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
                <span aria-live="polite" className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono text-emerald-600 dark:text-emerald-400">
                  {submitted && (
                    <>
                      <LuCheck className="w-4 h-4" />
                      Email draft opened in your mail app
                    </>
                  )}
                </span>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
