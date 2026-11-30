# Nehal Vyas — Professional Personal Portfolio

> *"Simple in appearance. Strong in identity. Memorable in experience."*

A minimal, bold, and slightly futuristic personal portfolio website engineered with pure **HTML5, CSS3, and Vanilla JavaScript**.

Designed with an aesthetic of dark graphite surfaces, deep burgundy accents, and champagne gold highlights, this portfolio showcases technical problem-solving, clean visual composition, and active software development without heavy framework dependencies.

---

## ✦ Table of Contents

1. [Design System & Palette](#-design-system--palette)
2. [Project Architecture](#-project-architecture)
3. [Key Features & Interactions](#-key-features--interactions)
4. [Customization Guide (How to Edit Placeholders)](#-customization-guide-how-to-edit-placeholders)
   - [Name & Biography](#1-name--biography)
   - [Education & Profile Metadata](#2-education--profile-metadata)
   - [Skills & Competencies](#3-skills--competencies)
   - [Project Directory & Case Studies](#4-project-directory--case-studies)
   - [Social Links & Contact Form Email](#5-social-links--contact-form-email)
   - [CV / Resume PDF](#6-cv--resume-pdf)
5. [Local Development](#-local-development)
6. [Publishing to GitHub Pages (Workflow & Git Commands)](#-publishing-to-github-pages-workflow--git-commands)
7. [Accessibility & Reduced Motion](#-accessibility--reduced-motion)

---

## ✦ Design System & Palette

All theme colors are managed centrally via CSS Custom Properties in [`style.css`](style.css) with seamless **Dark Mode (Default)** and **Light Mode** support:

| Role | Color Name | Hex Code | Visual Application |
| :--- | :--- | :--- | :--- |
| **Primary Background** | Deep Black | `#0D0D0F` | Main dark background canvas |
| **Primary Surface** | Dark Graphite | `#151518` | Section backgrounds & showcase frames |
| **Secondary Surface** | Secondary Charcoal | `#1C1B20` | Cards, input fields & badges |
| **Deep Accent** | Deep Burgundy | `#481B2A` | Ambient radial glows & subtle borders |
| **Muted Accent** | Muted Maroon | `#682C40` | Interactive hover highlights |
| **Primary Highlight** | Champagne Gold | `#D6BD91` | Primary buttons, active links, icons |
| **Secondary Highlight**| Light Champagne | `#F0E1C5` | Large serif headings & hover titles |
| **Primary Text** | Off-White / Ivory | `#F3F0EA` | High-contrast readable body text |
| **Secondary Text** | Warm Gray | `#AAA5A5` | Paragraph descriptions & metadata |
| **Muted Text** | Subdued Gray | `#777276` | Labels, counters, and table headers |

### Typography
- **Headings**: *Cormorant Garamond* (Classical editorial display serif)
- **Body & Navigation**: *Inter* (Clean, high-legibility sans-serif)
- **Metadata & Code**: *JetBrains Mono* (Technical monospace)

---

## ✦ Project Architecture

```
Portfolio/
│
├── index.html                     # Primary landing page (Hero, About, Skills, Projects, Journey, Contact)
├── style.css                      # Unified design system & responsive layout styles
├── script.js                      # Vanilla JavaScript interactions, theme toggle & canvas
├── favicon.svg                    # Geometric champagne monogram emblem
├── README.md                      # Documentation & customization manual
│
├── projects/                      # Dedicated individual project case studies
│   ├── python-practice-lab.html   # Case Study 01: Python Programming
│   ├── personal-portfolio.html    # Case Study 02: Web Development
│   ├── creative-design.html       # Case Study 03: Visual Design
│   └── future-project.html        # Case Study 04: Algorithmic Visualizer
│
└── assets/                        # Static assets directory
    ├── images/                    # Project screenshots and diagrams
    ├── icons/                     # Vector icons
    ├── fonts/                     # Local font fallbacks (if hosted offline)
    └── resume.pdf                 # Curriculum Vitae placeholder
```

---

## ✦ Key Features & Interactions

1. **Interactive Spotlight Cursor**: A subtle champagne radial gradient that glides across the desktop viewport.
2. **Abstract Geometric Visual**: A pure mathematical 3D perspective projection rendered on HTML5 Canvas in [`script.js`](script.js), drawing an interactive icosahedron with glowing champagne vertices.
3. **Interactive Project Directory**: A clean, minimal list of projects with row hover animations, champagne transitions, and direct navigation to dedicated case study pages (no intrusive popups).
4. **Individual Case Study Pages**: Structured project overviews with problem statements, development methodologies, technology badges, and prev/next navigation.
5. **Theme Toggle**: One-click transition between dark and light themes, preserved across reloads via `localStorage`.
6. **Scroll Progress & Back to Top**: A thin champagne progress line fixed at the viewport top and a smooth floating return-to-top button.
7. **Reliable Contact Dispatch**: Form validation paired with immediate `mailto:` generation and a 1-click **Copy Message to Clipboard** option.

---

## ✦ Customization Guide (How to Edit Placeholders)

All placeholder fields are marked with clear comments inside [`index.html`](index.html) and [`projects/`](projects/).

### 1. Name & Biography
Open [`index.html`](index.html):
- **Hero Section (Line ~95)**: Replace `Nehal Vyas` with your name.
- **Hero Subtitle (Line ~98)**: Update `"Aspiring Developer & Creative Designer"`.
- **Hero Philosophy (Line ~101)**: Personalize your opening quote.
- **About Section (Line ~140)**: Customize the two biography paragraphs.

### 2. Education & Profile Metadata
In [`index.html`](index.html#L182-L210), update the quick facts card:
```html
<div class="fact-item">
  <span class="fact-label">Education</span>
  <span class="fact-value">Your Degree (e.g. B.Tech Computer Science)</span>
</div>
<div class="fact-item">
  <span class="fact-label">Institution</span>
  <span class="fact-value">Your University / College</span>
</div>
<div class="fact-item">
  <span class="fact-label">Location</span>
  <span class="fact-value">Your City, Country</span>
</div>
```

### 3. Skills & Competencies
In [`index.html`](index.html#L240-L330), adjust any skill or learning status:
- Status tags use classes: `comfortable`, `practicing`, or `learning`.
```html
<div class="skill-row">
  <span class="skill-name">Python</span>
  <span class="status-badge comfortable">Comfortable</span>
</div>
```

### 4. Project Directory & Case Studies
- **Main List**: In [`index.html`](index.html#L350-L420), modify the row titles, categories, and years.
- **Detail Pages**: In [`projects/`](projects/), edit the corresponding HTML files (`python-practice-lab.html`, `personal-portfolio.html`, etc.) to update problem descriptions, approaches, and screenshots.

### 5. Social Links & Contact Form Email
In [`index.html`](index.html#L490-L550):
- **Contact Form Recipient**:
  ```html
  <form id="contact-form" data-recipient="your.email@example.com" novalidate>
  ```
- **Social Links**: Replace the `href` values for your GitHub, LinkedIn, and Design portfolio URLs.

### 6. CV / Resume PDF
Place your resume file at [`assets/resume.pdf`](assets/resume.pdf) and link it in [`index.html`](index.html#L214):
```html
<a href="assets/resume.pdf" download class="resume-btn">
  <span>Download Resume / CV</span>
</a>
```

---

## ✦ Local Development

Because this project is built with standard web technologies, it runs instantly without any `npm install` or bundler steps.

### Using Python 3 Built-in Server:
```bash
python3 -m http.server 8000
```
Then open your browser to [http://localhost:8000](http://localhost:8000).

---

## ✦ Publishing to GitHub Pages (Workflow & Git Commands)

The repository workflow preserves the original pirate portfolio on `main` while keeping the new professional version safely isolated on `professional-portfolio`.

### Step 1: Review Changes on Current Branch
```bash
git status
```

### Step 2: Commit Changes to `professional-portfolio`
```bash
git add .
git commit -m "feat: complete professional portfolio redesign with case studies"
```

### Step 3: Push the New Branch to GitHub
```bash
git push -u origin professional-portfolio
```

### Step 4: Merge to `main` When You Are Ready to Publish
When you have reviewed the website and wish to make it live on your GitHub Pages URL:
```bash
git checkout main
git merge professional-portfolio
git push origin main
```
*Note: Your original pirate theme remains completely recoverable in your git commit history.*

---

## ✦ Accessibility & Reduced Motion

- **Reduced Motion**: Automatically respected through `@media (prefers-reduced-motion: reduce)`. Geometric canvas animations pause and CSS transitions become instantaneous.
- **Keyboard Navigation**: All interactive directory rows, theme buttons, back-to-top controls, and form fields include visible focus rings and ARIA labels.
- **High Contrast**: Meets WCAG AA standards in both Dark and Light modes.
