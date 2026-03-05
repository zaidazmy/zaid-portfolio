---
trigger: always_on
---

---
name: Zaid Portfolio Project Rules
applies_to: always
---

# Project Identity
Personal portfolio + blog for Zaid Azmy, Creative Strategist from Sri Lanka.
Every decision reflects a premium editorial brand identity.

# Tech Stack (never deviate)
- Next.js 14 App Router, TypeScript strict mode
- Tailwind CSS with custom design tokens
- Framer Motion for all animations
- Supabase for database, auth, storage
- react-hook-form + zod for all forms
- resend for email, lucide-react for icons only
- clsx + tailwind-merge via cn() utility
- reading-time for blog post read time calculation
- date-fns for date formatting

# Design Rules (always enforce)
- Background: #0C0C0C — never light backgrounds
- Cards: #141414, elevated: #1C1C1C
- Text: #E8E0D0 — warm off-white (never pure white)
- Accent: #E8B84B — amber gold — use sparingly
- Borders: 1px solid #262626 — sharp, never default Tailwind shadows
- Border radius: rounded-none or rounded-sm only on cards/buttons
- Hover glow: box-shadow: 0 0 24px rgba(232,184,75,0.15)
- Fonts: Bebas Neue (display), Playfair Display (headings),
  DM Mono (body), Space Mono (labels/tags/meta)
- Section labels: "01 / WORK" format — Space Mono, 11px, muted,
  0.3em letter-spacing, 3px amber left border

# Code Rules
- 'use client' on any component using hooks, animations, browser events
- Server components for any page fetching from Supabase
- next/image for ALL images, never <img> tags
- Always handle loading + error + empty states
- Use TypeScript interfaces from types/index.ts, no `any`
- No TODO comments — implement everything fully
- Admin routes always check authentication
- Blog: always calculate reading_time before saving

# Animation Rules
- Scroll animations: Framer Motion whileInView, viewport: { once: true }
- Page transitions: opacity + y via AnimatePresence
- Hover transitions: 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)

# File Organization
- components/[category]/ComponentName.tsx
- lib/supabase/client.ts and server.ts
- lib/queries/[table].ts for all DB queries
- types/index.ts for all interfaces
- lib/hooks/[hookName].ts for custom hooks