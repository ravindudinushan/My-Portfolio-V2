import {
  LuArrowRight,
  LuBriefcase,
  LuCircleCheck,
  LuDownload,
  LuGraduationCap,
  LuMail,
  LuMapPin,
  LuTerminal,
} from "react-icons/lu";
import { FaFacebookF, FaGithub, FaLinkedinIn, FaWhatsapp, FaXTwitter } from "react-icons/fa6";
import {
  SiAmazonwebservices,
  SiDocker,
  SiDotnet,
  SiFlutter,
  SiNestjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import cvFile from "../assets/pdf/Ravindu-Dinushan-CV.pdf";
import { profile } from "../data/portfolioData";

const heroCoreStack = [
  "C# / .NET 8",
  "React & TypeScript",
  "Node.js / NestJS",
  "PostgreSQL & SQL Server",
  "Python / XGBoost AI",
  "Flutter",
  "Docker & IIS",
];

const socials = [
  { label: "GitHub", href: profile.github, icon: FaGithub },
  { label: "LinkedIn", href: profile.linkedin, icon: FaLinkedinIn },
  { label: "Email", href: `mailto:${profile.email}`, icon: LuMail },
  { label: "WhatsApp", href: profile.whatsappHref, icon: FaWhatsapp },
  { label: "X (Twitter)", href: profile.twitter, icon: FaXTwitter },
  { label: "Facebook", href: profile.facebook, icon: FaFacebookF },
];

const marqueeTech = [
  { name: ".NET 8 & C#", icon: SiDotnet },
  { name: "React", icon: SiReact },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "NestJS", icon: SiNestjs },
  { name: "Spring Boot", icon: SiSpringboot },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Redis", icon: SiRedis },
  { name: "Python & ML", icon: SiPython },
  { name: "Flutter", icon: SiFlutter },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Docker", icon: SiDocker },
  { name: "AWS", icon: SiAmazonwebservices },
];

