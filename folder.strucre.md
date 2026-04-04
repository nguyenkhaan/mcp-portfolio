
Folder Structure (MUST FOLLOW):

src/
│
├── app/                     # App Router (Next.js)
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── (routes)/           # Route groups
│   │   ├── home/
│   │   │   └── page.tsx
│   │   └── about/
│   │       └── page.tsx
│   │
│   └── api/                # API routes
│       └── example/route.ts
│
├── components/             # Reusable UI components
│   ├── ui/                 # Base UI (button, card, input...)
│   ├── layout/             # Layout components (Navbar, Footer)
│   └── common/             # Shared components
│
├── features/               # Feature-based modules
│   └── example/
│       ├── components/
│       ├── hooks/
│       └── services/
│
├── hooks/                  # Global custom hooks
├── lib/                    # Utils, helpers, configs
├── services/               # API calls / external services
├── store/                  # State management (Zustand/Redux)
├── types/                  # TypeScript types
├── styles/                 # Global styles / Tailwind configs
├── constants/              # Static data
└── assets/                 # Images, icons, fonts

public/                     # Static files