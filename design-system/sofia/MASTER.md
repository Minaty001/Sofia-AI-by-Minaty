# Sofia Design System — MASTER

WhatsApp Web (desktop) + WhatsApp Android (mobile) visual language, engineered for offline-first WebView and desktop browsers with verified WCAG AA+ contrast in both light and dark themes.

---

## 1. Visual Direction & Architecture

- **Desktop (`>= 1024px`)**: WhatsApp Web split-pane layout — persistent left sidebar (`.wa-sidebar`) with chat/persona threads and controls, right conversation canvas (`.wa-wallpaper`) framed over a subtle top band (`127px`, `#00A884` light / `#111B21` dark) inside `.wa-shell`.
- **Mobile (`< 1024px`)**: WhatsApp Android single-pane layout — full-viewport conversation canvas (`100dvh` with `100vh` fallback for older WebView), safe-area-aware `.wa-header` and `.wa-composer`, slide-over drawer for sidebar/personas/tools.
- **Zero External Assets**: System sans typography and inline URL-encoded SVG doodle wallpaper (`220×220` tile, 1.4 KB) so first paint works 100% offline.
- **Icons**: Vector SVGs only (consistent stroke width, `aria-hidden="true"` on decorative icons, descriptive `aria-label` on icon-only controls). No emoji as structural icons.

---

## 2. Color Tokens (CSS Variables & Tailwind Aliases)

### Light Theme (`:root`, WhatsApp Classic)

| Token | Value | Tailwind Alias | Role |
|---|---|---|---|
| `--color-bg-base` | `#EFEAE2` | `wa-light-canvas` | Chat wallpaper canvas |
| `--color-bg-panel` | `#F0F2F5` | `wa-light-panel` | Header, composer, toolbar chrome |
| `--color-bg-elevated` | `#FFFFFF` | `cream-100` | Sidebar, cards, modals |
| `--color-bg-subtle` | `#F0F2F5` | `cream-200` | Input wells, subtle fills |
| `--color-bg-hover` | `#E9EDEF` | — | Row hover / active thread state |
| `--color-bubble-in` | `#FFFFFF` | — | Incoming (companion) bubble |
| `--color-bubble-out` | `#D9FDD3` | `wa-out-bubble` | Outgoing (user) bubble |
| `--color-accent` | `#008069` | `wa-teal` | Primary actions, active accents, send/mic button |
| `--color-accent-hover` | `#017561` | `wa-teal-hover` | Primary hover/pressed state |
| `--color-on-accent` | `#FFFFFF` | — | Text/icons on `#008069` / `#017561` |
| `--color-ring` | `#008069` | `wa-teal` | Keyboard `:focus-visible` ring |
| `--color-text-primary` | `#111B21` | `wa-ink-light` | Primary body text & bubble ink |
| `--color-text-secondary` | `#3B4A54` | `wa-ink-secondary-light` | Subtitles, date pill, secondary labels |
| `--color-text-muted` | `#54656F` | `wa-ink-muted-light` | Timestamps, hints, placeholders |
| `--color-read-tick` | `#53BDEB` | `wa-read-tick` | Double-check read indicator (always paired with accessible text/label) |
| `--color-border` | `rgba(17, 27, 33, 0.10)` | — | Hairline dividers |
| `--color-border-strong` | `rgba(17, 27, 33, 0.20)` | — | Modals, floating dock border |

### Dark Theme (`.dark`, WhatsApp Night Slate)

