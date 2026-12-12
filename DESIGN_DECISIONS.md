# Competitor Research & Design Decisions (`DESIGN_DECISIONS.md`)

---

## 1. Competitor & Design System Research

### Technology Consultancies Studied
| Consultancy | Positioning Pattern | Strengths Observed | Gaps / What Not to Copy |
| :--- | :--- | :--- | :--- |
| **Thoughtworks** | Principled agile & AI-first engineering craftsmanship | Authoritative editorial voice, explicit delivery engineering discipline | Heavy multi-layered enterprise menus unsuitable for lean mid-market clarity |
| **EPAM Systems** | Large-scale core modernization & platform engineering | Clear industry × capability pairing | Overly dense corporate jargon; feels slow for nimble teams |
| **Globant** | Studio-led digital reinvention & high-impact visual brand | Bold visual energy and distinct capability studios | Flashy motion & dark neon trends can obscure practical engagement mechanics |
| **Endava** | Agile nearshore squads & domain accelerators | Close-collaboration framing, practical delivery focus | Generic stock photography weakens differentiation |
| **Netguru** | Design-forward product boutique for scale-ups | Crisp product UX, clear service scoping | Startup-heavy tone lacks Eshkon's NDA-first enterprise restraint |
| **Accenture** | Global C-suite transformation & scale | Structured executive insights and industry matrices | Massive bureaucratic footprint irrelevant to Eshkon's direct-access model |

### Modern Design Systems Studied
- **Linear:** Precision 1px hairline borders, restrained dark-ink surfaces, crisp monochrome contrast, fast `150–200ms` micro-interactions, keyboard-first craft.
- **Vercel:** Sharp editorial typography (`Manrope` / `Geist`-style tight tracking), structured technical grid lines, high-contrast light/dark section rhythm, zero visual clutter.
- **Stripe:** Modular progressive disclosure, interactive product/API previews directly in the marketing flow, clean color restraint (`#071725` ink + single signature violet accent).

---

## 2. Design Alternatives Considered

### Alternative A: Ultra-Minimal Monochrome Swiss Editorial (Vercel/Linear Pure B&W)
- **Pros:** Extremely clean, fast to build, timeless.
- **Cons:** Strips away Eshkon's recognizable brand equity—deep midnight ink (`#071725`), electric violet CTA (`#6536e8`), and teal/mint (`#00afac` / `#00e7b9`) identity.

### Alternative B: Dark-Mode Neon AI Agency (Globant / Generic AI Startup)
- **Pros:** Eye-catching gradients and glowing orbs.
- **Cons:** Violates B2B enterprise restraint, creates contrast/accessibility pitfalls, feels like an AI-generated template, and clashes with Eshkon's calm, engineering-first voice.

### Alternative C (Selected): **Precision Engineering Editorial — Authentic Eshkon System**
- **Rationale:** Combines Eshkon's verified brand palette (`#071725` Midnight Ink, `#0F273D` Navy, `#00AFAC` Teal, `#00E7B9` Mint, `#6536E8` Electric Violet, `#F4F8F8` Slate Mist) with **Linear/Stripe architectural discipline**:
  - Clean light-first reading surfaces (`#FFFFFF` / `#F4F8F8`) paired with a high-contrast Midnight Ink (`#071725`) hero and interactive engineering bands.
  - Sharp 1px hairlines (`#DCE6E8`), subtle architectural grid patterns, and `Manrope` display + `Inter` body + `JetBrains Mono` for technical metadata/brief IDs.
  - Zero glowing blobs, zero emoji UI badges, zero fabricated client logo walls.

---

## 3. Design Token Architecture

All tokens are centralized in `src/styles/tokens.css` and mapped into Tailwind CSS v4 `@theme` variables:

| Category | Token | Value | Usage |
| :--- | :--- | :--- | :--- |
| **Brand Ink** | `--color-ink` | `#071725` | Primary headings, dark hero surface, dark text |
| **Brand Navy** | `--color-navy` | `#102A43` | Secondary dark surface, elevated dark cards |
| **Primary Accent** | `--color-accent` | `#6536E8` | Primary CTAs, active step indicators, focus accents |
| **Accent Hover** | `--color-accent-hover` | `#5328CC` | Accessible hover/pressed CTA state (`> 6:1` contrast with white) |
| **Brand Teal** | `--color-teal` | `#007F7D` / `#00AFAC` | High-contrast teal (`#007F7D` on light for WCAG AA `≥ 4.5:1`), `#00E7B9` mint on `#071725` dark |
| **Neutral Surface** | `--color-surface` | `#F4F8F8` | Alternating bands, muted panels |
| **Hairline Border** | `--color-border` | `#DCE6E8` | 1px crisp structural dividers |
| **Muted Text** | `--color-muted` | `#4A5965` | Body secondary copy (`≥ 7:1` contrast on white, upgraded from `#5E6C76`) |
| **Display Font** | `--font-display` | `Manrope` (`next/font/google`) | Tight tracking (`-0.03em`) headings |
| **Body Font** | `--font-sans` | `Inter` (`next/font/google`) | Readable 16px (`1.6` line-height) body copy |
| **Mono Font** | `--font-mono` | `JetBrains Mono` | Brief IDs, SLA tags, status badges, code-like metadata |
| **Motion** | `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | `180ms–300ms` transitions; fully disabled under `prefers-reduced-motion` |

---

## 4. Mapping Audit Issues to Design Solutions

| Audit Issue | Design Decision |
| :--- | :--- |
| `AUD-01` Invisible H1 | Solid high-contrast `#FFFFFF` & `#00E7B9` typography on `#071725`; zero `background-clip: text` transparency hacks; immediate SSR paint. |
| `AUD-02` 573 KB CSS | Modular Tailwind CSS v4 utility compilation + semantic design tokens (~15–25 KB gzipped total). |
| `AUD-03` Decision Paralysis | Interactive **AI Solution Advisor** + 6-service Side-by-Side Comparison Matrix right on `/` and `/services`. |
| `AUD-04` High-Friction Form | 3-step progressive Enquiry Wizard with brief pre-fill, clear NDA notice, and explicit SLA confirmation. |
| `AUD-05` Banner Overlap | Clean privacy disclosure inline with consent; zero floating bottom-right overlay blocking inputs. |
| `AUD-06` & `AUD-07` A11y | Strict `<header>` / `<main>` / `<footer>` top-level landmarks, working skip link, natural H1 spacing, and upgraded muted text contrast (`#4A5965`). |
| `AUD-09` 9,353px Scroll Bloat | Tighter modular layout (~5,000px) with tabbed/interactive capability sections and FAQ accordion. |

