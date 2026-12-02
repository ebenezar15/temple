  /* ================ Part XIV: one rule for every promise ================ */
  const PM = () => DATA.pm;

  function initPmScale() {
    const I = PM().items, M = PM().modes;
    const svg = sv("svg", { viewBox: "0 0 520 460", role: "img", "aria-label": "Promises sorted into spiritual-only and physical-only zones, then gathered around Christ" });
    svg.append(sv("defs", {}, sv("radialGradient", { id: "pmGlow" }, sv("stop", { offset: 0, "stop-color": "var(--accent)", "stop-opacity": .55 }), sv("stop", { offset: 1, "stop-color": "var(--accent)", "stop-opacity": 0 }))));
    const zones = sv("g", { class: "pm-zones" }, sv("rect", { x: 6, y: 40, width: 190, height: 410, rx: 14, fill: "#7a5ea8", "fill-opacity": .08 }), sv("rect", { x: 324, y: 40, width: 190, height: 410, rx: 14, fill: "#b0703a", "fill-opacity": .09 }),
      txt(101, 26, "READ AS SPIRITUAL ONLY", { "font-size": 10.5, fill: "#7a5ea8", "letter-spacing": ".08em" }), txt(419, 26, "READ AS PHYSICAL ONLY", { "font-size": 10.5, fill: "#b0703a", "letter-spacing": ".08em" }),
      sv("line", { x1: 260, y1: 50, x2: 260, y2: 440, stroke: "var(--line)", "stroke-dasharray": "4 6" }), txt(260, 446, "the same Old Testament", { "font-size": 10, fill: "var(--muted)", "font-style": "italic" }));
    const core = sv("g", { class: "pm-core" }, sv("circle", { cx: 260, cy: 245, r: 120, fill: "url(#pmGlow)", class: "pulse" }), sv("circle", { cx: 260, cy: 245, r: 44, fill: "var(--surface)", stroke: "var(--accent)", "stroke-width": 4 }),
      sv("path", { d: "M256 222 h8 v14 h14 v8 h-14 v24 h-8 v-24 h-14 v-8 h14 Z", fill: "var(--accent)" }), txt(260, 26, "ONE RULE: “YES IN CHRIST” (2 COR 1:20)", { "font-size": 10.5, fill: "var(--accent)", "letter-spacing": ".08em" }));
    const spokes = sv("g", { class: "pm-spokes" });
    svg.append(zones, spokes, core);
    const bl = I.filter(i => i.side === "b"), is = I.filter(i => i.side === "i");
    const popPos = it => { const arr = it.side === "b" ? bl : is, k = arr.indexOf(it); return [it.side === "b" ? 101 : 419, 90 + k * 90]; };
    const onePos = (it, k) => { const a = -Math.PI / 2 + k * Math.PI * 2 / I.length; return [260 + Math.cos(a) * 168, 245 + Math.sin(a) * 168]; };
    const toks = I.map((it, k) => {
      const c = it.side === "b" ? "var(--eden)" : "var(--babel)";
      const g = hit(sv("g", { class: "fnode pm-tok", tabindex: "0", role: "button", "aria-label": it.t }), () => sel(k));
      g.append(sv("rect", { class: "rbg", x: -86, y: -18, width: 172, height: 36, rx: 18, fill: "var(--surface)", stroke: c, "stroke-width": 2.5 }), sv("circle", { cx: -70, cy: 0, r: 6, fill: c }), txt(-58, 4, it.t, { "font-size": 11.5, "text-anchor": "start" }));
      svg.append(g);
      const [ox, oy] = onePos(it, k);
      spokes.append(sv("line", { x1: 260, y1: 245, x2: ox, y2: oy, stroke: "var(--accent)", "stroke-width": 2, "stroke-dasharray": "3 5" }));
      return g;
    });
    $("#pmScale").append(svg);
    let mode = 0, cur = 0;
    const chips = M.map(([k, t], i) => el("button", { class: "chip", type: "button", text: t, onclick: () => setMode(i) }));
    $("#pmModes").append(...chips);
    function setMode(i) {
      mode = i; selectSet(chips, i); svg.dataset.mode = M[i][0];
      I.forEach((it, k) => { const [x, y] = i === 0 ? popPos(it) : onePos(it, k); toks[k].style.transform = `translate(${x}px, ${y}px)`; });
      sel(cur);
    }
    function sel(k) {
      cur = k; toks.forEach((t, j) => $(".rbg", t).setAttribute("fill", j === k ? "var(--glow)" : "var(--surface)"));
      const it = I[k], [, mt, md] = M[mode];
      info("#pmScalePanel", `${it.side === "b" ? "A blessing" : "Israel"} · ${mt}`, it.t, it.ref, it.d, [el("p", { class: "use", text: mode === 0 ? `Popular reading: ${it.pop === "s" ? "spiritual only" : "physical only"}. ${md}` : md })]);
    }
    setMode(0);
    let done = false;
    new IntersectionObserver((es, ob) => es.forEach(e => { if (e.isIntersecting && !done) { done = true; ob.disconnect(); setTimeout(() => { if (mode === 0) setMode(1); }, reduceMotion ? 0 : 3200); } }), { threshold: .4 }).observe(svg);
  }

  function initPmYes() {
    const Y = PM().yes, n = Y.length, cx = 260, cy = 260;
    const svg = sv("svg", { viewBox: "0 0 520 520", role: "img", "aria-label": "Connections diagram: ten Old Testament promises linked to Christ at the centre" });
    svg.append(sv("defs", {}, sv("radialGradient", { id: "pmYesG" }, sv("stop", { offset: 0, "stop-color": "var(--accent)", "stop-opacity": .5 }), sv("stop", { offset: 1, "stop-color": "var(--accent)", "stop-opacity": 0 }))));
    const pos = Y.map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + Math.cos(a) * 200, cy + Math.sin(a) * 200]; });
    pos.forEach(([x, y], i) => {
      const d = `M${x} ${y} L${cx} ${cy}`;
      svg.append(sv("path", { class: "draw", d, stroke: "var(--accent)", "stroke-width": 2, "stroke-opacity": .5, pathLength: 1, style: { animationDelay: i * .1 + "s" } }));
      if (!reduceMotion) { const dot = sv("circle", { r: 4, fill: "var(--accent)" }); dot.append(sv("animateMotion", { dur: "2.6s", begin: -(i * .26) + "s", repeatCount: "indefinite", path: d })); svg.append(dot); }
    });
    svg.append(sv("circle", { class: "pulse", cx, cy, r: 110, fill: "url(#pmYesG)" }), sv("circle", { cx, cy, r: 58, fill: "var(--surface)", stroke: "var(--accent)", "stroke-width": 4 }),
      txt(cx, cy - 6, "“Yes”", { "font-size": 22, fill: "var(--accent)" }), txt(cx, cy + 16, "in Christ", { "font-size": 13 }), txt(cx, cy + 32, "2 Cor 1:20", { "font-size": 10, fill: "var(--muted)" }));
    const gs = Y.map((y, i) => {
      const [x, yy] = pos[i], g = hit(sv("g", { class: "fnode pop-in", tabindex: "0", role: "button", "aria-label": y.t, style: { animationDelay: (.4 + i * .08) + "s" } }), () => sel(i));
      g.append(sv("circle", { class: "rbg", cx: x, cy: yy, r: 36, fill: "var(--surface)", stroke: "var(--babel)", "stroke-width": 3 }), txt(x, yy + 4, y.t, { "font-size": 11.5 }));
      svg.append(g); return g;
    });
    $("#pmYes").append(svg);
    function sel(i) {
      gs.forEach((g, j) => $(".rbg", g).setAttribute("fill", j === i ? "var(--glow)" : "var(--surface)"));
      const y = Y[i];
      $("#pmYesPanel").replaceChildren(el("p", { class: "eyebrow", text: `Promise ${i + 1} of ${n}` }), el("h3", { text: y.t }), el("div", { class: "pair" },
        el("div", { class: "pair-c" }, el("small", { text: "Promised" }), el("b", { text: y.old[0] }), el("span", { class: "ref", text: y.old[1] })), el("div", { class: "pair-eq", text: "→" }),
        el("div", { class: "pair-t" }, el("small", { text: "Yes in Christ" }), el("b", { text: y.neu[0] }), el("span", { class: "ref", text: y.neu[1] }))),
        el("p", { class: "use", text: "The promise is not cancelled or merely symbolised: it is kept in Christ, usually bigger than first imagined." }));
    }
    sel(0);
  }

  function initPmThread() {
    threadMap({ host: "#pmThread", filter: "#pmThreadFilter", panel: "#pmThreadPanel", chart: "#pmChart", items: PM().thread, keys: PM().purposeKeys, eyebrow: "The promises", start: 1, line: "var(--babel)", label: "Passages about health, provision, land, Israel and temple across the 66 books", chartTitle: `Themes in ${PM().thread.length} promise passages` });
  }

  function initPmAbraham() {
    const G = PM().grow, cx = 180, cy = 180;
    const svg = sv("svg", { viewBox: "0 0 360 360", role: "img", "aria-label": "Concentric rings: the land promise widening from Canaan to the nations, the world and a new creation" });
    svg.append(sv("defs", {}, sv("radialGradient", { id: "pmNew" }, sv("stop", { offset: .7, "stop-color": "var(--accent)", "stop-opacity": .05 }), sv("stop", { offset: 1, "stop-color": "var(--accent)", "stop-opacity": .35 }))));
    const cols = ["#b0703a", "var(--babel)", "var(--eden)", "var(--accent)"];
    const rings = G.map((g, i) => sv("g", { class: "pm-ring" }, sv("circle", { cx, cy, r: g.r, fill: i === 3 ? "url(#pmNew)" : cols[i], "fill-opacity": i === 3 ? 1 : .12, stroke: cols[i], "stroke-width": 2.5, "stroke-dasharray": i ? "6 5" : "none" }), txt(cx, i ? cy - g.r + 16 : cy - g.r - 6, g.t, { "font-size": 11, fill: cols[i] })));
    rings.slice().reverse().forEach(r => svg.append(r));
    svg.append(sv("path", { d: `M${cx - 8} ${cy - 22} q12 -6 16 6 q6 14 -2 30 q-6 8 -12 2 q-8 -14 -2 -38 Z`, fill: "#b0703a" }));
    $("#pmGrow").append(svg);
    const chips = G.map((g, i) => el("button", { class: "chip", type: "button", text: `${i + 1}. ${g.t}`, onclick: () => sel(i) }));
    $("#pmGrowChips").append(...chips);
    function sel(i) { selectSet(chips, i); rings.forEach((r, j) => r.classList.toggle("on", j <= i)); const g = G[i]; info("#pmGrowPanel", `The land promise · ${i + 1} of ${G.length}`, g.t, g.ref, g.d); }
    sel(0);
    let done = false;
    new IntersectionObserver((es, ob) => es.forEach(e => { if (e.isIntersecting && !done) { done = true; ob.disconnect(); (async () => { for (let i = 1; i < G.length; i++) { await sleep(1200); sel(i); } })(); } }), { threshold: .5 }).observe(svg);
    // seed funnel
    const S = PM().seed, ys = [50, 120, 190, 260, 330], ws = [150, 110, 70, 0, 160];
    const fs = sv("svg", { viewBox: "0 0 360 420", role: "img", "aria-label": "Funnel: Abraham's seed narrows through Isaac, Jacob and the remnant to Christ, then opens to all who are in Christ" });
    fs.append(sv("path", { d: "M30 30 L330 30 L190 262 L190 262 L330 400 L30 400 L170 262 L170 262 Z", fill: "var(--babel)", "fill-opacity": .08 }), sv("path", { d: "M30 30 L170 262 M330 30 L190 262 M170 262 L30 400 M190 262 L330 400", stroke: "var(--babel)", "stroke-width": 2, "stroke-opacity": .5 }), txt(180, 20, "Abraham’s descendants", { "font-size": 11, fill: "var(--muted)" }), txt(180, 416, "Jew and Gentile in Christ", { "font-size": 11, fill: "var(--muted)" }));
    if (!reduceMotion) [-120, -60, 0, 60, 120].forEach((dx, k) => { const p = `M${180 + dx} 34 L180 262 L${180 + dx} 396`; const dot = sv("circle", { r: 3.5, fill: k === 2 ? "var(--flame)" : "var(--accent)" }); dot.append(sv("animateMotion", { dur: "4s", begin: -(k * .8) + "s", repeatCount: "indefinite", path: p })); fs.append(dot); });
    const fg = S.map((s, i) => {
      const y = [70, 130, 190, 262, 350][i], g = hit(sv("g", { class: "fnode", tabindex: "0", role: "button", "aria-label": s.t }), () => fsel(i));
      g.append(sv("rect", { class: "rbg", x: 110, y: y - 15, width: 140, height: 30, rx: 15, fill: "var(--surface)", stroke: i === 3 ? "var(--flame)" : "var(--babel)", "stroke-width": i === 3 ? 3 : 2 }), txt(180, y + 4, s.t, { "font-size": 11.5 }));
      fs.append(g); return g;
    });
    $("#pmSeed").append(fs);
    function fsel(i) { fg.forEach((g, j) => $(".rbg", g).setAttribute("fill", j === i ? "var(--glow)" : "var(--surface)")); const s = S[i]; info("#pmSeedPanel", `The seed · ${i + 1} of ${S.length}`, s.t, s.ref, s.d); }
    fsel(3);
  }

  function initPmDeut() {
    const D = PM().deut, K = PM().deutKeys, kc = k => K.find(x => x[0] === k);
    const per = 7, cw = 100, ch = 96;
    const svg = sv("svg", { viewBox: `0 0 760 ${Math.ceil(D.length / per) * (ch + 10) + 120}`, role: "img", "aria-label": "Waffle chart of the thirteen blessings in Deuteronomy 28, nine material, one about the body, two about standing, one about holiness", style: { minWidth: "640px" } });
    D.forEach(([v, t, k], i) => {
      const x = 12 + (i % per) * (cw + 4), y = 10 + Math.floor(i / per) * (ch + 10), c = kc(k)[2];
      const w = t.split(" "), lines = []; let line = ""; w.forEach(word => { if ((line + " " + word).trim().length > 17) { lines.push(line.trim()); line = word; } else line += " " + word; }); lines.push(line.trim());
      svg.append(sv("g", { class: "pop-in", style: { animationDelay: i * .06 + "s" } }, sv("rect", { x, y, width: cw, height: ch, rx: 10, fill: c, "fill-opacity": .18, stroke: c, "stroke-width": 2 }), txt(x + 10, y + 18, "v." + v, { "text-anchor": "start", "font-size": 10, fill: c }), ...lines.slice(0, 4).map((l, j) => txt(x + cw / 2, y + 40 + j * 13, l, { "font-size": 10.5 }))));
    });
    const by = Math.ceil(D.length / per) * (ch + 10) + 30;
    let x = 12;
    K.forEach(([k, n, c], j) => {
      const cnt = D.filter(d => d[2] === k).length, w = cnt / D.length * 724;
      svg.append(sv("rect", { class: "grow", x, y: by, width: w - 2, height: 26, rx: 6, fill: c }), sv("rect", { x: 12 + j * 184, y: by + 36, width: 12, height: 12, rx: 3, fill: c }), txt(30 + j * 184, by + 46, `${n}: ${cnt}`, { "text-anchor": "start", "font-size": 11, fill: c }));
      x += w;
    });
    svg.append(txt(380, by + 78, "Twelve of thirteen concern bodies, harvests, homes and standing. “Spiritual only” is not how Moses heard it.", { "font-size": 12, "font-style": "italic", fill: "var(--muted)" }));
    $("#pmDeut").classList.add("scroll-x"); $("#pmDeut").append(svg);
  }

  function initPmOlive() {
    const O = PM().olive;
    const svg = sv("svg", { viewBox: "0 0 420 420", role: "img", "aria-label": "An olive tree: one root, natural branches, some broken off, wild branches grafted in, and natural branches grafted back" });
    const leaf = (x, y, c, a) => sv("ellipse", { cx: x, cy: y, rx: 9, ry: 4, fill: c, transform: `rotate(${a} ${x} ${y})` });
    const branch = (d, pts, c, cls) => sv("g", { class: "br " + cls }, sv("path", { d, fill: "none", stroke: "#6b4a2b", "stroke-width": 6, "stroke-linecap": "round" }), ...pts.map(([x, y], k) => leaf(x, y, c, k * 40 - 30)));
    svg.append(sv("rect", { x: 0, y: 330, width: 420, height: 90, fill: "#b08a5a", "fill-opacity": .3 }),
      sv("g", { class: "ol-root" }, ...["M210 330 Q180 360 130 380", "M210 330 Q220 370 200 405", "M210 330 Q250 360 300 384", "M210 330 Q170 350 150 405"].map(d => sv("path", { d, stroke: "#6b4a2b", "stroke-width": 7, fill: "none", "stroke-linecap": "round" })), txt(330, 405, "the root", { "font-size": 11, fill: "#5a4228" })),
      sv("path", { d: "M188 332 Q186 262 199 204 Q205 172 210 140 Q215 172 222 204 Q236 262 232 332 Z", fill: "#7a5636" }));
    const G = "#4a7a3a", W = "#9aa85a";
    const nat = [
      branch("M206 230 Q160 210 110 214", [[150, 206], [128, 210], [112, 204]], G, "nat"),
      branch("M214 226 Q260 200 312 206", [[262, 198], [290, 200], [312, 196]], G, "nat brk b1"),
      branch("M208 190 Q170 160 130 150", [[170, 160], [148, 150], [130, 140]], G, "nat brk b2"),
      branch("M212 186 Q250 150 296 146", [[250, 152], [276, 144], [296, 138]], G, "nat"),
      branch("M210 160 Q196 120 176 96", [[194, 120], [182, 104], [172, 92]], G, "nat"),
      branch("M212 160 Q232 118 254 96", [[232, 118], [246, 104], [258, 92]], G, "nat brk b3")
    ];
    const wild = [
      branch("M214 226 Q262 214 318 232", [[262, 214], [292, 220], [318, 226]], W, "wild w1"),
      branch("M208 190 Q166 176 124 182", [[166, 176], [144, 176], [124, 174]], W, "wild w2"),
      branch("M212 160 Q240 132 272 124", [[240, 132], [258, 126], [274, 118]], W, "wild w3")
    ];
    nat.forEach(b => svg.append(b)); wild.forEach(b => svg.append(b));
    svg.append(sv("g", { class: "ol-legend" }, sv("ellipse", { cx: 24, cy: 24, rx: 9, ry: 4, fill: G }), txt(40, 28, "natural branches (Israel)", { "text-anchor": "start", "font-size": 11 }), sv("ellipse", { cx: 24, cy: 46, rx: 9, ry: 4, fill: W }), txt(40, 50, "wild branches (Gentiles)", { "text-anchor": "start", "font-size": 11 }), txt(16, 74, "One root, one tree (Rom 11:16–24)", { "text-anchor": "start", "font-size": 11, fill: "var(--accent)" })));
    $("#pmOlive").append(svg);
    const btns = O.map((o, i) => el("button", { class: "chip", type: "button", text: `${i + 1}. ${o.t.split(":")[0]}`, onclick: () => sel(i) }));
    $("#pmOliveBtns").append(...btns);
    function sel(i) { selectSet(btns, i); svg.dataset.st = O[i].k; const o = O[i]; info("#pmOlivePanel", `Romans 11 · ${i + 1} of ${O.length}`, o.t, o.ref, o.d); }
    sel(0);
    let done = false;
    new IntersectionObserver((es, ob) => es.forEach(e => { if (e.isIntersecting && !done) { done = true; ob.disconnect(); (async () => { for (let i = 1; i < O.length; i++) { await sleep(1800); sel(i); } })(); } }), { threshold: .5 }).observe(svg);
  }

  function initPmShadow() {
    const host = $("#pmShadow");
    host.append(...PM().shadow.map((s, i) => el("div", { class: "sh-row", style: { "--d": i * .12 + "s" } }, el("b", { class: "sh-t", text: s.t }), el("div", { class: "sh-a" }, el("small", { text: "Shadow" }), el("span", { text: s.s })), el("div", { class: "sh-arrow", "aria-hidden": "true", text: "→" }), el("div", { class: "sh-b" }, el("small", { text: "Substance in Christ" }), el("span", { text: s.sub }), el("em", { class: "ref", text: s.ref })))));
    new IntersectionObserver((es, ob) => es.forEach(e => { if (e.isIntersecting) { host.classList.add("go"); ob.disconnect(); } }), { threshold: .2 }).observe(host);
  }

  function initPmMatrix() {
    const M = PM().matrix, X = v => 70 + v * 350, Y = v => 400 - v * 350;
    const svg = sv("svg", { viewBox: "0 0 460 470", role: "img", "aria-label": "Matrix chart: horizontal axis how blessing is read, vertical axis how Israel is read, with four positions plotted" });
    svg.append(sv("rect", { x: 70, y: 50, width: 175, height: 175, fill: "var(--muted)", "fill-opacity": .07 }), sv("rect", { x: 245, y: 50, width: 175, height: 175, fill: "var(--flame)", "fill-opacity": .06 }),
      sv("rect", { x: 70, y: 225, width: 175, height: 175, fill: "#7a5ea8", "fill-opacity": .06 }), sv("rect", { x: 245, y: 225, width: 175, height: 175, fill: "var(--eden)", "fill-opacity": .1 }),
      sv("line", { x1: 70, y1: 400, x2: 425, y2: 400, stroke: "var(--ink)", "stroke-width": 1.5 }), sv("line", { x1: 70, y1: 400, x2: 70, y2: 45, stroke: "var(--ink)", "stroke-width": 1.5 }),
      txt(245, 424, "Blessing read as: spiritual only  →  embodied too", { "font-size": 11 }), txt(36, 225, "Israel read as: in Christ  →  ethnic only", { "font-size": 11, transform: "rotate(-90 36 225)" }),
      sv("path", { class: "pm-arrow", d: `M${X(.24)} ${Y(.78)} Q${X(.5)} ${Y(.62)} ${X(.72)} ${Y(.26)}`, fill: "none", stroke: "var(--eden)", "stroke-width": 3, "stroke-dasharray": "6 6", "marker-end": "url(#pmArr)" }), sv("defs", {}, sv("marker", { id: "pmArr", viewBox: "0 0 10 10", refX: 6, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto" }, sv("path", { d: "M0 0 L10 5 L0 10 Z", fill: "var(--eden)" }))),
      txt(245, 444, "The arrow: from two rules to one", { "font-size": 10, fill: "var(--muted)", "font-style": "italic" }));
    const gs = M.map((m, i) => {
      const x = X(m.x), y = Y(m.y), g = hit(sv("g", { class: "fnode", tabindex: "0", role: "button", "aria-label": m.t }), () => sel(i));
      g.append(sv("circle", { class: "pulse", cx: x, cy: y, r: 22, fill: m.c, "fill-opacity": .18 }), sv("circle", { class: "rbg pop-in", cx: x, cy: y, r: 12, fill: m.c, stroke: "var(--surface)", "stroke-width": 3, style: { animationDelay: i * .15 + "s" } }));
      const w = m.t.split(" "), lines = []; let line = ""; w.forEach(word => { if ((line + " " + word).trim().length > 20) { lines.push(line.trim()); line = word; } else line += " " + word; }); lines.push(line.trim());
      const ly = y + 32;
      lines.forEach((l, k) => g.append(txt(Math.min(Math.max(x, 120), 370), ly + k * 13, l, { "font-size": 11.5, fill: m.c })));
      svg.append(g); return g;
    });
    $("#pmMatrix").append(svg);
    function sel(i) { gs.forEach((g, j) => $(".rbg", g).setAttribute("stroke", j === i ? "var(--ink)" : "var(--surface)")); const m = M[i]; info("#pmMatrixPanel", `Reading ${i + 1} of ${M.length}`, m.t, "", m.d); }
    sel(3);
  }

  function initPmTexts() {
    const cats = PM().cats;
    examiner({ items: PM().texts, list: "#pmTextList", panel: "#pmTextPanel", filter: "#pmTextFilter", cats, catName: k => k === "bless" ? "Blessing made spiritual" : "Israel kept physical", eyebrow: "Text examined", popLabel: "The popular reading", origLabel: "The original meaning", strongLabel: "Where the other reading has a point" });
  }

  function initPmCompare() { flipCompare("#pmCompare", "#pmFlip", PM().compare, ["Two tracks", "One rule in Christ"]); }

  function initPmHistory() {
    const H = PM().history.map(h => ({ t: h.t, era: h.era, ref: h.who, d: h.d }));
    anTimeline($("#pmHistory"), H, "#pmHistoryPanel", "How the promises were split", { id: "pmHg", label: "Timeline: how blessing came to be spiritualised and Israel physicalised", c1: "var(--babel)", c2: "var(--accent)", start: 0 });
    $("#pmRight").append(...PM().right.map(([t, ref, d]) => el("div", { class: "card stg" }, el("h3", { text: t }), el("span", { class: "ref", text: ref }), el("p", { text: d }))));
  }

  function initPmObjections() { objectionList("#pmObjections", "#pmObjFilter", PM().objections); studyGuide("#pmQuestions", "#pmMemory", PM().study, PM().memory); }
