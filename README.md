# LayerCrow Frontend

Frontend architecture for the **LayerCrow** e-commerce website built with **Next.js (App Router) + React (JavaScript) + Tailwind CSS**.

## Tech Stack & Core Libraries

- **Framework:** [Next.js](https://nextjs.org/) (App Router, Turbopack)
- **Library:** React 19 (JavaScript / JSX)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components:** [shadcn/ui](https://ui.shadcn.com/) (`base-nova` preset, JavaScript/JSX support)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Animations & Visual Effects:** [React Bits](https://reactbits.dev/) with `motion` / `framer-motion` & `gsap`
- **Typography:** Custom local brand font (`Sora`) configured via `next/font/local`

---

## Getting Started

### Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application.

### Production Build
```bash
npm run build
npm run start
```

---

## Adding Components

### 1. shadcn/ui Components
Add reusable UI primitives directly via the shadcn CLI:
```bash
npx shadcn@latest add <component-name>
# Examples:
npx shadcn@latest add dialog
npx shadcn@latest add dropdown-menu
npx shadcn@latest add input
npx shadcn@latest add card
```

### 2. React Bits Animation Components
React Bits registry is configured in `components.json`. Install JavaScript + Tailwind variants with:
```bash
npx shadcn@latest add @react-bits/<ComponentName>-JS-TW
# Examples:
npx shadcn@latest add @react-bits/SplitText-JS-TW
npx shadcn@latest add @react-bits/BlurText-JS-TW
npx shadcn@latest add @react-bits/DecryptedText-JS-TW
npx shadcn@latest add @react-bits/Particles-JS-TW
```

---

## Project Structure

```
├── app/                  # Next.js App Router (pages, layouts, globals.css)
├── assets/               # Brand assets (fonts, original logo files)
├── components/           # Component architecture
│   ├── ui/               # shadcn/ui components (e.g. button.jsx)
│   ├── animations/       # React Bits animation components & effects
│   ├── common/           # Shared cross-cutting components (navbar, footer, modals)
│   ├── layout/           # Structural layout wrappers (container, section, grid)
│   └── modules/          # E-commerce domain modules (cart, product, checkout, etc.)
├── hooks/                # Custom reusable React hooks
├── lib/                  # Utility functions (cn helper, formatters, API clients)
├── public/               # Public static assets (favicons, logos)
├── types/                # JSDoc type definitions & data contracts
├── components.json       # shadcn/ui and React Bits configuration
├── jsconfig.json         # Module path aliases (@/*)
├── next.config.mjs       # Next.js configuration
└── package.json          # Dependencies and scripts
```
