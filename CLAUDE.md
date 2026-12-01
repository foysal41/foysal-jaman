# Foysal Jaman Portfolio - Project Context

## Overview
Personal portfolio website for Foysal Jaman, a Junior Full-Stack Web Developer. Built with Next.js 15 (App Router), React 19, TypeScript, and Tailwind CSS v4.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: JavaScript (ES6+) with React 19
- **Styling**: Tailwind CSS v4 + tw-animate-css + shadcn/ui tokens
- **Fonts**: Geist Sans + Geist Mono (Google Fonts via next/font)
- **Icons**: lucide-react + react-icons (fa6, ri, ci, md, fi)
- **Animations**: CSS-based (tw-animate-css) + IntersectionObserver for scroll reveals
- **Deployment**: Vercel

## Project Structure
```
src/
├── app/
│   ├── api/chat/route.js          # AI chat endpoint
│   ├── components/
│   │   ├── global/                # Shared layout components
│   │   │   ├── Header.jsx         # Fixed header with nav + mobile menu
│   │   │   └── Footer.jsx         # Dark footer with social links
│   │   ├── homepage/              # Homepage sections
│   │   │   ├── Hero.jsx           # Hero with canvas animation + CTA
│   │   │   ├── About.jsx          # About with image + bio
│   │   │   ├── Skills.jsx         # Skills badges + certifications
│   │   │   ├── ProfessionalTimeline.jsx  # Expandable timeline
│   │   │   ├── VideoSection.jsx   # YouTube video grid
│   │   │   ├── Projects.jsx       # Alternating project cards
│   │   │   ├── GithubContributions.jsx  # GitHub calendar
│   │   │   └── ContactCTA.jsx     # Contact section
│   │   ├── ui/                    # Reusable UI primitives
│   │   │   ├── SectionHeading.jsx # Dot + title + dashed line
│   │   │   ├── DownloadFileButton.jsx  # Animated download button
│   │   │   └── button.jsx         # Base UI button (shadcn-style)
│   │   ├── AskFoysalAI.jsx        # AI chat widget
│   │   └── HeroCodeCanvas.jsx     # Animated code canvas
│   ├── globals.css                # Global styles + CSS variables
│   ├── layout.js                  # Root layout (Header + main + Footer)
│   ├── page.js                    # Homepage (composes all sections)
│   ├── projects/page.jsx          # All projects listing page
│   └── resume/page.jsx            # Resume/CV page
├── components/ui/button.jsx       # Base button component
├── data/foysalData.js             # Centralized portfolio data
├── lib/utils.js                   # cn() utility (clsx + tailwind-merge)
└── assets/                        # Static images
```

## Design System

### Color Palette (OKLCH via CSS Variables)
```css
:root {
  --background: oklch(1 0 0);           /* White */
  --foreground: oklch(0.147 0.004 49.3); /* Near black */
  --primary: oklch(0.214 0.009 43.1);    /* Dark charcoal */
  --primary-foreground: oklch(0.986 0.002 67.8); /* White */
  --secondary: oklch(0.96 0.002 17.2);   /* Warm gray-100 */
  --muted: oklch(0.96 0.002 17.2);
  --muted-foreground: oklch(0.547 0.021 43.1);
  --accent: oklch(0.96 0.002 17.2);
  --accent-foreground: oklch(0.214 0.009 43.1);
  --border: oklch(0.922 0.005 34.3);     /* Gray-200 */
  --ring: oklch(0.714 0.014 41.2);
  --destructive: oklch(0.577 0.245 27.325);
}

/* Accent Colors Used Throughout */
--purple-500: oklch(0.56 0.25 290);     /* Primary brand: #a855f7 */
--purple-600: oklch(0.48 0.24 290);     /* Hover state */
--emerald-500: oklch(0.65 0.2 150);     /* Success/Live badges */
--neutral-900: oklch(0.147 0.004 49.3); /* Text primary */
--neutral-600: oklch(0.44 0.02 43);     /* Text secondary */
--neutral-50: oklch(0.985 0.002 43);    /* Subtle backgrounds */
```

### Typography
- **Headings**: Geist Sans (`--font-heading`), `font-bold tracking-tight`
- **Body**: Geist Sans (`--font-sans`), `leading-7` (1.75)
- **Code**: Geist Mono (`--font-geist-mono`)
- **Scale**: `text-sm` → `text-base` → `text-lg` → `text-xl` → `text-2xl` → `text-3xl` → `text-4xl` → `text-5xl`
- **Responsive**: Mobile-first, `md:` breakpoint at 768px, `lg:` at 1024px

### Spacing System
- **Base unit**: 4px (Tailwind default)
- **Section vertical padding**: `py-16` (64px) mobile → `py-20` (80px) lg
- **Container max-width**: `max-w-7xl` (80rem/1280px) for content, `max-w-4xl` (56rem/896px) for resume
- **Horizontal padding**: `px-4` → `px-6` → `px-8`

