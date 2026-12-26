(() => {
  "use strict";
  const CV = window.CV;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const h = (tag, attrs = {}, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") el.className = v;
      else if (k === "text") el.textContent = v;
      else if (k === "html") el.innerHTML = v;
      else if (v !== false && v != null) el.setAttribute(k, v);
    }
    kids.flat().forEach((k) => k != null && el.append(k));
    return el;
  };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } },
  };

  const LANG_COLORS = {
    Python: "#3572A5", "C#": "#178600", "C++": "#f34b7d", TypeScript: "#3178c6",
    JavaScript: "#f1e05a", "Kotlin · TypeScript": "#A97BFF", Kotlin: "#A97BFF", GDScript: "#355570", PowerShell: "#012456",
  };

  let lang = store.get("cv-lang") || "en";
  let filter = "all";
  let bootFinished = false;
  const t = (obj) => (obj && typeof obj === "object" && !Array.isArray(obj) ? obj[lang] ?? obj.es : obj);
  const ui = () => CV.ui[lang];

  /* ───────── theme ───────── */
  const savedTheme = store.get("cv-theme");
  if (savedTheme) document.documentElement.dataset.theme = savedTheme;
  $("#theme-toggle").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    store.set("cv-theme", next);
  });

  /* ───────── language ───────── */
  $("#lang-toggle").addEventListener("click", () => {
    lang = lang === "es" ? "en" : "es";
    store.set("cv-lang", lang);
    render();
    if (bootFinished) renderBootStatic();
  });

  /* ───────── links ───────── */
  function links() {
    const { github, linkedin, email } = CV.profile.links;
    return [
      github && h("a", { href: github, target: "_blank", rel: "noopener", text: "github ↗" }),
      linkedin && h("a", { href: linkedin, target: "_blank", rel: "noopener", text: "linkedin ↗" }),
      email && h("a", { href: `mailto:${email}`, text: "email ↗" }),
    ].filter(Boolean);
  }

  /* ───────── sections ───────── */
  const SECTIONS = ["about", "ai", "projects", "experience", "education", "skills", "contact"];

  function renderStepHeads() {
    SECTIONS.forEach((id, i) => {
      const sec = document.getElementById(id);
      let head = $(".step__head", sec);
      if (!head) {
        head = h("header", { class: "step__head reveal" });
        sec.prepend(head);
      }
      const ms = 80 + ((i * 137) % 400);
      const tok = (0.8 + ((i * 7) % 11) * 0.31).toFixed(1);
      head.replaceChildren(
        h("div", { class: "step__call" },
          h("span", { class: "step__n", text: `step ${String(i + 1).padStart(2, "0")}` }),
          h("span", { class: "step__fn", text: sec.dataset.tool }),
          h("span", { class: "step__meta", text: `${ms}ms · ${tok}k tok` }),
          h("span", { class: "step__status", text: "✓ 200" })),
        h("h2", { class: "step__title", text: ui().sections[id] }));
    });
  }

  function renderPlan() {
    const list = $("#plan");
    const prev = new Map($$("li", list).map((li) => [li.dataset.id, li.className]));
    list.replaceChildren(...SECTIONS.map((id) =>
      h("li", { "data-id": id, class: prev.get(id) || "" },
        h("a", { href: `#${id}` }, h("span", { class: "plan__box", text: "○" }), ui().nav[id]))));
    updatePlanBoxes();
  }
  function updatePlanBoxes() {
    $$("#plan li").forEach((li) => {
      $(".plan__box", li).textContent = li.classList.contains("active") ? "◐" : li.classList.contains("done") ? "✓" : "○";
    });
  }

  function renderHero() {
    const p = CV.profile;
    $("#hero-name").textContent = p.name;
    $("#hero-role").textContent = `${t(p.role)} · ${t(p.location)}`;
    $("#hero-tag").textContent = t(p.tagline);
    $("#hero-links").replaceChildren(...links());
    $("#skip").textContent = ui().skip;
    if (bootFinished) $("#scroll-hint").textContent = ui().bootDone;
  }

  function renderAbout() {
    $("#about-body").replaceChildren(...t(CV.profile.about).map((line, i) => h("p", { "data-n": i + 1, text: line })));
  }

  function renderAI() {
    $("#ai-intro").textContent = ui().aiIntro;
    $$("[data-loop]").forEach((el) => (el.textContent = ui().loop[el.dataset.loop]));
    const feats = CV.projects.filter((p) => p.featured);
    $("#featured").replaceChildren(...feats.map((p) => {
      const [fn, ...rest] = p.signature.split("(");
      return h("article", { class: `agent reveal${p.stage === "concept" ? " concept" : ""}` },
        h("div", { class: "agent__sig" }, h("b", { text: fn }), `(${rest.join("(")}`),
        statusLine(p),
        h("p", { text: t(p.desc) }),
        h("div", { class: "card__foot" },
          h("div", { class: "tags" }, p.tags.map((tg) => h("span", { class: "tag", text: tg }))),
          repoLink(p)));
    }));
  }

  const repoUrl = (p) => `https://github.com/${CV.profile.handle}/${p.name}${p.branch ? `/tree/${p.branch}` : ""}`;
  const extLink = (href, text) => h("a", { href, target: "_blank", rel: "noopener", text });
  const repoLink = (p) => h("span", { class: "repo-links" },
    p.demo ? extLink(p.demo, ui().viewDemo) : null,
    p.private ? h("span", { class: "private-label", text: ui().privateRepo }) : extLink(repoUrl(p), ui().viewRepo));
  const statusLine = (p) => p.status
    ? h("div", { class: `proj-status${p.status.running ? " running" : ""}` },
        p.status.running ? spinner() : h("span", { "aria-hidden": "true", text: "◆" }), ` ${t(p.status.text)}`)
    : null;

  function renderProjects() {
    const cats = ["all", ...Object.keys(CV.categories)];
    $("#filters").replaceChildren(...cats.map((c) => {
      const n = c === "all" ? CV.projects.length : CV.projects.filter((p) => p.category === c).length;
      const b = h("button", { class: `chip${filter === c ? " on" : ""}`, type: "button", role: "tab", "aria-selected": filter === c,
        text: `${c === "all" ? ui().filterAll : t(CV.categories[c])} (${n})` });
      b.addEventListener("click", () => { filter = c; renderProjects(); observeReveals(); });
      return b;
    }));
    $("#cards").replaceChildren(...CV.projects.map((p) =>
      h("article", { class: `card reveal${p.stage === "concept" ? " concept" : ""}${filter !== "all" && p.category !== filter ? " hide" : ""}` },
        h("div", { class: "card__top" },
          h("span", { class: "card__cat", text: `#${t(CV.categories[p.category])}` }),
          p.featured ? h("span", { class: "card__feat", text: `★ ${ui().featured}` }) : null,
          p.stage === "concept" ? h("span", { class: "card__stage", text: `◌ ${ui().concept}` }) : null),
        h("h3", { class: "card__name", text: p.display || p.name }),
        h("code", { class: "card__sig", text: p.signature }),
        statusLine(p),
        h("p", { text: t(p.desc) }),
        h("div", { class: "tags" }, p.tags.map((tg) => h("span", { class: "tag", text: tg }))),
        h("div", { class: "card__foot" },
          h("span", { class: "lang", style: `--lc:${LANG_COLORS[p.lang] || "#888"}`, text: p.lang }),
          repoLink(p)))));
  }

  const ym = (str) => { const [y, m] = str.split("-").map(Number); return { y, m }; };
  function fmtMonth(str) {
    const { y, m } = ym(str);
    return new Intl.DateTimeFormat(lang, { month: "short", year: "numeric" }).format(new Date(y, m - 1, 1)).replace(".", "");
  }
  function fmtDuration(start, end) {
    const s0 = ym(start);
    const now = new Date();
    const e0 = end ? ym(end) : { y: now.getFullYear(), m: now.getMonth() + 1 };
    const total = (e0.y - s0.y) * 12 + (e0.m - s0.m) + 1;
    const yrs = Math.floor(total / 12), mos = total % 12;
    const plural = (n, [one, many]) => `${n} ${n === 1 ? one : many}`;
    return [yrs && plural(yrs, ui().yr), mos && plural(mos, ui().mo)].filter(Boolean).join(" ");
  }

  /* braille spinner shared by every running process */
  const SPIN = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
  let spinFrame = 0;
  const spinner = (cls = "") => h("span", { class: `spin ${cls}`.trim(), "aria-hidden": "true", text: reduced ? "◐" : SPIN[spinFrame] });
  if (!reduced) setInterval(() => {
    spinFrame = (spinFrame + 1) % SPIN.length;
    document.querySelectorAll(".spin").forEach((el) => (el.textContent = SPIN[spinFrame]));
  }, 80);

  function renderExperience() {
    const jobs = CV.profile.experience;
    $("#timeline").replaceChildren(...jobs.map((j, i) => {
      const period = `${fmtMonth(j.start)} — ${j.end ? fmtMonth(j.end) : ui().present} · ${fmtDuration(j.start, j.end)}`;
      const threads = (j.threads || []).length
        ? h("ul", { class: "threads" }, j.threads.map((th, k, arr) =>
            h("li", { class: `thread ${th.status}` },
              h("span", { class: "thread__branch", text: k === arr.length - 1 ? "└─" : "├─" }),
              h("span", { class: "thread__name", text: th.name }),
              th.status === "running" ? spinner("thread__dot") : h("span", { class: "thread__dot", text: "✓" }),
              h("span", { class: "thread__text", text: t(th.text) }),
              th.status === "running" ? h("span", { class: "thread__bar", "aria-hidden": "true" }) : null)))
        : null;
      return h("li", { class: `job reveal ${j.status}` },
        h("div", { class: "job__head" },
          h("span", { class: "job__pid", text: `pid ${4000 - i * 317} · ${period}` }),
          j.status === "running"
            ? h("span", { class: "job__status running" }, spinner(), ` ${ui().running}`)
            : h("span", { class: "job__status done", text: `✓ ${ui().done}` })),
        h("h3", { text: j.company }),
        h("div", { class: "job__role", text: `${t(j.role)}${j.place ? " · " + j.place : ""}` }),
        h("p", { text: t(j.summary) }),
        threads,
        h("div", { class: "tags" }, j.tags.map((tg) => h("span", { class: "tag", text: tg }))));
    }));
  }

  function renderEducation() {
    $("#education-body").replaceChildren(...CV.profile.education.map((e) =>
      h("article", { class: "edu reveal" },
        h("div", { class: "edu__id", text: `dataset: ${e.id}` }),
        h("h3", { text: t(e.title) }),
        h("div", { class: "edu__school", text: `${e.school} · ${e.years}` }),
        h("div", { class: "tags" }, e.tags.map((tg) => h("span", { class: "tag", text: tg }))))));
  }

  function renderSkills() {
    $("#skills-body").replaceChildren(...CV.profile.skills.map((g) =>
      h("div", { class: "skill-group reveal" },
        h("h3", { text: t(g.group).toLowerCase().replace(/\s+/g, "_") }),
        h("div", { class: "tags" }, g.items.map((s) => h("span", { class: "tag", text: s }))))));
  }

  function renderContact() {
    $("#contact-text").textContent = ui().contactText;
    $("#ask-input").placeholder = ui().askPlaceholder;
    $("#ask-send").textContent = ui().send;
    $("#contact-links").replaceChildren(...links());
    $("#footer").textContent = `// ${ui().footer}  ·  © ${new Date().getFullYear()} ${CV.profile.handle}`;
  }
  $("#ask").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = $("#ask-input").value.trim();
    const { email, github } = CV.profile.links;
    if (email) location.href = `mailto:${email}?subject=${encodeURIComponent(lang === "es" ? "Hola desde tu CV" : "Hello from your CV")}&body=${encodeURIComponent(q)}`;
    else window.open(github, "_blank", "noopener");
  });

  function render() {
    document.documentElement.lang = lang;
    $("#lang-toggle").innerHTML = lang === "es" ? "<b>ES</b> / en" : "es / <b>EN</b>";
    renderPlan(); renderStepHeads(); renderHero(); renderAbout(); renderAI();
    renderProjects(); renderExperience(); renderEducation(); renderSkills(); renderContact();
    observeReveals();
  }

  /* ───────── boot terminal ───────── */
  const KEY = { think: "▸ think", call: "⚙ call", ok: "✓ result", done: "■ done" };
  const term = $("#term");
  const line = (kind, text = "") =>
    h("div", { class: `tl ${kind}` }, h("span", { class: "tl__k", text: KEY[kind] }), h("span", { class: "tl__v", text }));

  function renderBootStatic() {
    term.replaceChildren(...ui().boot.map(([k, v]) => line(k, v)), line("done", ui().bootDone));
    finishBoot();
  }
  function finishBoot() {
    bootFinished = true;
    $("#hero").classList.add("show");
    const hint = $("#scroll-hint");
    hint.textContent = ui().bootDone;
    hint.classList.add("show");
    $("#skip").hidden = true;
  }

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let skipped = false;
  $("#skip").addEventListener("click", () => { skipped = true; renderBootStatic(); });

  async function runBoot() {
    if (reduced) return renderBootStatic();
    await sleep(350);
    for (const [kind, text] of ui().boot) {
      if (skipped) return;
      const el = line(kind);
      const v = $(".tl__v", el);
      v.classList.add("caret");
      term.append(el);
      const speed = kind === "think" ? 18 : 11;
      for (let i = 0; i <= text.length; i++) {
        if (skipped) return;
        v.textContent = text.slice(0, i);
        await sleep(speed + Math.random() * 14);
      }
      v.classList.remove("caret");
      await sleep(kind === "call" ? 520 : 260);
    }
    if (skipped) return;
    term.append(line("done", ui().bootDone));
    finishBoot();
  }

  /* ───────── scroll: reveal + plan progress ───────── */
  const revealIO = "IntersectionObserver" in window
    ? new IntersectionObserver((ents) => ents.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); revealIO.unobserve(e.target); }
      }), { threshold: 0.12 })
    : null;
  function observeReveals() {
    $$(".reveal:not(.in)").forEach((el) => (revealIO ? revealIO.observe(el) : el.classList.add("in")));
  }

  if ("IntersectionObserver" in window) {
    const secIO = new IntersectionObserver((ents) => {
      ents.forEach((e) => {
        if (!e.isIntersecting) return;
        const idx = SECTIONS.indexOf(e.target.id);
        $$("#plan li").forEach((li, i) => {
          li.classList.toggle("active", i === idx);
          li.classList.toggle("done", i < idx || li.classList.contains("done") && i !== idx);
        });
        updatePlanBoxes();
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    SECTIONS.forEach((id) => secIO.observe(document.getElementById(id)));
  }

  /* ───────── background: drifting tokens ───────── */
  function tokensBg() {
    const c = $("#tokens");
    const ctx = c.getContext("2d");
    if (!ctx || reduced) return;
    const WORDS = ["think", "tool_call", "observe", "{ }", "plan()", "->", "memory", "LLM", "agent", "<|end|>", "act", "0.7", "embed", "reflect", "ctx", "∑", "json"];
    let W, H, parts;
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      W = c.width = innerWidth * dpr; H = c.height = innerHeight * dpr;
      c.style.width = innerWidth + "px"; c.style.height = innerHeight + "px";
      const n = Math.round(Math.min(46, innerWidth / 32));
      parts = Array.from({ length: n }, () => ({
        x: Math.random() * W, y: Math.random() * H, s: (0.15 + Math.random() * 0.4) * dpr,
        w: WORDS[(Math.random() * WORDS.length) | 0], a: 0.15 + Math.random() * 0.5, f: (10 + Math.random() * 6) * dpr,
      }));
    };
    resize();
    addEventListener("resize", resize);
    const tick = () => {
      const col = getComputedStyle(document.documentElement).getPropertyValue("--acc").trim() || "#39ff9c";
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = col;
      for (const p of parts) {
        p.y -= p.s;
        if (p.y < -20) { p.y = H + 20; p.x = Math.random() * W; }
        ctx.globalAlpha = p.a;
        ctx.font = `${p.f}px JetBrains Mono, monospace`;
        ctx.fillText(p.w, p.x, p.y);
      }
      requestAnimationFrame(tick);
    };
    tick();
  }

  render();
  runBoot();
  tokensBg();
})();