const profileRows = [
  {
    icon: LuBriefcase,
    label: "Current Position",
    title: profile.currentRole.title,
    subtitle: profile.currentRole.company,
    meta: profile.currentRole.since,
    highlight: true,
  },
  {
    icon: LuGraduationCap,
    label: "Academic Degree",
    title: "BSc (Hons) Computing — 2:1",
    subtitle: "Wrexham University & GDSE (IJSE)",
  },
  {
    icon: LuMapPin,
    label: "Location & Mode",
    title: profile.location,
    subtitle: profile.workModes,
  },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex flex-col justify-center pt-24 pb-10 sm:pt-28 sm:pb-12 lg:pt-32 lg:pb-14 overflow-hidden"
    >
      {/* Crisp dot-matrix & subtle top spotlight */}
      <div className="pointer-events-none absolute inset-0 bg-dot-pattern mask-fade-y opacity-85" />
      <div
        className="pointer-events-none absolute -top-44 left-1/2 -translate-x-1/2 w-[820px] max-w-[140vw] h-[440px] rounded-full opacity-[0.14] dark:opacity-[0.22] blur-[120px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(16,185,129,0.6) 0%, rgba(56,189,248,0.22) 55%, transparent 78%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 sm:gap-10 lg:gap-12 items-center">
          {/* Left: Executive Value Proposition */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-7">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs sm:text-[13px] font-medium max-w-full">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 dark:bg-emerald-400" />
              </span>
              <span className="truncate">{profile.availability}</span>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <p className="font-mono text-xs sm:text-[13px] font-medium tracking-[0.2em] uppercase text-emerald-600 dark:text-emerald-400">
                Ravindu Dinushan · Software Engineer
              </p>
              <h1 className="font-display text-[2rem] leading-[1.12] sm:text-5xl lg:text-[3.4rem] xl:text-[3.85rem] font-extrabold tracking-[-0.035em] text-slate-900 dark:text-white sm:leading-[1.07] text-balance">
                Engineering{" "}
                <span className="text-gradient-emerald">enterprise systems</span>{" "}
                &amp; intelligent full-stack software.
              </h1>
            </div>

            <p className="text-[15px] sm:text-base lg:text-[17px] text-slate-600 dark:text-slate-300 leading-[1.75] max-w-2xl">
              {profile.summary}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-[15px] bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300 shadow-glow-sm hover:shadow-glow-md transition-all duration-200"
              >
                <span>Explore Featured Work</span>
                <LuArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>

              <a
                href={cvFile}
                download="Ravindu-Dinushan-CV.pdf"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-[15px] border border-slate-300 dark:border-white/15 bg-white dark:bg-white/[0.04] text-slate-900 dark:text-white hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:text-emerald-700 dark:hover:text-emerald-300 transition-all duration-200"
              >
                <LuDownload className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Download CV</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center px-5 py-3.5 rounded-xl font-medium text-[15px] text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
              >
                Contact Me
              </a>
            </div>

            {/* Social Row */}
            <div className="pt-1 flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-[0.16em] text-slate-500 mr-1.5">
                Connect
              </span>
              {socials.map(({ label, href, icon: Icon }) => {
                const external = !href.startsWith("mailto:");
                return (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    aria-label={label}
                    title={label}
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.04] flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right: Engineering Profile Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl card-surface p-5 sm:p-7 overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-emerald-400/80 to-transparent" />

              <div className="flex items-center justify-between pb-4 border-b border-slate-200/80 dark:border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <LuTerminal className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span className="font-mono text-xs text-slate-600 dark:text-slate-300">
                    ravindu.engineer.ts
                  </span>
                </div>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                </div>
              </div>

              <div className="py-5 space-y-5">
                {profileRows.map(({ icon: Icon, label, title, subtitle, meta, highlight }) => (
                  <div key={label} className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/[0.04] flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                        {label}
                      </p>
                      <p className="text-[15px] sm:text-base font-bold text-slate-900 dark:text-white mt-0.5 leading-snug">
                        {title}
                      </p>
                      <p
                        className={`text-sm mt-0.5 ${highlight
                            ? "text-emerald-700 dark:text-emerald-300 font-medium"
                            : "text-slate-600 dark:text-slate-400"
                          }`}
                      >
                        {subtitle}
                      </p>
                      {meta && (
                        <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                          {meta}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-200/80 dark:border-white/[0.08]">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                    Core Production Stack
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400">
                    <LuCircleCheck className="w-3.5 h-3.5" />
                    End-to-End
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {heroCoreStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-100 dark:bg-white/[0.05] border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="mt-9 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {profile.highlights.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl card-surface card-surface-hover p-4 sm:p-6 flex flex-col justify-between"
            >
              <span className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-gradient-emerald">
                {stat.value}
              </span>
              <div className="mt-2 sm:mt-2.5">
                <p className="text-sm sm:text-[15px] font-semibold text-slate-900 dark:text-white">
                  {stat.label}
                </p>
                <p className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {stat.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Continuously Scrolling Tech Marquee Bar */}
        <div
          className="mt-7 sm:mt-10 relative overflow-hidden py-3.5 border-y border-slate-200/80 dark:border-white/[0.08] pause-marquee"
          aria-label="Core technologies"
        >
          <div className="pointer-events-none absolute left-0 inset-y-0 w-10 sm:w-24 bg-gradient-to-r from-slate-50 dark:from-[#05070b] to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 inset-y-0 w-10 sm:w-24 bg-gradient-to-l from-slate-50 dark:from-[#05070b] to-transparent z-10" />
          <div className="tech-marquee-track gap-3 sm:gap-4 pr-3 sm:pr-4">
            {[...marqueeTech, ...marqueeTech].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={`${item.name}-${idx}`}
                  aria-hidden={idx >= marqueeTech.length}
                  className="inline-flex items-center gap-2.5 px-3.5 sm:px-4 py-2 rounded-xl bg-white dark:bg-[#0d121d] border border-slate-200/90 dark:border-white/10 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-medium shrink-0 shadow-sm dark:shadow-none"
                >
                  <Icon className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{item.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