| Token | Value | Tailwind Alias | Role |
|---|---|---|---|
| `--color-bg-base` | `#0B141A` | `wa-dark-canvas` | Chat wallpaper canvas |
| `--color-bg-panel` | `#202C33` | `wa-dark-panel` | Header, composer, incoming bubble |
| `--color-bg-elevated` | `#111B21` | `wa-dark-sidebar` | Sidebar, cards, modals |
| `--color-bg-subtle` | `#202C33` | `plum-800` | Input wells, subtle fills |
| `--color-bg-hover` | `#2A3942` | `wa-dark-hover` | Row hover / active thread state |
| `--color-bubble-in` | `#202C33` | `wa-dark-panel` | Incoming (companion) bubble |
| `--color-bubble-out` | `#005C4B` | `wa-dark-out-bubble` | Outgoing (user) bubble |
| `--color-bubble-meta` | `#98A8B2` | `wa-ink-muted-dark` | Incoming metadata / timestamp |
| `--color-bubble-out-meta` | `#C0DCD5` | — | Outgoing `#005C4B` metadata / timestamp |
| `--color-accent` | `#00A884` | `wa-emerald` | Dark-mode accent, focus ring, icons on dark surfaces |
| `--color-accent-hover` | `#06CF9C` | `wa-emerald-hover` | Dark-mode accent hover |
| `--color-on-accent` | `#0B141A` | `wa-dark-canvas` | Text/icons placed directly on `#00A884` |
| `--color-ring` | `#00A884` | `wa-emerald` | Keyboard `:focus-visible` ring |
| `--color-text-primary` | `#E9EDEF` | `wa-ink-dark` | Primary body text & bubble ink |
| `--color-text-secondary` | `#D1D7DB` | `wa-ink-secondary-dark` | Subtitles, date pill, secondary labels |
| `--color-text-muted` | `#98A8B2` | `wa-ink-muted-dark` | Muted labels (bumped from `#8696A0` for stronger AA+ margin) |
| `--color-date-pill-bg` | `#182229` | — | Centered date separator pill |
| `--color-read-tick` | `#53BDEB` | `wa-read-tick` | Double-check read indicator |

> **Legacy Alias Harmony (`cream`, `pastelPink`, `plum`)**: Existing modals and call screens continue working without visual clashes. `plum.500` maps to `#008069` (and `plum.600` to `#017561`) so legacy `dark:bg-plum-500 text-white` buttons maintain `>= 4.89:1` contrast; `plum.400` maps to `#00A884` for progress bars, typing dots, and non-text highlights.

---

## 3. Verified Contrast Pairs (WCAG 2.2 AA+)

### Light Mode

| Foreground | Background | Ratio | Pass |
|---|---|---|---|
| `#111B21` (primary) | `#FFFFFF` (bubble in) | **17.46:1** | AAA |
| `#111B21` (primary) | `#D9FDD3` (bubble out) | **15.75:1** | AAA |
| `#111B21` (primary) | `#F0F2F5` (panel) | **15.57:1** | AAA |
| `#111B21` (primary) | `#EFEAE2` (canvas) | **14.58:1** | AAA |
| `#3B4A54` (secondary) | `#FFFFFF` | **9.16:1** | AAA |
| `#3B4A54` (secondary) | `#D9FDD3` | **8.26:1** | AAA |
| `#3B4A54` (secondary) | `#F0F2F5` | **8.16:1** | AAA |
| `#3B4A54` (secondary) | `#EFEAE2` | **7.65:1** | AAA |
| `#54656F` (muted) | `#FFFFFF` | **6.06:1** | AA+ |
| `#54656F` (muted) | `#D9FDD3` | **5.46:1** | AA+ |
| `#54656F` (muted) | `#F0F2F5` | **5.40:1** | AA+ |
| `#54656F` (muted) | `#EFEAE2` | **5.06:1** | AA+ |
| `#FFFFFF` (on accent) | `#008069` (teal) | **4.89:1** | AA |
| `#FFFFFF` (on accent hover) | `#017561` | **5.65:1** | AA+ |
| `#008069` (accent link/icon) | `#FFFFFF` | **4.89:1** | AA |
| `#015C4B` (`pastelPink-700`) | `#E7F8F3` (`pastelPink-50`) | **7.26:1** | AAA |
| `#53BDEB` (read tick) | `#D9FDD3` | *1.92:1* | Brand tick; MUST pair with `aria-label="Read"` / text alternative |

### Dark Mode

