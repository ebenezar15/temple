  /* ================ Part XII: why the blood was shed ================ */
  const BL = () => DATA.bl;
  const purposeOf = k => BL().purposeKeys.find(p => p[0] === k);

  function initBlThesis() {
    const P = BL().purposes, N = BL().notThis;
    const svg = sv("svg", { viewBox: "0 0 520 440", role: "img", "aria-label": "Blood flowing from the cross into three channels: death reversed, sons restored, kings and priests raised; not upward away from the earth" });
    svg.append(sv("defs", {}, sv("radialGradient", { id: "blGlow" }, sv("stop", { offset: 0, "stop-color": "var(--flame)", "stop-opacity": .45 }), sv("stop", { offset: 1, "stop-color": "var(--flame)", "stop-opacity": 0 }))));
    svg.append(sv("circle", { cx: 260, cy: 90, r: 90, fill: "url(#blGlow)", class: "pulse" }), sv("path", { d: "M252 24 h16 v40 h34 v16 h-34 v80 h-16 v-80 h-34 v-16 h34 Z", fill: "#6b4a2b" }));
    const xs = [90, 260, 430];
    const chans = P.map((p, i) => `M260 170 C260 230 ${xs[i]} 220 ${xs[i]} 300`);
    chans.forEach((d, i) => svg.append(sv("path", { d, fill: "none", stroke: "var(--flame)", "stroke-width": 10, "stroke-opacity": .18, "stroke-linecap": "round" }), sv("path", { d, fill: "none", stroke: "var(--flame)", "stroke-width": 4, "stroke-dasharray": "6 10", class: "flow" })));
    if (!reduceMotion) chans.forEach((d, i) => [0, 1, 2].forEach(k => { const drop = sv("path", { d: "M0 -7 Q6 2 0 6 Q-6 2 0 -7 Z", fill: "var(--flame)" }); drop.append(sv("animateMotion", { dur: "2.4s", begin: -(k * .8 + i * .3) + "s", repeatCount: "indefinite", path: d })); svg.append(drop); }));
    // the direction it does not flow
    svg.append(sv("path", { d: "M300 110 Q380 60 470 20", fill: "none", stroke: "var(--muted)", "stroke-width": 3, "stroke-dasharray": "4 6" }), sv("path", { d: "M460 14 l12 4 l-8 10", fill: "none", stroke: "var(--muted)", "stroke-width": 3 }),
      sv("g", { class: "nope" }, sv("circle", { cx: 400, cy: 62, r: 16, fill: "var(--surface)", stroke: "var(--flame)", "stroke-width": 3 }), sv("path", { d: "M392 54 L408 70 M408 54 L392 70", stroke: "var(--flame)", "stroke-width": 3.5 })),
      txt(420, 100, "not: evacuate a", { "text-anchor": "start", "font-size": 11, fill: "var(--muted)", "font-style": "italic" }), txt(420, 114, "powerless church", { "text-anchor": "start", "font-size": 11, fill: "var(--muted)", "font-style": "italic" }));
    const icons = {
      death: [sv("path", { d: "M-18 16 V-2 A18 18 0 0 1 18 -2 V16 Z", fill: "var(--muted)" }), sv("path", { d: "M-24 -20 L24 20", stroke: "var(--flame)", "stroke-width": 4 }), sv("path", { d: "M-10 6 h20", stroke: "var(--surface)", "stroke-width": 3 })],
      sons: [sv("circle", { cx: -9, cy: -10, r: 7, fill: "var(--eden)" }), sv("path", { d: "M-20 16 Q-20 -2 -9 -2 Q2 -2 2 16 Z", fill: "var(--eden)" }), sv("circle", { cx: 12, cy: -2, r: 5, fill: "var(--eden)", "fill-opacity": .7 }), sv("path", { d: "M4 16 Q4 5 12 5 Q20 5 20 16 Z", fill: "var(--eden)", "fill-opacity": .7 })],
      reign: [sv("path", { d: "M-20 10 L-22 -12 L-10 -2 L0 -18 L10 -2 L22 -12 L20 10 Z", fill: "var(--accent)" }), sv("rect", { x: -20, y: 12, width: 40, height: 6, rx: 2, fill: "var(--accent)" })]
    };
    const gs = P.map((p, i) => {
      const g = hit(sv("g", { class: "fnode", tabindex: "0", role: "button", "aria-label": p.t }), () => sel(i));
      g.append(sv("circle", { class: "rbg", cx: xs[i], cy: 340, r: 46, fill: "var(--surface)", stroke: p.c, "stroke-width": 4 }), sv("g", { transform: `translate(${xs[i]} 336)` }, ...icons[p.id]));
      const w = p.t.split(" "), h = Math.ceil(w.length / 2);
      g.append(txt(xs[i], 404, w.slice(0, h).join(" "), { "font-size": 12 }), txt(xs[i], 420, w.slice(h).join(" "), { "font-size": 12 }));
      svg.append(g); return g;
    });
    $("#blThesis").append(svg);
    function sel(i) {
      gs.forEach((g, j) => $(".rbg", g).setAttribute("fill", j === i ? "var(--glow)" : "var(--surface)"));
      const p = P[i];
      info("#blThesisPanel", `Purpose ${i + 1} of 3`, p.t, p.ref, p.d, [el("div", { class: "not-this" }, el("b", { text: "✕ " + N.t }), el("span", { class: "ref", text: N.ref }), el("p", { html: refify(N.d) }))]);
    }
    sel(0);
  }

  function initBlThread() {
    const T = BL().thread, K = BL().purposeKeys;
    const idx = { "Gen": 1, "Exod": 2, "Lev": 3, "Josh": 6, "Ps": 19, "Isa": 23, "Zech": 38, "Matt": 40, "John": 43, "Acts": 44, "Rom": 45, "Eph": 49, "Col": 51, "Heb": 58, "1 Pet": 60, "1 John": 62, "Rev": 66 };
    const bookOf = b => { const m = b.match(/^(\d?\s?[A-Za-z]+)/); return idx[m[1].trim()] || 1; };
    const W = 1100, H = 280, x0 = 30, bw = (W - 60) / 66, yB = 200;
    const svg = sv("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Passages about blood placed across the 66 books of the Bible", style: { minWidth: "860px" } });
    for (let i = 0; i < 66; i++) svg.append(sv("rect", { x: x0 + i * bw + 1, y: yB, width: bw - 2, height: 22, rx: 2, fill: i < 39 ? "var(--eden)" : "var(--babel)", "fill-opacity": .25 }));
    const labelled = new Set(); svg.append(txt(x0, H - 6, "OLD TESTAMENT", { "text-anchor": "start", "font-size": 11, fill: "var(--eden)" }), txt(x0 + 39 * bw, H - 6, "NEW TESTAMENT", { "text-anchor": "start", "font-size": 11, fill: "var(--babel)" }),
      sv("path", { d: `M${x0} ${yB - 4} H${W - 30}`, stroke: "var(--flame)", "stroke-width": 2, "stroke-dasharray": "2 4", opacity: .6 }));
    const stacks = {};
    const marks = T.map((t, i) => {
      const bk = bookOf(t.b), n = stacks[bk] = (stacks[bk] || 0) + 1;
      const x = x0 + (bk - .5) * bw, y = yB - 14 - (n - 1) * 19;
      if (!labelled.has(bk)) { labelled.add(bk); svg.append(txt(x, yB + 34, t.b.match(/^(\d?\s?[A-Za-z]+)/)[1], { "font-size": 9.5, "text-anchor": "end", transform: `rotate(-55 ${x} ${yB + 34})`, fill: "var(--muted)" })); }
      const c = purposeOf(t.p[0])[2];
      const g = hit(sv("g", { class: "fnode tmark", tabindex: "0", role: "button", "aria-label": `${t.b}: ${t.t}` }), () => sel(i));
      g.append(sv("circle", { class: "tm-bg", cx: x, cy: y, r: 8, fill: "var(--surface)", stroke: c, "stroke-width": 2.5 }), sv("path", { d: `M${x} ${y - 4.5} Q${x + 4} ${y + 1.5} ${x} ${y + 4} Q${x - 4} ${y + 1.5} ${x} ${y - 4.5} Z`, fill: "var(--flame)" }));
      svg.append(g); return g;
    });
    $("#blThread").append(svg);
    let filter = "all";
    const chips = [["all", "All purposes", "var(--muted)"], ...K].map(([k, n, c]) => el("button", { class: "chip", type: "button", "aria-pressed": String(k === "all"), onclick: () => setF(k) }, k !== "all" ? el("span", { class: "tdot", style: { background: c } }) : null, n));
    $("#blThreadFilter").append(...chips);
    function setF(k) { filter = k; chips.forEach((c, i) => c.setAttribute("aria-pressed", String((i === 0 ? "all" : K[i - 1][0]) === k))); marks.forEach((m, i) => m.style.opacity = k === "all" || T[i].p.includes(k) ? 1 : .15); bars.forEach(b => b.g.classList.toggle("on", b.k === k)); }
    function sel(i) {
      marks.forEach((m, j) => $(".tm-bg", m).setAttribute("fill", j === i ? "var(--glow)" : "var(--surface)"));
      const t = T[i];
      info("#blThreadPanel", `The scarlet thread · ${i + 1} of ${T.length}`, t.t, t.b, t.d, [el("div", { class: "chips" }, ...t.p.map(k => { const [, n, c] = purposeOf(k); return el("span", { class: "tag-pill", style: { borderColor: c }, html: `<span class="tdot" style="background:${c}"></span>${n}` }); }))]);
    }
    sel(5);
    // chart
    const counts = K.map(([k, n, c]) => ({ k, n, c, v: T.filter(t => t.p.includes(k)).length })).sort((a, b) => b.v - a.v);
    const max = Math.max(...counts.map(c => c.v));
    const cs = sv("svg", { viewBox: `0 0 440 ${counts.length * 44 + 40}`, role: "img", "aria-label": "Bar chart: how many surveyed blood passages serve each purpose" });
    cs.append(txt(220, 18, `What the blood accomplishes in the ${T.length} passages surveyed`, { "font-size": 12 }));
    const bars = counts.map((c, i) => {
      const y = 34 + i * 44, w = c.v / max * 240;
      const g = hit(sv("g", { class: "fnode cbar-g", tabindex: "0", role: "button", "aria-label": `${c.n}: ${c.v}` }), () => setF(filter === c.k ? "all" : c.k));
      g.append(txt(150, y + 20, c.n, { "text-anchor": "end", "font-size": 11.5 }), sv("rect", { x: 158, y: y + 6, width: 240, height: 22, rx: 6, fill: "var(--line)", "fill-opacity": .5 }), sv("rect", { class: "grow", x: 158, y: y + 6, width: w, height: 22, rx: 6, fill: c.c, style: { animationDelay: i * .1 + "s" } }), txt(158 + w + 8, y + 22, String(c.v), { "text-anchor": "start", "font-size": 13, fill: c.c }));
      cs.append(g); return { g, k: c.k };
    });
    $("#blChart").append(cs);
  }

  function initBlExodus() {
    const E = BL().exodus, n = E.length, W = 1000;
    const svg = sv("svg", { viewBox: `0 0 ${W} 330`, role: "img", "aria-label": "Two parallel lanes: the exodus from Egypt and the new exodus in Christ", style: { minWidth: "780px" } });
    svg.append(sv("rect", { x: 10, y: 30, width: W - 20, height: 120, rx: 14, fill: "var(--babel)", "fill-opacity": .08 }), sv("rect", { x: 10, y: 180, width: W - 20, height: 120, rx: 14, fill: "var(--flame)", "fill-opacity": .07 }),
      txt(24, 22, "THE EXODUS · Israel", { "text-anchor": "start", "font-size": 11, fill: "var(--babel)", "letter-spacing": ".1em" }), txt(24, 322, "THE NEW EXODUS · in Christ", { "text-anchor": "start", "font-size": 11, fill: "var(--flame)", "letter-spacing": ".1em" }));
    const xs = E.map((_, i) => 90 + i * (W - 180) / (n - 1));
    svg.append(sv("path", { d: `M${xs[0]} 70 H${xs[n - 1]}`, stroke: "var(--babel)", "stroke-width": 3, "stroke-dasharray": "4 6" }), sv("path", { d: `M${xs[0]} 220 H${xs[n - 1]}`, stroke: "var(--flame)", "stroke-width": 3, "stroke-dasharray": "4 6" }));
    const wrap = (s, x, y, c) => { const w = s.split(" "), lines = []; let line = ""; w.forEach(word => { if ((line + " " + word).trim().length > 20) { lines.push(line.trim()); line = word; } else line += " " + word; }); lines.push(line.trim()); return lines.slice(0, 3).map((l, k) => txt(x, y + k * 13, l, { "font-size": 10.5, fill: c || "var(--ink)" })); };
    const nodes = E.map((e, i) => {
      const x = xs[i], g = hit(sv("g", { class: "fnode", tabindex: "0", role: "button", "aria-label": e.old[0] }), () => sel(i));
      g.append(sv("line", { x1: x, y1: 80, x2: x, y2: 210, stroke: "var(--line)", "stroke-dasharray": "3 4" }), sv("circle", { class: "rbg", cx: x, cy: 70, r: 11, fill: "var(--surface)", stroke: "var(--babel)", "stroke-width": 3 }), sv("circle", { class: "rbg2", cx: x, cy: 220, r: 11, fill: "var(--surface)", stroke: "var(--flame)", "stroke-width": 3 }), ...wrap(e.old[0], x, 98, "var(--ink)"), ...wrap(e.neu[0], x, 248, "var(--ink)"));
      svg.append(g); return g;
    });
    const lamb = sv("g", { class: "lamb" }, sv("ellipse", { cx: 0, cy: 0, rx: 14, ry: 9, fill: "#f4efe4", stroke: "var(--ink)", "stroke-width": 1.2 }), sv("circle", { cx: 12, cy: -6, r: 6, fill: "#f4efe4", stroke: "var(--ink)", "stroke-width": 1.2 }), sv("path", { d: "M-8 8 v6 M8 8 v6", stroke: "var(--ink)", "stroke-width": 2 }));
    const drop = sv("path", { d: "M0 -9 Q7 3 0 8 Q-7 3 0 -9 Z", fill: "var(--flame)" });
    svg.append(lamb, drop);
    $("#blExodus").append(svg);
    let cur = 0;
    function sel(i) {
      cur = i;
      nodes.forEach((g, j) => { $(".rbg", g).setAttribute("fill", j <= i ? "var(--babel)" : "var(--surface)"); $(".rbg2", g).setAttribute("fill", j <= i ? "var(--flame)" : "var(--surface)"); });
      lamb.setAttribute("transform", `translate(${xs[i]} 48)`); drop.setAttribute("transform", `translate(${xs[i]} 198)`);
      const e = E[i];
      $("#blExodusPanel").replaceChildren(el("p", { class: "eyebrow", text: `Step ${i + 1} of ${n}` }), el("div", { class: "pair" },
        el("div", { class: "pair-c" }, el("small", { text: "The exodus" }), el("b", { text: e.old[0] }), el("span", { class: "ref", text: e.old[1] })), el("div", { class: "pair-eq", text: "→" }),
        el("div", { class: "pair-t" }, el("small", { text: "The new exodus" }), el("b", { text: e.neu[0] }), el("span", { class: "ref", text: e.neu[1] }))),
        i === n - 1 ? el("p", { class: "use", text: "The blood brought Israel out of slavery and into sonship, priesthood and inheritance on the earth, not off it. The new exodus follows the same shape." }) : null);
    }
    $("#blExodusPlay").addEventListener("click", async () => { for (let i = 0; i < n; i++) { sel(i); await sleep(1300); } });
    sel(0);
  }

  function initBlReigns() {
    const R = BL().reigns;
    const svg = sv("svg", { viewBox: "0 0 440 390", role: "img", "aria-label": "Two thrones: death reigning through Adam, overturned; grace reigning through Christ, and believers reigning in life" });
    const throne = (x, c) => sv("path", { d: `M${x - 40} 250 V150 Q${x - 40} 126 ${x - 16} 126 H${x + 16} Q${x + 40} 126 ${x + 40} 150 V250 Z M${x - 52} 250 H${x + 52} V264 H${x - 52} Z`, fill: c });
    const deathG = sv("g", {}, sv("g", { class: "death-throne" }, throne(110, "#4a4a52"), sv("path", { d: "M92 156 a18 16 0 1 1 36 0 v10 h-36 Z", fill: "#d8d4cc" }), sv("circle", { cx: 103, cy: 156, r: 4, fill: "#4a4a52" }), sv("circle", { cx: 117, cy: 156, r: 4, fill: "#4a4a52" })), sv("path", { class: "strike", d: "M58 286 L162 286", stroke: "var(--flame)", "stroke-width": 3, pathLength: 1 }), txt(110, 290, "Death reigned", { "font-size": 13, fill: "var(--flame)" }), txt(110, 306, "through Adam · 5:14", { "font-size": 11, fill: "var(--muted)" }));
    const graceG = sv("g", { class: "grace-throne" }, sv("circle", { cx: 330, cy: 170, r: 90, fill: "var(--accent)", "fill-opacity": .15, class: "pulse" }), throne(330, "var(--accent)"), sv("path", { d: "M312 120 l4 -14 l8 8 l6 -12 l6 12 l8 -8 l4 14 Z", fill: "var(--accent)" }), txt(330, 290, "Grace reigns", { "font-size": 13, fill: "var(--accent)" }), txt(330, 306, "through Christ · 5:21", { "font-size": 11, fill: "var(--muted)" }));
    const people = sv("g", { class: "reigners" }, ...[60, 110, 160, 280, 330, 380].map(x => sv("g", {}, person(x, 372, .7, "var(--eden)"), sv("path", { d: `M${x - 7} 344 l2 -6 l3 3 l2 -5 l2 5 l3 -3 l2 6 Z`, fill: "var(--accent)", class: "mini-crown" }))));
    svg.append(deathG, graceG, people, txt(220, 30, "“Much more will those who receive … reign in life” · Rom 5:17", { "font-size": 11.5, "font-style": "italic", fill: "var(--muted)" }));
    $("#blThrones").append(svg);
    $("#blThroneBtn").addEventListener("click", () => { svg.classList.toggle("overturned"); $("#blThroneBtn").textContent = svg.classList.contains("overturned") ? "Reset ↺" : "“Much more” · overturn the reign ▸"; if (svg.classList.contains("overturned") && window.__burst && !reduceMotion) { const r = svg.getBoundingClientRect(); setTimeout(() => window.__burst(r.left + r.width * .75, r.top + r.height * .8), 900); } });
    $("#blReignPanel").append(el("p", { class: "eyebrow", text: "Romans 5:12–21 · two reigns" }), el("div", { class: "reign-cols" },
      el("div", { class: "rc adam" }, el("b", { text: "In Adam" }), ...R.filter(r => r.side === "adam").map(r => el("div", { class: "rc-item" }, el("strong", { text: r.t }), el("span", { class: "ref", text: r.ref }), el("p", { html: refify(r.d) })))),
      el("div", { class: "rc christ" }, el("b", { text: "In Christ" }), ...R.filter(r => r.side === "christ").map(r => el("div", { class: "rc-item" }, el("strong", { text: r.t }), el("span", { class: "ref", text: r.ref }), el("p", { html: refify(r.d) }))))));
    const M = BL().muchMore, ms = sv("svg", { viewBox: "0 0 440 230", role: "img", "aria-label": "The five “much more” statements of Romans 5, rising" });
    ms.append(txt(220, 18, "“Much more”: grace outweighs the fall, five times", { "font-size": 12 }));
    M.forEach(([v, t], i) => {
      const h = 40 + i * 30, x = 30 + i * 82;
      ms.append(sv("rect", { class: "grow-y", x, y: 200 - h, width: 56, height: h, rx: 8, fill: "var(--accent)", "fill-opacity": .35 + i * .13, style: { animationDelay: i * .15 + "s" } }), txt(x + 28, 194 - h, v, { "font-size": 12, fill: "var(--accent)" }), sv("title", {}, t));
    });
    ms.append(sv("line", { x1: 20, y1: 200, x2: 430, y2: 200, stroke: "var(--line)", "stroke-width": 2 }), txt(220, 222, "Romans 5:9, 10, 15, 17, 20", { "font-size": 11, fill: "var(--muted)" }));
    $("#blMuch").append(ms);
  }

  function initBlPriest() {
    const C = BL().consecrate;
    const svg = sv("svg", { viewBox: "0 0 360 440", role: "img", "aria-label": "A priest consecrated with blood on the right ear, thumb and big toe, then anointed with oil" });
    svg.append(sv("circle", { cx: 180, cy: 92, r: 30, fill: "#d8b48c" }), sv("path", { d: "M136 410 L146 140 Q180 122 214 140 L224 410 Z", fill: "#f4efe4", stroke: "var(--line)", "stroke-width": 2 }), sv("rect", { x: 146, y: 196, width: 68, height: 16, fill: "var(--babel)" }),
      sv("path", { d: "M150 150 L104 250 M210 150 L256 250", stroke: "#f4efe4", "stroke-width": 22, "stroke-linecap": "round" }), sv("circle", { cx: 100, cy: 258, r: 12, fill: "#d8b48c" }), sv("circle", { cx: 260, cy: 258, r: 12, fill: "#d8b48c" }),
      sv("path", { d: "M148 410 h30 v16 h-34 Z M182 410 h30 l4 16 h-34 Z", fill: "#d8b48c" }), sv("rect", { x: 150, y: 56, width: 60, height: 18, rx: 6, fill: "#f4efe4", stroke: "var(--line)" }));
    const bowl = sv("g", {}, sv("path", { d: "M20 330 Q50 360 80 330 Z", fill: "#b08a5a" }), sv("ellipse", { cx: 50, cy: 330, rx: 30, ry: 6, fill: "var(--flame)" }), txt(50, 380, "blood", { "font-size": 11 }));
    const horn = sv("g", { class: "horn", opacity: .3 }, sv("path", { d: "M250 30 Q300 10 310 40 L240 58 Z", fill: "#e8dcc8", stroke: "#8a6238" }), txt(300, 70, "oil", { "font-size": 11 }));
    svg.append(bowl, horn);
    const pts = { ear: [210, 92], thumb: [268, 252], toe: [204, 420] };
    const marks = {};
    Object.entries(pts).forEach(([k, [x, y]]) => {
      const g = hit(sv("g", { class: "fnode", tabindex: "0", role: "button", "aria-label": C.find(c => c.id === k).t }), () => sel(C.findIndex(c => c.id === k)));
      const dot = sv("circle", { cx: x, cy: y, r: 6, fill: "var(--flame)", opacity: 0 });
      g.append(sv("circle", { cx: x, cy: y, r: 16, fill: "none", stroke: "var(--flame)", "stroke-width": 2, class: "ping" }), dot);
      svg.append(g); marks[k] = dot;
    });
    const oil = sv("path", { d: "M240 56 Q214 30 186 48", fill: "none", stroke: "var(--accent)", "stroke-width": 6, "stroke-linecap": "round", pathLength: 1, class: "oil-pour" });
    svg.append(sv("ellipse", { class: "oil-glow", cx: 180, cy: 80, rx: 58, ry: 64, fill: "var(--accent)", "fill-opacity": .18 }));
    const flyer = sv("circle", { r: 6, fill: "var(--flame)", opacity: 0 });
    svg.append(oil, flyer);
    $("#blPriest").append(svg);
    function sel(i) { const c = C[i]; info("#blPriestPanel", `Ordination · ${i + 1} of ${C.length}`, c.t, c.ref, c.d, [el("p", { class: "use", html: refify("“How much more will the blood of Christ … purify our conscience from dead works to serve the living God” (Heb 9:14).") })]); }
    $("#blOrdain").addEventListener("click", async () => {
      Object.values(marks).forEach(m => m.setAttribute("opacity", 0)); svg.classList.remove("anointed"); horn.setAttribute("opacity", .3);
      for (const [i, k] of ["ear", "thumb", "toe"].entries()) {
        sel(i); flyer.setAttribute("opacity", 1);
        await new Promise(r => tween(0, 1, 700, t => { const [x, y] = pts[k]; flyer.setAttribute("cx", 50 + (x - 50) * t); flyer.setAttribute("cy", 330 + (y - 330) * t - Math.sin(t * Math.PI) * 80); if (t >= 1) r(); }));
        flyer.setAttribute("opacity", 0); marks[k].setAttribute("opacity", 1); await sleep(400);
      }
      sel(3); horn.setAttribute("opacity", 1); svg.classList.add("anointed");
    });
    sel(0);
  }

  function initBlDirection() {
    const D = BL().direction;
    const svg = sv("svg", { viewBox: "0 0 440 400", role: "img", "aria-label": "Two pictures: people leaving the earth upward, or heaven coming down to renew the earth" });
    svg.append(sv("defs", {}, sv("linearGradient", { id: "blSky", x1: 0, y1: 0, x2: 0, y2: 1 }, sv("stop", { offset: 0, "stop-color": "var(--accent)", "stop-opacity": .35 }), sv("stop", { offset: 1, "stop-color": "var(--accent)", "stop-opacity": 0 }))), sv("rect", { width: 440, height: 220, fill: "url(#blSky)" }));
    const earth = sv("path", { class: "dir-earth", d: "M0 330 Q220 260 440 330 V400 H0 Z" });
    const city = sv("g", { class: "dir-city" }, sv("rect", { x: 180, y: 40, width: 80, height: 70, fill: "var(--accent)", "fill-opacity": .85 }), sv("path", { d: "M180 40 l16 -14 h80 l-16 14 Z M260 40 l16 -14 v70 l-16 14 Z", fill: "var(--accent)" }), ...[196, 216, 236].map(x => sv("rect", { x, y: 80, width: 10, height: 30, fill: "#fff8dc" })), txt(220, 130, "New Jerusalem", { "font-size": 11, fill: "var(--accent)" }));
    const downArrows = sv("g", { class: "dir-down" }, ...[140, 220, 300].map(x => sv("path", { d: `M${x} 150 V220 M${x - 10} 208 l10 12 l10 -12`, stroke: "var(--accent)", "stroke-width": 4, fill: "none", class: "dashmove" })));
    const upArrows = sv("g", { class: "dir-up" }, ...[120, 220, 320].map(x => sv("path", { d: `M${x} 260 V110 M${x - 10} 122 l10 -12 l10 12`, stroke: "var(--muted)", "stroke-width": 3, "stroke-dasharray": "4 6", fill: "none" })), ...[130, 230, 330].map((x, i) => sv("g", { class: "floaters", style: { animationDelay: i * .4 + "s" } }, person(x, 200, .7, "var(--babel)"))));
    const people = sv("g", { class: "dir-people" }, ...[90, 160, 280, 350].map(x => sv("g", {}, person(x, 318, .8, "var(--eden)"), sv("path", { d: `M${x - 7} 290 l2 -6 l3 3 l2 -5 l2 5 l3 -3 l2 6 Z`, fill: "var(--accent)" }))));
    const blooms = sv("g", { class: "dir-blooms" }, ...[40, 120, 200, 240, 320, 400].map((x, i) => sv("g", { transform: `translate(${x} ${320 - (i % 2) * 6})` }, sv("line", { x1: 0, y1: 0, x2: 0, y2: -14, stroke: "var(--eden)", "stroke-width": 3 }), sv("circle", { cx: 0, cy: -16, r: 5, fill: i % 2 ? "var(--accent)" : "var(--flame)" }))));
    svg.append(city, downArrows, upArrows, earth, blooms, people);
    $("#blDirection").append(svg);
    const modes = [["up", "Up and away: escape"], ["down", "Heaven comes down"]];
    const tchips = modes.map(([k, t], i) => el("button", { class: "chip", type: "button", text: t, onclick: () => { selectSet(tchips, i); svg.dataset.mode = k; } }));
    $("#blDirToggle").append(...tchips);
    selectSet(tchips, 1); svg.dataset.mode = "down";
    const chips = D.map((d, i) => el("button", { class: "chip", type: "button", text: String(i + 1), "aria-label": d.t, onclick: () => sel(i) }));
    $("#blDirChips").append(...chips);
    function sel(i) { selectSet(chips, i); const d = D[i]; info("#blDirPanel", `Where the story ends · ${i + 1} of ${D.length}`, d.t, d.ref, d.d); }
    sel(4);
  }

  function initBlCompare() {
    const C = BL().compare, box = $("#blCompare");
    C.forEach(([k, a, b], i) => box.append(el("div", { class: "pp-row", style: { "--d": i * .07 + "s" } }, el("b", { text: k }), el("span", { class: "ms-flip" }, el("span", { class: "ms-face pp-a", text: a }), el("span", { class: "ms-face pp-b", html: refify(b) })))));
    const chips = [["The popular presentation", false], ["The whole-Bible gospel", true]].map(([t, on], i) => el("button", { class: "chip", type: "button", text: t, onclick: () => { selectSet(chips, i); box.classList.toggle("paul", on); } }));
    $("#blFlip").append(...chips); selectSet(chips, 0);
    setTimeout(() => { if (!box.classList.contains("paul")) { selectSet(chips, 1); box.classList.add("paul"); } }, reduceMotion ? 0 : 3000);
    const V = BL().coverage, cs = sv("svg", { viewBox: `0 0 720 ${V.length * 46 + 50}`, role: "img", "aria-label": "Illustrative chart: emphasis of each theme in the popular presentation and in the whole-Bible gospel" });
    cs.append(sv("rect", { x: 250, y: 6, width: 14, height: 10, fill: "var(--muted)", "fill-opacity": .6 }), txt(270, 15, "popular presentation", { "text-anchor": "start", "font-size": 11 }), sv("rect", { x: 420, y: 6, width: 14, height: 10, fill: "var(--accent)" }), txt(440, 15, "whole-Bible gospel", { "text-anchor": "start", "font-size": 11 }));
    V.forEach(([t, a, b], i) => {
      const y = 34 + i * 46;
      cs.append(txt(236, y + 20, t, { "text-anchor": "end", "font-size": 12 }), sv("rect", { x: 250, y: y + 4, width: 440, height: 14, rx: 7, fill: "var(--line)", "fill-opacity": .4 }), sv("rect", { class: "grow", x: 250, y: y + 4, width: 440 * a, height: 14, rx: 7, fill: "var(--muted)", "fill-opacity": .6, style: { animationDelay: i * .08 + "s" } }),
        sv("rect", { x: 250, y: y + 22, width: 440, height: 14, rx: 7, fill: "var(--line)", "fill-opacity": .4 }), sv("rect", { class: "grow", x: 250, y: y + 22, width: 440 * b, height: 14, rx: 7, fill: "var(--accent)", style: { animationDelay: (i * .08 + .3) + "s" } }));
    });
    $("#blCoverage").append(cs);
  }

  function initBlHistory() {
    const H = BL().history.map(h => ({ t: h.t, era: h.era, ref: h.who, d: h.d }));
    anTimeline($("#blHistory"), H, "#blHistoryPanel", "How the gospel was narrowed", { id: "blHg", label: "Timeline: how the gospel's emphasis changed from the early church to today", c1: "var(--accent)", c2: "var(--flame)", start: 5 });
    $("#blRight").append(...BL().right.map(([t, ref, d]) => el("div", { class: "card stg" }, el("h3", { text: t }), el("span", { class: "ref", text: ref }), el("p", { text: d }))));
  }

  function initBlObjections() { objectionList("#blObjections", "#blObjFilter", BL().objections); studyGuide("#blQuestions", "#blMemory", BL().study, BL().memory); }
