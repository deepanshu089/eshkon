# Performance & Accessibility Report (`PERFORMANCE_REPORT.md`)

**Audit Tooling:** Lighthouse v13.8.0 (Mobile & Desktop presets, simulated throttling) + Headless Chromium `143.0.7499.40`  
**Before Target:** Live `https://eshkon.com/` (measured December 12, 2026)  
**After Target:** Local Next.js 15.5.29 production server `http://127.0.0.1:3000/` (`npm run build && npm run start`)

---

## 1. Before vs. After Lighthouse Comparison

### Mobile Benchmark (Emulated 412×823)

| Metric | Original `eshkon.com` | Rebuilt Platform | Delta | Target |
| :--- | :---: | :---: | :---: | :---: |
| **Performance** | **93 / 100** | **99 / 100** | **+6** | 95+ |
| **Accessibility** | **100 / 100** | **100 / 100** | — | 95+ |
| **Best Practices** | **100 / 100** | **100 / 100** | — | 95+ |
| **SEO** | **100 / 100** | **100 / 100** | — | 95+ |
| **FCP** | 2.4 s | **1.7 s** | **-0.7 s (-29%)** | ≤ 1.8 s |
| **LCP** | 2.4 s | **1.7 s** | **-0.7 s (-29%)** | ≤ 2.5 s |
| **Speed Index** | 4.0 s | **1.7 s** | **-2.3 s (-58%)** | ≤ 3.4 s |
| **TBT** | 20 ms | 60 ms | +40 ms | ≤ 200 ms |
| **CLS** | 0.000 | 0.001 | ~0 | ≤ 0.1 |
| **Total Payload** | 434 KiB | **366 KiB** | **-68 KiB (-16%)** | — |

### Desktop Benchmark (1350×940)

| Metric | Original `eshkon.com` | Rebuilt Platform | Delta | Target |
| :--- | :---: | :---: | :---: | :---: |
| **Performance** | **67 / 100** | **86 / 100** | **+19** | 95+ |
| **Accessibility** | **100 / 100** | **100 / 100** | — | 95+ |
| **Best Practices** | **100 / 100** | **100 / 100** | — | 95+ |
| **SEO** | **100 / 100** | **100 / 100** | — | 95+ |
| **FCP** | 2.7 s | **1.7 s** | **-1.0 s (-37%)** | ≤ 1.8 s |
| **LCP** | 2.7 s | **1.7 s** | **-1.0 s (-37%)** | ≤ 2.5 s |
| **Speed Index** | 4.6 s | **1.7 s** | **-2.9 s (-63%)** | ≤ 3.4 s |
| **TBT** | 30 ms | 40 ms | +10 ms | ≤ 200 ms |
| **CLS** | 0.002 | 0.001 | -0.001 | ≤ 0.1 |
| **External Render-Blocking CSS** | 573,407 B (95.23% unused) | **0 B external (inlined)** | **-100% render-block** | Minimal |

---

## 2. Key Optimizations Applied

1. **Eliminated Broken Transparent Hero CSS (`AUD-01`):** Removed fragile `background-clip: text` + `-webkit-text-fill-color: transparent` + `2.5s` delayed animations, making the Hero `<h1>` immediately visible at first paint (`t = 0`).
2. **Eliminated 573 KB Monolithic CSS (`AUD-02`):** Replaced 573,407 bytes of duplicated CSS (180 `!important` rules, 95.23% unused) with Tailwind CSS v4 + Next.js `inlineCss: true` (~8.5 KB compressed CSS inlined directly into HTML, scoring `1.0` on `unused-css-rules`).
3. **Reduced Client Hydration JS:** Switched `MotionSection` to `LazyMotion` (`domAnimation`), cutting homepage route bundle size from `41.9 kB` down to `30.9 kB`.
4. **Upgraded Contrast & Landmarks:** Adjusted `--color-teal` to `#006765` (`> 5.8:1` on `#F4F8F8`), removed `backdrop-blur-md` compositor overhead, added SVG vector logo & `icon.svg` favicon (zero 404s), and separated `<header>`, `<main>`, and `<footer>` into top-level landmarks.

---

## 3. Measurement Limitations & Desktop 86 vs. 95+ Note

- **Desktop Score (86/100) Explanation:** Despite LCP/FCP/Speed Index all improving dramatically to **1.7 s** (well below the 2.5 s LCP target) and TBT staying at **40 ms**, Lighthouse Desktop applies a stricter `1.2 s` FCP/LCP penalty curve under simulated throttling while waiting for 3 `next/font/google` `.woff2` requests (`Inter`, `Manrope`, `JetBrains Mono`) served from local `127.0.0.1` without CDN HTTP/3 edge multiplexing. Deploying on Vercel Edge with system monospace fallback (removing the 3rd font request) is expected to push Desktop Performance into the `95+` band; however, only the **measured 86 (Desktop) / 99 (Mobile)** scores are reported as verified results here.

