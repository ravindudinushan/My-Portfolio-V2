import { MouseEvent, useEffect, useState } from "react";
import { LuDownload, LuMenu, LuX } from "react-icons/lu";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import logo from "../assets/images/logo1.png";
import cvFile from "../assets/pdf/Ravindu-Dinushan-CV.pdf";
import { profile } from "../data/portfolioData";
import { useTheme } from "../hooks/useTheme";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Education", href: "#education", id: "education" },
  { label: "Contact", href: "#contact", id: "contact" },
];

const iconBtn =
  "w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.04] flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-500/40 hover:bg-emerald-500/10 transition-colors";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);

      if (y < 120) {
        setActiveSection("home");
        return;
      }

      if (docHeight > 0 && y >= docHeight - 40) {
        setActiveSection("contact");
        return;
      }

      const current = navItems
        .map((item) => {
          const el = document.getElementById(item.id);
          return el ? { id: item.id, top: el.getBoundingClientRect().top } : null;
        })
        .filter((s): s is { id: string; top: number } => s !== null && s.top <= 120)
        .sort((a, b) => b.top - a.top)[0];

      if (current) setActiveSection(current.id);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const navigateToSection = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    setActiveSection(id);

    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.replaceState(null, "", "#home");
      return;
    }

    const target = document.getElementById(id);
    if (!target) return;

    const navEl = document.querySelector("header nav");
    const navOffset = navEl ? navEl.getBoundingClientRect().height : 74;
    const top = target.getBoundingClientRect().top + window.scrollY - navOffset;

    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled || menuOpen
          ? "glass-panel border-b border-slate-200/80 dark:border-white/[0.08] shadow-[0_10px_34px_-14px_rgba(0,0,0,0.35)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      {/* Scroll progress hairline */}
      <div className="absolute top-0 inset-x-0 h-[2px]">
        <div
          className="h-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-sky-400 transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <nav
        aria-label="Main navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-3"
      >
        {/* Brand */}
        <a href="#home" onClick={(e) => navigateToSection(e, "home")} className="flex items-center gap-2.5 sm:gap-3 group rounded-xl shrink-0">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-950 dark:bg-white/[0.05] border border-slate-900/15 dark:border-white/10 flex items-center justify-center p-1.5 group-hover:border-emerald-400/50 transition-colors shadow-sm">
            <img src={logo} alt="" className="w-full h-full object-contain" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-[15px] sm:text-lg tracking-tight text-slate-900 dark:text-white leading-none">
              Ravindu<span className="text-emerald-600 dark:text-emerald-400">.</span>
            </span>
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 mt-1 hidden sm:block">
              Software Engineer
            </span>
          </div>
        </a>

        {/* Desktop Pill Nav */}
        <div className="hidden lg:flex items-center gap-0.5 bg-white/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] rounded-full px-1.5 py-1.5 shadow-sm">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => navigateToSection(e, item.id)}
                aria-current={isActive ? "page" : undefined}
                className={`px-3.5 py-1.5 rounded-full text-[13.5px] font-medium transition-all duration-200 border ${
                  isActive
                    ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.06] border-transparent"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" title="GitHub" className={iconBtn}>
            <FaGithub className="w-4 h-4" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" title="LinkedIn" className={iconBtn}>
            <FaLinkedinIn className="w-4 h-4" />
          </a>
          <a
            href={cvFile}
            download="Ravindu-Dinushan-CV.pdf"
            className="inline-flex items-center gap-2 h-10 px-4 rounded-xl text-[13.5px] font-semibold bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300 shadow-glow-sm hover:shadow-glow-md transition-all duration-200"
          >
            <LuDownload className="w-4 h-4" />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile / Tablet Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <ThemeToggle theme={theme} onToggle={toggleTheme} className="w-9 h-9 sm:w-10 sm:h-10" />
          <a
            href={cvFile}
            download="Ravindu-Dinushan-CV.pdf"
            className="hidden min-[380px]:inline-flex items-center gap-1.5 h-9 sm:h-10 px-3 rounded-xl text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/20 transition-colors"
          >
            <LuDownload className="w-3.5 h-3.5" />
            <span>CV</span>
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className={iconBtn}
          >
            {menuOpen ? <LuX className="w-5 h-5" /> : <LuMenu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile / Tablet Drawer */}
      <div
        id="mobile-menu"
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${menuOpen ? "max-h-[560px] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
          }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-1 border-t border-slate-200 dark:border-white/[0.08] bg-white/95 dark:bg-[#080b12]/95 backdrop-blur-xl">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => navigateToSection(e, item.id)}
                className={`block px-4 py-3 rounded-xl text-[15px] font-medium transition-colors border ${
                  isActive
                    ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/25"
                    : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.05] hover:text-slate-900 dark:hover:text-white border-transparent"
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-4 mt-3 border-t border-slate-200 dark:border-white/[0.08] flex items-center gap-2.5 px-1">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconBtn}>
              <FaGithub className="w-4 h-4" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconBtn}>
              <FaLinkedinIn className="w-4 h-4" />
            </a>
            <a
              href={cvFile}
              download="Ravindu-Dinushan-CV.pdf"
              onClick={() => setMenuOpen(false)}
              className="flex-1 inline-flex items-center justify-center gap-2 h-10 px-4 rounded-xl text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300 transition-colors"
            >
              <LuDownload className="w-4 h-4" />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
