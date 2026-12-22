/* lourenco00.github.io
   The page itself needs no JavaScript. This file only adds the hidden terminal:
   press ` (backtick) or use the footer link to open it. */

(function () {
  "use strict";

  const EMAIL = "lourencoramossantos@gmail.com";

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const hl = (s) => `<span class="hl">${s}</span>`;
  const dim = (s) => `<span class="dim">${s}</span>`;
  const jump = (id, label) => `<a href="#${id}" data-jump>${label}</a>`;

  document.addEventListener("DOMContentLoaded", () => {
    const year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();

    const dialog = document.getElementById("terminal");
    const body = document.getElementById("term-body");
    const out = document.getElementById("term-output");
    const form = document.getElementById("term-form");
    const input = document.getElementById("term-input");
    const openBtn = document.getElementById("terminal-open");
    const closeBtn = document.getElementById("terminal-close");
    if (!dialog || typeof dialog.showModal !== "function") {
      if (openBtn) openBtn.hidden = true;
      return;
    }

    // touch devices have no backtick key
    if (window.matchMedia("(hover: none)").matches) openBtn.textContent = "Open a terminal";

    const history = [];
    let histIdx = 0;

    const COMMANDS = {
      help: {
        desc: "this list",
        run: () =>
          Object.entries(COMMANDS)
            .filter(([, c]) => c.desc)
            .map(([name, c]) => `  ${hl(name.padEnd(11))}${dim(c.desc)}`)
            .join("\n") + `\n\n${dim("↑/↓ history · Tab completes · Esc closes")}`,
      },
      whoami: {
        desc: "the short version",
        run: () =>
          `Lourenço Santos, Senior Security Engineer at TUI. Porto, Portugal. ` +
          `AppSec, detection engineering, threat intel, incident response. ` +
          `These days: securing AI agents (MCP gateways, agent registries, guardrails).`,
      },
      experience: {
        desc: "where I've worked",
        run: () =>
          [
            `${hl("2025–")}    Senior Security Engineer, TUI`,
            `${hl("2024–25")}  SecOps Engineer, Swapcard`,
            `${hl("2023–24")}  Cybersecurity Engineer, Robert Bosch GmbH`,
            `${hl("2021–23")}  Cybersecurity Engineer, Critical TechWorks (BMW Group)`,
            ``,
            `details: ${jump("experience", "#experience")}`,
          ].join("\n"),
      },
      writing: {
        desc: "papers, thesis, write-ups",
        run: () =>
          [
            `- Securing keyless entry systems against relay attacks ${dim("(KCL, 2024)")}`,
            `- Shift-left security, B.Sc. thesis ${dim("(ISEP, 2022)")}`,
            `- The Enigma machine ${dim("(KCL)")}`,
            `- Hack The Box write-ups ${dim("(rank 5 in Portugal, Jan 2024)")}`,
            ``,
            `read them: ${jump("writing", "#writing")}`,
          ].join("\n"),
      },
      toolbox: {
        desc: "tools I use",
        run: () =>
          [
            `${hl("ai")}         Plano, promptfoo, NeMo Guardrails, LLM Guard, SkillSpector`,
            `${hl("appsec")}     Snyk, Dependency-Track, ZAP, GitHub Actions, GitLab CI`,
            `${hl("detection")}  SigmaHQ, CrowdStrike NG-SIEM, Splunk, OpenCTI`,
            `${hl("offensive")}  Burp Suite, Metasploit, nmap, ffuf`,
            `${hl("code")}       Python, Go, Bash, Java, SQL`,
          ].join("\n"),
      },
      contact: {
        desc: "get in touch",
        run: () =>
          [
            `${hl("email")}     <a href="mailto:${EMAIL}">${EMAIL}</a>`,
            `${hl("linkedin")}  <a href="https://www.linkedin.com/in/lourenco00/">linkedin.com/in/lourenco00</a>`,
            `${hl("github")}    <a href="https://github.com/lourenco00">github.com/lourenco00</a>`,
          ].join("\n"),
      },
      clear: {
        desc: "clear the screen",
        run: () => {
          out.innerHTML = "";
          return null;
        },
      },
      exit: {
        desc: "close the terminal",
        run: () => {
          dialog.close();
          return null;
        },
      },
      // undocumented
      ls: { run: () => `experience/  writing/  toolbox.txt  contact.vcf  ${dim(".flag")}` },
      cat: {
        run: (args) =>
          args[0] === ".flag"
            ? `HTB{y0u_r34d_th3_s0urc3_0r_gu3ss3d}`
            : args[0]
            ? `cat: ${esc(args[0])}: no such file`
            : `usage: cat &lt;file&gt;`,
      },
      sudo: { run: () => `lourenco is not in the sudoers file. This incident will be reported.` },
      echo: { run: (args) => esc(args.join(" ")) },
      date: { run: () => esc(new Date().toString()) },
      history: { run: () => history.map((h, i) => `${String(i + 1).padStart(4)}  ${esc(h)}`).join("\n") },
    };

    const ALIASES = { about: "whoami", projects: "writing", work: "writing", skills: "toolbox", "?": "help", quit: "exit" };

    function print(html) {
      if (html == null) return;
      const line = document.createElement("div");
      line.innerHTML = html;
      out.appendChild(line);
    }

    function run(raw) {
      const line = raw.trim();
      print(`${hl("$")} ${esc(line)}`);
      if (line) {
        const [first, ...args] = line.split(/\s+/);
        let name = first.toLowerCase().replace(/^-+/, ""); // the old site used --help etc.
        name = ALIASES[name] || name;
        const cmd = Object.prototype.hasOwnProperty.call(COMMANDS, name) ? COMMANDS[name] : null;
        print(cmd ? cmd.run(args) : `command not found: ${esc(first)}. Try ${hl("help")}.`);
      }
      if (dialog.open) {
        print("&nbsp;");
        body.scrollTop = body.scrollHeight;
      }
    }

    function open() {
      if (dialog.open) return;
      dialog.showModal();
      if (!out.childElementCount) {
        run("whoami");
        print(`Type ${hl("help")} to see what else is here.`);
      }
      input.focus();
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const value = input.value;
      if (value.trim()) history.push(value.trim());
      histIdx = history.length;
      input.value = "";
      run(value);
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        histIdx = Math.max(0, Math.min(history.length, histIdx + (e.key === "ArrowUp" ? -1 : 1)));
        input.value = history[histIdx] || "";
        e.preventDefault();
      } else if (e.key === "Tab" && input.value.trim()) {
        const v = input.value.trim().toLowerCase();
        const match = Object.keys(COMMANDS).find((c) => COMMANDS[c].desc && c.startsWith(v));
        if (match) {
          input.value = match;
          e.preventDefault();
        }
      } else if (e.key === "l" && e.ctrlKey) {
        out.innerHTML = "";
        e.preventDefault();
      }
    });

    out.addEventListener("click", (e) => {
      if (e.target.closest("a[data-jump]")) dialog.close();
    });

    body.addEventListener("click", (e) => {
      if (!e.target.closest("a") && !window.getSelection().toString()) input.focus();
    });

    // a click on the backdrop closes it
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });

    openBtn.addEventListener("click", open);
    closeBtn.addEventListener("click", () => dialog.close());

    document.addEventListener("keydown", (e) => {
      if (e.key !== "`" || e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target;
      const typing = t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
      if (dialog.open) {
        if (t === input && input.value === "") {
          e.preventDefault();
          dialog.close();
        }
        return;
      }
      if (typing) return;
      e.preventDefault();
      open();
    });
  });
})();
