# lourenco00.github.io

Personal portfolio of **Lourenço Santos**, Senior Security Engineer at TUI.

Live at **https://lourenco00.github.io**

## Stack

Plain HTML, CSS and JavaScript: no build step, no frameworks, no third-party scripts.

| File | What it is |
| --- | --- |
| `DESIGN.md` | The design system: colours, type, spacing, components. Read before changing styles |
| `index.html` | All page content (experience, writing, toolbox, education, contact) |
| `styles.css` | Styling; every value comes from the tokens in `DESIGN.md` (light and dark mode) |
| `scripts.js` | The hidden terminal (press ` or use the footer link) |
| `og.png` | Social preview image |
| `projects/` | Papers and reports linked from the "Writing & research" section |

## Updating

- **New job or bullet points:** edit the `#experience` section in `index.html`; the
  terminal's `experience` command lives in `scripts.js` (`COMMANDS.experience`).
- **New terminal command:** add an entry to `COMMANDS` in `scripts.js` (give it a `desc` to list it in `help`).

Preview locally with any static server, e.g. `python3 -m http.server` and open http://localhost:8000.
