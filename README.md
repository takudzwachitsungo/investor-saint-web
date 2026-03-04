# InvestorSaint Web

The official website for **InvestorSaint** — a Pan-African financial advisory and investment firm empowering individuals and enterprises to create wealth across Zimbabwe, Zambia, and South Africa.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-FF0050?logo=framer&logoColor=white)

---

## ✨ Features

- **Hero Section** — Cinematic video background with animated headline and CTAs
- **Who We Serve** — Interactive tabbed section (Individuals, SMEs, Corporates) with smooth transitions
- **About Us** — Company overview with mission and vision highlights
- **Products & Services** — Detailed investment and digital solutions offerings
- **Capabilities Map** — Interactive mind-map visualization with concentric orbits, animated service nodes, and horizontal axis layout
- **Philosophy** — 3D tilt-on-hover pillar cards with gradient accents and scroll-triggered animations
- **Value Proposition** — Animated counters, key differentiators, and branded CTA card
- **Client Logos** — Infinite scrolling marquee of trusted partner brands
- **Testimonials** — Split-layout carousel with client quotes and star ratings
- **Team** — Leadership profiles with role descriptions
- **CTA Section** — Full-width call-to-action with contact prompt
- **Footer** — Comprehensive site map with social links

## 🎨 Design Highlights

- Premium, modern aesthetic with glassmorphism and micro-animations
- Smooth scroll-reveal animations powered by Framer Motion
- Responsive across all screen sizes
- Custom color palette with InvestorSaint brand blue (`#1877BA`)
- Clean typography using Inter font family

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| **React 18** | UI framework |
| **TypeScript** | Type safety |
| **Vite** | Build tool & dev server |
| **Tailwind CSS** | Utility-first styling |
| **Framer Motion** | Animations & transitions |
| **Lucide React** | Icon system |

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/takudzwachitsungo/investor-saint-web.git
cd investor-saint-web

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.tsx           # Fixed navigation with dropdown
│   ├── Hero.tsx             # Video hero with animated text
│   ├── WhoWeServe.tsx       # Tabbed client personas
│   ├── AboutUs.tsx          # Company overview
│   ├── Products.tsx         # Services & products grid
│   ├── ServicesOrbit.tsx    # Interactive capabilities map
│   ├── Philosophy.tsx       # Methodology pillar cards
│   ├── ValueProposition.tsx # Stats & differentiators
│   ├── Clients.tsx          # Logo marquee
│   ├── Testimonials.tsx     # Client testimonial carousel
│   ├── Team.tsx             # Leadership team
│   ├── CTASection.tsx       # Call to action
│   └── Footer.tsx           # Site footer
├── App.tsx                  # Main app layout
├── index.tsx                # Entry point
└── index.css                # Global styles & design tokens
```

## 📄 License

© 2025 InvestorSaint. All rights reserved.
