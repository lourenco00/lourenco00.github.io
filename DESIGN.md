# DESIGN.md: lourenco00.github.io

**Direction: editorial page, terminal-first content.** The page itself is a short, well-set
introduction: warm paper, serif type, one ink colour, one accent, generous white space. It holds
only the name, one line about the work, and contact links. Everything else (experience, writing,
skills, education) lives in an always-visible terminal that sits beside the intro: visitors type
commands or click the command buttons under it. There are no cards, gradients, glass, icon set or
scroll animations.

Why: security work is about trust and judgement. A calm, typographic page signals both better
than a "hacker" theme, and it stands apart from the dark/neon template look most security
portfolios share. The terminal keeps the site from reading like a CV pasted onto a web page, and
it fits how a security engineer works.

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

The terminal has its own fixed palette in both modes (it is always dark):

| Token | Value | Role |
| --- | --- | --- |
| `--term-bg` | `#12110e` | Terminal background |
| `--term-text` | `#e8e3d6` | Terminal text (15.6:1) |
| `--term-dim` | `#9a9385` | Secondary text, descriptions (6.4:1) |
| `--term-accent` | `#e57a5f` | Prompt, command names, links, clickable commands (6.6:1) |
| `--term-line` | `#2a2823` | Terminal dividers |

There are no success, warning or error colours: the site has no forms. Terminal errors use
`--term-accent`.

## Typography

Three families from Google Fonts, each with one job:

- **Newsreader** (serif, optical sizes 6–72): the name and the intro. Its large optical size makes
  the name feel set rather than defaulted.
- **IBM Plex Sans**: small UI text only: links, the facts line labels, the footer.
- **IBM Plex Mono**: the terminal (14px; 16px for the input on phones so iOS doesn't zoom).

| Token | Size / line height | Family, weight | Use |
| --- | --- | --- | --- |
| `--t-display` | clamp(48px → 88px) / 1.0 | Newsreader 400, opsz 72, -0.02em | Name (h1) |
| `--t-lead` | clamp(21px → 26px) / 1.4 | Newsreader 400 | Intro sentence |
| `--t-body` | 19px / 1.6 | Newsreader 400 | Facts line, `noscript` text |
| `--t-small` | 15px / 1.5 | IBM Plex Sans 400 | Links, footer |
| `--t-term` | 14px / 1.6 | IBM Plex Mono 400 | Terminal output, command buttons |

Intro measure: max 26em. Terminal lines wrap at the window width, with hanging indents for list
items; dates sit in a fixed 10ch column.

## Spacing and layout (page)

8-based scale: `--s-1` 4px · `--s-2` 8px · `--s-3` 16px · `--s-4` 24px · `--s-5` 32px ·
`--s-6` 48px · `--s-7` 72px · `--s-8` 112px.

- Page width: 1200px max with 32px gutters (20px under 600px).
- Desktop: two columns, intro on the left (5 of 12), terminal on the right (7 of 12), both
  top-aligned. The whole page should fit a 1440×900 screen without scrolling.
- Under 960px: one column, intro first, terminal below it.
- Content never centres. A hairline `--rule` separates the footer.

## Shape and depth

- Radius: **0** everywhere except the terminal window (4px), so it reads as a window.
- Shadows: none on the page. One soft shadow, only on the terminal.
- Lines: 1px `--rule` hairlines separate sections and list rows.

## Components

- **Links**: `--accent`, 1px underline at 0.18em offset. On hover the underline thickens to 2px.
  Focus: 2px `--accent` outline, 3px offset.
- **Intro**: name (`--t-display`), lead sentence (`--t-lead`), one `--muted` line of facts, then
  contact links in Plex Sans.
- **Terminal**: always visible, never a popup. A title bar (path on the left, "type help" hint on
  the right), a scrolling output area (fixed height: 460px desktop, 60vh phone), and the prompt
  line. On load it types `about` and runs it. Output uses blocks, not hand-wrapped text: a **row**
  (fixed 10ch date column + text), an **item** (en dash with a hanging indent) and a **heading**
  (`--term-dim` uppercase). Command names in output are buttons that run that command.
- **Command buttons**: a row under the terminal (`about`, `experience`, `writing`, `skills`,
  `education`, `contact`) in Plex Mono 14px, 1px `--rule` border, 0 radius, 40px tall; hover and
  focus switch to `--ink` border. They run the command in the terminal.
- **Links**: no other buttons; every other action is a link.

## Imagery and icons

No icon set, no emoji, no illustrations. Social links are written out as words. If a portrait is
added later: one photo, greyscale-warm, no rounded corners, above the name in the intro column.

## Motion

Only the intro typing in the terminal (about 80ms per character), skipped under
`prefers-reduced-motion` or as soon as the visitor types or clicks a command.