| Foreground | Background | Ratio | Pass |
|---|---|---|---|
| `#E9EDEF` (primary) | `#0B141A` (canvas) | **15.79:1** | AAA |
| `#E9EDEF` (primary) | `#111B21` (sidebar) | **14.82:1** | AAA |
| `#E9EDEF` (primary) | `#202C33` (panel / bubble in) | **12.13:1** | AAA |
| `#E9EDEF` (primary) | `#005C4B` (bubble out) | **6.77:1** | AA+ |
| `#D1D7DB` (secondary) | `#0B141A` | **12.80:1** | AAA |
| `#D1D7DB` (secondary) | `#111B21` | **12.02:1** | AAA |
| `#D1D7DB` (secondary) | `#202C33` | **9.84:1** | AAA |
| `#D1D7DB` (date pill) | `#182229` | **11.12:1** | AAA |
| `#98A8B2` (muted) | `#0B141A` | **7.60:1** | AAA |
| `#98A8B2` (muted) | `#111B21` | **7.13:1** | AAA |
| `#98A8B2` (muted) | `#202C33` | **5.84:1** | AA+ |
| `#98A8B2` (muted) | `#2A3942` (hover) | **4.87:1** | AA |
| `#C0DCD5` (out-bubble meta) | `#005C4B` (bubble out) | **5.49:1** | AA+ |
| `#0B141A` (on accent) | `#00A884` (emerald) | **6.14:1** | AA+ |
| `#FFFFFF` (legacy `plum-500`) | `#008069` | **4.89:1** | AA |
| `#FFFFFF` (legacy `plum-600`) | `#017561` | **5.65:1** | AA+ |
| `#00A884` (accent) | `#111B21` | **5.77:1** | AA+ |
| `#00A884` (accent) | `#202C33` | **4.72:1** | AA |
| `#06CF9C` (hover) | `#202C33` | **7.09:1** | AAA |
| `#C7E8DC` (call pill text) | `#0B141A` | **14.17:1** | AAA |
| `#53BDEB` (read tick) | `#005C4B` | *3.74:1* | UI graphic (`>= 3:1`) + `aria-label="Read"` |

> Never put `#FFFFFF` text on `#00A884` (`3.03:1`). Use `#0B141A` (`--color-on-accent`) on `#00A884`, or `#008069` with `#FFFFFF` (`4.89:1`). Never put `#98A8B2` or `#8696A0` inside `#005C4B`; use `.wa-bubble-meta` (`--color-bubble-out-meta: #C0DCD5`).

---

## 4. Breakpoints & Layout Shell

| Breakpoint | Mode | Behavior |
|---|---|---|
| `< 1024px` (`sm` / `md`) | **WhatsApp Android Single-Pane** | Full-bleed `100dvh` chat view; top bar menu button opens slide-over sidebar drawer; zero horizontal overflow; safe-area insets applied to `.wa-header` and `.wa-composer`. |
| `>= 1024px` (`lg` / `xl`) | **WhatsApp Web Split-Pane** | Persistent left `.wa-sidebar` (`border-right` hairline) beside right `.wa-wallpaper` conversation pane; subtle `127px` desktop top strip rendered via `.wa-shell::before` behind `z-10` content. |
| Tested widths | `375px`, `768px`, `1024px`, `1440px` | Fluid widths, `min-w-0` flex children, no fixed pixel overflow, portrait & landscape safe. |

### Spacing Rhythm (4/8dp)

- `--space-1`: `4px`
- `--space-2`: `8px` (minimum gap between adjacent touch targets)
- `--space-3`: `12px`
- `--space-4`: `16px`
- `--space-5`: `20px`
- `--space-6`: `24px`

---

## 5. Typography Scale

Font stack (100% offline, matches native WhatsApp Web/Android feel):
`'Segoe UI', 'Helvetica Neue', system-ui, -apple-system, Roboto, 'Noto Sans', sans-serif`

| Role | Size | Weight | Line Height | Notes |
|---|---|---|---|---|
| App / Companion title | `16px` (`1rem`) | `600` | `1.25` | Single-line truncate with live Delhi IST status below |
| Modal / Section heading | `18px–20px` | `600–700` | `1.25` | `.font-heading` |
| Composer input | `16px` mobile / `15px` desktop | `400` | `1.4` | `>= 16px` on mobile prevents iOS/WebView auto-zoom |
| Chat bubble body | `14.5px–15px` | `400` | `1.42` | Readable measure (`max-w-[85%]` mobile, `65%–72%` desktop) |
| List row / button label | `13px–14px` | `500–600` | `1.3` | Clean hierarchy |
| Metadata / Timestamp / Date pill | `11.5px–12px` | `400–500` | `1.25` | Inline bottom-right in bubbles via `.wa-bubble-meta` |

