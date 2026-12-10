import { useMemo, useState } from "react";
import {
  LuArrowUpRight,
  LuBuilding2,
  LuChevronDown,
  LuChevronUp,
  LuCpu,
  LuImage,
  LuLayers,
  LuLock,
  LuShield,
  LuSmartphone,
  LuSparkles,
} from "react-icons/lu";
import { FaGithub } from "react-icons/fa6";
import { Reveal } from "../components/Reveal";
import { SectionHeader } from "../components/SectionHeader";
import { ProjectModal } from "../components/ProjectModal";
import { profile, ProjectCategory, ProjectItem, projects } from "../data/portfolioData";

const categories: ProjectCategory[] = [
  "All",
  "Enterprise & FinTech",
  "AI & ML",
  "Mobile",
  "Full-Stack Web",
  "Java & Desktop",
];

const headerStyles: Record<ProjectItem["accent"], string> = {
  emerald:
    "bg-gradient-to-br from-emerald-50 via-white to-teal-50/70 dark:from-[#0b1f1c] dark:via-[#0b121c] dark:to-[#080c14]",
  cyan:
    "bg-gradient-to-br from-sky-50 via-white to-cyan-50/70 dark:from-[#0a1c28] dark:via-[#0b121c] dark:to-[#080c14]",
  violet:
    "bg-gradient-to-br from-violet-50 via-white to-fuchsia-50/60 dark:from-[#19122b] dark:via-[#0d111e] dark:to-[#080c14]",
  amber:
    "bg-gradient-to-br from-amber-50 via-white to-orange-50/60 dark:from-[#21190d] dark:via-[#0e121b] dark:to-[#080c14]",
  indigo:
    "bg-gradient-to-br from-indigo-50 via-white to-blue-50/70 dark:from-[#101830] dark:via-[#0c111e] dark:to-[#080c14]",
};

const accentIconColors: Record<ProjectItem["accent"], string> = {
  emerald:
    "text-emerald-700 bg-emerald-500/15 border-emerald-500/25 dark:text-emerald-300 dark:bg-emerald-400/15 dark:border-emerald-400/30",
  cyan:
    "text-sky-700 bg-sky-500/15 border-sky-500/25 dark:text-sky-300 dark:bg-sky-400/15 dark:border-sky-400/30",
  violet:
    "text-violet-700 bg-violet-500/15 border-violet-500/25 dark:text-violet-300 dark:bg-violet-400/15 dark:border-violet-400/30",
  amber:
    "text-amber-700 bg-amber-500/15 border-amber-500/25 dark:text-amber-300 dark:bg-amber-400/15 dark:border-amber-400/30",
  indigo:
    "text-indigo-700 bg-indigo-500/15 border-indigo-500/25 dark:text-indigo-300 dark:bg-indigo-400/15 dark:border-indigo-400/30",
};

function getCategoryIcon(category: ProjectItem["category"]) {
  switch (category) {
    case "Enterprise & FinTech":
      return LuShield;
    case "AI & ML":
      return LuCpu;
    case "Mobile":
      return LuSmartphone;
    default:
      return LuLayers;
  }
}

