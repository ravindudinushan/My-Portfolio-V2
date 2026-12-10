import { LuBuilding2, LuCalendar, LuMapPin } from "react-icons/lu";
import { Reveal } from "../components/Reveal";
import { SectionHeader } from "../components/SectionHeader";
import { experiences } from "../data/portfolioData";

export function Experience() {
  return (
    <section
      id="experience"
      className="relative py-12 sm:py-16 lg:py-20 section-band border-y border-slate-200/80 dark:border-white/[0.07]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Career Journey"
            title="Professional"
            highlight="Experience"
            description="2+ years of progressive industry experience — growing from Software Engineering Intern to owning enterprise architecture, banking integrations, and production deployments end-to-end."
          />
        </Reveal>

        <div className="relative">
          <div className="hidden md:block absolute left-6 top-4 bottom-4 w-px bg-gradient-to-b from-emerald-500/80 via-slate-300 dark:via-white/15 to-transparent" />

          <div className="space-y-6 sm:space-y-8">
            {experiences.map((exp, idx) => (
              <Reveal key={exp.id} delay={idx * 90}>
                <div className="relative md:pl-16">
                  <div className="hidden md:flex absolute left-[15px] top-8 w-5 h-5 rounded-full items-center justify-center bg-slate-50 dark:bg-[#05070b] border-2 border-emerald-500 dark:border-emerald-400 shadow-glow-sm">
                    {exp.current && <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />}
                  </div>

                  <article className="rounded-2xl card-surface card-surface-hover p-5 sm:p-7 lg:p-8">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-white/[0.08]">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                            {exp.role}
                          </h3>
                          {exp.current && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-mono font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                              Current Role
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm sm:text-[15px]">
                          <span className="inline-flex items-center gap-2 font-semibold text-emerald-700 dark:text-emerald-300">
                            <LuBuilding2 className="w-4 h-4 shrink-0" />
                            {exp.company}
                          </span>
                          <span className="text-slate-400 dark:text-slate-600 hidden sm:inline">•</span>
                          <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-sm">
                            <LuMapPin className="w-3.5 h-3.5 shrink-0" />
                            {exp.location} ({exp.workMode})
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 shrink-0">
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 font-mono text-xs sm:text-[13px] text-slate-700 dark:text-slate-200">
                          <LuCalendar className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                          {exp.period}
                        </span>
                        <span className="text-xs font-mono text-slate-500 dark:text-slate-400 px-1 self-center sm:self-end">
                          {exp.employmentType}
                        </span>
                      </div>
                    </div>

                    <p className="mt-5 text-[15px] sm:text-base text-slate-600 dark:text-slate-300 leading-[1.75]">
                      {exp.summary}
                    </p>

                    <ul className="mt-4 space-y-3">
                      {exp.achievements.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 mt-2.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-white/[0.08] flex flex-wrap gap-2">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-100 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </article>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
