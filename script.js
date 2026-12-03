/* Portfolio interactions. Content lives in content.js. */
(() => {
  const S = window.SITE || {};
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const showSample = S.showSampleBadges !== false;
  const sampleTag = (item) => (item && item.sample && showSample ? '<span class="sample">Sample</span>' : "");
  const initialsOf = (name) => String(name || "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
  const categories = S.categories || [];
  const catLabel = (key) => (categories.find((c) => c.key === key) || {}).label || key;
  const catIndex = (key) => Math.max(0, categories.findIndex((c) => c.key === key)) + 1;

  /* ---------------- Text bindings ---------------- */
  $$("[data-bind]").forEach((el) => {
    const v = S[el.dataset.bind];
    if (v) el.textContent = v; else if (el.dataset.bind === "quote") el.hidden = true;
  });
  if (S.name && S.name !== "Your Name") document.title = `${S.name} · Portfolio`;
  $("#year").textContent = new Date().getFullYear();

  /* ---------------- Resume buttons ---------------- */
  $$("[data-resume]").forEach((a) => {
    if (S.resume) { a.href = S.resume; a.hidden = false; } else a.remove();
  });

  /* ---------------- Social icons ---------------- */
  const SOCIAL_ICONS = {
    email: '<svg class="s-ico line" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3.5 7.5 12 13l8.5-5.5"/></svg>',
    linkedin: '<svg class="s-ico fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.55 4.78 5.85V21h-4v-5.3c0-1.25-.02-2.9-1.83-2.9-1.84 0-2.12 1.38-2.12 2.8V21h-4.45z"/></svg>',
    facebook: '<svg class="s-ico fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-7.5H16l.4-3H13.5V8.6c0-.85.25-1.45 1.5-1.45h1.6V4.5c-.3-.04-1.2-.12-2.3-.12-2.3 0-3.85 1.4-3.85 3.95v2.17H8v3h2.45V21z"/></svg>',
    tiktok: '<svg class="s-ico fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M16.3 3c.35 2.05 1.65 3.5 3.9 3.7v3.2c-1.45.1-2.75-.35-3.9-1.05v6.15c0 3.2-2.6 5.6-5.75 5.6A5.6 5.6 0 0 1 4.9 15c0-3.3 2.8-5.85 6.15-5.55v3.35c-1.35-.3-2.8.75-2.8 2.2 0 1.25 1.05 2.3 2.4 2.3 1.4 0 2.4-1.05 2.4-2.4V3z"/></svg>',
    whatsapp: '<svg class="s-ico line" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.6 20.4l1.25-4.1A8.4 8.4 0 1 1 8 19.3z"/><path d="M9.2 8.3c-.4 2.9 3.6 6.9 6.5 6.5l.8-1.3-1.9-1-1 .8a4.6 4.6 0 0 1-2.4-2.4l.8-1-1-1.9z"/></svg>',
    onlinejobs: '<svg class="s-ico line" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7.5" width="18" height="12" rx="2.5"/><path d="M8.5 7.5V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5M3 12.5h18M11 12.5v1.5h2v-1.5"/></svg>',
    link: '<svg class="s-ico line" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/></svg>'
  };
  const socials = (S.socials || []).filter((x) => x.url);
  const linkAttrs = (x) => (/^(mailto|tel):/i.test(x.url) ? "" : ' target="_blank" rel="noopener"');
  const iconFor = (x) => SOCIAL_ICONS[x.icon] || SOCIAL_ICONS.link;
  $("#heroSocials").innerHTML = socials
    .map((x) => `<li><a href="${esc(x.url)}"${linkAttrs(x)} aria-label="${esc(x.label)}" title="${esc(x.label)}">${iconFor(x)}</a></li>`).join("");

  /* ---------------- Hero ---------------- */
  const roleLines = Array.isArray(S.role) ? S.role : [S.role || ""];
  $("#heroTitle").innerHTML = roleLines
    .map((line, i) => `<span class="line"><span class="word" style="animation-delay:${0.25 + i * 0.12}s">${esc(line)}</span></span>`)
    .join("");

  const portrait = $("#heroPortrait");
  const frame = document.createElement("div");
  frame.className = "portrait-frame";
  if (S.photo) frame.classList.add("has-photo");
  frame.innerHTML = S.photo
    ? `<span class="portrait-glow" aria-hidden="true"></span><img src="${esc(S.photo)}" alt="Portrait of ${esc(S.name)}" loading="eager" fetchpriority="high">`
    : `<svg viewBox="0 0 400 500" role="img" aria-label="Portrait placeholder">
        <defs>
          <radialGradient id="pg" cx="50%" cy="38%" r="62%">
            <stop offset="0" stop-color="#F5D0FE" stop-opacity=".95"/>
            <stop offset=".45" stop-color="#D946EF" stop-opacity=".55"/>
            <stop offset="1" stop-color="#9333EA" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="rim" x1="0" x2="1">
            <stop offset="0" stop-color="#F0ABFC"/><stop offset="1" stop-color="#9333EA" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <circle cx="210" cy="200" r="200" fill="url(#pg)"/>
        <g fill="#0C0716">
          <ellipse cx="200" cy="190" rx="74" ry="86"/>
          <path d="M126 168 C128 104 178 86 210 92 C258 98 286 134 278 186 C270 150 246 130 214 128 C182 126 150 142 126 168Z"/>
          <path d="M168 262 H232 V312 H168Z"/>
          <path d="M40 500 C44 378 110 318 200 312 C290 318 356 378 360 500Z"/>
        </g>
        <path d="M126 196 C128 240 152 268 182 276" fill="none" stroke="url(#rim)" stroke-width="3" stroke-linecap="round"/>
        <path d="M62 470 C70 400 112 352 168 336" fill="none" stroke="url(#rim)" stroke-width="3" stroke-linecap="round"/>
      </svg>`;
  portrait.prepend(frame);
  const orbit = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  orbit.setAttribute("class", "orbit");
  orbit.setAttribute("viewBox", "0 0 100 100");
  orbit.setAttribute("aria-hidden", "true");
  orbit.innerHTML = '<circle cx="50" cy="50" r="49"/>';
  portrait.prepend(orbit);

  const stats = [
    ...(S.yearsExperience ? [{ n: S.yearsExperience, label: "Years experience" }] : [{ n: (S.projects || []).length, label: "Projects shown" }]),
    { n: categories.length, label: "Disciplines" },
    { n: (S.tools || []).length, label: "Tools in rotation" }
  ];
  $("#heroStats").innerHTML =
    stats.map((s) => `<div class="stat"><dt>${esc(s.label)}</dt><dd data-count="${s.n}">${s.n}</dd></div>`).join("") +
    `<div class="stat scroll-cue"><a href="#tools"><span class="mouse" aria-hidden="true"></span>Scroll</a></div>`;

  if (!reduceMotion) {
    $$("[data-count]").forEach((el) => {
      const raw = el.dataset.count; const end = parseFloat(raw) || 0; const suffix = raw.replace(/^[\d.]+/, "");
      const start = performance.now() + 500; const dur = 1400;
      el.textContent = "0" + suffix;
      const tick = (t) => {
        const p = Math.max(0, Math.min(1, (t - start) / dur));
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  const heroCard = $("#heroCard");
  if (finePointer && !reduceMotion) {
    heroCard.addEventListener("pointermove", (e) => {
      const r = heroCard.getBoundingClientRect();
      heroCard.style.setProperty("--sx", `${((e.clientX - r.left) / r.width) * 100}%`);
      heroCard.style.setProperty("--sy", `${((e.clientY - r.top) / r.height) * 100}%`);
    });
  }

  /* ---------------- Tools marquee ---------------- */
  const tools = S.tools || [];
  const toolMono = (t) => {
    const clean = t.replace(/[^A-Za-z0-9+ ]/g, " ").trim();
    const parts = clean.split(/\s+/);
    return (parts.length > 1 ? parts[0][0] + parts[1][0] : clean.slice(0, 2)).toUpperCase();
  };
  const toolHTML = tools.map((t) => `<span class="tool"><span class="tool-badge" aria-hidden="true">${esc(toolMono(t))}</span>${esc(t)}</span>`).join("");
  const toolTrack = $("#toolTrack");
  toolTrack.innerHTML = toolHTML + toolHTML.replace(/class="tool"/g, 'class="tool" aria-hidden="true"');

  const star = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0l2.6 8.4L23 12l-8.4 3.6L12 24l-2.6-8.4L1 12l8.4-3.6z"/></svg>';
  const discHTML = categories.map((c) => `<span class="tick">${esc(c.label)} ${star}</span>`).join("");
  $("#discTrack").innerHTML = discHTML + discHTML;

  /* ---------------- CTA band ---------------- */
  const svcs = S.services || [];
  $("#ctaTags").innerHTML = svcs.flatMap((x) => (x.items || []).slice(0, 2)).slice(0, 6).map((t) => `<li>${esc(t)}</li>`).join("");
  const ctaIcons = {
    web: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/></svg>',
    content: '<svg viewBox="0 0 24 24"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 9.5l3 2-3 2z"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3.5 7l8.5 6 8.5-6"/></svg>',
    chip: '<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>',
    code: '<svg viewBox="0 0 24 24"><path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/></svg>'
  };
  $("#ctaVisual").insertAdjacentHTML("beforeend", svcs.slice(0, 4)
    .map((x, i) => `<span class="float-chip fc${i + 1}" style="--d:${i}"><i>${ctaIcons[x.icon] || ctaIcons.web}</i>${esc(x.title)}</span>`).join(""));
  const ctaStar = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0l2.6 8.4L23 12l-8.4 3.6L12 24l-2.6-8.4L1 12l8.4-3.6z"/></svg>';
  const ctaWords = ["Let's build it", "Websites", "Funnels", "Short-form video", "Let's work together", "Email", "Engineering"];
  const ctaHTML = ctaWords.map((w) => `<span class="tick">${esc(w)} ${ctaStar}</span>`).join("");
  $("#ctaTrack").innerHTML = ctaHTML + ctaHTML;

  const setDurations = () => {
    $$(".track").forEach((tr) => {
      const half = tr.scrollWidth / 2;
      const speed = tr.id === "toolTrack" ? 55 : 70; // px per second
      tr.style.setProperty("--dur", `${Math.max(20, half / speed)}s`);
    });
  };
  setDurations();
  document.fonts && document.fonts.ready.then(setDurations);

  /* ---------------- Services ---------------- */
  const icons = {
    web: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/></svg>',
    content: '<svg viewBox="0 0 24 24"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 9.5l3 2-3 2z"/></svg>',
    code: '<svg viewBox="0 0 24 24"><path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3.5 7l8.5 6 8.5-6"/></svg>',
    chip: '<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>'
  };
  $("#servicesGrid").innerHTML = (S.services || [])
    .map((s) => `<article class="service reveal">
        <div class="service-icon" aria-hidden="true">${icons[s.icon] || icons.web}</div>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.text)}</p>
        <ul>${(s.items || []).map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
      </article>`)
    .join("");

  /* ---------------- Project artwork ---------------- */
  const wave = () => {
    let out = '<g class="wave">';
    for (let i = 0; i < 20; i++) {
      const h = 10 + Math.round(Math.abs(Math.sin(i * 1.7)) * 34);
      out += `<rect x="${82 + i * 12}" y="${222 - h / 2}" width="6" height="${h}" rx="3" style="animation-delay:${(i % 7) * 0.12}s"/>`;
    }
    return out + "</g>";
  };
  const codeLines = () => {
    const rows = [[84, 70, "f"], [100, 120, "g"], [100, 90, "f2"], [116, 140, "g"], [116, 60, "f"], [100, 100, "g"], [84, 40, "f2"]];
    return rows.map(([x, w, c], i) => `<rect class="${c}" x="${x}" y="${78 + i * 18}" width="${w}" height="8" rx="4"/>`).join("") +
      '<rect class="f blink" x="130" y="204" width="9" height="12"/>';
  };
  const chipPins = () => {
    let o = "";
    for (let i = 0; i < 5; i++) {
      const y = 104 + i * 13;
      o += `<line class="s2" x1="146" y1="${y}" x2="160" y2="${y}"/><line class="s2" x1="240" y1="${y}" x2="254" y2="${y}"/>`;
    }
    for (let i = 0; i < 4; i++) {
      const x = 172 + i * 18;
      o += `<line class="s2" x1="${x}" y1="82" x2="${x}" y2="95"/><line class="s2" x1="${x}" y1="165" x2="${x}" y2="178"/>`;
    }
    for (let i = 0; i < 12; i++) o += `<rect class="s2" x="${104 + i * 16}" y="192" width="8" height="8" rx="1"/>`;
    return o;
  };
  const pcbPads = () => {
    let o = "";
    for (let i = 0; i < 5; i++) o += `<rect class="f" x="${206 + i * 11}" y="104" width="6" height="8" rx="1"/><rect class="f" x="${206 + i * 11}" y="148" width="6" height="8" rx="1"/>`;
    return o;
  };
  const ART = {
    websites: `<rect class="sp s" x="70" y="40" width="260" height="180" rx="10"/><line class="s" x1="70" y1="64" x2="330" y2="64"/>
      <circle class="f" cx="86" cy="52" r="4"/><circle class="g" cx="100" cy="52" r="4"/><circle class="g" cx="114" cy="52" r="4"/>
      <rect class="sp s2" x="140" y="46" width="140" height="12" rx="6"/>
      <rect class="f" x="88" y="80" width="118" height="14" rx="3"/><rect class="g" x="88" y="102" width="92" height="7" rx="3"/><rect class="g" x="88" y="114" width="72" height="7" rx="3"/>
      <rect class="f2" x="88" y="128" width="56" height="18" rx="9"/><rect class="face s" x="222" y="80" width="90" height="66" rx="6"/>
      <path class="s2" d="M228 138 L254 112 L272 128 L284 118 L306 138"/><circle class="f" cx="292" cy="96" r="6"/>
      <rect class="s2" x="88" y="160" width="68" height="44" rx="6"/><rect class="s2" x="166" y="160" width="68" height="44" rx="6"/><rect class="s2" x="244" y="160" width="68" height="44" rx="6"/>`,
    newsletters: `<rect class="sp s" x="54" y="78" width="140" height="100" rx="8"/><path class="s" d="M54 86 L124 136 L194 86"/>
      <path class="s dash" d="M196 128 C 210 128 206 100 214 96"/>
      <rect class="sp s" x="216" y="34" width="132" height="192" rx="8"/><rect class="f" x="228" y="48" width="108" height="34" rx="4"/>
      <rect class="g" x="228" y="94" width="108" height="6" rx="3"/><rect class="g" x="228" y="106" width="88" height="6" rx="3"/><rect class="g" x="228" y="118" width="98" height="6" rx="3"/>
      <rect class="face s2" x="228" y="132" width="108" height="42" rx="4"/><rect class="g" x="228" y="184" width="96" height="6" rx="3"/>
      <rect class="f2" x="228" y="198" width="52" height="14" rx="7"/><text class="t" x="62" y="64">ISSUE 042</text>`,
    videos: `<rect class="sp s" x="150" y="22" width="100" height="216" rx="16"/><rect class="face" x="158" y="38" width="84" height="176" rx="8"/>
      <circle class="f" cx="200" cy="108" r="20"/><path class="fi" d="M194 98 L210 108 L194 118Z"/>
      <rect class="f2" x="168" y="162" width="64" height="8" rx="4"/><rect class="g" x="176" y="176" width="48" height="8" rx="4"/>
      <line class="s2" x1="166" y1="200" x2="234" y2="200"/><line class="s" x1="166" y1="200" x2="204" y2="200"/>
      <circle class="s2" cx="274" cy="96" r="9"/><circle class="s2" cx="274" cy="124" r="9"/><circle class="s2" cx="274" cy="152" r="9"/>
      <text class="t" x="82" y="56">9:16</text><text class="t" x="82" y="74">0:15</text>`,
    funnels: `<path class="face s" d="M70 44 H330 L276 100 H124 Z"/><path class="face s" d="M128 110 H272 L238 152 H162 Z"/>
      <path class="f" d="M166 162 H234 L218 194 H182 Z"/><line class="s dash" x1="200" y1="198" x2="200" y2="228"/><circle class="f" cx="200" cy="234" r="6"/>
      <text class="t" x="290" y="132">LEAD</text><text class="t" x="246" y="184">SALE</text><text class="t" x="20" y="76">VISIT</text>`,
    interviews: `<rect class="sp s" x="52" y="40" width="160" height="62" rx="14"/><path class="sp s" d="M78 102 L70 124 L102 102"/>
      <rect class="f2" x="70" y="60" width="118" height="7" rx="3"/><rect class="g" x="70" y="76" width="84" height="7" rx="3"/>
      <rect class="face s" x="188" y="116" width="160" height="62" rx="14"/><path class="face s" d="M322 178 L330 198 L300 178"/>
      <rect class="f" x="206" y="136" width="120" height="7" rx="3"/><rect class="g" x="206" y="152" width="90" height="7" rx="3"/>
      <circle class="f glow" cx="44" cy="150" r="5"/><text class="t" x="56" y="154">REC 00:42:10</text>${wave()}`,
    code: `<rect class="sp s" x="60" y="34" width="280" height="194" rx="10"/><line class="s" x1="60" y1="58" x2="340" y2="58"/>
      <circle class="f" cx="76" cy="46" r="4"/><circle class="g" cx="90" cy="46" r="4"/><circle class="g" cx="104" cy="46" r="4"/>
      <text class="t" x="270" y="50">main.py</text>${codeLines()}
      <line class="s2" x1="76" y1="72" x2="76" y2="212"/>`,
    hardware: `<rect class="face s" x="70" y="48" width="260" height="166" rx="12"/><rect class="sp s" x="160" y="95" width="80" height="70" rx="4"/>
      <circle class="g" cx="172" cy="106" r="3"/><text class="t" x="174" y="138">MCU</text>${chipPins()}
      <path class="s" d="M254 117 H284 V82 H294"/><circle class="f glow" cx="302" cy="82" r="7"/>
      <rect class="sp s" x="54" y="108" width="24" height="40" rx="3"/><path class="s" d="M78 128 H146"/>
      <circle class="s2" cx="86" cy="62" r="5"/><circle class="s2" cx="314" cy="62" r="5"/><circle class="s2" cx="86" cy="200" r="5"/><circle class="s2" cx="314" cy="200" r="5"/>`,
    cad: `<path class="face s" d="M200 46 L292 96 L200 146 L108 96 Z"/><path class="sp s" d="M108 96 L108 176 L200 226 L200 146 Z"/>
      <path class="face s" d="M292 96 L292 176 L200 226 L200 146 Z"/><ellipse class="sp s" cx="200" cy="96" rx="30" ry="16"/>
      <path class="s2" d="M92 102 V182 M86 102 H98 M86 182 H98"/><text class="t" x="58" y="146">80</text>
      <path class="s2" d="M206 34 L300 84 M204 40 L210 28 M298 90 L304 78"/><text class="t" x="262" y="48">120</text>
      <path class="s2 dash" d="M200 146 V226"/><text class="t" x="304" y="214">ISO</text>`,
    logic: `<line class="s" x1="66" y1="84" x2="120" y2="84"/><line class="s" x1="66" y1="112" x2="120" y2="112"/>
      <path class="sp s" d="M120 68 H148 A30 30 0 0 1 148 128 H120 Z"/><line class="s" x1="178" y1="98" x2="214" y2="98"/>
      <line class="s" x1="66" y1="164" x2="128" y2="164"/><line class="s" x1="66" y1="192" x2="128" y2="192"/>
      <path class="sp s" d="M118 148 Q138 178 118 208 Q168 208 190 178 Q168 148 118 148 Z"/><line class="s" x1="190" y1="178" x2="214" y2="178"/>
      <path class="s" d="M214 98 V124 H240 M214 178 V156 H240"/><path class="sp s" d="M240 110 H262 A30 30 0 0 1 262 170 H240 Z"/>
      <line class="s" x1="292" y1="140" x2="332" y2="140"/><circle class="f glow" cx="340" cy="140" r="7"/>
      <circle class="f2" cx="64" cy="84" r="4"/><circle class="f2" cx="64" cy="112" r="4"/><circle class="g" cx="64" cy="164" r="4"/><circle class="f2" cx="64" cy="192" r="4"/>
      <text class="t" x="40" y="88">A</text><text class="t" x="40" y="116">B</text><text class="t" x="40" y="168">C</text><text class="t" x="40" y="196">D</text><text class="t" x="324" y="166">Y</text>`,
    pcb: `<rect class="sp s2" x="44" y="30" width="312" height="200" rx="14"/>
      <circle class="s2" cx="64" cy="50" r="7"/><circle class="s2" cx="336" cy="50" r="7"/><circle class="s2" cx="64" cy="210" r="7"/><circle class="s2" cx="336" cy="210" r="7"/>
      <path class="s" d="M92 72 H150 L170 92 H206 M92 104 H134 L150 120 V188 M262 104 H296 L314 86 M262 156 H300 L318 174 M230 156 V198 H128 M92 150 H120"/>
      <rect class="sp s2" x="200" y="112" width="60" height="36" rx="3"/>${pcbPads()}
      <circle class="fi s" cx="92" cy="72" r="5"/><circle class="fi s" cx="92" cy="104" r="5"/><circle class="fi s" cx="92" cy="150" r="5"/>
      <circle class="fi s" cx="314" cy="86" r="5"/><circle class="fi s" cx="318" cy="174" r="5"/><circle class="fi s" cx="128" cy="198" r="5"/>
      <text class="t" x="210" y="134">U1</text><text class="t" x="290" y="216">REV A</text>`
  };
  const artFor = (p) => p.image
    ? `<img src="${esc(p.image)}" alt="" loading="lazy" style="width:100%;height:100%;object-fit:cover">`
    : `<svg class="art" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${ART[p.category] || ART.code}</svg>`;

  /* ---------------- Projects ---------------- */
  const projects = S.projects || [];
  const grid = $("#projectGrid");
  grid.innerHTML = projects
    .map((p, i) => `<button class="card reveal" type="button" data-cat="${esc(p.category)}" data-index="${i}" aria-haspopup="dialog">
        <div class="card-art">${artFor(p)}</div>
        <div class="card-body">
          <div class="card-meta"><span class="mono-label">Fig. ${String(catIndex(p.category)).padStart(2, "0")} &middot; ${esc(catLabel(p.category))}</span>${sampleTag(p)}</div>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.summary)}</p>
          <div class="card-foot"><ul class="tags">${(p.tools || []).slice(0, 3).map((t) => `<li>${esc(t)}</li>`).join("")}</ul><span class="card-open">Details <span class="arr" aria-hidden="true">&rarr;</span></span></div>
        </div>
      </button>`)
    .join("");

  const counts = projects.reduce((m, p) => ((m[p.category] = (m[p.category] || 0) + 1), m), {});
  const filters = $("#filters");
  filters.innerHTML = [{ key: "all", label: "All" }, ...categories]
    .map((c) => `<button class="filter" type="button" data-filter="${esc(c.key)}" aria-pressed="${c.key === "all"}">${esc(c.label)}<span class="count">${c.key === "all" ? projects.length : counts[c.key] || 0}</span></button>`)
    .join("");

  const applyFilter = (key) => {
    $$(".filter", filters).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === key)));
    let shown = 0;
    $$(".card", grid).forEach((card) => {
      const match = key === "all" || card.dataset.cat === key;
      card.hidden = !match;
      card.classList.remove("enter", "is-pre");
      if (match) {
        card.style.setProperty("--i", shown++);
        if (!reduceMotion) { void card.offsetWidth; card.classList.add("enter"); }
      }
    });
    $("#emptyState").hidden = shown > 0;
    // Keep the 3-column grid free of a lone last card: widen one or two cards when needed
    const visible = $$(".card", grid).filter((c) => !c.hidden);
    visible.forEach((c) => c.classList.remove("wide"));
    const r = visible.length % 3;
    if (visible.length > 3 && r === 1) [0, 6].forEach((i) => visible[i] && visible[i].classList.add("wide"));
    if (visible.length > 3 && r === 2) visible[0].classList.add("wide");
  };
  applyFilter("all");
  filters.addEventListener("click", (e) => {
    const b = e.target.closest(".filter");
    if (b) applyFilter(b.dataset.filter);
  });

  // Tilt on hover
  if (finePointer && !reduceMotion) {
    grid.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty("--ry", `${x * 6}deg`);
      card.style.setProperty("--rx", `${-y * 6}deg`);
    });
    grid.addEventListener("pointerout", (e) => {
      const card = e.target.closest(".card");
      if (card && !card.contains(e.relatedTarget)) { card.style.setProperty("--rx", "0deg"); card.style.setProperty("--ry", "0deg"); }
    });
  }

  // Modal
  const modal = $("#projectModal");
  let lastFocus = null;
  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;
    const p = projects[+card.dataset.index];
    lastFocus = card;
    $("#modalArt").innerHTML = artFor(p);
    $("#modalMeta").innerHTML = `${esc(catLabel(p.category))}${p.year ? " &middot; " + esc(p.year) : ""} ${sampleTag(p)}`;
    $("#modalTitle").textContent = p.title;
    $("#modalDetails").textContent = p.details || p.summary;
    $("#modalTools").innerHTML = (p.tools || []).map((t) => `<li>${esc(t)}</li>`).join("");
    const link = $("#modalLink");
    link.hidden = !p.link;
    if (p.link) link.href = p.link;
    if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
  });
  const closeModal = () => { modal.close ? modal.close() : modal.removeAttribute("open"); };
  $("#modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  modal.addEventListener("close", () => lastFocus && lastFocus.focus());

  /* ---------------- Short-form videos in phones ---------------- */
  const playIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>';
  const soundIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path class="off" d="M17 9l5 6M22 9l-5 6"/><path class="on" d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
  const handle = "@" + String(S.name || "you").toLowerCase().replace(/[^a-z0-9]+/g, "");
  const phonesEl = $("#phones");
  phonesEl.innerHTML = (S.videos || []).map((v, i) => {
    let screen;
    if (v.src) {
      screen = `<video src="${esc(v.src)}" ${v.poster ? `poster="${esc(v.poster)}"` : ""} muted loop playsinline preload="metadata" aria-label="${esc(v.title)}"></video>
        <div class="phone-ui"><div class="phone-row"><span class="phone-handle">${esc(handle)}</span>
        <button class="phone-btn" type="button" aria-pressed="false" aria-label="Turn sound on">${soundIcon}</button></div>
        <div class="phone-bar"><span></span></div></div>`;
    } else if (v.youtube) {
      screen = `<iframe src="https://www.youtube-nocookie.com/embed/${esc(v.youtube)}?playsinline=1&rel=0&modestbranding=1" title="${esc(v.title)}" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    } else {
      screen = `<div class="phone-empty"><span class="play">${playIcon}</span><strong>Video ${i + 1}</strong><code>assets/videos/clip-${i + 1}.mp4</code></div>`;
    }
    return `<figure class="phone-card reveal" style="--d:${i}">
        <div class="phone"><span class="island" aria-hidden="true"></span><div class="phone-screen">${screen}</div></div>
        <figcaption><span class="mono-label">${esc(v.platform || "")}</span><strong>${esc(v.title || "")}</strong></figcaption>
      </figure>`;
  }).join("");

  const videos = $$("video", phonesEl);
  videos.forEach((vid) => {
    const card = vid.closest(".phone-screen");
    const btn = $(".phone-btn", card);
    const fill = $(".phone-bar span", card);
    vid.addEventListener("timeupdate", () => { if (vid.duration) fill.style.width = `${(vid.currentTime / vid.duration) * 100}%`; });
    vid.addEventListener("click", () => (vid.paused ? vid.play().catch(() => {}) : vid.pause()));
    btn.addEventListener("click", () => {
      const turnOn = vid.muted;
      videos.forEach((o) => { o.muted = true; const b = $(".phone-btn", o.closest(".phone-screen")); b.setAttribute("aria-pressed", "false"); b.setAttribute("aria-label", "Turn sound on"); });
      vid.muted = !turnOn;
      if (turnOn) { vid.play().catch(() => {}); btn.setAttribute("aria-pressed", "true"); btn.setAttribute("aria-label", "Turn sound off"); }
    });
  });
  if (videos.length && "IntersectionObserver" in window) {
    const vio = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        const vid = en.target;
        if (en.isIntersecting && en.intersectionRatio > 0.55 && !reduceMotion) vid.play().catch(() => {});
        else if (!en.isIntersecting || en.intersectionRatio < 0.3) vid.pause();
      });
    }, { threshold: [0, 0.3, 0.6] });
    videos.forEach((v) => vio.observe(v));
  }

  /* ---------------- Experience ---------------- */
  const exp = S.experience || [];
  if (!exp.length) $("#experience").hidden = true;
  if (S.yearsExperience) $("#expTitle").textContent = `${S.yearsExperience} years behind the screen`;
  $("#timeline").innerHTML = exp.map((x) => `<li class="t-item reveal">
      <p class="t-when">${esc(x.dates)}</p>
      <div class="t-what"><h3>${esc(x.role)}</h3><p class="t-org">${esc(x.org)}${x.place ? ` <span>· ${esc(x.place)}</span>` : ""}</p>
      <ul class="t-points">${(x.points || []).map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>
    </li>`).join("");
  const ed = S.education;
  if (ed) {
    $("#edu").innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/></svg>
      <p class="mono-label">Education</p><h3>${esc(ed.degree)}</h3><p>${esc(ed.school)}${ed.note ? ` · ${esc(ed.note)}` : ""}</p>`;
  } else $("#edu").hidden = true;
  $("#skills").innerHTML = (S.skills || []).map((s) => `<li>${esc(s)}</li>`).join("");

  /* ---------------- Testimonials ---------------- */
  const quoteMark = '<svg class="t-mark" viewBox="0 0 40 30" aria-hidden="true"><path d="M0 30V17C0 7 6 1.5 15 0l2 4.5C11.5 6 9 9.5 9 14h7v16H0zm22 0V17c0-10 6-15.5 15-17l2 4.5C33.5 6 31 9.5 31 14h7v16H22z"/></svg>';
  const scroller = $("#tScroller");
  const testimonials = S.testimonials || [];
  scroller.innerHTML = testimonials
    .map((t) => `<figure class="t-card" style="margin:0">
        <div>${quoteMark}<blockquote class="t-quote" style="margin:16px 0 0">${esc(t.quote)}</blockquote></div>
        <figcaption class="t-person">
          <span class="avatar">${t.photo ? `<img src="${esc(t.photo)}" alt="">` : esc(initialsOf(t.name) || "C")}</span>
          <span><span class="t-name">${esc(t.name)}</span><br><span class="t-role">${esc(t.role)}</span></span>
          ${sampleTag(t)}
        </figcaption>
      </figure>`)
    .join("");
  const tCards = () => $$(".t-card", scroller);
  const currentIndex = () => {
    const left = scroller.scrollLeft;
    let best = 0, dist = Infinity;
    tCards().forEach((c, i) => { const d = Math.abs(c.offsetLeft - scroller.offsetLeft - left); if (d < dist) { dist = d; best = i; } });
    return best;
  };
  const goTo = (i) => {
    const cards = tCards(); if (!cards.length) return;
    const n = (i + cards.length) % cards.length;
    scroller.scrollTo({ left: cards[n].offsetLeft - scroller.offsetLeft, behavior: reduceMotion ? "auto" : "smooth" });
  };
  const bar = $("#tBar");
  const updateBar = () => {
    const max = scroller.scrollWidth - scroller.clientWidth;
    const visible = scroller.clientWidth / scroller.scrollWidth;
    bar.style.width = `${Math.min(100, visible * 100)}%`;
    bar.style.transform = `translateX(${max > 0 ? (scroller.scrollLeft / max) * ((1 / visible) - 1) * 100 : 0}%)`;
  };
  scroller.addEventListener("scroll", updateBar, { passive: true });
  window.addEventListener("resize", updateBar);
  updateBar();
  $("#tPrev").addEventListener("click", () => goTo(currentIndex() - 1));
  $("#tNext").addEventListener("click", () => {
    const atEnd = scroller.scrollLeft >= scroller.scrollWidth - scroller.clientWidth - 4;
    goTo(atEnd ? 0 : currentIndex() + 1);
  });
  scroller.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); $("#tNext").click(); }
    if (e.key === "ArrowLeft") { e.preventDefault(); $("#tPrev").click(); }
  });
  if (!reduceMotion) {
    let paused = false;
    ["pointerenter", "focusin", "touchstart"].forEach((ev) => scroller.addEventListener(ev, () => (paused = true), { passive: true }));
    ["pointerleave", "focusout"].forEach((ev) => scroller.addEventListener(ev, () => (paused = false)));
    setInterval(() => { if (!paused && !document.hidden && isInView(scroller)) $("#tNext").click(); }, 6000);
  }
  function isInView(el) { const r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }

  /* ---------------- Contact ---------------- */
  if (S.email) {
    $("#contactEmail").hidden = false;
    $("#emailText").textContent = S.email;
    $("#copyEmail").addEventListener("click", async (e) => {
      const btn = e.currentTarget;
      try { await navigator.clipboard.writeText(S.email); btn.textContent = "Copied"; }
      catch { const r = document.createRange(); r.selectNodeContents($("#emailText")); const s = getSelection(); s.removeAllRanges(); s.addRange(r); btn.textContent = "Selected"; }
      setTimeout(() => (btn.textContent = "Copy"), 1800);
    });
  }
  $("#socials").innerHTML = socials
    .map((x) => `<li><a href="${esc(x.url)}"${linkAttrs(x)}><span class="s-badge">${iconFor(x)}</span><span class="s-text"><span class="s-label">${esc(x.label)}</span>${x.handle ? `<span class="s-handle">${esc(x.handle)}</span>` : ""}</span></a></li>`).join("");

  $("#topicChips").innerHTML = (S.contactTopics || [])
    .map((t, i) => `<label class="chip"><input type="radio" name="topic" id="cf-topic-${i}" value="${esc(t)}"><span>${esc(t)}</span></label>`).join("");

  const form = $("#contactForm");
  const status = $("#formStatus");
  const loadedAt = Date.now();
  const setStatus = (msg, kind) => { status.textContent = msg; status.className = "form-status" + (kind ? " " + kind : ""); };
  const fieldOK = (el) => {
    const ok = el.type === "email" ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()) : el.value.trim().length > 1;
    el.closest(".field").classList.toggle("invalid", !ok);
    return ok;
  };
  ["#cf-name", "#cf-email", "#cf-reason"].forEach((id) => $(id).addEventListener("blur", (e) => { if (e.target.value) fieldOK(e.target); }));

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (form.classList.contains("sending")) return;
    const nameEl = $("#cf-name"), emailEl = $("#cf-email"), reasonEl = $("#cf-reason");
    const valid = [nameEl, emailEl, reasonEl].map(fieldOK);
    if (valid.includes(false)) {
      setStatus(!valid[1] && valid[0] ? "Enter an email address like name@company.com." : "Fill in your name, email and reason for reaching out.", "err");
      form.querySelector(".invalid input, .invalid textarea").focus();
      return;
    }
    const topicEl = form.querySelector('input[name="topic"]:checked');
    const payload = {
      name: nameEl.value.trim(),
      email: emailEl.value.trim(),
      topic: topicEl ? topicEl.value : "",
      reason: reasonEl.value.trim(),
      company: $("#cf-company").value,
      elapsed: Date.now() - loadedAt
    };
    if (payload.company.trim() || payload.elapsed < 1000) {
      setStatus("Please check your details and try again.", "err");
      return;
    }
    form.classList.add("sending");
    $("#cfSubmit").disabled = true;
    setStatus("Sending…");
    try {
      if (!window.emailjs) throw new Error("EmailJS library did not load.");
      await window.emailjs.send("service_ig3uslm", "template_biemkzl", {
        name: payload.name,
        email: payload.email,
        topic: payload.topic || "Not specified",
        message: payload.reason,
        reason: payload.reason
      }, { publicKey: "bsisS3PHDPtm-7Whi", limitRate: { throttle: 10000 } });
      form.reset();
      form.classList.add("sent");
      setStatus(`Thanks, ${payload.name.split(" ")[0]}. Your message is in. I'll reply to ${payload.email}.`, "ok");
    } catch (error) {
      console.error("EmailJS send failed:", error.status || "", error.text || error.message);
      setStatus("Your message didn't send. Please try again in a minute.", "err");
    } finally {
      form.classList.remove("sending");
      $("#cfSubmit").disabled = false;
      setTimeout(() => form.classList.remove("sent"), 700);
    }
  });

  /* ---------------- Nav, progress, menu ---------------- */
  const nav = $("#nav");
  const progress = $("#progress");
  const onScroll = () => {
    nav.classList.toggle("scrolled", scrollY > 20);
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const menuBtn = $("#menuBtn"), menu = $("#mobileMenu");
  const setMenu = (open) => { menuBtn.setAttribute("aria-expanded", String(open)); menu.hidden = !open; menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu"); };
  menuBtn.addEventListener("click", () => setMenu(menu.hidden));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) setMenu(false); });

  if ("IntersectionObserver" in window) {
    const links = $$(".nav-links a");
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) links.forEach((a) => a.setAttribute("aria-current", String(a.getAttribute("href") === "#" + en.target.id)));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["work", "videos", "experience", "services", "testimonials", "contact"].forEach((id) => { const el = document.getElementById(id); el && spy.observe(el); });
  }

  /* ---------------- Floating shapes: scroll + pointer parallax ---------------- */
  const floaters = $$(".fl");
  if (floaters.length && !reduceMotion) {
    let ticking = false, mx = 0, my = 0;
    const paint = () => {
      ticking = false;
      floaters.forEach((el) => {
        const depth = parseFloat(el.dataset.depth) || 0;
        el.style.setProperty("--py", `${Math.sin(scrollY / 650 + depth * 10) * depth * 650}px`); // bounded, so shapes stay on screen
        el.style.setProperty("--mx", `${mx * depth * 120}px`);
        el.style.setProperty("--my", `${my * depth * 120}px`);
      });
    };
    const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(paint); } };
    addEventListener("scroll", queue, { passive: true });
    if (finePointer) addEventListener("pointermove", (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; queue(); }, { passive: true });
    paint();
  }

  /* ---------------- Reveal on scroll ---------------- */
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          const el = en.target;
          el.classList.remove("is-pre"); io.unobserve(el);
          setTimeout(() => (el.style.transitionDelay = ""), 1300);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    $$(".reveal").forEach((el, i) => {
      if (el.getBoundingClientRect().top > innerHeight) {
        el.classList.add("is-pre");
        el.style.transitionDelay = `${(i % 4) * 70}ms`;
        io.observe(el);
      }
    });
  }

  /* ---------------- Magnetic buttons ---------------- */
  if (finePointer && !reduceMotion) {
    $$(".magnetic").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        btn.style.setProperty("--mx", `${(e.clientX - r.left - r.width / 2) * 0.18}px`);
        btn.style.setProperty("--my", `${(e.clientY - r.top - r.height / 2) * 0.25}px`);
      });
      btn.addEventListener("pointerleave", () => { btn.style.setProperty("--mx", "0px"); btn.style.setProperty("--my", "0px"); });
    });
  }
})();
