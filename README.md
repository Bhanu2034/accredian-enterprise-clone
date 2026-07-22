# Accredian Enterprise — Corporate Training & Upskilling Platform

A pixel-perfect, fully responsive enterprise landing page built as a partial clone of [Accredian's](https://enterprise.accredian.com/) corporate training platform. Features premium glassmorphism UI, smooth scroll-reveal animations, and a functional lead capture form.

![Hero Section](./public/screenshots/hero.png)

---

## ✨ Features

- **Glassmorphism Design System** — Custom OKLCH color palette with translucent card surfaces, gradient borders, and backdrop blur effects
- **Scroll-Reveal Animations** — Every section animates into view with staggered entrance effects powered by Framer Motion
- **Scroll-Spy Navigation** — Sticky navbar with `IntersectionObserver`-based active section tracking and smooth `layoutId` indicator transitions
- **Interactive Components** — Tabbed course catalog, auto-advancing testimonial carousel, animated FAQ accordion, and animated stat counters
- **Lead Capture Form** — Client-side validated form with async submission to a mocked API route, animated success/error toasts
- **Fully Responsive** — Mobile-first design with a hamburger drawer, stacked grids, and touch-friendly targets
- **Server/Client Split** — Page and layout remain Server Components for SSR; only interactive sections use `'use client'`

---

## 📸 Screenshots

### Hero Section
Full-viewport hero with animated gradient mesh background, orbiting dots, and staggered text entrance.

![Hero](./public/screenshots/hero.png)

---

### Stats & Partners
Animated metric counters (triggered on scroll) and an infinite CSS marquee of partner logos.

![Stats & Partners](./public/screenshots/stats-partners.png)

---

### The Accredian Edge
Asymmetric feature card grid showcasing key platform differentiators with hover-lift micro-interactions.

![Accredian Edge](./public/screenshots/accredian-edge.png)

---

### Domain Expertise
Five domain cards in an asymmetric CSS Grid layout with per-card accent colors and gradient hover overlays.

![Domain Expertise](./public/screenshots/domain-expertise.png)

---

### CAT Framework
Three-step methodology visualization with connected gradient line and letter badges (C-A-T).

![CAT Framework](./public/screenshots/cat-framework.png)

---

### Course Segmentation
Tabbed course catalog with Framer Motion `layoutId` animated tab indicator and `AnimatePresence` content transitions.

![Course Segmentation](./public/screenshots/course-segmentation.png)

---

### Delivery Approach & Who Should Join
Horizontal process timeline with numbered steps and target audience persona cards with role-specific accents.

![Delivery & Audience](./public/screenshots/delivery-who.png)

---

### Testimonials
Auto-advancing carousel (6 s interval) with `AnimatePresence` slide transitions, star ratings, and navigation dots.

![Testimonials](./public/screenshots/testimonials.png)

---

### Lead Capture Form
Split-layout enterprise contact form with client-side validation, field-level error states, and animated submission feedback.

![Lead Form](./public/screenshots/lead-form.png)

---

### FAQ & Footer
Animated accordion with `AnimatePresence` height transitions, rotating chevron indicators, and a multi-column footer.

![FAQ & Footer](./public/screenshots/faq-footer.png)

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router) |
| **UI Library** | [React 19](https://react.dev/) |
| **Language** | TypeScript (strict mode) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) with `@theme inline` tokens |
| **Animations** | [Framer Motion 12](https://www.framer.com/motion/) |
| **Icons** | [React Icons 5](https://react-icons.github.io/react-icons/) |

---

## 📁 Project Structure

```
accredian-enterprise/
├── app/
│   ├── api/
│   │   └── leads/
│   │       └── route.ts              # Mocked API — lead capture endpoint
│   ├── globals.css                   # Design system tokens & utilities
│   ├── layout.tsx                    # Root layout (Server Component)
│   └── page.tsx                      # Home — composes all sections
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx                # Sticky glassmorphism nav + mobile drawer
│   │   └── Footer.tsx                # Multi-column footer
│   │
│   ├── sections/
│   │   ├── Hero.tsx                  # Full-viewport hero with gradient mesh
│   │   ├── Stats.tsx                 # Animated counter metrics bar
│   │   ├── Partners.tsx              # Infinite marquee logo ticker
│   │   ├── AccredianEdge.tsx         # Feature showcase — asymmetric grid
│   │   ├── DomainExpertise.tsx       # Domain cards — asymmetric CSS Grid
│   │   ├── CATFramework.tsx          # 3-step methodology visualization
│   │   ├── CourseSegmentation.tsx    # Tabbed course catalog
│   │   ├── DeliveryApproach.tsx      # 4-step process timeline
│   │   ├── WhoShouldJoin.tsx         # Target audience persona cards
│   │   ├── Testimonials.tsx          # Auto-advancing carousel
│   │   ├── LeadForm.tsx              # Enterprise lead capture form
│   │   └── FAQ.tsx                   # Animated accordion
│   │
│   └── ui/
│       ├── Button.tsx                # Polymorphic CTA with micro-interactions
│       ├── Card.tsx                  # Glassmorphism surface component
│       ├── SectionTitle.tsx          # Gradient heading with underline accent
│       ├── ScrollReveal.tsx          # Scroll-triggered animation wrapper
│       └── AnimatedCounter.tsx       # Number counter with scroll trigger
│
├── data/
│   └── content.ts                    # Centralized content & data constants
│
├── types/
│   └── index.ts                      # Shared TypeScript interfaces
│
└── public/
    └── screenshots/                  # Project output screenshots
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.18
- **npm** ≥ 9

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd accredian-enterprise

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Production Build

```bash
npm run build
npm run start
```

---

## 🔌 API Reference

### `POST /api/leads`

Accepts a JSON body to capture enterprise leads (currently mocked).

**Request body:**

```json
{
  "name": "Jane Doe",
  "email": "jane@company.com",
  "company": "Acme Corp",
  "role": "VP Engineering",
  "message": "Interested in AI training for 200+ engineers"
}
```

**Response (201):**

```json
{
  "success": true,
  "message": "Lead captured successfully",
  "data": {
    "leadId": "LEAD-1721234567890-a1b2c3",
    "receivedAt": "2026-07-22T10:00:00.000Z"
  }
}
```

### `GET /api/leads`

Returns API health check and accepted field metadata.

---

## 📄 License

This project is for educational and portfolio purposes — a partial clone of [Accredian Enterprise](https://enterprise.accredian.com/).
