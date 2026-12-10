import { useMemo, useState } from "react";
import { LuAward, LuCalendar, LuChevronDown, LuChevronUp, LuGraduationCap } from "react-icons/lu";
import { Reveal } from "../components/Reveal";
import { SectionHeader } from "../components/SectionHeader";
import { certifications, educationList } from "../data/portfolioData";

const issuers = ["All", "Google", "Meta", "IBM", "University of Moratuwa", "IJSE", "Sololearn"] as const;
type IssuerFilter = (typeof issuers)[number];

export function EducationCertifications() {
  const [selectedIssuer, setSelectedIssuer] = useState<IssuerFilter>("All");
  const [showAllCerts, setShowAllCerts] = useState(false);

  const issuerCounts = useMemo(() => {
    const counts: Record<string, number> = { All: certifications.length };
    certifications.forEach((c) => {
      counts[c.issuer] = (counts[c.issuer] ?? 0) + 1;
    });
    return counts;
  }, []);

  const filteredCerts = useMemo(
    () => (selectedIssuer === "All" ? certifications : certifications.filter((c) => c.issuer === selectedIssuer)),
    [selectedIssuer]
  );

  const featuredCount = certifications.filter((c) => c.featured).length;
  const visibleCerts = selectedIssuer === "All" && !showAllCerts ? filteredCerts.filter((c) => c.featured) : filteredCerts;

  return (
    <section id="education" className="relative py-12 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14">
        <div>
          <Reveal>
            <SectionHeader
              eyebrow="Academic Foundation"
              title="Education &"
              highlight="20+ Certifications"
              description="Formal software engineering qualifications reinforced by 20+ industry certifications across cybersecurity, data analytics, full-stack engineering, and Python."
            />
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 auto-rows-fr gap-6">
            {educationList.map((edu, idx) => (
              <Reveal key={edu.id} delay={idx * 80} className="h-full">
                <div className="h-full rounded-2xl card-surface card-surface-hover p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                      <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                        <LuGraduationCap className="w-5 h-5" />
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 font-mono text-xs sm:text-[13px] text-slate-700 dark:text-slate-300">
                        <LuCalendar className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        {edu.period}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug">
                      {edu.degree}
                    </h3>
                    <p className="text-base font-semibold text-emerald-700 dark:text-emerald-300 mt-1.5">
                      {edu.institution}
                    </p>
                    <p className="text-xs sm:text-[13px] font-mono text-slate-500 dark:text-slate-400 mt-1">
                      {edu.field}
                    </p>
                    <p className="mt-4 text-[15px] text-slate-600 dark:text-slate-300 leading-[1.75]">
                      {edu.description}
                    </p>
                  </div>

                  {edu.grade && (
                    <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-white/[0.08]">
                      <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-mono font-semibold bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300">
                        <LuAward className="w-4 h-4" />
                        {edu.grade}
                      </span>
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <p className="font-mono text-xs sm:text-[13px] uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400 mb-2">
                  Verified Credentials · 20+ Earned
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  Licenses &amp; Certifications
                </h3>
              </div>

              {selectedIssuer === "All" && (
                <button
                  type="button"
                  onClick={() => setShowAllCerts((prev) => !prev)}
                  className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border border-slate-300 dark:border-white/15 bg-white dark:bg-white/[0.04] text-slate-900 dark:text-slate-100 hover:border-emerald-500/45 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
                >
                  {showAllCerts ? (
                    <>
                      <span>Show Featured ({featuredCount})</span>
                      <LuChevronUp className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      <span>View All Certifications</span>
                      <LuChevronDown className="w-4 h-4" />
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="-mx-4 px-4 sm:mx-0 sm:px-0 mb-7 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <div className="flex sm:flex-wrap items-center gap-2 w-max sm:w-auto">
                {issuers.map((issuer) => {
                  const isActive = selectedIssuer === issuer;
                  return (
                    <button
                      key={issuer}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        setSelectedIssuer(issuer);
                        setShowAllCerts(false);
                      }}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-[13px] sm:text-sm font-medium whitespace-nowrap transition-all duration-200 border ${
                        isActive
                          ? "bg-emerald-600 text-white dark:bg-emerald-400 dark:text-slate-950 border-transparent font-semibold shadow-glow-sm"
                          : "bg-white dark:bg-white/[0.04] border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-emerald-500/40"
                      }`}
                    >
                      <span>{issuer}</span>
                      <span
                        className={`font-mono text-[11px] ${
                          isActive ? "text-white/85 dark:text-slate-950/75" : "text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        {issuerCounts[issuer] ?? 0}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-4 sm:gap-5">
            {visibleCerts.map((cert, idx) => (
              <Reveal key={cert.id} delay={(idx % 3) * 50} className="h-full">
                <div className="h-full rounded-xl card-surface card-surface-hover p-5 sm:p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-1 rounded-md text-xs font-mono font-semibold bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 truncate">
                        {cert.issuer}
                      </span>
                      <span className="text-xs font-mono text-slate-500 dark:text-slate-400 shrink-0">
                        {cert.issued}
                      </span>
                    </div>
                    <h4 className="font-display text-[15px] sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
                      {cert.title}
                    </h4>
                  </div>

                  {cert.credentialId && (
                    <p className="mt-4 pt-3 border-t border-slate-200/80 dark:border-white/[0.08] font-mono text-xs text-slate-500 dark:text-slate-400 truncate">
                      Credential ID: <span className="text-slate-700 dark:text-slate-300">{cert.credentialId}</span>
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
