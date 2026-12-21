# DESIGN.md: lourenco00.github.io

**Direction: editorial.** The site should read like a well-set magazine profile or a carefully
typeset CV: warm paper, serif type, one ink colour, one accent, hairline rules, and generous white
space. The content (the work) carries the page; decoration doesn't. It is left-aligned on an
asymmetric two-column grid, with no cards, no gradients, no glass, no icon set and no scroll
animations.

Why: security work is about trust and judgement. A calm, typographic page signals both better
than a "hacker" theme, and it stands apart from the dark/neon template look most security
portfolios share.

Not based on UXKIN references (the server wasn't reachable); the decisions follow the owner's
choice of an editorial direction.

## Colour

Every colour has one job. The values live as CSS variables in `styles.css` (`:root`, and dark mode
under `prefers-color-scheme: dark`). Contrast is measured against `--paper`.

| Token | Light | Dark | Role | Contrast L / D |
| --- | --- | --- | --- | --- |
| `--paper` | `#f5f1e8` | `#151411` | Page background | n/a |
| `--ink` | `#1c1a16` | `#ebe6da` | Headings, body text | 15.4 / 14.8 |
| `--muted` | `#5c574d` | `#aaa395` | Secondary text, descriptions | 6.4 / 7.4 |
| `--meta` | `#6b665b` | `#9a9385` | Dates, labels, captions | 5.1 / 6.0 |
| `--accent` | `#a8321c` | `#e57a5f` | Links, the single highlight, focus ring | 5.9 / 6.4 |
| `--rule` | `#d8d1c2` | `#34312a` | Hairline dividers only (never text) | n/a |

There are no success, warning or error colours: the site has no forms. Terminal errors use
`--accent`.

## Typography

Two families from Google Fonts:

- **Newsreader** (serif, optical sizes 6–72): headings and body. Its large optical size makes the
  name and headings feel set rather than defaulted.
- **IBM Plex Sans**: small UI text only: nav, rail labels, dates, captions.
- The hidden terminal uses the system monospace stack (`ui-monospace, Menlo, Consolas`).

| Token | Size / line height | Family, weight | Use |
| --- | --- | --- | --- |
| `--t-display` | clamp(48px → 84px) / 1.0 | Newsreader 400, opsz 72, -0.02em | Name (h1) |
| `--t-h2` | clamp(30px → 40px) / 1.1 | Newsreader 400 | Section statements |
| `--t-h3` | 24px / 1.25 | Newsreader 500 | Role titles, work titles |
| `--t-lead` | clamp(21px → 25px) / 1.45 | Newsreader 400 | Intro, contact |
| `--t-body` | 19px / 1.6 | Newsreader 400 | Body text, lists |
| `--t-small` | 15px / 1.5 | IBM Plex Sans 400 | Nav, captions |
| `--t-label` | 13px / 1.4, 0.08em tracking, uppercase | IBM Plex Sans 500 | Section rail labels |

Body measure: max 34em (about 65–70 characters). Numbers in dates use `tabular-nums`. Italic
Newsreader is used for taglines, never bold-italic.

## Spacing and layout

8-based scale: `--s-1` 4px · `--s-2` 8px · `--s-3` 16px · `--s-4` 24px · `--s-5` 32px ·
`--s-6` 48px · `--s-7` 72px · `--s-8` 112px.

- Page width: 1120px max with 32px gutters (20px under 720px).
- Grid: a **rail** column (200px) for section labels and dates, then the **main** column. Content
  never centres. Under 820px the rail stacks above the content.
- Sections are separated by `--s-8` and a full-width hairline `--rule`.

## Shape and depth

- Radius: **0** everywhere. The terminal overlay gets 4px so it reads as a window.
- Shadows: none on the page. One shadow, only on the terminal overlay.
- Lines: 1px `--rule` hairlines separate sections and list rows.

## Components

- **Links**: `--accent`, 1px underline at 0.18em offset. On hover the underline thickens to 2px.
  Focus: 2px `--accent` outline, 3px offset.
- **Nav**: name on the left (Newsreader 500), three text links on the right (Plex Sans
  `--t-small`, `--muted` turning `--ink` on hover). It is not sticky.
- **Rail label**: `--t-label` in `--meta`, top-aligned with the first line of the section.
- **Role entry**: dates in the rail (Plex Sans, tabular) → company and title (`--t-h3`) → optional
  italic tagline → list. List items use an en dash marker in `--meta`.
- **Work row**: title (`--t-h3`, linked) · venue and year (`--t-small` `--meta`) · one-sentence
  description (`--muted`). Rows are divided by hairlines.
- **Definition rows** (skills, certifications): term in Plex Sans `--t-small` `--meta`; value in
  Newsreader body.
- **Buttons**: none. Every action is a link. The footer "terminal" trigger is a text button styled
  as a link.
- **Terminal overlay**: a native `<dialog>`, ink-on-dark in both modes (`#12110e` background,
  `#e8e3d6` text, `--accent` dark value for highlights), opened with the backtick key or the
  footer link and closed with Esc.

## Imagery and icons

No icon set, no emoji, no illustrations. Social links are written out as words. If a portrait is
added later: one photo, greyscale-warm, no rounded corners, in the rail beside the intro.

## Motion

None apart from link hover states. Respect `prefers-reduced-motion` in any future addition.
