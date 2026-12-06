# Huurbaken — Real Estate Property Acquisition Website

A modern, bilingual website for Huurbaken, a fictional German real estate company that purchases rented residential properties directly from property owners.

**Built as part of the Senior Web Developer — AI-Native Builder 24-Hour Build Challenge at Marstark.**

## Live Demo

- Website: https://huurbaken-virid.vercel.app/
- GitHub: https://github.com/Fatema-Akther/huurbaken

## Project Overview

Huurbaken provides property owners with a straightforward and transparent way to explore selling their rented properties.

The primary goal is to generate property inquiries through a user-friendly contact form.

## Features

- Bilingual website: English and Dutch
- Interactive language switching
- Responsive design for mobile, tablet and desktop
- Modern real estate landing page
- Property inquiry contact form
- Form validation and submission feedback
- Formspree integration for inquiry submissions
- Privacy Policy page in English and Dutch
- SEO metadata
- Custom SVG brand logo and favicon

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework |
| React | UI development |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Lucide React | Icons |
| Formspree | Contact form submissions |
| Vercel | Deployment |

## Project Structure

```text
huurbaken/
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   ├── globals.css
│   ├── icon.svg
│   └── privacy-policy/
│       └── page.tsx
├── components/
│   └── home/
│       ├── HomePage.tsx
│       ├── Navbar.tsx
│       ├── Hero.tsx
│       ├── HowItWorks.tsx
│       ├── WhyUs.tsx
│       ├── About.tsx
│       ├── Contact.tsx
│       └── Footer.tsx
├── data/
│   └── translations.ts
├── types/
│   └── index.ts
└── public/
    └── logo.svg
```

## Brand Identity

**Brand:** Huurbaken

**Brand Concept:** House + Beacon — representing trust, guidance and a straightforward property-selling experience.

### Color Palette

| Color | Hex |
|---|---|
| Forest Green | `#203B32` |
| Warm Ivory | `#F7F6F1` |
| Muted Sage | `#EAECE5` |
| Antique Gold | `#B28A52` |
| Deep Charcoal | `#192E27` |

### Typography

- Primary Font: Geist Sans
- Secondary Font: Geist Mono

### Brand Assets

- Logo: `public/logo.svg`
- Favicon: `app/icon.svg`

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/Fatema-Akther/huurbaken.git
```

Navigate to the project:

```bash
cd huurbaken
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### Production Build

```bash
npm run build
```

## Contact Form

The property inquiry form uses Formspree to process submissions.

Features include:

- Required field validation
- Email validation
- Property information collection
- Privacy consent checkbox
- Loading, success and error states

## Language Support

The website supports:

- English (EN)
- Dutch (NL)

Both the main website and Privacy Policy support language switching.

## Deployment

The project is designed for deployment on Vercel.

Live deployment URL: To be added after deployment.

## Project Purpose

This project was developed as a 24-hour technical challenge to demonstrate frontend development, component architecture, bilingual UX, responsive design, form integration, branding and deployment skills.

---

**Developed by Fatema Akther**

Senior Web Developer — AI-Native Builder Challenge

Marstark