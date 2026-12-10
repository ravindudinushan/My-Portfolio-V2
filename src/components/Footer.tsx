import { LuArrowUp, LuDownload, LuMail, LuMapPin, LuPhone } from "react-icons/lu";
import { FaFacebookF, FaGithub, FaLinkedinIn, FaWhatsapp, FaXTwitter } from "react-icons/fa6";
import logo from "../assets/images/logo1.png";
import cvFile from "../assets/pdf/Ravindu-Dinushan-CV.pdf";
import { profile } from "../data/portfolioData";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const specialties = [
  "Enterprise Full-Stack Systems",
  "FinTech & Banking REST APIs",
  "Explainable AI & ML Apps",
  "Cross-Platform Mobile Apps",
  "Windows Server / IIS & Cloud",
];

const socials = [
  { label: "GitHub", href: profile.github, icon: FaGithub },
  { label: "LinkedIn", href: profile.linkedin, icon: FaLinkedinIn },
  { label: "WhatsApp", href: profile.whatsappHref, icon: FaWhatsapp },
  { label: "X (Twitter)", href: profile.twitter, icon: FaXTwitter },
  { label: "Facebook", href: profile.facebook, icon: FaFacebookF },
];

export function Footer() {
  return (
    <footer className="relative bg-slate-100 dark:bg-[#030508] border-t border-slate-200 dark:border-white/[0.08] overflow-hidden">
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[520px] max-w-full h-px bg-gradient-to-r from-transparent via-emerald-500/70 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-14 pb-7 sm:pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-9 border-b border-slate-200 dark:border-white/[0.08]">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-5">
            <a href="#home" className="inline-flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-xl bg-slate-950 dark:bg-white/[0.05] border border-slate-900/15 dark:border-white/10 flex items-center justify-center p-1.5 group-hover:border-emerald-400/50 transition-colors shadow-sm">
                <img src={logo} alt="" className="w-full h-full object-contain" />
              </div>
              <div>
                <p className="font-display font-extrabold text-lg text-slate-900 dark:text-white leading-none">
                  {profile.name}
                  <span className="text-emerald-600 dark:text-emerald-400">.</span>
                </p>
                <p className="font-mono text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Software Engineer · Full-Stack Developer
                </p>
              </div>
            </a>

            <p className="text-sm text-slate-600 dark:text-slate-400 leading-[1.75] max-w-sm">
              Delivering secure enterprise applications, banking integrations, applied AI tools, and offline-first mobile software end-to-end.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300">
                <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                Available for Opportunities
              </span>
              <a
                href={cvFile}
                download="Ravindu-Dinushan-CV.pdf"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:border-emerald-500/45 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
              >
                <LuDownload className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>2026 CV</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation" className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-slate-900 dark:text-white mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-slate-400 dark:bg-slate-600 group-hover:bg-emerald-500 transition-colors" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Focus */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-slate-900 dark:text-white mb-4">
              Core Focus
            </h3>
            <ul className="space-y-2.5">
              {specialties.map((item) => (
                <li key={item} className="text-sm text-slate-600 dark:text-slate-400 flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/70 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-slate-900 dark:text-white mb-4">
              Direct Contact
            </h3>
            <div className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
              <a href={`mailto:${profile.email}`} className="flex items-center gap-2.5 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors break-all">
                <LuMail className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>{profile.email}</span>
              </a>
              <a href={profile.phoneHref} className="flex items-center gap-2.5 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                <LuPhone className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>{profile.phone}</span>
              </a>
              <p className="flex items-center gap-2.5">
                <LuMapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>{profile.location}</span>
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-2">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="w-9 h-9 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.04] flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-500/40 hover:bg-emerald-500/10 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-[13px] text-slate-500 dark:text-slate-400">
          <p className="text-center sm:text-left">
            &copy; {new Date().getFullYear()}{" "}
            <span className="text-slate-800 dark:text-slate-200 font-medium">{profile.name}</span>. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs hidden md:inline">React · TypeScript · Tailwind CSS</span>
            <a
              href="#home"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-medium border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.04] text-slate-700 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-emerald-300 hover:border-emerald-500/45 hover:bg-emerald-500/10 transition-all"
            >
              <span>Back to Top</span>
              <LuArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
