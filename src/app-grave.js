  /* ================ shared study helpers (Parts XIII–XIV) ================ */
  const CANON = ["Gen", "Exod", "Lev", "Num", "Deut", "Josh", "Judg", "Ruth", "1 Sam", "2 Sam", "1 Kgs", "2 Kgs", "1 Chr", "2 Chr", "Ezra", "Neh", "Esth", "Job", "Ps", "Prov", "Eccl", "Song", "Isa", "Jer", "Lam", "Ezek", "Dan", "Hos", "Joel", "Amos", "Obad", "Jonah", "Mic", "Nah", "Hab", "Zeph", "Hag", "Zech", "Mal",
    "Matt", "Mark", "Luke", "John", "Acts", "Rom", "1 Cor", "2 Cor", "Gal", "Eph", "Phil", "Col", "1 Thess", "2 Thess", "1 Tim", "2 Tim", "Titus", "Phlm", "Heb", "Jas", "1 Pet", "2 Pet", "1 John", "2 John", "3 John", "Jude", "Rev"];
  const bookAbbr = b => { const m = b.match(/^(\d\s)?[A-Za-z]+/); return m ? m[0] : b; };
  const bookIdx = b => { const i = CANON.indexOf(bookAbbr(b)); return i < 0 ? 0 : i; };

  /* 66-book map with filter chips, panel and a purpose bar chart */
  function threadMap(o) {
    const T = o.items, K = o.keys, keyOf = k => K.find(p => p[0] === k);
    const W = 1100, H = 300, x0 = 30, bw = (W - 60) / 66, yB = 210;
    const svg = sv("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": o.label, style: { minWidth: "860px" } });
    for (let i = 0; i < 66; i++) svg.append(sv("rect", { x: x0 + i * bw + 1, y: yB, width: bw - 2, height: 22, rx: 2, fill: i < 39 ? "var(--eden)" : "var(--babel)", "fill-opacity": .25 }));
    svg.append(txt(x0, H - 6, "OLD TESTAMENT", { "text-anchor": "start", "font-size": 11, fill: "var(--eden)" }), txt(x0 + 39 * bw, H - 6, "NEW TESTAMENT", { "text-anchor": "start", "font-size": 11, fill: "var(--babel)" }),
      sv("path", { class: "draw", d: `M${x0} ${yB - 4} H${W - 30}`, stroke: o.line || "var(--accent)", "stroke-width": 2, pathLength: 1, opacity: .6 }));
    const stacks = {}, labelled = new Set();
    const marks = T.map((t, i) => {
      const bk = bookIdx(t.b), n = stacks[bk] = (stacks[bk] || 0) + 1;
      const x = x0 + (bk + .5) * bw, y = yB - 14 - (n - 1) * 19, c = keyOf(t.p[0])[2];
      if (!labelled.has(bk)) { labelled.add(bk); svg.append(txt(x, yB + 34, CANON[bk], { "font-size": 9.5, "text-anchor": "end", transform: `rotate(-55 ${x} ${yB + 34})`, fill: "var(--muted)" })); }
      const g = hit(sv("g", { class: "fnode tmark pop-in", tabindex: "0", role: "button", "aria-label": `${t.b}: ${t.t}`, style: { animationDelay: (i * .04) + "s" } }), () => sel(i));
      g.append(sv("circle", { class: "tm-bg", cx: x, cy: y, r: 8, fill: "var(--surface)", stroke: c, "stroke-width": 2.5 }), sv("circle", { cx: x, cy: y, r: 3.2, fill: c }));
      svg.append(g); return g;
    });
    $(o.host).append(svg);
    let filter = "all";
    const chips = [["all", "All themes", "var(--muted)"], ...K].map(([k, n, c]) => el("button", { class: "chip", type: "button", "aria-pressed": String(k === "all"), onclick: () => setF(k) }, k !== "all" ? el("span", { class: "tdot", style: { background: c } }) : null, n));
    $(o.filter).append(...chips);
    function setF(k) { filter = k; chips.forEach((c, i) => c.setAttribute("aria-pressed", String((i === 0 ? "all" : K[i - 1][0]) === k))); marks.forEach((m, i) => m.style.opacity = k === "all" || T[i].p.includes(k) ? 1 : .15); bars.forEach(b => b.g.classList.toggle("on", b.k === k)); }
    function sel(i) {
      marks.forEach((m, j) => $(".tm-bg", m).setAttribute("fill", j === i ? "var(--glow)" : "var(--surface)"));
      const t = T[i];
      info(o.panel, `${o.eyebrow} · ${i + 1} of ${T.length}`, t.t, t.b, t.d, [el("div", { class: "chips" }, ...t.p.map(k => { const [, n, c] = keyOf(k); return el("span", { class: "tag-pill", style: { borderColor: c }, html: `<span class="tdot" style="background:${c}"></span>${n}` }); }))]);
    }
    sel(o.start || 0);
    const counts = K.map(([k, n, c]) => ({ k, n, c, v: T.filter(t => t.p.includes(k)).length })).sort((a, b) => b.v - a.v);
    const max = Math.max(...counts.map(c => c.v));
    const cs = sv("svg", { viewBox: `0 0 440 ${counts.length * 44 + 40}`, role: "img", "aria-label": "Bar chart of themes across the passages surveyed" });
    cs.append(txt(220, 18, o.chartTitle, { "font-size": 12 }));
    const bars = counts.map((c, i) => {
      const y = 34 + i * 44, w = c.v / max * 220;
      const g = hit(sv("g", { class: "fnode cbar-g", tabindex: "0", role: "button", "aria-label": `${c.n}: ${c.v}` }), () => setF(filter === c.k ? "all" : c.k));
      g.append(txt(170, y + 20, c.n, { "text-anchor": "end", "font-size": 11.5 }), sv("rect", { x: 178, y: y + 6, width: 220, height: 22, rx: 6, fill: "var(--line)", "fill-opacity": .5 }), sv("rect", { class: "grow", x: 178, y: y + 6, width: w, height: 22, rx: 6, fill: c.c, style: { animationDelay: i * .1 + "s" } }), txt(178 + w + 8, y + 22, String(c.v), { "text-anchor": "start", "font-size": 13, fill: c.c }));
      cs.append(g); return { g, k: c.k };
    });
    $(o.chart).append(cs);
  }

  /* flip table (reuses Part XII styles) */
  function flipCompare(boxSel, flipSel, rows, labels) {
    const box = $(boxSel);
    rows.forEach(([k, a, b], i) => box.append(el("div", { class: "pp-row", style: { "--d": i * .07 + "s" } }, el("b", { text: k }), el("span", { class: "ms-flip" }, el("span", { class: "ms-face pp-a", html: refify(a) }), el("span", { class: "ms-face pp-b", html: refify(b) })))));
    const chips = labels.map((t, i) => el("button", { class: "chip", type: "button", text: t, onclick: () => { selectSet(chips, i); box.classList.toggle("paul", i === 1); } }));
    $(flipSel).append(...chips); selectSet(chips, 0);
    setTimeout(() => { if (!box.classList.contains("paul")) { selectSet(chips, 1); box.classList.add("paul"); } }, reduceMotion ? 0 : 3000);
  }
  function coverageChart(hostSel, V, la, lb) {
    const cs = sv("svg", { viewBox: `0 0 720 ${V.length * 46 + 50}`, role: "img", "aria-label": `Illustrative chart comparing emphasis: ${la} and ${lb}` });
    cs.append(sv("rect", { x: 250, y: 6, width: 14, height: 10, fill: "var(--muted)", "fill-opacity": .6 }), txt(270, 15, la, { "text-anchor": "start", "font-size": 11 }), sv("rect", { x: 450, y: 6, width: 14, height: 10, fill: "var(--accent)" }), txt(470, 15, lb, { "text-anchor": "start", "font-size": 11 }));
    V.forEach(([t, a, b], i) => {
      const y = 34 + i * 46;
      cs.append(txt(236, y + 20, t, { "text-anchor": "end", "font-size": 12 }), sv("rect", { x: 250, y: y + 4, width: 440, height: 14, rx: 7, fill: "var(--line)", "fill-opacity": .4 }), sv("rect", { class: "grow", x: 250, y: y + 4, width: 440 * a, height: 14, rx: 7, fill: "var(--muted)", "fill-opacity": .6, style: { animationDelay: i * .08 + "s" } }),
        sv("rect", { x: 250, y: y + 22, width: 440, height: 14, rx: 7, fill: "var(--line)", "fill-opacity": .4 }), sv("rect", { class: "grow", x: 250, y: y + 22, width: 440 * b, height: 14, rx: 7, fill: "var(--accent)", style: { animationDelay: (i * .08 + .3) + "s" } }));
    });
    $(hostSel).append(cs);
  }

  /* text examiner: filter chips, list, structured panel */
  function examiner(o) {
    const X = o.items, list = $(o.list);
    const btns = X.map((x, i) => { const b = el("button", { class: "ex-item", type: "button", role: "listitem", onclick: () => sel(i) }, el("b", { text: x.ref }), el("small", { text: o.catName(x.cat) })); list.append(b); return b; });
    const seen = new Set();
    const prog = el("p", { class: "ex-prog" });
    list.prepend(prog);
    $(o.filter).append(...o.cats.map(([k, n], i) => el("button", { class: "chip", type: "button", "aria-pressed": String(i === 0), text: n, onclick: e => {
      $$(".chip", $(o.filter)).forEach(c => c.setAttribute("aria-pressed", String(c === e.currentTarget)));
      btns.forEach((b, j) => b.hidden = !(k === "all" || X[j].cat === k));
    } })));
    function sel(i) {
      seen.add(i); prog.textContent = `${seen.size} of ${X.length} examined`;
      btns.forEach((b, j) => { b.classList.toggle("on", j === i); b.classList.toggle("seen", seen.has(j)); });
      const x = X[i];
      $(o.panel).replaceChildren(
        el("p", { class: "eyebrow", text: `${o.eyebrow} · ${i + 1} of ${X.length}` }), el("h3", { text: x.ref }), el("blockquote", { class: "ex-q", text: x.q }),
        el("div", { class: "ex-row ex-pop" }, el("span", { class: "ex-lab", text: o.popLabel }), el("p", { text: x.pop })),
        el("div", { class: "ex-row ex-words" }, el("span", { class: "ex-lab", text: "Original words" }), el("div", { class: "ex-w" }, ...x.w.map(([g, m]) => el("span", { class: "ex-chip" }, el("i", { text: g }), " ", m)))),
        el("div", { class: "ex-row ex-orig" }, el("span", { class: "ex-lab", text: o.origLabel }), el("p", { html: refify(x.orig) })),
        el("div", { class: "ex-row ex-strong" }, el("span", { class: "ex-lab", text: o.strongLabel }), el("p", { html: refify(x.strong) })));
      $(o.panel).classList.remove("ex-anim"); void $(o.panel).offsetWidth; $(o.panel).classList.add("ex-anim");
    }
    sel(0);
  }

  /* ================ Part XIII: escaping the grave ================ */
  const GV = () => DATA.gv;

  function initGvThesis() {
    const P = GV().pillars;
    const svg = sv("svg", { viewBox: "0 0 520 400", role: "img", "aria-label": "Three scenes: the tree in Eden and the sentence of death, an empty tomb with the stone rolled away, and a new sunrise where death is no more" });
    svg.append(sv("defs", {}, sv("radialGradient", { id: "gvSun" }, sv("stop", { offset: 0, "stop-color": "var(--accent)", "stop-opacity": .8 }), sv("stop", { offset: 1, "stop-color": "var(--accent)", "stop-opacity": 0 }))),
      sv("path", { d: "M0 300 Q130 270 260 290 T520 280 V400 H0 Z", fill: "var(--eden)", "fill-opacity": .18 }),
      sv("path", { id: "gvRoad", class: "draw", d: "M90 270 C170 330 200 330 260 300 S380 250 430 270", fill: "none", stroke: "var(--accent)", "stroke-width": 3, "stroke-dasharray": "2 8", pathLength: 1 }));
    // Eden tree
    const tree = sv("g", {}, sv("rect", { x: 84, y: 200, width: 12, height: 70, fill: "#6b4a2b" }), sv("circle", { cx: 90, cy: 180, r: 46, fill: "var(--eden)" }), ...[[70, 170], [104, 160], [96, 196], [76, 196]].map(([x, y]) => sv("circle", { cx: x, cy: y, r: 6, fill: "var(--flame)" })),
      sv("path", { class: "gv-snake", d: "M60 268 C50 250 70 240 62 226 C56 214 72 206 80 214", fill: "none", stroke: "#4a6b3a", "stroke-width": 4, "stroke-linecap": "round" }));
    // tomb
    const tomb = sv("g", {}, sv("path", { d: "M200 290 Q200 200 260 196 Q320 200 320 290 Z", fill: "#a8a29a" }), sv("path", { d: "M236 290 V250 Q236 232 260 232 Q284 232 284 250 V290 Z", fill: "#2b2b30" }),
      sv("g", { class: "gv-light" }, sv("path", { d: "M244 290 L260 240 L276 290 Z", fill: "var(--accent)", "fill-opacity": .7 })),
      sv("g", { class: "gv-stone" }, sv("circle", { cx: 260, cy: 262, r: 30, fill: "#8a847c", stroke: "#6e6860", "stroke-width": 3 }), sv("path", { d: "M244 252 Q260 246 276 256", stroke: "#6e6860", "stroke-width": 2, fill: "none" })));
    // new creation
    const dawn = sv("g", {}, sv("circle", { class: "pulse", cx: 430, cy: 200, r: 70, fill: "url(#gvSun)" }), sv("circle", { cx: 430, cy: 200, r: 26, fill: "var(--accent)" }),
      ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => sv("line", { class: "gv-ray", x1: 430, y1: 160, x2: 430, y2: 140, stroke: "var(--accent)", "stroke-width": 3, "stroke-linecap": "round", transform: `rotate(${i * 45} 430 200)` })),
      ...[380, 410, 450, 480].map((x, i) => sv("g", { transform: `translate(${x} ${282 - (i % 2) * 6})` }, sv("line", { x1: 0, y1: 0, x2: 0, y2: -14, stroke: "var(--eden)", "stroke-width": 3 }), sv("circle", { cx: 0, cy: -16, r: 5, fill: i % 2 ? "var(--accent)" : "var(--flame)" }))));
    const scenes = [[90, tree], [260, tomb], [430, dawn]];
    const gs = scenes.map(([x, art], i) => {
      const g = hit(sv("g", { class: "fnode", tabindex: "0", role: "button", "aria-label": P[i].t }), () => sel(i));
      g.append(sv("rect", { class: "rbg", x: x - 82, y: 110, width: 164, height: 250, rx: 16, fill: "transparent" }), art, txt(x, 330, P[i].ref.split(";")[0], { "font-size": 12, fill: "var(--accent)" }), txt(x, 348, ["Sentenced", "Swallowed up", "No more"][i], { "font-size": 13 }));
      svg.append(g); return g;
    });
    // the not-this
    svg.append(sv("g", { opacity: .85 }, sv("path", { d: "M30 60 q8 -22 14 -10 q4 -16 12 0 q8 -6 6 12 q-2 14 -16 14 q-16 0 -16 -16 Z", fill: "var(--flame)", "fill-opacity": .5 }), sv("path", { d: "M26 40 L70 84 M70 40 L26 84", stroke: "var(--muted)", "stroke-width": 3 }),
      txt(84, 58, "Not mainly an escape", { "text-anchor": "start", "font-size": 11.5, "font-style": "italic", fill: "var(--muted)" }), txt(84, 74, "from flames, but from the grave", { "text-anchor": "start", "font-size": 11.5, "font-style": "italic", fill: "var(--muted)" })));
    if (!reduceMotion) { const dot = sv("circle", { r: 6, fill: "var(--accent)" }); dot.append(sv("animateMotion", { dur: "5s", begin: "-1s", repeatCount: "indefinite", path: "M90 270 C170 330 200 330 260 300 S380 250 430 270" })); svg.append(dot); }
    $("#gvThesis").append(svg);
    function sel(i) {
      gs.forEach((g, j) => $(".rbg", g).setAttribute("fill", j === i ? "var(--glow)" : "transparent"));
      const p = P[i], N = GV().notThis;
      const extra = [el("blockquote", { class: "ex-q", text: p.q })];
      if (i === 0) extra.push(el("div", { class: "voices" }, ...GV().voices.map(([w, r, q], k) => el("div", { class: "voice v" + k }, el("small", { text: `${w} · ${r}` }), el("b", { text: q })))), el("p", { class: "muted small", text: "The first contradiction of God’s word in Scripture is a denial of death. A doctrine that says no one truly dies echoes the serpent, not the Creator." }));
      if (i === 2) extra.push(el("div", { class: "not-this" }, el("b", { text: "✕ " + N.t }), el("span", { class: "ref", text: N.ref }), el("p", { html: refify(N.d) })));
      info("#gvThesisPanel", `Pillar ${i + 1} of 3`, p.t, p.ref, p.d, extra);
    }
    sel(0);
  }

  function initGvHuman() {
    const S = GV().human, N = 70;
    const svg = sv("svg", { viewBox: "0 0 360 400", role: "img", "aria-label": "Particles of dust gather into a human figure, receive breath, return to dust, and rise again" });
    svg.append(sv("defs", {}, sv("radialGradient", { id: "gvHalo" }, sv("stop", { offset: 0, "stop-color": "var(--accent)", "stop-opacity": .55 }), sv("stop", { offset: 1, "stop-color": "var(--accent)", "stop-opacity": 0 }))),
      sv("rect", { x: 0, y: 352, width: 360, height: 48, fill: "#b08a5a", "fill-opacity": .35 }));
    const halo = sv("ellipse", { class: "gv-halo", cx: 180, cy: 200, rx: 120, ry: 170, fill: "url(#gvHalo)" });
    const breath = sv("path", { class: "gv-breath", d: "M330 30 C250 40 300 90 230 90 C190 90 200 70 186 104", fill: "none", stroke: "var(--babel)", "stroke-width": 4, "stroke-linecap": "round", pathLength: 1 });
    const outline = sv("g", { class: "gv-body" }, sv("circle", { cx: 180, cy: 112, r: 26 }), sv("path", { d: "M146 146 Q180 132 214 146 L226 250 L206 250 L204 340 L186 340 L180 262 L174 340 L156 340 L154 250 L134 250 Z" }));
    const label = txt(180, 386, "", { "font-size": 13, class: "gv-lab" });
    svg.append(halo, outline, breath);
    const rnd = (a, b) => a + Math.random() * (b - a);
    const inside = () => { for (;;) { const x = rnd(130, 230), y = rnd(84, 340); const head = (x - 180) ** 2 + (y - 112) ** 2 < 24 ** 2; const body = y > 146 && y < 250 && Math.abs(x - 180) < 30 + (y - 146) * .12; const legs = y >= 250 && y < 338 && ((x > 158 && x < 176) || (x > 184 && x < 202)); if (head || body || legs) return [x, y]; } };
    const P = Array.from({ length: N }, () => ({ body: inside(), ground: [rnd(40, 320), rnd(356, 372)], c: sv("circle", { r: rnd(2.2, 4.2), cx: 0, cy: 0, fill: "#9a7650", class: "gv-p" }) }));
    P.forEach((p, i) => { p.c.style.transitionDelay = (i % 20) * .03 + "s"; svg.append(p.c); });
    svg.append(label);
    $("#gvHuman").append(svg);
    const place = k => P.forEach(p => { const [x, y] = k === "body" ? p.body : p.ground; p.c.style.transform = `translate(${x}px, ${y}px)`; });
    place("ground");
    const btns = S.map((s, i) => el("button", { class: "chip", type: "button", text: `${i + 1}. ${s.t}`, onclick: () => sel(i) }));
    $("#gvHumanBtns").append(...btns);
    function sel(i) {
      selectSet(btns, i); const s = S[i];
      svg.dataset.st = s.k;
      place(["dust", "return"].includes(s.k) ? "ground" : "body");
      P.forEach(p => p.c.setAttribute("fill", s.k === "rise" ? "var(--accent)" : s.k === "soul" ? "#b98a5e" : "#9a7650"));
      label.textContent = { dust: "ʿāpār · dust", breath: "nišmat ḥayyîm · the breath of life", soul: "nep̄eš ḥayyâ · a living soul", return: "back to dust; breath returns to God", rise: "raised imperishable" }[s.k];
      info("#gvHumanPanel", `Step ${i + 1} of ${S.length} · ${s.w}`, s.t, s.ref, s.d);
    }
    sel(0);
    let started = false;
    new IntersectionObserver((es, ob) => es.forEach(e => { if (e.isIntersecting && !started) { started = true; ob.disconnect(); (async () => { await sleep(500); sel(1); await sleep(1600); sel(2); })(); } }), { threshold: .4 }).observe(svg);
  }

  function initGvThread() {
    threadMap({ host: "#gvThread", filter: "#gvThreadFilter", panel: "#gvThreadPanel", chart: "#gvChart", items: GV().thread, keys: GV().purposeKeys, eyebrow: "Death and life", start: 0, label: "Passages about death, the grave and resurrection placed across the 66 books", chartTitle: `What Scripture says about death in ${GV().thread.length} passages` });
  }

  function hinnomMap() {
    const m = sv("svg", { viewBox: "0 0 300 200", class: "mini-map", role: "img", "aria-label": "Sketch map of Jerusalem with the Hinnom Valley curving around the south-west and the Kidron Valley on the east" });
    m.append(sv("rect", { width: 300, height: 200, rx: 12, fill: "#efe6d3" }),
      sv("path", { d: "M110 30 L190 26 L200 120 L160 160 L118 140 Z", fill: "#d8c7a4", stroke: "#8a6238", "stroke-width": 2 }), txt(156, 86, "Jerusalem", { "font-size": 12, fill: "#5a4228" }),
      sv("path", { class: "draw", d: "M70 20 C80 90 90 150 150 178 C190 190 214 170 224 150", fill: "none", stroke: "var(--flame)", "stroke-width": 6, "stroke-linecap": "round", pathLength: 1 }), txt(70, 150, "Hinnom", { "font-size": 12, fill: "var(--flame)" }), txt(70, 164, "(Gehenna)", { "font-size": 10.5, fill: "var(--flame)" }),
      sv("path", { d: "M228 10 C220 60 216 110 224 150", fill: "none", stroke: "var(--babel)", "stroke-width": 5, "stroke-linecap": "round" }), txt(254, 70, "Kidron", { "font-size": 11, fill: "var(--babel)" }), txt(150, 196, "Jer 7:32 · “the Valley of Slaughter”", { "font-size": 10, fill: "#5a4228" }));
    return m;
  }

  function initGvWords() {
    const Wd = GV().words, max = 65;
    const svg = sv("svg", { viewBox: "0 0 440 290", role: "img", "aria-label": "Bar chart: how often each word translated hell occurs" });
    svg.append(txt(220, 18, "How often each word occurs (select one)", { "font-size": 12 }));
    const gs = Wd.map((w, i) => {
      const y = 34 + i * 50, len = Math.max(6, w.n / max * 250);
      const g = hit(sv("g", { class: "fnode", tabindex: "0", role: "button", "aria-label": `${w.w}: ${w.n}` }), () => sel(i));
      g.append(sv("rect", { class: "rbg", x: 4, y, width: 432, height: 44, rx: 10, fill: "transparent" }), txt(100, y + 20, w.w, { "text-anchor": "end", "font-size": 13 }), txt(100, y + 35, w.lang.split(" · ")[0], { "text-anchor": "end", "font-size": 9.5, fill: "var(--muted)" }),
        sv("rect", { class: "grow", x: 112, y: y + 10, width: len, height: 24, rx: 6, fill: w.c, style: { animationDelay: i * .12 + "s" } }), txt(112 + len + 8, y + 27, String(w.n), { "text-anchor": "start", "font-size": 13, fill: w.c }));
      svg.append(g); return g;
    });
    $("#gvWordChart").append(svg);
    // KJV Sheol donut
    const D = GV().sheolKJV, tot = D.reduce((a, d) => a + d[1], 0), ds = sv("svg", { viewBox: "0 0 440 200", role: "img", "aria-label": "Donut chart: the King James Version translates Sheol as hell 31 times, grave 31 times and pit 3 times" });
    let a0 = -Math.PI / 2; const cx = 110, cy = 100, R = 70, r = 42;
    D.forEach(([n, v, c], i) => {
      const a1 = a0 + v / tot * Math.PI * 2, big = a1 - a0 > Math.PI ? 1 : 0, p = (a, rr) => `${cx + rr * Math.cos(a)} ${cy + rr * Math.sin(a)}`;
      ds.append(sv("path", { class: "pop-in", d: `M${p(a0, R)} A${R} ${R} 0 ${big} 1 ${p(a1, R)} L${p(a1, r)} A${r} ${r} 0 ${big} 0 ${p(a0, r)} Z`, fill: c, style: { animationDelay: i * .2 + "s" } }));
      ds.append(sv("rect", { x: 220, y: 56 + i * 32, width: 16, height: 16, rx: 4, fill: c }), txt(244, 69 + i * 32, `“${n}” · ${v} times`, { "text-anchor": "start", "font-size": 13 }));
      a0 = a1;
    });
    ds.append(txt(cx, cy - 2, "Sheol", { "font-size": 14 }), txt(cx, cy + 14, "in the KJV", { "font-size": 10, fill: "var(--muted)" }), txt(320, 170, "Same Hebrew word, two opposite pictures", { "font-size": 11, "font-style": "italic", fill: "var(--muted)" }));
    $("#gvSheol").append(ds);
    function sel(i) {
      gs.forEach((g, j) => $(".rbg", g).setAttribute("fill", j === i ? "var(--glow)" : "transparent"));
      const w = Wd[i];
      info("#gvWordPanel", `${w.w} · ${w.lang}`, w.t, w.ref, w.d, w.id === "gehenna" ? [hinnomMap()] : []);
    }
    sel(0);
    // who says Gehenna
    const Wh = GV().whoSays, ws = sv("svg", { viewBox: `0 0 900 ${Wh.length * 46 + 20}`, role: "img", "aria-label": "Dot chart: who uses the word Gehenna", style: { minWidth: "640px" } });
    Wh.forEach(([who, n, z, note], i) => {
      const y = 14 + i * 46;
      ws.append(txt(190, y + 18, who, { "text-anchor": "end", "font-size": 12.5 }));
      if (n) for (let k = 0; k < n; k++) ws.append(sv("circle", { class: "pop-in", cx: 210 + k * 22, cy: y + 14, r: 8, fill: "var(--flame)", style: { animationDelay: (k * .05 + i * .1) + "s" } }));
      else ws.append(sv("circle", { cx: 210, cy: y + 14, r: 8, fill: "none", stroke: "var(--muted)", "stroke-width": 2, "stroke-dasharray": "3 3" }), txt(226, y + 18, "0", { "text-anchor": "start", "font-size": 13, fill: "var(--muted)" }));
      ws.append(txt(n ? 220 + n * 22 : 250, y + 18, note, { "text-anchor": "start", "font-size": 11, fill: "var(--muted)", "font-style": "italic" }));
    });
    $("#gvWho").classList.add("scroll-x"); $("#gvWho").append(ws);
  }

  function initGvActs() {
    const S = GV().sermons, cols = [["res", "Resurrection", "var(--accent)"], ["judg", "Judgment", "var(--babel)"], ["hell", "Hell", "var(--flame)"]];
    const svg = sv("svg", { viewBox: `0 0 460 ${S.length * 38 + 110}`, role: "img", "aria-label": "Matrix chart: all eight sermons in Acts proclaim the resurrection, three proclaim judgment, none mention hell" });
    cols.forEach(([, n, c], j) => svg.append(txt(250 + j * 80, 24, n, { "font-size": 12, fill: c })));
    const rows = S.map((s, i) => {
      const y = 44 + i * 38, g = hit(sv("g", { class: "fnode", tabindex: "0", role: "button", "aria-label": s.who }), () => sel(i));
      g.append(sv("rect", { class: "rbg", x: 4, y: y - 4, width: 452, height: 34, rx: 8, fill: "transparent" }), txt(204, y + 12, s.who, { "text-anchor": "end", "font-size": 12 }), txt(204, y + 25, s.ref, { "text-anchor": "end", "font-size": 9.5, fill: "var(--muted)" }));
      cols.forEach(([k, , c], j) => g.append(s[k] ? sv("circle", { class: "pop-in", cx: 250 + j * 80, cy: y + 13, r: 11, fill: c, style: { animationDelay: (i * .08 + j * .25) + "s" } }) : sv("circle", { cx: 250 + j * 80, cy: y + 13, r: 10, fill: "none", stroke: "var(--line)", "stroke-width": 2 })));
      svg.append(g); return g;
    });
    const ty = 44 + S.length * 38 + 14;
    svg.append(sv("line", { x1: 210, y1: ty - 8, x2: 450, y2: ty - 8, stroke: "var(--line)", "stroke-width": 2 }));
    cols.forEach(([k, , c], j) => svg.append(txt(250 + j * 80, ty + 18, `${S.filter(s => s[k]).length} / ${S.length}`, { "font-size": 16, fill: c })));
    svg.append(txt(204, ty + 18, "Total", { "text-anchor": "end", "font-size": 13 }));
    $("#gvActs").append(svg);
    function sel(i) { rows.forEach((g, j) => $(".rbg", g).setAttribute("fill", j === i ? "var(--glow)" : "transparent")); const s = S[i]; info("#gvActsPanel", `Sermon ${i + 1} of ${S.length}`, s.who, s.ref, s.n, [el("p", { class: "use", text: "In the whole book of Acts the only “Hades” is Psalm 16 quoted to prove Jesus left the grave (2:27, 31). The apostles warned of judgment, but their good news was resurrection." })]); }
    sel(0);
  }

  function initGvEternal() {
    const A = GV().aionios;
    const svg = sv("svg", { viewBox: `0 0 460 ${A.length * 54 + 40}`, role: "img", "aria-label": "Chart: in six uses of eternal, the act happens once and its result lasts forever" });
    svg.append(sv("defs", {}, sv("linearGradient", { id: "gvFade", gradientUnits: "userSpaceOnUse", x1: 200, y1: 0, x2: 450, y2: 0 }, sv("stop", { offset: 0, "stop-color": "var(--accent)" }), sv("stop", { offset: 1, "stop-color": "var(--accent)", "stop-opacity": 0 }))),
      txt(190, 20, "the act", { "font-size": 11, fill: "var(--flame)" }), txt(330, 20, "the result → forever", { "font-size": 11, fill: "var(--accent)" }));
    const gs = A.map((a, i) => {
      const y = 36 + i * 54, g = hit(sv("g", { class: "fnode", tabindex: "0", role: "button", "aria-label": a.t }), () => sel(i));
      g.append(sv("rect", { class: "rbg", x: 4, y: y - 6, width: 452, height: 46, rx: 10, fill: "transparent" }), txt(160, y + 13, a.t, { "text-anchor": "end", "font-size": 12.5 }), txt(160, y + 28, a.ref, { "text-anchor": "end", "font-size": 10, fill: "var(--muted)" }),
        sv("circle", { class: "gv-act", cx: 190, cy: y + 16, r: 9, fill: "var(--flame)", style: { animationDelay: i * .3 + "s" } }),
        sv("path", { class: "draw", d: `M204 ${y + 16} H448`, stroke: "url(#gvFade)", "stroke-width": 8, "stroke-linecap": "round", pathLength: 1, style: { animationDelay: (i * .3 + .4) + "s" } }));
      svg.append(g); return g;
    });
    $("#gvEternal").append(svg);
    function sel(i) { gs.forEach((g, j) => $(".rbg", g).setAttribute("fill", j === i ? "var(--glow)" : "transparent")); const a = A[i]; info("#gvEternalPanel", "aiōnios · eternal", a.t, a.ref, a.d, [el("p", { class: "use", text: "The act: " + a.act + "." })]); }
    sel(0);
  }

  function initGvTexts() {
    const cats = GV().cats;
    examiner({ items: GV().texts, list: "#gvTextList", panel: "#gvTextPanel", filter: "#gvTextFilter", cats, catName: k => (cats.find(c => c[0] === k) || [, ""])[1], eyebrow: "Text examined", popLabel: "The popular reading", origLabel: "The original meaning", strongLabel: "Where the traditional reading has a point" });
  }

  function initGvArc() {
    const A = GV().arc, W = 1000, H = 330, x0 = 60, x1 = W - 40, yT = 40, yB = 240, n = A.length;
    const xs = A.map((_, i) => x0 + i * (x1 - x0) / (n - 1)), ys = A.map(a => yB - a[2] / 100 * (yB - yT));
    let d = `M${xs[0]} ${ys[0]}`; for (let i = 1; i < n; i++) { const mx = (xs[i - 1] + xs[i]) / 2; d += ` C${mx} ${ys[i - 1]} ${mx} ${ys[i]} ${xs[i]} ${ys[i]}`; }
    const svg = sv("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Illustrative area chart: death's dominion rises from Genesis, peaks, then falls to zero at Revelation 21:4", style: { minWidth: "760px" } });
    svg.append(sv("defs", {}, sv("linearGradient", { id: "gvArcG", gradientUnits: "userSpaceOnUse", x1: x0, y1: 0, x2: x1, y2: 0 }, sv("stop", { offset: 0, "stop-color": "#4a4a52" }), sv("stop", { offset: .4, "stop-color": "var(--flame)" }), sv("stop", { offset: 1, "stop-color": "var(--accent)" }))),
      txt(30, yT, "reign", { "font-size": 10, fill: "var(--muted)", transform: `rotate(-90 30 ${yT})`, "text-anchor": "end" }), sv("line", { x1: x0 - 10, y1: yB, x2: x1 + 10, y2: yB, stroke: "var(--line)", "stroke-width": 2 }),
      sv("path", { class: "gv-area", d: `${d} L${xs[n - 1]} ${yB} L${xs[0]} ${yB} Z`, fill: "url(#gvArcG)", "fill-opacity": .22 }),
      sv("path", { class: "draw", d, fill: "none", stroke: "url(#gvArcG)", "stroke-width": 4, pathLength: 1 }),
      sv("line", { x1: xs[4], y1: yT - 16, x2: xs[4], y2: yB, stroke: "var(--accent)", "stroke-dasharray": "4 5" }), txt(xs[4], yT - 22, "the cross and empty tomb", { "font-size": 11, fill: "var(--accent)" }));
    const gs = A.map((a, i) => {
      const g = hit(sv("g", { class: "fnode", tabindex: "0", role: "button", "aria-label": `${a[1]} (${a[0]})` }), () => sel(i));
      g.append(sv("circle", { class: "rbg", cx: xs[i], cy: ys[i], r: 9, fill: "var(--surface)", stroke: "var(--flame)", "stroke-width": 3 }), txt(xs[i], yB + 22 + (i % 2) * 30, a[1], { "font-size": 11.5 }), txt(xs[i], yB + 36 + (i % 2) * 30, a[0], { "font-size": 9.5, fill: "var(--muted)" }));
      svg.append(g); return g;
    });
    svg.append(txt(W - 40, H - 6, "Illustrative: the heights show the story’s shape, not a measurement", { "font-size": 10, "text-anchor": "end", "font-style": "italic", fill: "var(--muted)" }));
    $("#gvArc").append(svg);
    function sel(i) { gs.forEach((g, j) => $(".rbg", g).setAttribute("fill", j === i ? "var(--glow)" : "var(--surface)")); const a = A[i]; info("#gvArcPanel", `Death’s career · ${i + 1} of ${n}`, a[1], a[0], a[3]); }
    sel(2);
  }

  function initGvPictures() {
    const Pp = GV().popular, Bb = GV().biblical, W = 1000;
    const svg = sv("svg", { viewBox: `0 0 ${W} 360`, role: "img", "aria-label": "Two lanes: the popular picture in which the soul leaves at death, and the biblical picture in which the dead sleep until the resurrection", style: { minWidth: "780px" } });
    const lane = (y, title, steps, c) => {
      svg.append(sv("rect", { x: 10, y, width: W - 20, height: 150, rx: 14, fill: c, "fill-opacity": .07 }), txt(24, y + 20, title, { "text-anchor": "start", "font-size": 11, fill: c, "letter-spacing": ".1em" }));
      const xs = steps.map((_, i) => 100 + i * (W - 200) / (steps.length - 1));
      svg.append(sv("path", { d: `M${xs[0]} ${y + 110} H${xs[xs.length - 1]}`, stroke: c, "stroke-width": 2, "stroke-dasharray": "4 6" }));
      steps.forEach((s, i) => { const w = s.split(" "), h = Math.ceil(w.length / 2); svg.append(sv("circle", { class: "lane-n", cx: xs[i], cy: y + 110, r: 8, fill: c, "data-i": i }), txt(xs[i], y + 132, w.slice(0, h).join(" "), { "font-size": 11 }), txt(xs[i], y + 145, w.slice(h).join(" "), { "font-size": 11 })); });
      return xs;
    };
    const xa = lane(10, "THE POPULAR PICTURE", Pp, "var(--muted)"), xb = lane(190, "THE BIBLICAL PICTURE", Bb, "var(--eden)");
    // figures
    const bodyA = sv("g", {}, sv("rect", { x: -16, y: -6, width: 32, height: 10, rx: 4, fill: "#8a847c" })), soulA = sv("circle", { r: 9, fill: "#fff8dc", stroke: "var(--muted)", "stroke-width": 2 });
    const bodyB = sv("g", {}, sv("rect", { x: -16, y: -6, width: 32, height: 10, rx: 4, fill: "#8a847c" })), glowB = sv("circle", { r: 0, fill: "var(--accent)", "fill-opacity": .5 });
    svg.append(bodyA, soulA, bodyB, glowB);
    const set = (k, a, b) => { k.setAttribute("transform", `translate(${a} ${b})`); };
    function reset() { set(bodyA, xa[0], 92); soulA.setAttribute("cx", xa[0]); soulA.setAttribute("cy", 80); set(bodyB, xb[0], 272); glowB.setAttribute("cx", xb[0]); glowB.setAttribute("cy", 262); glowB.setAttribute("r", 0); }
    reset();
    $("#gvPictures").append(svg);
    const mv = (n, x0, y0, x1, y1, ms) => new Promise(r => tween(0, 1, ms, t => { n.setAttribute("cx", x0 + (x1 - x0) * t); n.setAttribute("cy", y0 + (y1 - y0) * t); if (t >= 1) r(); }));
    $("#gvPicPlay").addEventListener("click", async () => {
      reset();
      // popular: soul floats from body up and across to heaven/hell, body stays
      await mv(soulA, xa[0], 80, xa[1], 44, 900); await mv(soulA, xa[1], 44, xa[2], 36, 900); await mv(soulA, xa[2], 36, xa[4], 36, 1100);
      // biblical: body sleeps in the dust until the trumpet, then rises and glows
      set(bodyB, xb[1], 286); await sleep(800);
      set(bodyB, xb[2], 272); await new Promise(r => tween(0, 22, 700, v => { glowB.setAttribute("cx", xb[2]); glowB.setAttribute("r", v); if (v >= 22) r(); }));
      for (const i of [3, 4, 5]) { set(bodyB, xb[i], 272); glowB.setAttribute("cx", xb[i]); await sleep(700); }
    });
  }

  function initGvCompare() {
    flipCompare("#gvCompare", "#gvFlip", GV().compare, ["Escaping hell", "Escaping the grave"]);
    coverageChart("#gvCoverage", GV().coverage, "popular presentation", "whole-Bible message");
  }

  function initGvHistory() {
    const H = GV().history.map(h => ({ t: h.t, era: h.era, ref: h.who, d: h.d }));
    anTimeline($("#gvHistory"), H, "#gvHistoryPanel", "How the message changed", { id: "gvHg", label: "Timeline: how the idea of an immortal soul and endless torment entered Christian teaching", c1: "#4a4a52", c2: "var(--eden)", start: 0 });
    $("#gvRight").append(...GV().right.map(([t, ref, d]) => el("div", { class: "card stg" }, el("h3", { text: t }), el("span", { class: "ref", text: ref }), el("p", { text: d }))));
  }

  function initGvObjections() { objectionList("#gvObjections", "#gvObjFilter", GV().objections); studyGuide("#gvQuestions", "#gvMemory", GV().study, GV().memory); }
