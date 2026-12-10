import { useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { ScrollToTop } from "./components/ScrollToTop";
import { Hero } from "./sections/Hero";
import { AboutServices } from "./sections/AboutServices";
import { Experience } from "./sections/Experience";
import { Skills } from "./sections/Skills";
import { Projects } from "./sections/Projects";
import { EducationCertifications } from "./sections/EducationCertifications";
import { Contact } from "./sections/Contact";

export default function App() {
  useEffect(() => {
    const path = window.location.pathname.toLowerCase();
    const sectionMap: Record<string, string> = {
      about: "about",
      services: "about",
      experience: "experience",
      skills: "skills",
      projects: "projects",
      education: "education",
      contacts: "contact",
      contact: "contact",
    };

    const segment = path.split("/").filter(Boolean).pop();
    if (segment && sectionMap[segment]) {
      const target = document.getElementById(sectionMap[segment]);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#05070b] dark:text-slate-50 flex flex-col transition-colors duration-300">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-emerald-600 focus:text-white dark:focus:bg-emerald-400 dark:focus:text-slate-950 focus:font-semibold focus:shadow-lg"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <Hero />
        <AboutServices />
        <Experience />
        <Skills />
        <Projects />
        <EducationCertifications />
        <Contact />
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
