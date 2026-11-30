# Nehal Vyas — S&AI Project Portfolio

> *"Simple in appearance. Strong in identity. Memorable in experience."*

Academic portfolio and software engineering contributions for **Nehal Vyas** (B.Tech in Computer Science & Engineering - AI/ML at Newton School of Technology, ADYPU Pune).

Built strictly in accordance with the **S&AI Project Portfolio Guidelines** (10 Marks Evaluation Criteria):
1. **About Me (1 Mark):** 3–5 sentence background, degree program, technical focus, and professional objectives targeting quantitative consulting at WorldQuant.
2. **Skills (1.5 Marks):** Categorized technical skills (Languages, Frameworks, Developer Tools) with **100% of skills substantiated via direct hyperlinks** to applied code repositories or pull requests.
3. **S&AI Open-Source Contributions (3 Marks — Highest Weight):** Official course repository link ([`S-AI-Projects/Security-101`](https://github.com/S-AI-Projects/Security-101)) and student fork ([`LilacLoop-2707/Security-101`](https://github.com/LilacLoop-2707/Security-101)), with all **10 Pull Requests** detailing Task IDs (R34-T001 to R34-T010), code modification summaries, and technical architecture rationales.
4. **Projects (2.5 Marks):** Detailed technical overviews and dedicated case study pages for *Beyond-2D* (Next.js 15, Three.js, Gemma API), *Orbit* (Computer Vision Shared Space Monitoring), *Security-101 Applied Labs*, and *Personal Developer Portfolio*.
5. **Education & Achievements (1 Mark):** Formal academic background at Newton School of Technology — ADYPU along with verified accomplishments (MLH Hackathon project and CoNSTruct 2.0 hackathon) with completion dates and public verification links.
6. **Contact (1 Mark):** Functional links to professional email, LinkedIn, and GitHub handle (`LilacLoop-2707`) confirming exact match with course pull request submissions.

---

## ✦ Table of Contents

1. [Design System & Palette](#-design-system--palette)
2. [Project Architecture](#-project-architecture)
3. [Rubric Compliance & Verification](#-rubric-compliance--verification)
4. [S&AI Course Pull Requests Overview](#-sai-course-pull-requests-overview)
5. [Technical Projects Summary](#-technical-projects-summary)
6. [Local Development](#-local-development)
7. [Publishing Workflow (Git Commands)](#-publishing-workflow-git-commands)

---

## ✦ Design System & Palette

Theme tokens are implemented centrally via CSS Custom Properties in [`style.css`](style.css) supporting both **Dark Mode (Default)** and **Light Mode**:

| Token Role | Color Name | Hex Code | Purpose |
| :--- | :--- | :--- | :--- |
| **Primary Background** | Deep Black | `#0D0D0F` | Main dark canvas |
| **Primary Surface** | Dark Graphite | `#151518` | Section backgrounds & card frames |
| **Secondary Surface** | Secondary Charcoal | `#1C1B20` | Badges, inputs & PR blocks |
| **Deep Accent** | Deep Burgundy | `#481B2A` | Ambient glows & borders |
| **Muted Accent** | Muted Maroon | `#682C40` | Hover states & highlights |
| **Primary Highlight** | Champagne Gold | `#D6BD91` | Primary buttons, active badges & links |
| **Secondary Highlight**| Light Champagne | `#F0E1C5` | Large serif headings & hover text |
| **Primary Text** | Off-White / Ivory | `#F3F0EA` | High-contrast readable typography |
| **Secondary Text** | Warm Gray | `#AAA5A5` | Paragraph descriptions & metadata |
| **Muted Text** | Subdued Gray | `#777276` | Tags, task IDs, and captions |

### Typography
- **Headings**: *Cormorant Garamond* (Editorial display serif)
- **Body & Navigation**: *Inter* (High-legibility sans-serif)
- **Metadata & Code**: *JetBrains Mono* (Technical monospace)

---

## ✦ Project Architecture

```
Portfolio/
│
├── index.html                     # Primary single-page portfolio (Sections 1 through 6)
├── style.css                      # Unified design system, responsive styles & theme tokens
├── script.js                      # Vanilla JavaScript (3D canvas, theme toggle, spotlight, progress)
├── favicon.svg                    # Geometric champagne monogram emblem
├── README.md                      # Documentation & rubric compliance guide
│
├── projects/                      # Dedicated individual project case studies
│   ├── beyond-2d.html             # Case Study 01: Beyond-2D (Next.js 15, Three.js, Gemma API)
│   ├── orbit.html                 # Case Study 02: Orbit (Computer Vision Occupancy Monitoring)
│   ├── security-101.html          # Case Study 03: Security-101 Applied Security Labs (10 PRs)
│   └── personal-portfolio.html    # Case Study 04: Personal Developer Portfolio
│
└── assets/                        # Static assets directory
    ├── images/                    # System architecture diagrams
    ├── icons/                     # Vector icons
    └── fonts/                     # Typography assets
```

---

## ✦ S&AI Course Pull Requests Overview

All 10 pull requests submitted to [`S-AI-Projects/Security-101`](https://github.com/S-AI-Projects/Security-101) under handle [`LilacLoop-2707`](https://github.com/LilacLoop-2707):

| Task ID | Issue / Topic | PR Link | Core Technical Modification |
| :--- | :--- | :--- | :--- |
| **R34-T001** | Threat Modeling Scenario Rubric | [Security-101#112](https://github.com/S-AI-Projects/Security-101/pull/112) | Deterministic rubric checker validating asset, threat, control, and residual risk. |
| **R34-T002** | IAM Zero Trust evaluate_access | [Security-101#113](https://github.com/S-AI-Projects/Security-101/pull/113) | Implemented default-deny and explicit-deny override evaluation matrix. |
| **R34-T003** | SecOps Tool Allowlist & Dispatch | [Security-101#114](https://github.com/S-AI-Projects/Security-101/pull/114) | Strict numeric argument validation and command allowlist preventing injection. |
| **R34-T004** | Zero Trust Capability Handshake | [Security-101#115](https://github.com/S-AI-Projects/Security-101/pull/115) | Intersected client-server capability sets ensuring unnegotiated requests fail. |
| **R34-T005** | Offline Service Adapter Pattern | [Security-101#116](https://github.com/S-AI-Projects/Security-101/pull/116) | Decoupled evaluation logic from external cloud DLP/databases for offline unit testing. |
| **R34-T006** | AI Security Policy Decoupling | [Security-101#117](https://github.com/S-AI-Projects/Security-101/pull/117) | Separated PolicyValidator from ActionExecutorStub to block prompt injection risks. |
| **R34-T007** | Threat Modeling Regression Suite | [Security-101#118](https://github.com/S-AI-Projects/Security-101/pull/118) | Worked examples mapping ransomware/phishing threats to technical controls. |
| **R34-T008** | SecOps Stream Resilience | [Security-101#119](https://github.com/S-AI-Projects/Security-101/pull/119) | Handled missing-data exceptions to ensure pipeline recovers on subsequent records. |
| **R34-T009** | Schema Validation & Redaction | [Security-101#120](https://github.com/S-AI-Projects/Security-101/pull/120) | Validated server execution schemas and automatically redacted environment secrets. |
| **R34-T010** | Responsible AI Execution Limits | [Security-101#121](https://github.com/S-AI-Projects/Security-101/pull/121) | Enforced boundary limits on autonomous agent actions with refusal diagnostics. |

---

## ✦ Technical Projects Summary

### 1. Beyond-2D — AI Floor Plan to 3D Converter
- **Live URL:** [https://beyond-2-d.vercel.app/](https://beyond-2-d.vercel.app/)
- **Tech Stack:** Next.js 15, TypeScript, Tailwind CSS, React Three Fiber, Drei, Framer Motion, Gemma API.
- **Problem & Solution:** Converts flat 2D architectural blueprints into interactive 3D WebGL scenes with day/night lighting modes and Blender-compatible GLB export.
- **Contribution:** Frontend engineering, responsive UI layout, mode toggles, and 3D canvas viewport integration.

### 2. Orbit — AI Shared Space Occupancy Monitor
- **Live URL:** [https://orbit-jwi.replit.app](https://orbit-jwi.replit.app)
- **Tech Stack:** Python, Computer Vision, Replit, Live Camera Streams, Status Dashboard.
- **Problem & Solution:** Real-time occupancy detection converting ordinary cameras/CCTV into live status boards (Quiet/Busy states) for campus laundry rooms and facilities with zero video persistence. Tested across 23 photo benchmarks with 21 exact counts.
- **Contribution:** Frontend status board interface, device testing, and benchmark evaluation.

---

## ✦ Local Development

Because this portfolio is built with standard web technologies, it runs immediately without external dependencies:

```bash
python3 -m http.server 8000
```
Open [http://localhost:8000](http://localhost:8000) in any web browser.

---

## ✦ Publishing Workflow (Git Commands)

The project history maintains the original pirate portfolio on `main` while all S&AI rubric updates are isolated on `professional-portfolio`.

### Step 1: Stage and Commit Changes
```bash
git add .
git commit -m "feat: complete S&AI rubric portfolio with 10 PRs, Beyond-2D, Orbit, and verified achievements"
```

### Step 2: Push the Redesign Branch to GitHub
```bash
git push -u origin professional-portfolio
```

### Step 3: Publish to GitHub Pages via `main`
When ready to publish to your live GitHub Pages URL:
```bash
git checkout main
git merge professional-portfolio
git push origin main
```
