/* ==========================================================================
   Lourenço Santos · portfolio
   - background node network (no dependencies)
   - interactive terminal
   - nav state + reveal-on-scroll
   ========================================================================== */

(function () {
  "use strict";

  document.documentElement.classList.add("js");

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------------------- */
  /* Background network                                                      */
  /* ---------------------------------------------------------------------- */

  function initNetwork() {
    const canvas = document.getElementById("network");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const LINK_DIST = 140;
    let width, height, nodes = [];
    const mouse = { x: -9999, y: -9999 };

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(90, (width * height) / 16000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.4 + 0.6,
      }));
    }

    function step() {
      ctx.clearRect(0, 0, width, height);

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;

        // gentle repulsion from the cursor
        const dx = n.x - mouse.x;
        const dy = n.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 120 * 120 && d2 > 0.01) {
          const f = (1 - Math.sqrt(d2) / 120) * 0.6;
          n.x += (dx / Math.sqrt(d2)) * f;
          n.y += (dy / Math.sqrt(d2)) * f;
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINK_DIST) {
            ctx.strokeStyle = `rgba(94, 234, 212, ${0.16 * (1 - dist / LINK_DIST)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      ctx.fillStyle = "rgba(186, 230, 253, 0.55)";
      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduceMotion) requestAnimationFrame(step);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });
    window.addEventListener("mouseout", () => {
      mouse.x = mouse.y = -9999;
    });

    resize();
    step();
  }

  /* ---------------------------------------------------------------------- */
  /* Terminal                                                                */
  /* ---------------------------------------------------------------------- */

  function initTerminal() {
    const body = document.getElementById("term-body");
    const out = document.getElementById("term-output");
    const form = document.getElementById("term-form");
    const input = document.getElementById("term-input");
    if (!body || !out || !form || !input) return;

    const history = [];
    let histIdx = 0;

    const esc = (s) =>
      s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

    const goto = (id, label) => `<a href="#${id}" data-goto="${id}">${label || "#" + id}</a>`;

    const COMMANDS = {
      help: {
        desc: "list available commands",
        run: () =>
          [
            `<span class="hl">Available commands</span>`,
            ...Object.entries(COMMANDS)
              .filter(([, c]) => !c.hidden)
              .map(([name, c]) => `  <span class="hl">${name.padEnd(11)}</span><span class="muted">${c.desc}</span>`),
            ``,
            `<span class="muted">Tip: ↑/↓ for history, Tab to autocomplete.</span>`,
          ].join("\n"),
      },
      whoami: {
        desc: "who is this?",
        run: () =>
          [
            `<span class="hl">Lourenço Santos</span>: Senior Security Engineer @ TUI`,
            `Porto, Portugal · open to relocation`,
            ``,
            `Five years across AppSec, detection engineering, threat intelligence and incident response. Currently securing agentic AI: MCP gateways, agent registries, guardrails.`,
          ].join("\n"),
      },
      experience: {
        desc: "career so far",
        run: () =>
          [
            `<span class="hl">2025 →</span>     Senior Security Engineer   <span class="vi">TUI</span>`,
            `<span class="hl">2024–25</span>    SecOps Engineer            <span class="vi">Swapcard</span>`,
            `<span class="hl">2023–24</span>    Cybersecurity Engineer     <span class="vi">Robert Bosch GmbH</span>`,
            `<span class="hl">2021–23</span>    Cybersecurity Engineer     <span class="vi">Critical TechWorks</span> <span class="muted">(BMW)</span>`,
            ``,
            `Full details: ${goto("experience")}`,
          ].join("\n"),
      },
      skills: {
        desc: "tools and domains",
        run: () =>
          [
            `<span class="hl">ai-security</span>   MCP/agent security, AI gateways, guardrails, LLM eval`,
            `<span class="hl">appsec</span>        SAST · DAST · SCA · SBOM · secrets · Snyk · Dependency-Track`,
            `<span class="hl">detection</span>     SigmaHQ · CrowdStrike NG-SIEM · Splunk · OpenCTI`,
            `<span class="hl">offensive</span>     Burp Suite · ZAP · Metasploit · nmap · ffuf`,
            `<span class="hl">code</span>          Python · Go · Bash · Java · SQL`,
            `<span class="hl">grc</span>           PCI-DSS · SOC 2 · ISO 27001 · DSOMM · Drata`,
            ``,
            `More: ${goto("skills")}`,
          ].join("\n"),
      },
      projects: {
        desc: "research, thesis and write-ups",
        run: () =>
          [
            `<span class="hl">•</span> Securing Keyless Entry Systems against Relay Attacks <span class="muted">(KCL, 2024)</span>`,
            `<span class="hl">•</span> Shift-Left Security, B.Sc. thesis <span class="muted">(ISEP × Critical TechWorks, 2022)</span>`,
            `<span class="hl">•</span> The Enigma Machine <span class="muted">(KCL, cryptography)</span>`,
            `<span class="hl">•</span> Hack The Box: rank #5 in Portugal <span class="muted">(Jan 2024)</span>`,
            ``,
            `Read them: ${goto("work")}`,
          ].join("\n"),
      },
      education: {
        desc: "degrees and certifications",
        run: () =>
          [
            `<span class="hl">M.Sc.</span> Advanced Cyber Security, King's College London <span class="muted">(2022–2024)</span>`,
            `<span class="hl">B.Sc.</span> Computer Engineering, ISEP Porto <span class="muted">(2018–2022)</span>`,
            ``,
            `<span class="hl">certs</span> AWS Solutions Architect – Associate`,
            `      ISC2 Certified in Cybersecurity (2024)`,
            `      CEH v10 (2021, 95.2%)`,
          ].join("\n"),
      },
      contact: {
        desc: "how to reach me",
        run: () =>
          [
            `<span class="hl">email</span>     <a href="mailto:lourencoramossantos@gmail.com">lourencoramossantos@gmail.com</a>`,
            `<span class="hl">linkedin</span>  <a href="https://www.linkedin.com/in/lourenco00/" target="_blank" rel="noopener">linkedin.com/in/lourenco00</a>`,
            `<span class="hl">github</span>    <a href="https://github.com/lourenco00" target="_blank" rel="noopener">github.com/lourenco00</a>`,
          ].join("\n"),
      },
      clear: {
        desc: "clear the screen",
        run: () => {
          out.innerHTML = "";
          return null;
        },
      },
      ls: {
        hidden: true,
        run: () => `about.txt  experience/  skills.json  projects/  contact.vcf  <span class="muted">.flag</span>`,
      },
      cat: {
        hidden: true,
        run: (args) =>
          args[0] === ".flag"
            ? `HTB{th4nk5_f0r_p0k1ng_ar0und}`
            : args[0]
            ? `cat: ${esc(args[0])}: try <span class="hl">help</span> instead 😉`
            : `usage: cat &lt;file&gt;`,
      },
      sudo: {
        hidden: true,
        run: () => `<span class="warn">lourenco is not in the sudoers file. This incident will be reported.</span>`,
      },
      date: { hidden: true, run: () => new Date().toString() },
      echo: { hidden: true, run: (args) => esc(args.join(" ")) },
      history: { hidden: true, run: () => history.map((h, i) => `  ${String(i + 1).padStart(3)}  ${esc(h)}`).join("\n") },
      exit: { hidden: true, run: () => `There is no escape. Try <span class="hl">contact</span> instead.` },
    };

    const ALIASES = { about: "whoami", work: "projects", certs: "education", "?": "help", man: "help" };

    function print(html) {
      if (html == null) return;
      const div = document.createElement("div");
      div.innerHTML = html;
      out.appendChild(div);
    }

    function scrollBottom() {
      body.scrollTop = body.scrollHeight;
    }

    function run(raw) {
      const line = raw.trim();
      print(`<span class="cmd-echo"><span class="p">$</span> ${esc(line)}</span>`);
      if (!line) return scrollBottom();

      // accept the old site's "--help" style commands too
      const [first, ...args] = line.split(/\s+/);
      let name = first.toLowerCase().replace(/^-+/, "");
      name = ALIASES[name] || name;

      const cmd = COMMANDS[name];
      if (cmd) {
        print(cmd.run(args));
      } else {
        print(`<span class="warn">command not found: ${esc(first)}</span>. Type <span class="hl">help</span>.`);
      }
      print("&nbsp;");
      scrollBottom();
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
      if (e.key === "ArrowUp") {
        if (histIdx > 0) histIdx--;
        input.value = history[histIdx] || "";
        e.preventDefault();
      } else if (e.key === "ArrowDown") {
        if (histIdx < history.length) histIdx++;
        input.value = history[histIdx] || "";
        e.preventDefault();
      } else if (e.key === "Tab") {
        const v = input.value.trim().toLowerCase();
        if (!v) return;
        const match = Object.keys(COMMANDS).find((c) => c.startsWith(v) && !COMMANDS[c].hidden);
        if (match) {
          input.value = match;
          e.preventDefault();
        }
      } else if (e.key === "l" && e.ctrlKey) {
        out.innerHTML = "";
        e.preventDefault();
      }
    });

    body.addEventListener("click", (e) => {
      const link = e.target.closest("a[data-goto]");
      if (link) return; // let anchor navigation happen
      if (window.getSelection().toString()) return; // allow selecting text
      input.focus({ preventScroll: true });
    });

    // Intro: type out `whoami`, then hint at `help`
    function intro() {
      const text = "whoami";
      if (reduceMotion) {
        run(text);
        print(`Type <span class="hl">help</span> to see what else you can do.`);
        return;
      }
      let i = 0;
      input.setAttribute("readonly", "");
      const timer = setInterval(() => {
        input.value = text.slice(0, ++i);
        if (i >= text.length) {
          clearInterval(timer);
          setTimeout(() => {
            input.value = "";
            input.removeAttribute("readonly");
            run(text);
            print(`Type <span class="hl">help</span> to see what else you can do.`);
            scrollBottom();
          }, 350);
        }
      }, 110);
    }

    setTimeout(intro, 600);
  }

  /* ---------------------------------------------------------------------- */
  /* Nav + reveal                                                            */
  /* ---------------------------------------------------------------------- */

  function initNav() {
    const nav = document.querySelector(".nav");
    const onScroll = () => nav && nav.classList.toggle("scrolled", window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const links = document.querySelectorAll(".nav-links a[href^='#']");
    const sections = [...links].map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
    if (!("IntersectionObserver" in window)) return;

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }

  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || reduceMotion) {
      items.forEach((el) => el.classList.add("visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach((el) => io.observe(el));
  }

  document.addEventListener("DOMContentLoaded", () => {
    const year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();
    initNetwork();
    initTerminal();
    initNav();
    initReveal();
  });
})();