### Border Radius
```css
--radius: 0.625rem (10px)
--radius-sm: 0.375rem (6px)
--radius-md: 0.5rem (8px)
--radius-lg: 0.625rem (10px)
--radius-xl: 0.875rem (14px)
--radius-2xl: 1.125rem (18px)
--radius-3xl: 1.375rem (22px)
```
- **Cards**: `rounded-xl` (12px) or `rounded-2xl` (16px)
- **Buttons**: `rounded-full` (pill) or `rounded-lg` (8px)
- **Images**: `rounded-xl` (12px) or `rounded-md` (6px)

### Shadows & Elevation
- **Card hover**: `shadow-lg` + `transition-shadow`
- **Header**: `shadow-[0_3px_8px_rgba(0,0,0,0.07)]` + `backdrop-blur-xl`
- **Download button**: `shadow-lg` on play overlay

### Component Patterns

#### SectionHeading
```jsx
<div className="mb-5 flex items-center gap-4">
  <div className="flex items-center gap-2">
    <span className="h-2 w-2 rounded-full bg-neutral-900 shadow-[0_0_8px_rgba(0,0,0,0.35)]" />
    <h2 className="text-lg font-bold tracking-tight text-neutral-900">{title}</h2>
  </div>
  <div className="h-px flex-1 border-t border-dashed border-neutral-400"
       style={{ maskImage: "linear-gradient(to right, black 0%, black 10%, transparent 100%)" }} />
</div>
```

#### Skill Badge
```jsx
<span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-sm text-neutral-800 shadow-sm hover:border-neutral-300">
  {skill}
</span>
```

#### Project Card (Alternating Layout)
- Grid: `md:grid-cols-12` with `md:col-span-7` image + `md:col-span-5` content
- Alternating: `imageSide: "left" | "right"` → `md:order-1 | md:order-2`
- Image: `aspect-[16/10]` with `object-cover`, hover scale `1.035`
- Reveal animation: IntersectionObserver → `opacity: 0 → 1`, `translateY(28px) → 0`

#### DownloadFileButton (Animated)
States: `idle` → `processing` (1.2s) → `success` (5s) → `idle`
- Uses `MdOutlineDownload` → bounce animation → `MdCheck`
- Color shift: neutral → green on success

#### Header (Fixed)
- `fixed inset-x-0 top-0 z-50`
- `min-h-17` (68px), `rounded-full`, `bg-white`, `backdrop-blur-xl`
- Mobile: hamburger menu → slide-down panel
- Desktop: inline links with hover underline

#### Footer
- Dark theme: `bg-black text-white`
- Three columns: Brand, Social links, Contact info

## Key Features
1. **Hero**: Split layout with animated code canvas (right) + CTA buttons
2. **About**: Image + rich text bio with highlights
3. **Skills**: Two-column (Certifications + Skill badges grouped by category)
4. **Timeline**: Expandable cards with timeline dots + connecting line
5. **VideoSection**: YouTube thumbnails grid with play overlay + channel CTA
6. **Projects**: Alternating image/content cards with scroll reveal
7. **GitHub Contributions**: `react-github-calendar` heatmap
8. **ContactCTA**: Email button + project link + social links
9. **Resume Page**: Full CV with download PDF (uses same animated button)
10. **Projects Page**: Detailed project listings with live/GitHub links
11. **AI Chat**: `AskFoysalAI` widget (floating)

## Global Layout Fix (Fixed Header Overlap)
**Problem**: Fixed header (68px) overlapped page content.
**Solution** (in `globals.css` + `layout.js`):
```css
:root {
  --header-height: 4.25rem; /* 68px */
}
@media (min-width: 640px) {
  :root { --header-height: 5rem; /* 80px */ }
}
main { padding-top: var(--header-height); }
```
```jsx
// layout.js
<body className="min-h-full flex flex-col">
  <Header />
  <main className="flex-1">{children}</main>
  <Footer />
</body>
```
All pages now automatically clear the header — no per-page padding needed.

## Data Source
- **Centralized**: `src/data/foysalData.js` — personal info, skills, experience, projects, education
- **Resume page**: Also reads from this + PDF-extracted content
- **Projects page**: Uses local imports for images + project data

## Conventions for New Components
1. **Client components**: Add `"use client"` at top
2. **Imports**: Use `@/` alias (`@/app/components/...`, `@/lib/utils`)
3. **Styling**: Follow existing color tokens, spacing, radius
4. **Section wrapper**: Use `<section id="...">` with `SectionHeading`
5. **Animations**: Prefer CSS + IntersectionObserver over heavy libs
6. **Images**: Use `next/image` with `fill` + `sizes` for responsive
7. **Responsive**: Mobile-first, `sm:` `md:` `lg:` `xl:` breakpoints
8. **Accessibility**: Semantic HTML, `aria-label`, `rel="noopener noreferrer"` on external links

## Commands
```bash
npm run dev      # Development server
npm run build    # Production build
npm run start    # Production server
npm run lint     # ESLint
```