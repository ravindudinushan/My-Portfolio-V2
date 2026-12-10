# Ravindu Dinushan — Software Engineer & Full-Stack Developer Portfolio

[![Live Site](https://img.shields.io/badge/Live%20Portfolio-GitHub%20Pages-10b981?style=for-the-badge&logo=githubpages&logoColor=white)](https://ravindudinushan.github.io/My-Portfolio-V2)
[![React](https://img.shields.io/badge/React-18.3-20232a?style=for-the-badge&logo=react&logoColor=61dafb)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-0f172a?style=for-the-badge&logo=tailwindcss&logoColor=38bdf8)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Deploy](https://img.shields.io/github/actions/workflow/status/ravindudinushan/My-Portfolio-V2/deploy.yml?branch=main&style=for-the-badge&label=Deploy)](https://github.com/ravindudinushan/My-Portfolio-V2/actions)
[![License: GNU](https://img.shields.io/badge/License-GNU-059669?style=for-the-badge)](./LICENSE)

A modern, high-craft personal portfolio built for **Ravindu Dinushan** — Software Engineer & Full-Stack Developer specializing in enterprise `.NET` & `Node.js` architectures, FinTech/banking integrations, React/TypeScript, cross-platform mobile apps (`Flutter` & `React Native`), and explainable AI/ML systems.

🌐 **Live Demo:** [https://ravindudinushan.github.io/My-Portfolio-V2](https://ravindudinushan.github.io/My-Portfolio-V2)

---

## ✨ Key Features

- **Obsidian Dark (Default) & Editorial Light Mode**
  - Smooth circular View Transitions API theme reveal (`src/hooks/useTheme.ts` & `src/components/ThemeToggle.tsx`) with `localStorage` persistence (`rd-portfolio-theme`).
  - Zero-FOUC pre-paint theme initialization script inside `index.html`.
- **100% Responsive Across Every Device**
  - Mobile-first fluid grid layouts tested across phones, tablets, laptops, and wide desktop screens with swipeable filter pills and a frosted mobile navigation drawer.
- **Precision Navigation & Scroll Experience**
  - Sticky glassmorphic navbar (`src/components/Navbar.tsx`) with live scroll-progress hairline, active-section scroll-spy, exact header-offset smooth scrolling, and a floating scroll-to-top button (`src/components/ScrollToTop.tsx`).
  - Legacy URL path support in `src/App.tsx` (e.g., `/My-Portfolio-V2/projects`, `/about`, `/contact`) gracefully scrolls to the matching section.
- **Executive Hero & Infinite Tech Marquee**
  - Live availability indicator, engineering profile summary card, key career highlights (`2+` Years, `50+` Projects Delivered, `2:1` BSc Hons, `20+` Certifications), direct 2026 CV download, and a pure-CSS pause-on-hover tech marquee (`src/sections/Hero.tsx`).
- **About & Engineering Capabilities**
  - Narrative overview paired with 4 core engineering pillars: *Enterprise Full-Stack Engineering*, *FinTech & Banking Integrations*, *AI, Machine Learning & Automation*, and *Mobile Apps & Production DevOps* (`src/sections/AboutServices.tsx`).
- **Career Experience Timeline**
  - Detailed progression across **D.J. Group of Companies (DJ Trust)** (Software Engineer) and **INTELLEON** (Associate & Intern Software Engineer) with impact highlights and tech tags (`src/sections/Experience.tsx`).
- **Equal-Height Categorized Skills Matrix**
  - 6 balanced technology domains (*Languages*, *Backend & Real-Time APIs*, *Frontend & Mobile*, *Databases & Caching*, *Cloud, DevOps & Hosting*, *Security, Auth & AI/ML*) plus an Engineering Discipline bar (`src/sections/Skills.tsx`).
- **Interactive Projects Showcase (50+ Projects) & Case Study Modal**
  - Filterable by category (*All*, *Enterprise & FinTech*, *AI & ML*, *Mobile*, *Full-Stack Web*, *Java & Desktop*) with live counts (`src/sections/Projects.tsx`).
  - Click any card to open the Case Study Modal (`src/components/ProjectModal.tsx`) featuring key metrics, engineering highlights, tech stack, GitHub links, and a keyboard-navigable (`Esc`, `←`, `→`) multi-image screenshot gallery.
- **Education & 20+ Certifications**
  - Academic credentials (**BSc (Hons) Computing — 2:1**, Wrexham University & **GDSE**, IJSE) and interactive issuer-filtered certifications across **Google**, **Meta**, **IBM**, **University of Moratuwa**, **IJSE**, and **Sololearn** (`src/sections/EducationCertifications.tsx`).
- **Direct Contact & Multi-Column Footer**
  - One-click copy for Email & Phone, direct WhatsApp link, formatted `mailto:` message composer, 2026 PDF CV download (`src/sections/Contact.tsx`), and an executive 4-column footer (`src/components/Footer.tsx`).

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | React 18 (`^18.3.1`) |
| **Language** | TypeScript (`^5.5.3`) |
| **Build Tool** | Vite (`^5.4.1`) |
| **Styling** | Tailwind CSS (`^3.4.10`) + custom CSS animations & View Transitions |
| **Icons** | `react-icons` (`^5.5.0` — Lucide & Simple/FontAwesome 6) |
| **Typography** | `Plus Jakarta Sans`, `Inter`, `JetBrains Mono` (Google Fonts) |
| **CI/CD & Hosting** | GitHub Actions (`.github/workflows/deploy.yml`) → GitHub Pages |

---

## 📁 Project Structure

```text
My-Portfolio-V2/
├── .github/
│   └── workflows/
│       └── deploy.yml                  # Automated GitHub Pages build & deploy
├── index.html                          # Metadata, Google Fonts, pre-paint theme script
├── package.json                        # Project scripts & dependencies
├── tailwind.config.js                  # Class-based dark mode & font tokens
├── vite.config.ts                      # Vite config (base: '/My-Portfolio-V2/')
├── LICENSE                             # GNU License
└── src/
    ├── App.tsx                         # Root layout & legacy route anchor mapping
    ├── index.css                       # Global styles, card surfaces, marquee keyframes
    ├── index.tsx                       # React entry point
    ├── assets/
    │   ├── images/
    │   │   ├── logo1.png               # RD brand mark
    │   │   └── projects/               # Curated project screenshots
    │   └── pdf/
    │       └── Ravindu-Dinushan-CV.pdf # 2026 1-page CV download
    ├── components/
    │   ├── Footer.tsx                  # Multi-column executive footer
    │   ├── Navbar.tsx                  # Glassmorphic sticky header, scroll-spy & drawer
    │   ├── ProjectModal.tsx            # Case study modal & keyboard-navigable lightbox
    │   ├── Reveal.tsx                  # IntersectionObserver scroll reveal wrapper
    │   ├── ScrollToTop.tsx             # Floating back-to-top button
    │   ├── SectionHeader.tsx           # Reusable section eyebrow/title/description header
    │   └── ThemeToggle.tsx             # Animated Sun/Moon theme switcher
    ├── data/
    │   ├── portfolioData.ts            # Single source of truth for profile, experience, skills, projects, education & certs
    │   └── projectAssets.ts            # Curated screenshot imports for visual projects
    ├── hooks/
    │   └── useTheme.ts                 # Theme state, localStorage persistence & circular reveal
    └── sections/
        ├── Hero.tsx                    # Hero, executive profile card, stats & tech marquee
        ├── AboutServices.tsx           # Bio & 4 engineering capability cards
        ├── Experience.tsx              # Career timeline
        ├── Skills.tsx                  # 6-category equal-height skills matrix
        ├── Projects.tsx                # Filterable projects grid & GitHub archive banner
        ├── EducationCertifications.tsx # Degrees & issuer-filterable certifications
        └── Contact.tsx                 # Copyable contact cards, WhatsApp & email composer
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** `>= 18`
- **npm** `>= 9`

### Local Development

```bash
# 1. Clone the repository
git clone https://github.com/ravindudinushan/My-Portfolio-V2.git
cd My-Portfolio-V2

# 2. Install dependencies
npm install

# 3. Start the Vite dev server
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the local Vite development server |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production `dist/` build locally |
| `npx tsc -p tsconfig.app.json --noEmit` | Run strict TypeScript type-checking |
| `npm run deploy` | Build and manually publish `dist/` via `gh-pages` |

---

## ✏️ Content Customization

All portfolio content is centralized so updates take seconds without touching layout components:

- **Profile, Experience, Skills, Projects, Education & Certifications:** Edit [src/data/portfolioData.ts](./src/data/portfolioData.ts)
- **Project Screenshots:** Add/update image mappings in [src/data/projectAssets.ts](./src/data/projectAssets.ts)
- **Downloadable Resume:** Replace [src/assets/pdf/Ravindu-Dinushan-CV.pdf](./src/assets/pdf/Ravindu-Dinushan-CV.pdf)

---

## ⚙️ Automated Deployment

Every push to the `main` branch automatically triggers [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml):

1. Installs dependencies and runs `npm run build`.
2. Uploads `./dist` as a production build artifact.
3. Deploys `./dist` to the `gh-pages` branch via `peaceiris/actions-gh-pages`.

The live portfolio is served at **[https://ravindudinushan.github.io/My-Portfolio-V2](https://ravindudinushan.github.io/My-Portfolio-V2)**.

---

## 📬 Author & Connect

**Ravindu Dinushan** — *Software Engineer & Full-Stack Developer*

- **Portfolio:** [ravindudinushan.github.io/My-Portfolio-V2](https://ravindudinushan.github.io/My-Portfolio-V2)
- **LinkedIn:** [linkedin.com/in/ravindu-dinushan](https://www.linkedin.com/in/ravindu-dinushan/)
- **GitHub:** [github.com/ravindudinushan](https://github.com/ravindudinushan)
- **Email:** [ravindudinushan9966@gmail.com](mailto:ravindudinushan9966@gmail.com)
- **Phone / WhatsApp:** [+94 76 380 1197](https://wa.me/94763801197)
- **X (Twitter):** [@Ravindu9966](https://x.com/Ravindu9966)

---

## 📄 License

This project is licensed under the **GNU License** — see the [LICENSE](./LICENSE) file for details.
