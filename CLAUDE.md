# ryan-portfolio — personal portfolio of Ryan Nguitui

## What it is
Personal portfolio for **Ryan Nguitui** (GitHub: NguituiRyan) — software
developer & project lead, co-founder of AngaWatch, engineering student at
Strathmore University, Nairobi. Built on the adrianhajdin/award-winning-website
(Zentry) template with its git history kept; all gaming copy and media replaced.

## Verified facts (from founders' LinkedIn, researched 2026-07-12 — keep copy consistent)
- Kenya AI Challenge 2026: 2nd in BOTH Mercy Corps AgriFin and Neo4j tracks
  (600+ applicants, 100 selected). ⚠️ NEVER print a cash amount for this event.
- Africa Youth Skilling Conference Climate Hackathon 2026: 1st place,
  KSh 70,000, 200+ teams.
- Energy Mentors "Power the Community" 2026: Distinguished Design Award +
  $4,200; 231 teams / 16 countries; Kenya's sole finalist (Ryan + Gitahi).
- Red Bull Basement Kenya (Apr 2026): top 15 of 3,000+ (flood early-warning era).
- IEEE IES East Africa Industrial Innovation Summit 2026: shortlisted.
- Team spellings: Ryan Nguitui, Gitahi Githinji (hardware), Neema Muru (IoT).
- AngaWatch eras (label wins by era, never hide pivots): flood early-warning →
  water/solar community design → AI smart greenhouse (current).
- ⚠️ An unrelated Nakuru air-quality "AngaWatch" exists — never borrow its facts.
- Contacts: nguitui.kamau@gmail.com, github.com/NguituiRyan,
  linkedin.com/company/angawatch (no personal LinkedIn URL on file).

## Stack
Vite 5 + React 18 (JSX) + Tailwind 3 + GSAP ScrollTrigger. All imagery is
licensed Pexels/Unsplash photos in `public/img/photos/` (sources in
docs/PHOTO-CREDITS.md) — no videos, no hotlinks, no SVG art scenes.
Fonts (incl. "zentry" display font) and audio loop are from the original
template; `font-zentry` CSS references are intentional, not residue.

## Commands
- `npm run dev` — dev server
- `npm run build` — production build (must pass before done/deploy)

## Structure notes
- Sections & anchors: Hero → About `#about` → Features `#projects` (bento
  project cards) → Story `#story` (journey + recognition list) → Contact
  `#contact` → Footer. Navbar "Journey" maps to `#story`.
- Hero cycles 4 photos via the template's click-to-expand GSAP mechanic —
  elements keep video-era IDs (`#video-frame`, `#current-video`,
  `#next-video`); the GSAP blocks target those IDs, don't rename them.
- Contact's AnimatedTitle passes a dead `className` prop (template bug kept
  as-is; renaming to `containerClass` would shrink the desktop heading since
  `!md:text-[6.2rem]` is invalid Tailwind).

## Done criteria
Build passes; no horizontal page scroll at 375px; if deployed, live URL
verified before reporting success.
