# AdminPro — Admin Dashboard UI

A modern, responsive admin dashboard built with React, Tailwind CSS, and shadcn/ui. Features an Aceternity-style animated aurora hero section, live stats, revenue charts, and an activity table.

---

## Preview

| Section | Description |
|---|---|
| Hero | Animated aurora background with live indicator |
| Stats | 4 KPI cards (Revenue, Customers, Orders, Conversion) |
| Charts | Line chart (revenue) + Bar chart (orders) |
| Table | Recent activity with status badges |

---

## Tech Stack

| Library | Purpose |
|---|---|
| React 18 | UI framework |
| Vite | Build tool & dev server |
| Tailwind CSS v3 | Utility-first styling |
| shadcn/ui | Component design system (Card, Button, Badge, Table) |
| Recharts | Revenue and orders charts |
| Lucide React | Icon library |
| Aceternity UI pattern | Animated aurora hero section |

---

## Project Structure

```
src/
├── components/
│   ├── ui/                  # shadcn/ui auto-generated components
│   ├── Sidebar.jsx          # Navigation sidebar with active state
│   ├── HeroSection.jsx      # Aceternity aurora animated hero
│   ├── StatCard.jsx         # Reusable KPI stat card
│   ├── RevenueChart.jsx     # Line + Bar charts using Recharts
│   └── ActivityTable.jsx    # Recent transactions table
├── lib/
│   └── utils.js             # shadcn utility (cn function)
├── App.jsx                  # Root layout
├── main.jsx                 # Entry point
└── index.css                # Tailwind + CSS variables
```

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/admin-dashboard.git

# Navigate into the project
cd admin-dashboard

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Key Concepts Practiced

### Aceternity UI — Aurora Hero
The animated glowing background uses absolutely-positioned divs with `filter: blur()` and CSS `@keyframes` animations. Three colored blobs drift and breathe in a continuous loop, creating a depth effect without any external animation library.

### shadcn/ui Design Pattern
Components follow the shadcn pattern: semantic HTML wrapped in Tailwind utility classes with consistent design tokens (border color, border radius, padding, font sizes). The `cn()` utility merges class names cleanly.

### React Composition
`StatCard` is a single reusable component rendered 4 times with different props. `Sidebar` uses `useState` to track the active navigation item. All components are isolated and independently maintainable.

### Tailwind Theme Consistency
All cards share the same background (`#111827`), border (`border-white/[0.07]`), and border radius (`rounded-xl`). This consistency is the foundation of a design system.

---



---


