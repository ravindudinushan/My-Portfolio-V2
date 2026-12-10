import { useCallback, useEffect, useRef, useState } from "react";
import {
  LuBuilding2,
  LuCalendar,
  LuChevronLeft,
  LuChevronRight,
  LuCircleCheck,
  LuExternalLink,
  LuLock,
  LuX,
} from "react-icons/lu";
import { FaGithub } from "react-icons/fa6";
import { ProjectItem } from "../data/portfolioData";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imageIndex, setImageIndex] = useState(0);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const images = project?.images ?? [];

  const next = useCallback(() => setImageIndex((p) => (p + 1) % Math.max(images.length, 1)), [images.length]);
  const prev = useCallback(
    () => setImageIndex((p) => (p - 1 + Math.max(images.length, 1)) % Math.max(images.length, 1)),
    [images.length]
  );

  useEffect(() => {
    setImageIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (images.length > 1 && e.key === "ArrowRight") next();
      if (images.length > 1 && e.key === "ArrowLeft") prev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [project, onClose, images.length, next, prev]);

  if (!project) return null;

  const navBtn =
    "absolute top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 border border-white/20 text-white flex items-center justify-center hover:bg-emerald-400 hover:text-slate-950 hover:border-emerald-400 transition-colors";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center sm:p-6 bg-slate-950/65 dark:bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full sm:max-w-4xl max-h-[92vh] sm:max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[#0c111b] border border-slate-200 dark:border-white/10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-5 py-4 sm:px-7 sm:py-5 bg-white/95 dark:bg-[#0c111b]/95 backdrop-blur-md border-b border-slate-200 dark:border-white/[0.08]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300">
                {project.domainTag}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-500 dark:text-slate-400">
                <LuCalendar className="w-3.5 h-3.5" />
                {project.period}
              </span>
              {project.organization && (
                <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-700 dark:text-slate-300">
                  <LuBuilding2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  {project.organization}
                </span>
              )}
            </div>
            <h3 id="project-modal-title" className="font-display text-lg sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug">
              {project.title}
            </h3>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-9 h-9 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/[0.04] flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white shrink-0 transition-colors"
          >
            <LuX className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-7 space-y-6">
          {images.length > 0 && (
            <div className="space-y-3">
              <div className="relative rounded-xl overflow-hidden bg-slate-950 border border-slate-200 dark:border-white/10 aspect-[16/10] flex items-center justify-center">
                <img
                  src={images[imageIndex]}
                  alt={`${project.title} screenshot ${imageIndex + 1} of ${images.length}`}
                  className="w-full h-full object-contain"
                />
                {images.length > 1 && (
                  <>
                    <button type="button" onClick={prev} aria-label="Previous screenshot" className={`${navBtn} left-3`}>
                      <LuChevronLeft className="w-5 h-5" />
                    </button>
                    <button type="button" onClick={next} aria-label="Next screenshot" className={`${navBtn} right-3`}>
                      <LuChevronRight className="w-5 h-5" />
                    </button>
                    <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-black/75 border border-white/15 font-mono text-xs text-slate-100">
                      {imageIndex + 1} / {images.length}
                    </span>
                  </>
                )}
              </div>

              {images.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {images.map((src, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setImageIndex(idx)}
                      aria-label={`Show screenshot ${idx + 1}`}
                      aria-current={idx === imageIndex}
                      className={`h-14 w-24 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                        idx === imageIndex ? "border-emerald-500 opacity-100" : "border-slate-300 dark:border-white/10 opacity-55 hover:opacity-90"
                      }`}
                    >
                      <img src={src} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {project.metrics && project.metrics.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {project.metrics.map((metric) => (
                <span
                  key={metric}
                  className="px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300"
                >
                  {metric}
                </span>
              ))}
            </div>
          )}

          <div className="space-y-2">
            <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Overview</h4>
            <p className="text-[15px] sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">{project.description}</p>
          </div>

          <div className="space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Key Engineering Highlights</h4>
            <ul className="space-y-2.5">
              {project.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  <LuCircleCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Technologies &amp; Architecture</h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300 transition-colors"
              >
                <FaGithub className="w-4 h-4" />
                <span>View Source on GitHub</span>
                <LuExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300">
                <LuLock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Proprietary enterprise / production system</span>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm font-medium border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.05] transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
