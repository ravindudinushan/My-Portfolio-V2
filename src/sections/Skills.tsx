import { LuCloudCog, LuCode, LuCpu, LuDatabase, LuLayoutGrid, LuServer } from "react-icons/lu";
import { Reveal } from "../components/Reveal";
import { SectionHeader } from "../components/SectionHeader";
import { skillCategories } from "../data/portfolioData";

const categoryIcons: Record<string, typeof LuCode> = {
  languages: LuCode,
  backend: LuServer,
  "frontend-mobile": LuLayoutGrid,
  databases: LuDatabase,
  "cloud-devops": LuCloudCog,
  "security-ai": LuCpu,
};

const engineeringPractices = [
  "End-to-End SDLC Ownership",
  "RESTful & Real-Time Architecture",
  "Banking-Grade Auth & RBAC",
  "Database Schema & Query Design",
  "Code Reviews & Agile Delivery",
  "Windows Server / IIS Production Ops",
  "User Acceptance Testing (UAT)",
];

export function Skills() {
  return (
    <section id="skills" className="relative py-12 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Technical Arsenal"
            title="Skills &"
            highlight="Tech Stack"
            description="A versatile full-stack, enterprise backend, mobile, DevOps, and applied AI toolkit proven across production financial and operational software."
          />
        </Reveal>

        {/* Equal-height grid across all rows; pills aligned cleanly right under header */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-5">
          {skillCategories.map((category, idx) => {
            const Icon = categoryIcons[category.id] ?? LuCode;
            return (
              <Reveal key={category.id} delay={idx * 60} className="h-full">
                <div className="h-full rounded-2xl card-surface card-surface-hover p-6 sm:p-7 flex flex-col">
                  <div className="flex items-start gap-3.5 pb-4 border-b border-slate-200/80 dark:border-white/[0.08]">
                    <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white leading-snug">
                        {category.title}
                      </h3>
                      <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap content-start gap-2">
                    {category.items.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1.5 rounded-lg text-[13px] font-medium bg-slate-100 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:border-emerald-500/45 hover:text-emerald-700 dark:hover:text-emerald-300 hover:bg-emerald-500/10 transition-colors duration-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={180}>
          <div className="mt-6 sm:mt-8 rounded-2xl card-surface p-6 sm:p-7">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="shrink-0">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
                  Engineering Discipline
                </p>
                <p className="text-[15px] text-slate-600 dark:text-slate-300 mt-1">
                  Production standards applied across every engagement
                </p>
              </div>
              <div className="flex flex-wrap gap-2 lg:justify-end">
                {engineeringPractices.map((practice) => (
                  <span
                    key={practice}
                    className="px-3 py-1.5 rounded-full text-xs font-mono bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200"
                  >
                    {practice}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
