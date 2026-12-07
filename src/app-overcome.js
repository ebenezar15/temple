  /* ================ Part XIII addition: freed from the fear of death; the overcomers ================ */
  const OV = () => DATA.gv.ov;
  const onView = (node, fn, th = .4) => { let done = false; new IntersectionObserver((es, ob) => es.forEach(e => { if (e.isIntersecting && !done) { done = true; ob.disconnect(); fn(); } }), { threshold: th }).observe(node); };

  function initGvChain() {
    const S = OV().chain;
    const svg = sv("svg", { viewBox: "0 0 520 380", role: "img", "aria-label": "A chain runs from the one who had the power of death through links named sin, death and fear of death to a captive in bondage. The cross breaks sin, the resurrection breaks death, the holder is made powerless and the captive stands free." });
    svg.append(sv("defs", {}, sv("radialGradient", { id: "ovSun" }, sv("stop", { offset: 0, "stop-color": "var(--accent)", "stop-opacity": .85 }), sv("stop", { offset: 1, "stop-color": "var(--accent)", "stop-opacity": 0 })),
      sv("radialGradient", { id: "ovHalo" }, sv("stop", { offset: 0, "stop-color": "var(--accent)", "stop-opacity": .6 }), sv("stop", { offset: 1, "stop-color": "var(--accent)", "stop-opacity": 0 }))),
      sv("rect", { x: 0, y: 300, width: 520, height: 80, fill: "var(--line)", "fill-opacity": .35 }));
    const at = (n, k) => { n.classList.add("ov-x"); n.dataset.at = k; return n; };
    // the resurrection light, behind the chain
    svg.append(at(sv("g", { class: "ov-sun" }, sv("circle", { cx: 196, cy: 180, r: 52, fill: "url(#ovSun)" }), ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => sv("line", { x1: 196, y1: 132, x2: 196, y2: 118, stroke: "var(--accent)", "stroke-width": 3, "stroke-linecap": "round", transform: `rotate(${i * 45} 196 180)` })), txt(196, 106, "the resurrection", { "font-size": 11, fill: "var(--accent)" })), 3));
    // holder of death's power
    const devil = at(sv("g", { class: "ov-devil" }, sv("circle", { cx: 50, cy: 146, r: 15, fill: "#3b3040" }), sv("path", { d: "M28 300 L34 168 Q50 158 66 168 L72 300 Z", fill: "#3b3040" }), sv("path", { d: "M62 182 L92 180", stroke: "#3b3040", "stroke-width": 7, "stroke-linecap": "round" }),
      sv("g", { class: "ov-sceptre" }, sv("line", { x1: 30, y1: 120, x2: 46, y2: 250, stroke: "#6b5a70", "stroke-width": 4 }), sv("circle", { cx: 29, cy: 114, r: 7, fill: "#6b5a70" }))), 4);
    svg.append(devil, txt(54, 84, "him who had", { "font-size": 10.5, fill: "var(--muted)" }), txt(54, 97, "the power of death", { "font-size": 10.5, fill: "var(--muted)" }));
    // chain links: each link is two halves that fly apart when broken
    const link = (cx, k, lab, c) => {
      const g = at(sv("g", { class: "ov-link" }), k);
      g.append(sv("path", { class: "ov-h l", d: `M${cx} 166 A30 14 0 0 0 ${cx} 194`, fill: "none", stroke: c, "stroke-width": 7, "stroke-linecap": "round" }),
        sv("path", { class: "ov-h r", d: `M${cx} 166 A30 14 0 0 1 ${cx} 194`, fill: "none", stroke: c, "stroke-width": 7, "stroke-linecap": "round" }),
        txt(cx, 222, lab, { "font-size": 11.5, fill: c }));
      return g;
    };
    const conn = x => sv("ellipse", { cx: x, cy: 180, rx: 9, ry: 5, fill: "none", stroke: "#7a7480", "stroke-width": 5 });
    svg.append(conn(100), link(130, 2, "sin", "var(--flame)"), conn(163), link(196, 3, "death", "var(--babel)"), conn(229), link(262, 5, "fear of death", "#7a7480"), conn(295), link(328, 5, "", "#7a7480"), conn(361));
    // the cross
    svg.append(at(sv("g", { class: "ov-cross" }, sv("rect", { x: 125, y: 58, width: 10, height: 92, rx: 2, fill: "#8a5a2b" }), sv("rect", { x: 106, y: 76, width: 48, height: 9, rx: 2, fill: "#8a5a2b" }), txt(130, 48, "the cross", { "font-size": 11, fill: "var(--flame)" })), 2));
    // Christ who shared flesh and blood
    svg.append(at(sv("g", { class: "ov-christ" }, sv("circle", { cx: 330, cy: 70, r: 34, fill: "url(#ovHalo)" }), sv("circle", { cx: 330, cy: 56, r: 9, fill: "var(--accent)" }), sv("path", { d: "M318 100 L322 68 Q330 63 338 68 L342 100 Z", fill: "var(--accent)" }),
      txt(330, 124, "He shared our flesh and blood", { "font-size": 10.5, fill: "var(--accent)" })), 1));
    // shackle and captive
    const shackle = at(sv("g", { class: "ov-shackle" }, sv("path", { d: "M386 166 A14 14 0 0 1 414 166 V194 H386 Z", fill: "none", stroke: "#7a7480", "stroke-width": 6 }), txt(400, 222, "bondage", { "font-size": 11.5, fill: "#7a7480" })), 5);
    const captive = at(sv("g", { class: "ov-captive" }, sv("ellipse", { class: "ov-glow", cx: 450, cy: 220, rx: 52, ry: 96, fill: "url(#ovHalo)" }), sv("circle", { cx: 452, cy: 150, r: 14 }), sv("path", { d: "M436 170 Q452 162 468 170 L474 240 L462 240 L460 300 L452 300 L452 252 L450 300 L442 300 L440 240 L430 240 Z" }), sv("path", { class: "ov-arm", d: "M440 180 L410 182", stroke: "currentColor", "stroke-width": 7, "stroke-linecap": "round", fill: "none" })), 5);
    svg.append(shackle, captive);
    const lab = txt(260, 346, "", { "font-size": 13, class: "gv-lab" });
    svg.append(lab);
    $("#gvChain").append(svg);
    const btns = S.map((s, i) => el("button", { class: "chip", type: "button", text: `${i + 1}. ${s.t.split(":")[0]}`, onclick: () => sel(i) }));
    $("#gvChainBtns").append(...btns);
    function sel(i) {
      selectSet(btns, i);
      $$(".ov-x", svg).forEach(n => n.classList.toggle("on", i >= +n.dataset.at));
      svg.dataset.st = S[i].k; lab.textContent = S[i].w;
      const s = S[i]; info("#gvChainPanel", `Step ${i + 1} of ${S.length}`, s.t, s.ref, s.d, i === S.length - 1 ? [el("p", { class: "use", text: "Sin is dealt with at the cross; death is overthrown in the resurrection. With its sting gone and its keys in Christ’s hand, death can no longer hold anyone in bondage." })] : null);
    }
    sel(0);
    let playing = false;
    const play = async () => { if (playing) return; playing = true; for (let i = 0; i < S.length; i++) { sel(i); await sleep(i ? 1700 : 600); } playing = false; };
    $("#gvChainPlay").addEventListener("click", play);
    onView(svg, () => setTimeout(play, reduceMotion ? 0 : 500));
  }

  function initGvEnemies() {
    const E = OV().enemies;
    const icon = i => i === 0
      ? sv("svg", { viewBox: "0 0 60 60", class: "en-ico", "aria-hidden": "true" }, sv("rect", { x: 26, y: 6, width: 8, height: 50, rx: 2, fill: "#8a5a2b" }), sv("rect", { x: 12, y: 18, width: 36, height: 7, rx: 2, fill: "#8a5a2b" }))
      : sv("svg", { viewBox: "0 0 60 60", class: "en-ico", "aria-hidden": "true" }, sv("path", { d: "M6 56 Q6 14 30 12 Q54 14 54 56 Z", fill: "#a8a29a" }), sv("path", { d: "M20 56 V38 Q20 28 30 28 Q40 28 40 38 V56 Z", fill: "#2b2b30" }), sv("path", { d: "M24 56 L30 34 L36 56 Z", fill: "var(--accent)", "fill-opacity": .8 }), sv("circle", { cx: 50, cy: 46, r: 9, fill: "#8a847c" }));
    const card = (e, i) => el("div", { class: "en-card reveal", style: { "--c": e.c } },
      el("p", { class: "eyebrow", text: i ? "1 Corinthians 15:26" : "Romans 5:12; 6:23" }), el("h3", { text: e.t }),
      el("ul", {}, el("li", { html: refify(e.came) }), el("li", { html: refify(e.wage) })),
      el("div", { class: "en-how" }, icon(i), el("div", {}, el("b", { text: e.how }), el("span", { html: refify(e.proof) }))),
      el("p", { class: "en-now", html: "Now: " + refify(e.now) }),
      el("span", { class: "en-stamp", text: i ? "Overthrown" : "Dealt with" }));
    const mid = el("div", { class: "en-mid" }, el("span", { class: "en-sting", "aria-hidden": "true", text: "➜" }), el("b", { text: "“The sting of death is sin”" }), el("span", { class: "ref", text: "1 Cor 15:56" }), el("small", { text: "Remove the sting and death has nothing to strike with." }));
    $("#gvEnemies").append(el("div", { class: "en-pair" }, card(E[0], 0), mid, card(E[1], 1)));
    onView($("#gvEnemies"), () => $("#gvEnemies .en-pair").classList.add("go"), .3);

    // katargeō web
    const K = OV().katargeo, G = OV().kGroups, col = g => G.find(x => x[0] === g)[2], C = 220, R = 132;
    const svg = sv("svg", { viewBox: "-70 10 580 420", role: "img", "aria-label": "A word web: the Greek verb katargeo, render powerless, at the centre, linked to eight verses about sin, the law, the devil and death" });
    svg.append(sv("circle", { cx: C, cy: C, r: R, fill: "none", stroke: "var(--line)", "stroke-dasharray": "3 6" }));
    const nodes = K.map((k, i) => {
      const a = (-90 + i * 360 / K.length) * Math.PI / 180, x = C + R * Math.cos(a), y = C + R * Math.sin(a);
      const line = sv("path", { class: "draw", d: `M${C} ${C} L${x} ${y}`, stroke: col(k.g), "stroke-width": 2.5, pathLength: 1, fill: "none" });
      svg.append(line);
      if (!reduceMotion) { const dot = sv("circle", { r: 3.5, fill: col(k.g) }); dot.append(sv("animateMotion", { dur: "2.6s", begin: `${i * .3}s`, repeatCount: "indefinite", path: `M${C} ${C} L${x} ${y}` })); svg.append(dot); }
      const g = hit(sv("g", { class: "fnode", tabindex: "0", role: "button", "aria-label": `${k.ref}: ${k.what}` }), () => sel(i));
      const ca = Math.cos(a), lx = C + (R + 42) * ca, ly = C + (R + 42) * Math.sin(a) + 4, anc = Math.abs(ca) < .2 ? "middle" : ca > 0 ? "start" : "end";
      g.append(sv("circle", { class: "rbg", cx: x, cy: y, r: 34, fill: "var(--surface)", stroke: col(k.g), "stroke-width": 3 }), txt(x, y + 4, k.ref, { "font-size": 10 }), txt(lx, Math.abs(ca) < .2 ? ly + (Math.sin(a) > 0 ? 8 : -2) : ly, k.what, { "font-size": 11.5, fill: col(k.g), "text-anchor": anc }));
      svg.append(g); return { g, line, k };
    });
    svg.append(sv("circle", { class: "pulse", cx: C, cy: C, r: 70, fill: "var(--accent)", "fill-opacity": .12 }), sv("circle", { cx: C, cy: C, r: 56, fill: "var(--surface)", stroke: "var(--accent)", "stroke-width": 3 }),
      txt(C, C - 4, "katargeō", { "font-size": 17, fill: "var(--accent)", "font-style": "italic" }), txt(C, C + 15, "render powerless", { "font-size": 10.5, fill: "var(--muted)" }));
    $("#gvKatargeo").append(svg);
    let filter = "all";
    const chips = [["all", "All links"], ...G].map(([k, t]) => el("button", { class: "chip", type: "button", text: t, onclick: () => setF(k) }));
    $("#gvKatFilter").append(...chips);
    function setF(k) { filter = k; selectSet(chips, k === "all" ? 0 : G.findIndex(x => x[0] === k) + 1); nodes.forEach(n => { const on = k === "all" || n.k.g === k; n.g.style.opacity = on ? 1 : .2; n.line.style.opacity = on ? 1 : .15; }); const i = nodes.findIndex(n => k === "all" || n.k.g === k); if (i >= 0) sel(i); }
    function sel(i) {
      nodes.forEach((n, j) => $(".rbg", n.g).setAttribute("fill", j === i ? "var(--glow)" : "var(--surface)"));
      const k = K[i], grp = G.find(x => x[0] === k.g)[1];
      info("#gvKatPanel", `katargeō · ${grp}`, k.what, k.ref, k.d, [el("blockquote", { class: "ex-q", text: k.q }), el("p", { class: "use", text: "1 Corinthians 15:56 names the chain: the law gives sin its strength, and sin gives death its sting. Scripture uses this one verb for every link and for the one who held it." })]);
    }
    setF("all");
  }

  function initGvStrands() {
    const S = OV().strands, cx = 260, y0 = 236, y1 = 316;
    const svg = sv("svg", { viewBox: "0 0 520 400", role: "img", "aria-label": "Three strands, the blood of the Lamb, the word of their testimony and not loving their lives to the death, braid into one cord: they overcame him. The accuser falls." });
    const braid = ph => { let d = ""; for (let y = y0; y <= y1; y += 4) { const x = cx + 20 * Math.sin((y - y0) / 80 * Math.PI * 3 + ph); d += (d ? " L" : "M") + x.toFixed(1) + " " + y; } return d; };
    const tops = [90, 260, 430];
    const icons = [
      x => sv("path", { d: `M${x} 34 C${x - 14} 54 ${x - 14} 66 ${x} 70 C${x + 14} 66 ${x + 14} 54 ${x} 34 Z`, fill: "var(--flame)" }),
      x => sv("g", {}, sv("rect", { x: x - 18, y: 36, width: 36, height: 24, rx: 8, fill: "var(--accent)" }), sv("path", { d: `M${x - 6} 60 L${x - 10} 70 L${x + 2} 60 Z`, fill: "var(--accent)" }), ...[-8, 0, 8].map(d => sv("circle", { cx: x + d, cy: 48, r: 2.4, fill: "var(--surface)" }))),
      x => sv("path", { d: `M${x} 70 C${x - 26} 54 ${x - 18} 32 ${x} 44 C${x + 18} 32 ${x + 26} 54 ${x} 70 Z`, fill: "var(--babel)" })
    ];
    const lines = [["the blood", "of the Lamb"], ["the word of", "their testimony"], ["not loving their", "lives to the death"]];
    // falling accuser
    svg.append(sv("g", { class: "ov-fall" }, sv("path", { d: "M440 250 C470 240 480 270 460 282 C440 294 460 316 486 306", fill: "none", stroke: "#7a2d2d", "stroke-width": 7, "stroke-linecap": "round" }), sv("path", { d: "M436 244 L428 236 M436 244 L426 248", stroke: "#7a2d2d", "stroke-width": 3 })),
      txt(456, 340, "the accuser", { "font-size": 10.5, fill: "var(--muted)" }), txt(456, 353, "cast down (12:10)", { "font-size": 10.5, fill: "var(--muted)" }));
    const gs = S.map((s, i) => {
      const ph = i * 2 * Math.PI / 3, x0 = tops[i], bx = cx + 20 * Math.sin(ph);
      const g = hit(sv("g", { class: "fnode ov-strand", tabindex: "0", role: "button", "aria-label": s.t }), () => sel(i));
      g.append(sv("path", { d: `M${x0} 112 C${x0} 180 ${bx} 180 ${bx} ${y0} ` + braid(ph).replace(/^M/, "L"), fill: "none", stroke: s.c, "stroke-width": 9, "stroke-linecap": "round", class: "ov-rope", "stroke-opacity": .9 }),
        sv("path", { d: `M${x0} 112 C${x0} 180 ${bx} 180 ${bx} ${y0} ` + braid(ph).replace(/^M/, "L"), fill: "none", stroke: "var(--surface)", "stroke-width": 2, class: "ov-flow", "stroke-dasharray": "4 12" }),
        sv("circle", { class: "rbg", cx: x0, cy: 54, r: 36, fill: "transparent" }), icons[i](x0), txt(x0, 92, lines[i][0], { "font-size": 11.5 }), txt(x0, 106, lines[i][1], { "font-size": 11.5 }));
      svg.append(g); return g;
    });
    svg.append(sv("circle", { class: "pulse", cx, cy: 346, r: 34, fill: "var(--accent)", "fill-opacity": .18 }), sv("circle", { cx, cy: 346, r: 26, fill: "var(--accent)" }),
      sv("path", { d: `M${cx - 12} 346 L${cx - 3} 355 L${cx + 13} 337`, fill: "none", stroke: "var(--surface)", "stroke-width": 4, "stroke-linecap": "round" }), txt(cx, 392, "“they overcame him”", { "font-size": 13, fill: "var(--accent)" }));
    $("#gvStrands").append(svg);
    function sel(i) {
      gs.forEach((g, j) => { g.classList.toggle("dim", j !== i); $(".rbg", g).setAttribute("fill", j === i ? "var(--glow)" : "transparent"); });
      const s = S[i];
      info("#gvStrandPanel", `Strand ${i + 1} of 3 · ${s.tag}`, s.t, s.ref, s.d, [el("div", { class: "tag-row" }, ...s.links.map(l => el("span", { class: "tag-pill", text: l }))),
        el("p", { class: "use", text: "The accuser has only two levers: guilt and the fear of death. The blood answers the guilt, the testimony answers the accusation, and a love stronger than death removes the fear." })]);
    }
    sel(0);
    onView(svg, () => (async () => { for (const i of [1, 2, 0]) { await sleep(1800); sel(i); } })());

    // nikaō bars
    const N = OV().nikao, tot = N.reduce((a, b) => a + b[1], 0), W = 640, bh = 26;
    const bars = sv("svg", { viewBox: `0 0 ${W} 210`, style: { maxWidth: "720px", margin: "0 auto", display: "block" }, role: "img", "aria-label": `Bar chart: overcome (nikao) is used ${tot} times in the New Testament, ${N[0][1]} of them in Revelation` });
    N.forEach(([b, n], i) => {
      const y = 14 + i * (bh + 10), w = n / N[0][1] * 420, c = i === 0 ? "var(--accent)" : "var(--muted)";
      const r = sv("rect", { x: 110, y, width: 0, height: bh, rx: 6, fill: c, "fill-opacity": i ? .45 : .9 });
      const v = txt(118, y + 18, String(n), { "text-anchor": "start", "font-size": 12 });
      bars.append(txt(100, y + 18, b, { "text-anchor": "end", "font-size": 12.5 }), r, v);
      onView(bars, () => tween(0, w, 1100 + i * 150, t => { r.setAttribute("width", t); v.setAttribute("x", 118 + t); }), .3);
    });
    bars.append(txt(W - 8, 200, `${N[0][1]} of ${tot}: more than the rest of the New Testament combined`, { "text-anchor": "end", "font-size": 11, "font-style": "italic", fill: "var(--accent)" }));
    $("#gvNikao").append(bars);
  }

  function initGvOvercomers() {
    const P = OV().promises, Kk = OV().pKeys, col = k => Kk.find(x => x[0] === k)[2], C = 220, R = 158;
    const svg = sv("svg", { viewBox: "0 0 440 440", role: "img", "aria-label": "A wheel of the eight promises to him who overcomes in Revelation, coloured by theme: life out of death, reigning, priestly access and sonship" });
    svg.append(sv("circle", { class: "ov-orbit", cx: C, cy: C, r: R, fill: "none", stroke: "var(--accent)", "stroke-width": 2, "stroke-dasharray": "2 9" }));
    if (!reduceMotion) { const dot = sv("circle", { r: 5, fill: "var(--accent)" }); dot.append(sv("animateMotion", { dur: "12s", repeatCount: "indefinite", path: `M${C} ${C - R} A${R} ${R} 0 1 1 ${C - .1} ${C - R} Z` })); svg.append(dot); }
    const nodes = P.map((p, i) => {
      const a = (-90 + i * 45) * Math.PI / 180, x = C + R * Math.cos(a), y = C + R * Math.sin(a);
      const g = hit(sv("g", { class: "fnode", tabindex: "0", role: "button", "aria-label": `${p.ref}: ${p.t}` }), () => sel(i));
      g.append(sv("line", { x1: C, y1: C, x2: x, y2: y, stroke: col(p.k), "stroke-opacity": .35, "stroke-width": 2 }), sv("circle", { class: "rbg pop-in", cx: x, cy: y, r: 30, fill: "var(--surface)", stroke: col(p.k), "stroke-width": 3, style: { animationDelay: i * .12 + "s" } }),
        txt(x, y + 4, p.ref.replace("Rev ", ""), { "font-size": 11 }), txt(x, y + (y > C + 20 ? 46 : -38), p.ch, { "font-size": 11, fill: col(p.k) }));
      svg.append(g); return { g, p };
    });
    svg.append(sv("circle", { class: "pulse", cx: C, cy: C, r: 74, fill: "var(--accent)", "fill-opacity": .12 }), sv("circle", { cx: C, cy: C, r: 60, fill: "var(--surface)", stroke: "var(--accent)", "stroke-width": 3 }),
      sv("path", { d: `M${C - 20} ${C - 14} L${C - 20} ${C - 32} L${C - 10} ${C - 22} L${C} ${C - 36} L${C + 10} ${C - 22} L${C + 20} ${C - 32} L${C + 20} ${C - 14} Z`, fill: "var(--accent)" }),
      txt(C, C + 6, "to him who", { "font-size": 12 }), txt(C, C + 22, "overcomes", { "font-size": 14, fill: "var(--accent)" }));
    $("#gvPromises").append(svg);
    const chips = [["all", "All eight"], ...Kk].map(([k, t]) => el("button", { class: "chip", type: "button", text: t, onclick: () => setF(k) }));
    $("#gvPromKeys").append(...chips);
    function setF(k) { selectSet(chips, k === "all" ? 0 : Kk.findIndex(x => x[0] === k) + 1); nodes.forEach(n => n.g.style.opacity = k === "all" || n.p.k === k ? 1 : .2); const i = nodes.findIndex(n => k === "all" || n.p.k === k); sel(i); }
    function sel(i) {
      nodes.forEach((n, j) => $(".rbg", n.g).setAttribute("fill", j === i ? "var(--glow)" : "var(--surface)"));
      const p = P[i], kk = Kk.find(x => x[0] === p.k);
      info("#gvPromPanel", `Promise ${i + 1} of 8 · ${p.ch}`, p.t, p.ref, p.d, [el("p", { class: "use", html: `<span style="display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:8px;background:${kk[2]}"></span>${kk[1]}` })]);
    }
    setF("all");

    // two scripts chart
    const A = OV().scriptA, B = OV().scriptB, W = 1000, H = 340, x0 = 60, x1 = W - 40, yT = 40, yB = 250;
    const X = (i, n) => x0 + i * (x1 - x0) / (n - 1), Y = v => yB - v / 100 * (yB - yT);
    const path = (pts) => { let d = `M${pts[0][0]} ${pts[0][1]}`; for (let i = 1; i < pts.length; i++) { const mx = (pts[i - 1][0] + pts[i][0]) / 2; d += ` C${mx} ${pts[i - 1][1]} ${mx} ${pts[i][1]} ${pts[i][0]} ${pts[i][1]}`; } return d; };
    const pa = A.map((a, i) => [X(i, A.length), Y(a[2])]), pb = B.map((b, i) => [X(i, B.length), Y(b[2])]);
    const ch = sv("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Illustrative two-line chart: in a popular end-times script the enemy's power rises until the church is removed; in Revelation's own storyline it falls from the keys taken to death no more", style: { minWidth: "760px" } });
    ch.append(sv("line", { x1: x0 - 10, y1: yB, x2: x1 + 10, y2: yB, stroke: "var(--line)", "stroke-width": 2 }), txt(30, yT + 10, "enemy’s power", { "font-size": 10, fill: "var(--muted)", transform: `rotate(-90 30 ${yT + 10})`, "text-anchor": "end" }),
      sv("path", { class: "draw", d: path(pa), fill: "none", stroke: "var(--muted)", "stroke-width": 3, "stroke-dasharray": "8 6", pathLength: 1 }),
      sv("path", { d: `${path(pb)} L${pb[pb.length - 1][0]} ${yB} L${pb[0][0]} ${yB} Z`, fill: "var(--accent)", "fill-opacity": .1 }),
      sv("path", { class: "draw", d: path(pb), fill: "none", stroke: "var(--accent)", "stroke-width": 4, pathLength: 1 }),
      sv("line", { x1: x0, y1: 14, x2: x0 + 28, y2: 14, stroke: "var(--muted)", "stroke-width": 3, "stroke-dasharray": "6 4" }), txt(x0 + 36, 18, "A popular end-times script: the enemy keeps rising until the church is removed", { "text-anchor": "start", "font-size": 11, fill: "var(--muted)" }),
      sv("line", { x1: x0 + 520, y1: 14, x2: x0 + 548, y2: 14, stroke: "var(--accent)", "stroke-width": 4 }), txt(x0 + 556, 18, "Revelation’s own storyline", { "text-anchor": "start", "font-size": 11, fill: "var(--accent)" }));
    const all = [];
    A.forEach((a, i) => { const g = hit(sv("g", { class: "fnode", tabindex: "0", role: "button", "aria-label": `Popular script: ${a[1]}` }), () => pick("a", i)); g.append(sv("circle", { class: "rbg", cx: pa[i][0], cy: pa[i][1], r: 7, fill: "var(--surface)", stroke: "var(--muted)", "stroke-width": 2.5 }), txt(pa[i][0], pa[i][1] + (i ? -14 : 22), a[1], { "font-size": 10.5, fill: "var(--muted)", "font-style": "italic", "text-anchor": i === A.length - 1 ? "end" : i ? "middle" : "start" })); ch.append(g); all.push(["a", i, g]); });
    B.forEach((b, i) => { const g = hit(sv("g", { class: "fnode", tabindex: "0", role: "button", "aria-label": `${b[0]}: ${b[1]}` }), () => pick("b", i)); g.append(sv("circle", { class: "rbg", cx: pb[i][0], cy: pb[i][1], r: 9, fill: "var(--surface)", stroke: "var(--accent)", "stroke-width": 3 }), txt(pb[i][0], yB + 22 + (i % 2) * 30, b[1], { "font-size": 11 }), txt(pb[i][0], yB + 36 + (i % 2) * 30, b[0], { "font-size": 9.5, fill: "var(--muted)" })); ch.append(g); all.push(["b", i, g]); });
    $("#gvScripts").append(ch);
    function pick(s, i) {
      all.forEach(([t, j, g]) => $(".rbg", g).setAttribute("fill", t === s && j === i ? "var(--glow)" : "var(--surface)"));
      if (s === "a") { const a = A[i]; info("#gvScriptPanel", "A popular end-times script (illustrative)", a[1], "", a[3]); }
      else { const b = B[i]; info("#gvScriptPanel", `Revelation’s storyline · ${i + 1} of ${B.length}`, b[1], b[0], b[3]); }
    }
    pick("b", 3);
    flipCompare("#gvOvCompare", "#gvOvFlip", OV().compare, ["Escape the enemy", "Overcome the enemy"]);
  }

  function initGvUnion() {
    const U = OV().union, W = 1000, H = 250, n = U.length, bw = 124, bh = 96, y = 92;
    const xs = U.map((_, i) => 74 + i * (W - 148) / (n - 1));
    const col = s => s === "death" ? "var(--babel)" : s === "turn" ? "var(--flame)" : "var(--accent)";
    const wrap = (s, m) => { const o = []; let l = ""; s.split(" ").forEach(w => { if ((l + " " + w).trim().length > m && l) { o.push(l); l = w; } else l = (l + " " + w).trim(); }); if (l) o.push(l); return o; };
    const svg = sv("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Flowchart of Romans 6: baptized into his death, old man crucified, died to sin once for all, sin has no dominion, death has no dominion, reign in life, they did not love their lives to the death", style: { minWidth: "780px" } });
    svg.append(sv("defs", {}, sv("marker", { id: "unArr", viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto" }, sv("path", { d: "M0 0 L10 5 L0 10 Z", fill: "var(--muted)" }))),
      sv("rect", { x: xs[0] - bw / 2 - 6, y: 30, width: xs[2] - xs[0] + bw + 12, height: 26, rx: 13, fill: "var(--babel)", "fill-opacity": .14 }), txt((xs[0] + xs[2]) / 2, 47, "united with him in the likeness of his death (Rom 6:5)", { "font-size": 11, fill: "var(--babel)" }),
      sv("rect", { x: xs[4] - bw / 2 - 6, y: 30, width: xs[6] - xs[4] + bw + 12, height: 26, rx: 13, fill: "var(--accent)", "fill-opacity": .16 }), txt((xs[4] + xs[6]) / 2, 47, "…in the likeness of his resurrection (Rom 6:5)", { "font-size": 11, fill: "var(--accent)" }));
    for (let i = 0; i < n - 1; i++) svg.append(sv("path", { d: `M${xs[i] + bw / 2 + 2} ${y + bh / 2} H${xs[i + 1] - bw / 2 - 4}`, stroke: "var(--muted)", "stroke-width": 2, "marker-end": "url(#unArr)" }));
    const gs = U.map((u, i) => {
      const g = hit(sv("g", { class: "fnode un-node", tabindex: "0", role: "button", "aria-label": `${u.ref}: ${u.t}` }), () => sel(i));
      const L = wrap(u.t, 17);
      g.append(sv("rect", { class: "rbg", x: xs[i] - bw / 2, y, width: bw, height: bh, rx: 12, fill: "var(--surface)", stroke: col(u.side), "stroke-width": 2.5 }), txt(xs[i], y + 20, u.ref, { "font-size": 10.5, fill: col(u.side) }),
        ...L.map((l, k) => txt(xs[i], y + 46 + k * 14 - (L.length - 1) * 7, l, { "font-size": 11.5 })));
      svg.append(g); return g;
    });
    const pulse = sv("circle", { r: 7, fill: "var(--accent)", opacity: 0 });
    svg.append(pulse, txt(W / 2, H - 14, "The sting of death is sin. Remove sin’s dominion and death loses its own.", { "font-size": 11.5, "font-style": "italic", fill: "var(--muted)" }));
    $("#gvUnion").append(svg);
    function sel(i) { gs.forEach((g, j) => { $(".rbg", g).setAttribute("fill", j === i ? "var(--glow)" : "var(--surface)"); g.classList.toggle("lit", j <= i); }); const u = U[i]; info("#gvUnionPanel", `Step ${i + 1} of ${n}`, u.t, u.ref, u.d); }
    sel(0);
    onView(svg, () => (async () => { pulse.setAttribute("opacity", 1); for (let i = 0; i < n; i++) { sel(i); if (i < n - 1) await new Promise(r => tween(0, 1, reduceMotion ? 0 : 900, t => { pulse.setAttribute("cx", xs[i] + (xs[i + 1] - xs[i]) * t); pulse.setAttribute("cy", y + bh / 2); if (t >= 1) r(); })); } pulse.setAttribute("opacity", 0); })(), .3);
  }
