import { LuBrainCircuit, LuCheck, LuLayers, LuShieldCheck, LuSmartphone } from "react-icons/lu";
import { Reveal } from "../components/Reveal";
import { SectionHeader } from "../components/SectionHeader";
import { profile, services, ServiceItem } from "../data/portfolioData";

const serviceIcons: Record<ServiceItem["icon"], typeof LuLayers> = {
  layers: LuLayers,
  shield: LuShieldCheck,
  brain: LuBrainCircuit,
  smartphone: LuSmartphone,
};

const principles = [
  "Solo End-to-End SDLC Ownership",
  "Banking & FinTech Security Mindset",
  "Windows Server / IIS & Cloud Ops",
  "Explainable AI & Practical ML",
];

export function AboutServices() {
  return (
    <section id="about" className="relative py-12 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="About & Capabilities"
            title="Engineering reliable software from"
            highlight="concept to production"
            description="Bridging business strategy, clean full-stack architecture, and real-world deployment across financial services, enterprise operations, and applied AI."
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="rounded-2xl card-surface p-6 sm:p-8 space-y-5">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx} className="text-[15px] sm:text-base text-slate-600 dark:text-slate-300 leading-[1.78]">
                  {paragraph}
                </p>
              ))}

              <div className="pt-5 mt-2 border-t border-slate-200/80 dark:border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {principles.map((principle) => (
                  <div key={principle} className="flex items-center gap-2.5 text-sm text-slate-900 dark:text-slate-100 font-medium">
                    <span className="w-5 h-5 rounded-md bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                      <LuCheck className="w-3.5 h-3.5" />
                    </span>
                    <span>{principle}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 auto-rows-fr gap-5">
            {services.map((service, index) => {
              const Icon = serviceIcons[service.icon];
              return (
                <Reveal key={service.id} delay={index * 70} className="h-full">
                  <div className="h-full rounded-2xl card-surface card-surface-hover p-6 sm:p-7 flex flex-col justify-between">
                    <div>
                      <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-5">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <ul className="mt-5 pt-4 border-t border-slate-200/80 dark:border-white/[0.08] space-y-2.5">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-center gap-2.5 text-[13px] font-mono text-slate-700 dark:text-slate-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
