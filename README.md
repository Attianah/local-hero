# 🦸 Local Hero

**A hyperlocal skill-bartering platform where no money is exchanged—only time and talent.**

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Leaflet](https://img.shields.io/badge/Leaflet.js-1.9-green?logo=leaflet)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)

---

## 🌍 Overview

Local Hero solves the **"Cold Start" problem of trust** in community skill-sharing. How do you make someone trust a stranger to fix their phone? Through transparent trust scores, neighbor vouches, and a clean, approachable UI.

No money changes hands. You trade what you know for what you need.

## ✨ Features

### 🗺️ The Hero Map
- Full-screen interactive map powered by **Leaflet.js + OpenStreetMap**
- **Custom category markers** — wrench for Repair, book for Teaching, utensils for Cooking, palette for Arts, heart for Health
- Click any pin to see a hero's **Quick-View card**
- **Animated fly-to** when filtering by skill category

### 🛡️ Trust Score & Profile
- **Animated circular progress ring** representing each hero's Trust Score (0–100)
- **Vouch system** — see how many neighbors have vouched for this person
- Detailed profile with skills offered, skills wanted, bio, and completed barters

### 🏷️ Skill Filter Bar
- Horizontal scrolling **pill-shaped filters** — All Skills, Technical, Domestic, Arts, Education, Health
- Map automatically **pans and zooms** to cluster of matching heroes

### 🤝 Barter Request Flow
- Clean slide-over modal: "I need your [Laptop Repair] in exchange for my [Graphic Design]"
- Skill selection with visual feedback
- Animated success confirmation

## 🎨 Design System

| Token | Value | Purpose |
|-------|-------|---------|
| **Primary** | `#4F46E5` (Indigo Blue) | Trust & reliability |
| **Secondary** | `#E2725B` (Terracotta) | Grounded, human touch |
| **Background** | `#F9FAFB` (Soft Paper White) | Clean readability |
| **Typography** | Plus Jakarta Sans | Modern & accessible |

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| Mapping | Leaflet.js + OpenStreetMap |
| Styling | Tailwind CSS 4 + shadcn/ui |
| Animations | Framer Motion |
| Icons | Lucide React |
| State | React Hooks + Zustand-ready |

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with Jakarta Sans font
│   ├── page.tsx            # Main page (all UI orchestrated here)
│   └── globals.css         # Global styles + Leaflet customization
├── components/
│   ├── map/
│   │   └── MapComponent.tsx    # Leaflet map (client-side only)
│   ├── local/
│   │   ├── HeroCard.tsx        # Profile card (responsive side/bottom)
│   │   ├── TrustRing.tsx       # Animated trust score ring
│   │   ├── SkillFilterBar.tsx  # Category pill filter bar
│   │   └── BarterModal.tsx     # Barter request flow
│   └── ui/                     # shadcn/ui components
├── hooks/
│   └── use-mobile.ts           # Mobile breakpoint hook
└── lib/
    ├── mock-data.ts            # Hero data model + 12 mock profiles
    └── utils.ts                # Utility functions
```

## 🚀 Getting Started

### Prerequisites
- [Bun](https://bun.sh/) (or npm/yarn/pnpm)
- Node.js 18+

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/local-hero.git
cd local-hero

# Install dependencies
bun install

# Create environment file
cp .env.example .env

# Start development server
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL=file:./db/custom.db
```

## 🇬🇭 Cultural Authenticity

The mock data features Ghanaian-localized skills and neighborhoods:
- **Kente Weaving** (Arts)
- **Fufu Pounding** & **Banku Making** (Domestic)
- **Twi Tutoring** & **Ga Language** (Education)
- **Herbal Medicine** (Health)
- **Solar Panel Installation** (Technical)
- Neighborhoods: Osu, Labadi, Nungua, Cantonments, Teshie, and more across Accra

## 🎯 Key Engineering Challenges Solved

1. **SSR Hydration** — Leaflet requires browser APIs (`window`, `document`). Solved with `next/dynamic` and `ssr: false`.
2. **Responsive Map UX** — Desktop shows a side panel; mobile shows a bottom sheet. Same component, different layout.
3. **Animated Trust** — SVG stroke animation with Framer Motion for the trust score ring.
4. **Map-List Synchronization** — Clicking a filter pans the map AND filters the hero list.

## 📄 License

MIT License — feel free to use this as a portfolio project or starting point for your own community platform.

---

Built with ❤️ for communities everywhere.
