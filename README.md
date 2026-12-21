# lourenco00.github.io

Personal portfolio of **Lourenço Santos**, Senior Security Engineer at TUI.

Live at **https://lourenco00.github.io**

## Stack

Plain HTML, CSS and JavaScript: no build step, no frameworks, no third-party scripts.

| File | What it is |
| --- | --- |
| `index.html` | All page content (experience, skills, work, education, contact) |
| `styles.css` | Styling (dark theme, responsive, honours `prefers-reduced-motion`) |
| `scripts.js` | Background node network, interactive terminal, scroll effects |
| `projects/` | Papers and reports linked from the "Selected work" section |

## Updating

- **New job or bullet points:** edit the `#experience` timeline in `index.html`; the
  terminal's `experience` command lives in `scripts.js` (`COMMANDS.experience`).
- **New terminal command:** add an entry to `COMMANDS` in `scripts.js`.

Preview locally with any static server, e.g. `python3 -m http.server` and open http://localhost:8000.
