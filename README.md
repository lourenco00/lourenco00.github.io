# lourenco00.github.io

Personal portfolio of **Lourenço Santos**, Senior Security Engineer at TUI.

Live at **https://lourenco00.github.io**

## Stack

Plain HTML, CSS and JavaScript: no build step, no frameworks, no third-party scripts.

| File | What it is |
| --- | --- |
| `DESIGN.md` | The design system: colours, type, spacing, components. Read before changing styles |
| `index.html` | The page: intro, contact links and the terminal shell |
| `styles.css` | Styling; every value comes from the tokens in `DESIGN.md` (light and dark mode) |
| `scripts.js` | The terminal, and all the content it prints (roles, writing, skills, education) |
| `og.png` | Social preview image |
| `projects/` | Papers and reports linked from the `writing` command |

## Updating

- **New job or bullet points:** edit `ROLES` at the top of `scripts.js`. Writing, skills and
  education are the `WRITING`, `SKILLS` and `education` entries next to it.
- **New terminal command:** add an entry to `COMMANDS` in `scripts.js` (give it a `desc` to list it in `help`).

Preview locally with any static server, e.g. `python3 -m http.server` and open http://localhost:8000.