---

## 6. Touch Targets, Focus & Accessibility

- **Touch Targets**:
  - `.touch-target`: `min-width: 44px; min-height: 44px; touch-action: manipulation;` (WCAG / iOS HIG baseline for header icons, drawer buttons, dock actions).
  - `.touch-target-lg`: `min-width: 48px; min-height: 48px; touch-action: manipulation;` (Android 48dp target for primary composer Send/Mic circle).
- **Focus Visible (WCAG 2.2)**:
  - All interactive elements (`button`, `input`, `textarea`, `select`, `a`, `[role="button"]`, `[tabindex]`) show `outline: 2px solid var(--color-ring); outline-offset: 2px;`.
- **Non-Color Indicators**:
  - Online/sleepy/sleeping status pairs colored dot with live text status (`Delhi routine`).
  - Read ticks pair `#53BDEB` SVG with `aria-label="Read"` (and outgoing/incoming position + tail shape).
- **Press Feedback**:
  - `.btn-press`: `100ms` scale (`0.96`) + `150ms` color/opacity transition, zero layout shift.
- **Scrollbars**:
  - Subtle `6px` WebKit + Firefox `scrollbar-width: thin` using `--color-scrollbar`.

---

## 7. Core CSS Primitives (`style.css`)

- **Shell**: `.wa-shell`, `.wa-header`, `.wa-sidebar`, `.wa-composer`, `.wa-wallpaper`, `.app-shell-height`, `.modal-max-h`, `.lightbox-max-h`.
- **Bubbles**: `.wa-bubble-in`, `.wa-bubble-out` (asymmetric top-corner tail via `::before` `clip-path`, zero layout shift; add `.wa-bubble-no-tail` on consecutive follow-up bubbles), `.wa-bubble-meta`, `.wa-date-pill`, `.wa-read-tick`.
- **Legacy Surface Compatibility**: `.glass-panel`, `.surface-card`, `.surface-modal`, `.bubble-ai`, `.bubble-user`, `.ambient-canvas`.
- **Feedback**: `.typing-dot`, `.typing-cursor`, `.waveform-bar-active`, `.ring-pulse`, `.animate-fade-in`, `.animate-modal-in`.

---

## 8. Floating Mascot Motion Rules

All mascot movement uses GPU-composited properties (`transform: translate3d(...)`, `scale`, `rotate`, `opacity`) — never `top`/`left`/`width`/`height` animations during ticks.

| Class | Behavior | Duration & Easing |
|---|---|---|
| `.mascot-sleep-bob` | Slow vertical breathe (`0` → `4px` via `translate3d`) | `3.6s ease-in-out infinite` |
| `.mascot-zzz` | Floating staggered `Z` drift/fade (`animation-delay: 0s / 0.9s / 1.8s`, `pointer-events: none`) | `2.8s ease-out infinite` |
| `.mascot-dock` | Collapsible glass pill action dock (`backdrop-filter: blur(12px)`, `translate3d` + `opacity`) | `180ms cubic-bezier(0.2, 0.8, 0.2, 1)` |
| `.mascot-dock-hidden` | Smooth collapsed hidden state (`opacity: 0; translate3d(0, 6px, 0) scale(0.95); pointer-events: none`) | `180ms` |

- **Viewport Safety**: Keep floating stage clamped below `.wa-header` (`>= 68px`) and above `.wa-composer` (`<= innerHeight - 84px`).
- **Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**: Disables `.mascot-sleep-bob`, `.mascot-zzz`, `.ring-pulse`, `.typing-dot`, `.waveform-bar-active`, `.animate-fade-in`, `.animate-modal-in`, `.animate-spin`, `.typing-cursor`, and all `.chibi-*` / `.puppet-*` keyframe animations; collapses transitions to `0.01ms` and disables smooth scrolling. Static `.mascot-zzz` remains subtly visible at `opacity: 0.7` so sleep state stays readable without motion.
