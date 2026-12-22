/* lourenco00.github.io
   The terminal is the site: everything beyond the intro is printed here.
   Content lives in the data objects below; commands render it. */

(function () {
  "use strict";

  /* ------------------------------------------------------------------ */
  /* Content                                                            */
  /* ------------------------------------------------------------------ */

  const EMAIL = "lourencoramossantos@gmail.com";

  const ROLES = [
    {
      id: "tui",
      dates: "2025 – now",
      span: "Nov 2025 – present",
      title: "Senior Security Engineer",
      org: "TUI",
      summary: "Agentic AI security and security platforms: agent gateway, AI Factory, PreFlight (1,800+ pipelines), detection-as-code.",
      tagline: "One of four engineers leading TUI’s AI transformation from a security perspective.",
      groups: [
        {
          name: "Agentic AI security",
          items: [
            "Building the agent gateway that allows, denies or escalates for human approval each agent call to GitLab, Jira and other internal MCP servers.",
            "Co-leading security design for AI Factory, TUI’s central registry for creating and onboarding agents, including shadow agents. Evaluated Plano (Katanemo) for the registry layer and raised an upstream issue on authenticated agent routing.",
            "Co-authored TUI’s MCP security standards and ran “Cloak and Detonate”, a threat-modelling spike on malicious skills and MCP servers. When research showed static skill scanners are bypassed at high rates, shifted the design to sandboxed runtime containment, registry and pinning.",
            "Added scanning of agent steering files and agent skills (NVIDIA SkillSpector) to the PreFlight CI scanner.",
            "Deployed promptfoo for LLM evaluation behind Plano; benchmarked NeMo Guardrails and LLM Guard against commercial AI gateways.",
            "Ran Capital One’s VulnHunter through Claude Code on Amazon Bedrock against OWASP Juice Shop; evaluated Cisco MCP Scanner and IBM ContextForge.",
          ],
        },
        {
          name: "Security platforms and detection",
          items: [
            "Building PreFlight, a unified shift-left scanner (SAST, DAST, SCA, SBOM, API spec validation, secrets) running in 1,800+ CI/CD pipelines.",
            "Designing reusable pipeline templates and security quality gates for GitHub Actions, GitLab CI and Jenkins, with tooling in Go and Python.",
            "Stood up OpenCTI from scratch and added EPSS, CISA KEV and proof-of-concept signals to severity scoring, so teams prioritise by risk, not CVSS alone.",
            "Detection-as-code on CrowdStrike Next-Gen SIEM through a SigmaHQ fork; wrote Sigma rules that caught two npm supply-chain compromises before SOC warnings.",
            "Rolled the DevSecOps Maturity Model (DSOMM) into the GRC platform to support audits.",
          ],
        },
      ],
    },
    {
      id: "swapcard",
      dates: "2024 – 2025",
      span: "Apr 2024 – Nov 2025",
      title: "SecOps Engineer",
      org: "Swapcard",
      summary: "Owned every security decision: incident response, bug bounty, PCI-DSS, SOC 2 and ISO 27001, endpoint and WAF.",
      tagline: "Owned all security decisions for the company.",
      groups: [
        {
          items: [
            "Led incident response: handled two security incidents and stopped one attack in real time.",
            "Owned the YesWeHack bug bounty programme and vulnerability management (Snyk, Jira), triaging reports and driving fixes with engineering.",
            "Maintained PCI-DSS, SOC 2 and ISO 27001 compliance through automated tests in Drata.",
            "Managed EDR (SentinelOne), WAF anti-bot rules (Fastly, Zscaler), DLP (Nightfall) and MDM (Kandji, Miradore).",
          ],
        },
      ],
    },
    {
      id: "bosch",
      dates: "2023 – 2024",
      span: "Jun 2023 – Apr 2024",
      title: "Cybersecurity Engineer",
      org: "Robert Bosch GmbH",
      summary: "Automated SBOM generation from binaries, with vulnerability scanning and risk evaluation.",
      groups: [
        {
          items: [
            "Automated SBOM generation from binaries, with vulnerability scanning and risk evaluation.",
            "Built the tooling with Python, Django, Dependency-Track, MSSQL, NVD/NIST and AWS testing.",
          ],
        },
      ],
    },
    {
      id: "ctw",
      aliases: ["bmw", "critical", "criticaltechworks"],
      dates: "2021 – 2023",
      span: "Sep 2021 – Mar 2023",
      title: "Cybersecurity Engineer",
      org: "Critical TechWorks (BMW Group)",
      summary: "SAST, DAST and SCA in pipelines, SOC work with Nessus and Splunk, SigmaHQ detections, a CTI platform.",
      groups: [
        {
          items: [
            "Integrated SAST, DAST and SCA tools into pipelines and ran threat modelling.",
            "SOC team: vulnerability assessment with Nessus, Splunk alerting, Bash and Python automation.",
            "Brought SigmaHQ detections into Splunk dashboards through GitHub Actions and Ansible.",
            "Built a centralised CTI platform on the DocIntel framework with a Python API.",
          ],
        },
      ],
    },
  ];

  const WRITING = [
    {
      title: "Securing keyless entry systems against relay attacks",
      href: "projects/Securing%20PKES.pdf",
      meta: "Research paper · King’s College London · 2024 · PDF",
      desc: "A systematic literature review of relay attacks on passive keyless entry and start systems: how BLE and RFID distance bounding gets defeated, and what researchers and car makers are doing about it.",
    },
    {
      title: "Shift-left security",
      href: "projects/Shift-Left%20Security.pdf",
      meta: "B.Sc. thesis · ISEP and Critical TechWorks · 2022 · PDF",
      desc: "DevSecOps in practice at Critical TechWorks (BMW Group): SAST, SCA and DAST (ZAP, Dependency-Check, Trivy) in CI/CD pipelines, threat modelling, and the DevSecOps Maturity Model.",
    },
    {
      title: "The Enigma machine",
      href: "projects/Enigma%20Machine.pdf",
      meta: "Cryptography report · King’s College London · PDF",
      desc: "How the plugboard and rotors encrypt, how Turing’s Bombe broke the cipher with known-plaintext cribs, and what its weaknesses still teach about cipher design.",
    },
    {
      title: "Hack The Box write-ups",
      href: "https://github.com/lourenco00",
      meta: "Offensive security · GitHub",
      desc: "Rank 5 in Portugal in January 2024. Walkthroughs and a cheat sheet for every machine I complete.",
    },
  ];

  const SKILLS = [
    ["ai", "MCP and agent security, AI gateways and guardrails, LLM evaluation, threat modelling for agents. Plano, promptfoo, NeMo Guardrails, LLM Guard, NVIDIA SkillSpector, Cisco MCP Scanner, Claude Code, Amazon Bedrock."],
    ["appsec", "SAST, DAST, SCA, SBOM, API and secrets scanning. Snyk, Dependency-Track, GitHub Actions, GitLab CI, Jenkins."],
    ["detection", "SigmaHQ, CrowdStrike Falcon Next-Gen SIEM, Splunk, OpenCTI, Grafana, threat modelling."],
    ["offensive", "Burp Suite, ZAP, Metasploit, nmap, ffuf."],
    ["code", "Python, Go, Bash, Java, SQL."],
    ["cloud", "AWS, EDR (SentinelOne, CrowdStrike), WAF (Fastly, Zscaler), DLP (Nightfall), MDM (Kandji, Miradore)."],
    ["grc", "PCI-DSS, SOC 2, ISO 27001, DSOMM, Drata, bug bounty management."],
  ];

  /* ------------------------------------------------------------------ */
  /* Output helpers                                                     */
  /* ------------------------------------------------------------------ */

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const line = (h = "") => `<div>${h}</div>`;
  const head = (t) => `<div class="head">${t}</div>`;
  const row = (a, b) => `<div class="row"><span>${a}</span><span>${b}</span></div>`;
  const item = (h) => `<div class="item">${h}</div>`;
  const hl = (s) => `<span class="hl">${s}</span>`;
  const dim = (s) => `<span class="dim">${s}</span>`;
  const run = (cmd, label) => `<button type="button" class="run" data-cmd="${esc(cmd)}">${esc(label || cmd)}</button>`;
  const link = (href, label) =>
    `<a href="${href}"${/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : ""}>${label}</a>`;

  const findRole = (q) => {
    const k = q.toLowerCase().replace(/[^a-z]/g, "");
    return ROLES.find((r) => r.id === k || (r.aliases || []).includes(k) || r.org.toLowerCase().replace(/[^a-z]/g, "").startsWith(k));
  };

  /* ------------------------------------------------------------------ */
  /* Commands                                                           */
  /* ------------------------------------------------------------------ */

  const COMMANDS = {
    help: {
      desc: "list commands",
      run: () => [
        ...Object.entries(COMMANDS)
          .filter(([, c]) => c.desc)
          .map(([name, c]) => row(run(name), dim(c.desc))),
        row(run("experience tui", "experience tui"), dim("one role in full (tui, swapcard, bosch, ctw)")),
        line(),
        line(dim("↑ ↓ history · Tab completes · / focuses the prompt")),
      ],
    },

    about: {
      desc: "who I am",
      run: () => [
        line(`${hl("Lourenço Santos")}, Senior Security Engineer at TUI. Porto, Portugal.`),
        line(),
        line("Five years across application security, detection engineering, threat intelligence and incident response. At TUI I’m one of four engineers leading the company’s AI transformation from a security perspective: agent gateways, an agent registry, MCP security standards, guardrails."),
        line(),
        line("Before that I owned every security decision at Swapcard, from the bug bounty programme to stopping a live attack in real time."),
        line(),
        line("M.Sc. Advanced Cyber Security, King’s College London. Rank 5 in Portugal on Hack The Box. Open to relocation."),
        line(),
        line(dim(`Next: ${run("experience")}, ${run("writing")}, ${run("skills")} or ${run("contact")}.`)),
      ],
    },

    experience: {
      desc: "where I’ve worked",
      run: (args) => {
        if (args.length) {
          const r = findRole(args.join(""));
          if (!r) {
            return [line(`experience: no role matches “${esc(args.join(" "))}”. Try ${ROLES.map((x) => run("experience " + x.id, x.id)).join(", ")}.`)];
          }
          const out = [
            line(`${hl(r.title)}, ${esc(r.org)}`),
            line(dim(r.span)),
          ];
          if (r.tagline) out.push(line(dim(`<i>${r.tagline}</i>`)));
          r.groups.forEach((g) => {
            if (g.name) out.push(head(g.name));
            else out.push(line());
            g.items.forEach((t) => out.push(item(t)));
          });
          const i = ROLES.indexOf(r);
          const next = ROLES[i + 1];
          out.push(line(), line(dim(next ? `Next: ${run("experience " + next.id)} · all: ${run("experience")}` : `All roles: ${run("experience")}`)));
          return out;
        }
        const out = [];
        ROLES.forEach((r, i) => {
          if (i) out.push(line());
          out.push(row(r.dates, `${hl(r.title)}, ${esc(r.org)}`));
          out.push(row("", dim(r.summary)));
          out.push(row("", run("experience " + r.id, "more →")));
        });
        return out;
      },
    },

    writing: {
      desc: "papers, thesis, write-ups",
      run: () => {
        const out = [];
        WRITING.forEach((w, i) => {
          if (i) out.push(line());
          out.push(line(link(w.href, w.title)));
          out.push(line(dim(w.meta)));
          out.push(line(w.desc));
        });
        return out;
      },
    },

    skills: {
      desc: "what I work with",
      run: () => SKILLS.map(([k, v]) => row(k, v)),
    },

    education: {
      desc: "degrees and certifications",
      run: () => [
        head("Education"),
        row("2022 – 24", "M.Sc. Advanced Cyber Security, King’s College London"),
        row("2018 – 22", "B.Sc. Computer Engineering, ISEP, Polytechnic of Porto"),
        head("Certifications"),
        row("AWS", "Certified Solutions Architect – Associate"),
        row("ISC2", "Certified in Cybersecurity (CC), 2024"),
        row("EC-Council", "Certified Ethical Hacker (CEH v10), 2021, 95.2%"),
        head("Also"),
        row("speaking", "Public presentation, “Security on the Internet”"),
        row("languages", "Portuguese (native), English (fluent, IELTS 7.0)"),
      ],
    },

    contact: {
      desc: "get in touch",
      run: () => [
        row("email", link("mailto:" + EMAIL, EMAIL)),
        row("linkedin", link("https://www.linkedin.com/in/lourenco00/", "linkedin.com/in/lourenco00")),
        row("github", link("https://github.com/lourenco00", "github.com/lourenco00")),
        line(),
        line(dim("Hiring for security, or working out how to let AI agents near production? I’d like to hear about it.")),
      ],
    },

    clear: {
      desc: "clear the screen",
      run: () => {
        out.innerHTML = "";
        return null;
      },
    },

    // not listed in help
    ls: { run: () => [line(`experience/  writing/  skills.txt  contact.vcf  ${dim(".flag")}`)] },
    cat: {
      run: (args) => [
        line(
          args[0] === ".flag"
            ? "HTB{y0u_r34d_th3_s0urc3_0r_gu3ss3d}"
            : args[0]
            ? `cat: ${esc(args[0])}: no such file. Try ${run("help")}.`
            : "usage: cat &lt;file&gt;"
        ),
      ],
    },
    sudo: { run: () => [line("lourenco is not in the sudoers file. This incident will be reported.")] },
    echo: { run: (args) => [line(esc(args.join(" ")))] },
    date: { run: () => [line(esc(new Date().toString()))] },
    history: { run: () => history.map((h, i) => line(`${String(i + 1).padStart(4)}  ${esc(h)}`)) },
    exit: { run: () => [line(`This is a website; there’s no exit. Try ${run("contact")} instead.`)] },
  };

  const ALIASES = {
    whoami: "about",
    projects: "writing",
    papers: "writing",
    work: "experience",
    jobs: "experience",
    cv: "experience",
    resume: "experience",
    toolbox: "skills",
    certs: "education",
    "?": "help",
    man: "help",
    cls: "clear",
    quit: "exit",
  };

  /* ------------------------------------------------------------------ */
  /* Terminal                                                           */
  /* ------------------------------------------------------------------ */

  let out, body, input;
  const history = [];
  let histIdx = 0;
  let introTimer = null;

  function print(blocks) {
    if (!blocks) return;
    out.insertAdjacentHTML("beforeend", blocks.join(""));
  }

  function exec(raw) {
    const text = raw.trim();
    const echo = document.createElement("div");
    echo.className = "echo";
    echo.innerHTML = `<span class="p">$</span> ${esc(text)}`;
    out.appendChild(echo);

    if (text) {
      history.push(text);
      histIdx = history.length;
      const [first, ...args] = text.split(/\s+/);
      let name = first.toLowerCase().replace(/^-+/, ""); // the old site used --help etc.
      name = ALIASES[name] || name;
      const cmd = Object.prototype.hasOwnProperty.call(COMMANDS, name) ? COMMANDS[name] : null;
      print(cmd ? cmd.run(args) : [line(`command not found: ${esc(first)}. Try ${run("help")}.`)]);
    }

    // show the start of the new output, not the end of it
    if (echo.isConnected) body.scrollTop = echo.offsetTop - 16;
    else body.scrollTop = 0;
  }

  function stopIntro() {
    if (introTimer) {
      clearInterval(introTimer);
      introTimer = null;
      input.value = "";
      input.removeAttribute("readonly");
    }
  }

  function intro() {
    const cmd = "about";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      exec(cmd);
      return;
    }
    let i = 0;
    input.setAttribute("readonly", "");
    introTimer = setInterval(() => {
      input.value = cmd.slice(0, ++i);
      if (i >= cmd.length) {
        clearInterval(introTimer);
        introTimer = null;
        setTimeout(() => {
          input.value = "";
          input.removeAttribute("readonly");
          exec(cmd);
          history.length = 0; // the intro doesn't count as the visitor's history
          histIdx = 0;
        }, 300);
      }
    }, 80);
  }

  const canFocusWithoutKeyboardPopup = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  document.addEventListener("DOMContentLoaded", () => {
    const year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();

    out = document.getElementById("term-output");
    body = document.getElementById("term-body");
    input = document.getElementById("term-input");
    const form = document.getElementById("term-form");
    const buttons = document.getElementById("commands");
    if (!out || !body || !input || !form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      stopIntro();
      const value = input.value;
      input.value = "";
      exec(value);
    });

    input.addEventListener("keydown", (e) => {
      if (introTimer) stopIntro();
      if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        histIdx = Math.max(0, Math.min(history.length, histIdx + (e.key === "ArrowUp" ? -1 : 1)));
        input.value = history[histIdx] || "";
        e.preventDefault();
      } else if (e.key === "Tab" && input.value.trim()) {
        const v = input.value.trim().toLowerCase();
        const match = Object.keys(COMMANDS).find((c) => COMMANDS[c].desc && c.startsWith(v));
        if (match && match !== v) {
          input.value = match + " ";
          e.preventDefault();
        }
      } else if (e.key === "l" && e.ctrlKey) {
        out.innerHTML = "";
        e.preventDefault();
      }
    });

    // clickable commands, in the output and in the row under the terminal
    const term = document.querySelector(".terminal");
    const onRun = (e) => {
      const btn = e.target.closest("[data-cmd]");
      if (!btn) return;
      stopIntro();
      exec(btn.dataset.cmd);
      // on phones the buttons sit under the terminal: bring the output into view
      const r = term.getBoundingClientRect();
      if (r.top < 0 || r.top > window.innerHeight * 0.5) term.scrollIntoView({ block: "start", behavior: "smooth" });
    };
    out.addEventListener("click", onRun);
    if (buttons) buttons.addEventListener("click", onRun);

    body.addEventListener("click", (e) => {
      if (e.target.closest("a, button")) return;
      if (window.getSelection().toString()) return; // let people select text
      input.focus({ preventScroll: true });
    });

    // "/" or "`" jumps to the prompt
    document.addEventListener("keydown", (e) => {
      if ((e.key !== "/" && e.key !== "`") || e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target;
      if (t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      e.preventDefault();
      input.focus();
    });

    if (canFocusWithoutKeyboardPopup()) input.focus({ preventScroll: true });
    setTimeout(intro, 500);
  });
})();