const INITIAL_VISIBLE = 9;

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      All: projects.length,
      "Enterprise & FinTech": 0,
      "AI & ML": 0,
      Mobile: 0,
      "Full-Stack Web": 0,
      "Java & Desktop": 0,
    };
    projects.forEach((p) => {
      counts[p.category] += 1;
    });
    return counts;
  }, []);

  const filteredProjects = useMemo(
    () => (activeCategory === "All" ? projects : projects.filter((p) => p.category === activeCategory)),
    [activeCategory]
  );

  const isCollapsible = filteredProjects.length > INITIAL_VISIBLE;
  const displayedProjects = isCollapsible && !showAll ? filteredProjects.slice(0, INITIAL_VISIBLE) : filteredProjects;

  return (
    <section
      id="projects"
      className="relative py-12 sm:py-16 lg:py-20 section-band border-y border-slate-200/80 dark:border-white/[0.07]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="60+ Projects Delivered"
            title="Featured"
            highlight="Projects & Case Studies"
            description="Selected highlights from 60+ enterprise platforms, banking integrations, explainable AI applications, mobile apps, and full-stack software built across commercial and open-source work."
          />
        </Reveal>

        {/* Responsive Category Tabs */}
        <Reveal delay={60}>
          <div className="-mx-4 px-4 sm:mx-0 sm:px-0 mb-8 sm:mb-10 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div role="tablist" aria-label="Filter projects by category" className="flex sm:flex-wrap items-center gap-2 sm:gap-2.5 w-max sm:w-auto">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveCategory(cat);
                      setShowAll(false);
                    }}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] sm:text-sm font-medium whitespace-nowrap transition-all duration-200 border ${isActive
                        ? "bg-emerald-600 text-white dark:bg-emerald-400 dark:text-slate-950 border-transparent font-semibold shadow-glow-sm"
                        : "bg-white dark:bg-white/[0.04] border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-emerald-500/40"
                      }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-md font-mono text-[11px] ${isActive
                          ? "bg-white/20 text-white dark:bg-slate-950/15 dark:text-slate-950"
                          : "bg-slate-100 dark:bg-white/[0.08] text-slate-500 dark:text-slate-400"
                        }`}
                    >
                      {categoryCounts[cat]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Equal-height Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-5 sm:gap-6">
          {displayedProjects.map((project, idx) => {
            const Icon = getCategoryIcon(project.category);
            const images = project.images ?? [];
            const hasImages = images.length > 0;

            return (
              <Reveal key={project.id} delay={(idx % 3) * 60} className="h-full">
                <article
                  role="button"
                  tabIndex={0}
                  aria-label={`Open case study: ${project.title}`}
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  className="group h-full rounded-2xl card-surface card-surface-hover overflow-hidden flex flex-col cursor-pointer"
                >
                  {hasImages ? (
                    <div className="relative aspect-[16/10] bg-slate-950 overflow-hidden border-b border-slate-200/80 dark:border-white/[0.08]">
                      <img
                        src={images[0]}
                        alt={`${project.title} preview`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/25" />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/75 backdrop-blur-md border border-white/15 text-xs font-mono text-slate-100">
                        {project.domainTag}
                      </span>
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/75 backdrop-blur-md border border-white/15 text-xs font-mono text-emerald-300">
                        <LuImage className="w-3.5 h-3.5" />
                        {images.length} {images.length === 1 ? "view" : "views"}
                      </span>
                    </div>
                  ) : (
                    <div
                      className={`relative p-5 sm:p-6 ${headerStyles[project.accent]} border-b border-slate-200/80 dark:border-white/[0.08] min-h-[172px] flex flex-col justify-between overflow-hidden`}
                    >
                      <div className="pointer-events-none absolute inset-0 bg-dot-pattern opacity-60" />

                      <div className="relative flex items-start justify-between gap-2">
                        <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${accentIconColors[project.accent]}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex flex-wrap items-center justify-end gap-1.5">
                          {project.featured && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                              <LuSparkles className="w-3 h-3" />
                              Featured
                            </span>
                          )}
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-white/85 dark:bg-black/50 border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-200">
                            {project.domainTag}
                          </span>
                        </div>
                      </div>

                      <div className="relative mt-4">
                        {project.metrics && project.metrics.length > 0 ? (
                          <div className="flex flex-wrap gap-1.5">
                            {project.metrics.map((metric) => (
                              <span
                                key={metric}
                                className="px-2.5 py-1 rounded-md text-[11px] font-mono font-medium bg-white/90 dark:bg-black/55 border border-slate-200/80 dark:border-white/10 text-slate-800 dark:text-slate-100 shadow-sm dark:shadow-none"
                              >
                                {metric}
                              </span>
                            ))}
                          </div>
                        ) : (
                          project.organization && (
                            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-700 dark:text-slate-300">
                              <LuBuilding2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                              {project.organization}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  )}

                  <div className="p-5 sm:p-6 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 mb-2">
                      <span>{project.period}</span>
                      {project.organization && (
                        <span className="truncate text-emerald-600 dark:text-emerald-400">
                          {project.organization}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-lg sm:text-[19px] font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-snug">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-[14.5px] text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                      {project.tagline}
                    </p>

                    <div className="mt-4 mb-5 flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-100 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 5 && (
                        <span className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-100/70 dark:bg-white/[0.03] text-slate-500 dark:text-slate-400">
                          +{project.technologies.length - 5}
                        </span>
                      )}
                    </div>

                    <div className="mt-auto pt-4 flex items-center justify-between gap-2 border-t border-slate-200/80 dark:border-white/[0.08]">
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                        <span>Case Study</span>
                        <LuArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </span>

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          onKeyDown={(e) => e.stopPropagation()}
                          aria-label={`View ${project.title} source on GitHub`}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-emerald-500/40 transition-colors"
                        >
                          <FaGithub className="w-3.5 h-3.5" />
                          <span>Code</span>
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-500 dark:text-slate-400">
                          <LuLock className="w-3.5 h-3.5" />
                          Enterprise
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Show More + GitHub 60+ Archive CTA */}
        <div className="mt-10 sm:mt-12 space-y-6">
          {isCollapsible && (
            <div className="text-center">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-[15px] font-semibold border border-slate-300 dark:border-white/15 bg-white dark:bg-white/[0.04] text-slate-900 dark:text-slate-100 hover:border-emerald-500/50 hover:text-emerald-700 dark:hover:text-emerald-300 hover:bg-emerald-500/10 transition-all duration-200"
              >
                {showAll ? (
                  <>
                    <span>Show Less</span>
                    <LuChevronUp className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    <span>Show All {filteredProjects.length} Projects</span>
                    <LuChevronDown className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          )}

          <Reveal delay={100}>
            <div className="relative overflow-hidden rounded-2xl card-surface p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="pointer-events-none absolute -right-20 -top-20 w-64 h-64 rounded-full bg-emerald-500/10 blur-3xl" />
              <div className="relative space-y-1.5">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
                  Full Engineering Archive · 60+ Projects
                </p>
                <p className="text-[15px] sm:text-base text-slate-600 dark:text-slate-300">
                  Explore more open-source repositories, microservices, APIs, and experiments on GitHub.
                </p>
              </div>
              <a
                href={`${profile.github}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="relative inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300 shadow-glow-sm transition-all duration-200 shrink-0"
              >
                <FaGithub className="w-4 h-4" />
                <span>Browse GitHub</span>
                <LuArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
