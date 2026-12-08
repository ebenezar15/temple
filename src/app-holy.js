  /* ================ Part VIII·d addition: out of darkness into light ================ */
  const wrapWords = (s, n) => { const out = []; let line = ""; s.split(" ").forEach(w => { if ((line + " " + w).trim().length > n && line) { out.push(line); line = w; } else line = (line + " " + w).trim(); }); if (line) out.push(line); return out; };
  const tlines = (x, y, lines, o, lh = 13) => lines.map((l, i) => txt(x, y + i * lh, l, o));
  const onSee = (node, fn, th = .35) => { let done = false; new IntersectionObserver((es, ob) => es.forEach(e => { if (e.isIntersecting && !done) { done = true; ob.disconnect(); fn(); } }), { threshold: th }).observe(node); };

  function initScScene() {
    const S = SC().scene;
    const svg = sv("svg", { viewBox: "0 0 520 380", role: "img", "aria-label": "Animated sanctuary: a person stands outside in the dark; the veil tears from top to bottom; the lampstand is lit, the bread is set, incense rises, and the person walks in as a priest" });
    svg.append(sv("defs", {},
      sv("linearGradient", { id: "scVeil", x1: 0, y1: 0, x2: 0, y2: 1 }, sv("stop", { offset: 0, "stop-color": "#2d3f8a" }), sv("stop", { offset: .5, "stop-color": "#5b2a6e" }), sv("stop", { offset: 1, "stop-color": "#8c1f2c" })),
      sv("radialGradient", { id: "scGlow", cx: .32, cy: .4, r: .8 }, sv("stop", { offset: 0, "stop-color": "var(--accent)", "stop-opacity": .55 }), sv("stop", { offset: 1, "stop-color": "var(--accent)", "stop-opacity": .04 }))));
    const at = (n, k) => { n.classList.add("sx"); n.dataset.at = k; return n; };
    // the room
    svg.append(sv("rect", { x: 90, y: 40, width: 410, height: 270, rx: 6, fill: "#1d1b24" }), at(sv("rect", { class: "sx-glow", x: 90, y: 40, width: 410, height: 270, rx: 6, fill: "url(#scGlow)" }), 2),
      sv("rect", { x: 0, y: 310, width: 520, height: 70, fill: "var(--line)", "fill-opacity": .4 }), sv("rect", { x: 488, y: 40, width: 12, height: 270, fill: "#8c1f2c", "fill-opacity": .7 }),
      txt(470, 30, "2nd veil →", { "font-size": 10, fill: "var(--muted)", "text-anchor": "end" }));
    // lampstand
    const lamp = sv("g", {}, sv("path", { d: "M180 300 V196 M144 196 Q144 244 180 244 Q216 244 216 196 M156 196 Q156 232 180 232 Q204 232 204 196 M168 196 Q168 220 180 220 Q192 220 192 196 M160 300 H200", stroke: "#c9a24a", "stroke-width": 5, fill: "none", "stroke-linecap": "round" }));
    [144, 156, 168, 180, 192, 204, 216].forEach((x, i) => lamp.append(at(sv("path", { class: "sx-flame", d: `M${x} 192 q-6 -10 0 -20 q6 10 0 20 Z`, fill: "var(--flame)", style: { transitionDelay: i * .18 + "s" } }), 2)));
    svg.append(lamp, txt(180, 326, "lampstand", { "font-size": 10.5, fill: "var(--muted)" }));
    // table and bread
    const table = sv("g", {}, sv("rect", { x: 250, y: 262, width: 80, height: 9, rx: 2, fill: "#c9a24a" }), sv("path", { d: "M256 271 V300 M324 271 V300", stroke: "#c9a24a", "stroke-width": 5 }));
    for (let k = 0; k < 6; k++) [270, 310].forEach((x, j) => table.append(at(sv("ellipse", { class: "sx-loaf", cx: x, cy: 256 - k * 7, rx: 16, ry: 4, fill: "#d9a868", style: { transitionDelay: (k * 2 + j) * .08 + "s" } }), 3)));
    svg.append(table, txt(290, 326, "table of bread", { "font-size": 10.5, fill: "var(--muted)" }));
    // altar of incense
    const alt = sv("g", {}, sv("rect", { x: 404, y: 250, width: 36, height: 50, fill: "#c9a24a" }), sv("rect", { x: 400, y: 244, width: 44, height: 8, fill: "#c9a24a" }));
    [0, 1, 2].forEach(k => alt.append(at(sv("path", { class: "sx-smoke", d: `M${414 + k * 8} 240 q-10 -16 0 -30 q10 -14 0 -30 q-10 -14 0 -30`, stroke: "#cfc8d8", "stroke-width": 3, fill: "none", "stroke-linecap": "round", style: { animationDelay: k * .6 + "s" } }), 4)));
    svg.append(alt, txt(422, 326, "altar of incense", { "font-size": 10.5, fill: "var(--muted)" }));
    // darkness over the room until the light
    svg.append(at(sv("rect", { class: "sx-dark", x: 90, y: 40, width: 398, height: 270, fill: "#000" }), 2));
    // the veil (two halves) and the tear
    const vl = at(sv("g", { class: "sx-vl" }, sv("rect", { x: 90, y: 40, width: 200, height: 270, fill: "url(#scVeil)" }), ...[0, 1].map(k => sv("path", { d: `M${130 + k * 80} ${110 + k * 70} q20 -26 40 0 q-20 18 -40 0`, fill: "none", stroke: "#c9a24a", "stroke-width": 2, opacity: .6 }))), 1);
    const vr = at(sv("g", { class: "sx-vr" }, sv("rect", { x: 290, y: 40, width: 198, height: 270, fill: "url(#scVeil)" }), ...[0, 1].map(k => sv("path", { d: `M${330 + k * 70} ${150 + k * 60} q20 -26 40 0 q-20 18 -40 0`, fill: "none", stroke: "#c9a24a", "stroke-width": 2, opacity: .6 }))), 1);
    const tear = at(sv("path", { class: "sx-tear", d: "M290 40 L284 80 L296 118 L286 160 L297 204 L285 248 L294 310", stroke: "#fff3c4", "stroke-width": 4, fill: "none", pathLength: 1 }), 1);
    svg.append(vl, vr, tear, at(txt(290, 28, "torn from top to bottom", { "font-size": 10.5, fill: "var(--accent)", class: "sx-tlab" }), 1));
    // the person
    const me = at(sv("g", { class: "sx-me" }, sv("ellipse", { class: "sx-halo", cx: 0, cy: -30, rx: 30, ry: 44, fill: "var(--accent)", "fill-opacity": .35 }),
      sv("circle", { cx: 0, cy: -58, r: 10, class: "sx-body" }), sv("path", { class: "sx-body", d: "M-14 0 L-11 -40 Q0 -48 11 -40 L14 0 Z" }), sv("path", { class: "sx-sash", d: "M-11 -36 L11 -16", stroke: "#8c1f2c", "stroke-width": 4 })), 5);
    svg.append(me);
    const lab = txt(260, 364, "", { "font-size": 13, class: "gv-lab" });
    svg.append(lab);
    $("#scScene").append(svg);
    const btns = S.map((s, i) => el("button", { class: "chip", type: "button", text: `${i + 1}. ${s.t.split(":")[0]}`, onclick: () => sel(i) }));
    $("#scSceneBtns").append(...btns);
    function sel(i) {
      selectSet(btns, i); $$(".sx", svg).forEach(n => n.classList.toggle("on", i >= +n.dataset.at));
      lab.textContent = S[i].cap; const s = S[i];
      info("#scScenePanel", `Scene ${i + 1} of ${S.length}`, s.t, s.ref, s.d, i === S.length - 1 ? [el("p", { class: "use", text: "The common worshipper has been moved, by covenant, from outside to inside: out of darkness into light, from the court to the priesthood." })] : null);
    }
    sel(0);
    let playing = false;
    const play = async () => { if (playing) return; playing = true; for (let i = 0; i < S.length; i++) { sel(i); await sleep(i ? 2000 : 500); } playing = false; };
    $("#scScenePlay").addEventListener("click", play);
    onSee(svg, () => setTimeout(play, reduceMotion ? 0 : 400));
  }

  function initScCourts() {
    const Cs = SC().courts, P = SC().people, N = Cs.length, ins = 27, size = 440;
    const svg = sv("svg", { viewBox: `0 0 ${size} ${size}`, role: "img", "aria-label": "Herod's temple as nested courts of rising holiness, from the Court of the Gentiles through the dividing wall to the Holy of Holies, with a person moving inward as far as they were allowed" });
    const fills = ["var(--muted)", "var(--flame)", "var(--eden)", "var(--eden)", "var(--accent)", "var(--accent)", "var(--babel)"];
    const rings = Cs.map((c, i) => {
      const o = 8 + i * ins, w = size - 2 * o;
      const r = i === 1
        ? sv("rect", { class: "ct-wall", x: o, y: o, width: w, height: w, rx: 6, fill: "none", stroke: "var(--flame)", "stroke-width": 4, "stroke-dasharray": "10 6" })
        : sv("rect", { class: "ct-ring", x: o, y: o, width: w, height: w, rx: 8, fill: fills[i], "fill-opacity": .07 + i * .02, stroke: fills[i], "stroke-opacity": .6, "stroke-width": 1.5 });
      svg.append(r);
      return r;
    });
    Cs.forEach((c, i) => { const o = 8 + i * ins; svg.append(txt(size / 2, i === N - 1 ? size / 2 + 4 : o + 18, i === 1 ? "⚠ dividing wall" : c.t, { "font-size": i === N - 1 ? 12 : 10.5, fill: fills[i] })); });
    // ark in the holiest
    const forerunner = sv("g", { class: "ct-fore" }, sv("circle", { class: "pulse", cx: size / 2, cy: size / 2 + 32, r: 14, fill: "var(--accent)", "fill-opacity": .35 }), person(size / 2, size / 2 + 44, .55, "var(--accent)"), txt(size / 2, size / 2 - 14, "forerunner", { "font-size": 9.5, fill: "var(--accent)" }));
    svg.append(forerunner);
    const block = sv("g", { class: "ct-block" }, sv("circle", { r: 11, fill: "var(--flame)" }), sv("path", { d: "M-5 -5 L5 5 M5 -5 L-5 5", stroke: "#fff", "stroke-width": 3 }));
    const me = sv("g", { class: "ct-me" }, sv("circle", { class: "pulse", cx: 0, cy: -8, r: 13, fill: "var(--eden)", "fill-opacity": .3 }), person(0, 4, .5, "var(--eden)"));
    svg.append(block, me);
    $("#scCourts").append(svg);
    const yAt = i => size - (8 + i * ins) - ins / 2 + 6;
    let cur = [size / 2, size - 2];
    me.setAttribute("transform", `translate(${cur[0]} ${cur[1]})`);
    const chips = P.map((p, i) => el("button", { class: "chip", type: "button", text: p.t, onclick: () => sel(i) }));
    $("#scWho").append(...chips);
    function sel(i) {
      selectSet(chips, i); const p = P[i], christ = !!p.christ;
      svg.classList.toggle("christ", christ);
      const reach = p.reach, from = cur.slice(), to = [size / 2, reach === 0 ? yAt(0) : yAt(reach)];
      tween(0, 1, 900, k => { cur = [from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k]; me.setAttribute("transform", `translate(${cur[0]} ${cur[1]})`); });
      const stop = reach + 1 < N && !(christ && reach >= 5) ? reach + 1 : -1;
      block.style.opacity = stop >= 0 && !christ ? 1 : 0;
      if (stop >= 0) block.setAttribute("transform", `translate(${size / 2 + 34} ${size - (8 + stop * ins) + 2})`);
      rings.forEach((r, j) => { if (j !== 1) r.setAttribute("fill-opacity", j <= reach ? .2 + j * .02 : .05); });
      const allowed = Cs.slice(0, reach + 1).filter((_, j) => j !== 1).map(c => c.t);
      info("#scCourtPanel", christ ? "In Christ" : "Under the old order", p.t, christ ? "Eph 2:13–19; Heb 10:19–22" : "", p.d,
        [el("p", { class: "muted small", text: "May stand in: " + allowed.join(" · ") }), el("div", { class: "court-list" }, ...Cs.map((c, j) => el("p", { class: j <= reach ? "in" : "out", html: `<b>${c.t}.</b> ${refify(c.d)}` })))]);
    }
    sel(0);

    // Ephesians 2 before/after flow
    const U = SC().upgrade, host = $("#scUpgrade");
    U.forEach(([a, b, r], i) => host.append(el("div", { class: "up-row", style: { "--d": i * .25 + "s" } }, el("span", { class: "up-a", text: a }), el("span", { class: "up-arrow", "aria-hidden": "true", text: "➜" }), el("span", { class: "up-b", text: b }), el("span", { class: "ref", text: r }))));
    onSee(host, () => host.classList.add("go"), .05);

    // priesthood timeline
    const T = SC().priests, W = 1000, H = 330, x0 = 110, x1 = W - 70, yT = 40, yB = 230, n = T.length;
    const xs = T.map((_, i) => x0 + i * (x1 - x0) / (n - 1)), ys = T.map(t => yB - t.lvl / 6 * (yB - yT));
    let d = `M${xs[0]} ${ys[0]}`; for (let i = 1; i < n; i++) { const mx = (xs[i - 1] + xs[i]) / 2; d += ` C${mx} ${ys[i - 1]} ${mx} ${ys[i]} ${xs[i]} ${ys[i]}`; }
    const ch = sv("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Illustrative line: nearness to God from Adam in the garden, falling when the people stood far off and priesthood was restricted, rising when the veil was torn, to seeing God's face in Revelation 22", style: { minWidth: "760px" } });
    ch.append(sv("defs", {}, sv("linearGradient", { id: "scPrG", gradientUnits: "userSpaceOnUse", x1: x0, y1: 0, x2: x1, y2: 0 }, sv("stop", { offset: 0, "stop-color": "var(--eden)" }), sv("stop", { offset: .4, "stop-color": "var(--muted)" }), sv("stop", { offset: .65, "stop-color": "var(--accent)" }), sv("stop", { offset: 1, "stop-color": "var(--babel)" }))),
      sv("line", { x1: x0 - 10, y1: yB, x2: x1 + 10, y2: yB, stroke: "var(--line)", "stroke-width": 2 }),
      txt(x0 - 14, yT + 4, "face to face", { "font-size": 10, "text-anchor": "end", fill: "var(--muted)" }), txt(x0 - 14, yB + 4, "far off", { "font-size": 10, "text-anchor": "end", fill: "var(--muted)" }),
      sv("path", { d: `${d} L${xs[n - 1]} ${yB} L${xs[0]} ${yB} Z`, fill: "url(#scPrG)", "fill-opacity": .14 }), sv("path", { class: "draw", d, fill: "none", stroke: "url(#scPrG)", "stroke-width": 4, pathLength: 1 }),
      sv("line", { x1: xs[6], y1: yT - 18, x2: xs[6], y2: yB, stroke: "var(--accent)", "stroke-dasharray": "4 5" }), txt(xs[6], yT - 24, "the veil torn", { "font-size": 11, fill: "var(--accent)" }));
    const gs = T.map((t, i) => { const g = hit(sv("g", { class: "fnode", tabindex: "0", role: "button", "aria-label": `${t.ref}: ${t.t}` }), () => pick(i)); g.append(sv("circle", { class: "rbg", cx: xs[i], cy: ys[i], r: 9, fill: "var(--surface)", stroke: "var(--accent)", "stroke-width": 3 }), ...tlines(xs[i], yB + 22 + (i % 2) * 40, wrapWords(t.t, 20), { "font-size": 11 }, 12), txt(xs[i], yB + 48 + (i % 2) * 40, t.ref, { "font-size": 9.5, fill: "var(--muted)" })); ch.append(g); return g; });
    $("#scPriests").append(ch);
    function pick(i) { gs.forEach((g, j) => $(".rbg", g).setAttribute("fill", j === i ? "var(--glow)" : "var(--surface)")); const t = T[i]; info("#scPriestPanel", `Priesthood · ${i + 1} of ${n}`, t.t, t.ref, t.d); }
    pick(1);
  }

  function initScFlow() {
    const F = SC().flow, W = 1040, unit = 34, gap = 10, top = 32;
    const R = F.right, M = F.mid, L = F.left;
    const colOf = id => L.find(l => l[0] === id)[2];
    const midOf = m => M.find(x => x[0] === m);
    // positions
    const rY = R.map((_, i) => top + i * (unit + gap));
    const H = rY[R.length - 1] + unit + top;
    const mCount = M.map(m => R.filter(r => r[2] === m[0]).length), mGap = 18, mTot = mCount.reduce((a, b) => a + b, 0) * unit + (M.length - 1) * mGap;
    let y = (H - mTot) / 2; const mY = M.map((m, i) => { const v = y; y += mCount[i] * unit + mGap; return v; });
    const lCount = L.map(l => R.filter(r => midOf(r[2])[2] === l[0]).length), lGap = 34, lTot = lCount.reduce((a, b) => a + b, 0) * unit + (L.length - 1) * lGap;
    y = (H - lTot) / 2; const lY = L.map((l, i) => { const v = y; y += lCount[i] * unit + lGap; return v; });
    const xL = 150, xM = 470, xR = 700, nw = 16;
    const svg = sv("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Flow diagram: the lampstand flows into illumination and knowing God, the table into fellowship and belonging, the altar of incense into access and acceptance, and each stream ends in verses from Ephesians", style: { minWidth: "760px" } });
    const band = (xa, ya, xb, yb, c, cls) => { const mx = (xa + xb) / 2; return sv("path", { class: "sk-band " + cls, d: `M${xa} ${ya} C${mx} ${ya} ${mx} ${yb} ${xb} ${yb} L${xb} ${yb + unit} C${mx} ${yb + unit} ${mx} ${ya + unit} ${xa} ${ya + unit} Z`, fill: c, "fill-opacity": .28 }); };
    const lUsed = L.map(() => 0), mInUsed = M.map(() => 0), mOutUsed = M.map(() => 0);
    const items = [];
    R.forEach((r, i) => {
      const mi = M.findIndex(m => m[0] === r[2]), li = L.findIndex(l => l[0] === M[mi][2]), c = L[li][2];
      const ly = lY[li] + lUsed[li]++ * unit, myIn = mY[mi] + mInUsed[mi]++ * unit, myOut = mY[mi] + mOutUsed[mi]++ * unit;
      const g = sv("g", { class: "sk-g", "data-l": L[li][0], style: { "--d": i * .12 + "s" } }, band(xL + nw, ly, xM, myIn, c, ""), band(xM + nw, myOut, xR, rY[i], c, ""));
      if (!reduceMotion) { const p = `M${xL + nw} ${ly + unit / 2} C${(xL + xM) / 2} ${ly + unit / 2} ${(xL + xM) / 2} ${myIn + unit / 2} ${xM} ${myIn + unit / 2} L${xM + nw} ${myOut + unit / 2} C${(xM + xR) / 2} ${myOut + unit / 2} ${(xM + xR) / 2} ${rY[i] + unit / 2} ${xR} ${rY[i] + unit / 2}`; const dot = sv("circle", { r: 3.5, fill: c }); dot.append(sv("animateMotion", { dur: "3.4s", begin: `${i * .35}s`, repeatCount: "indefinite", path: p })); g.append(dot); }
      svg.append(g); items.push(g);
      svg.append(sv("rect", { x: xR, y: rY[i], width: nw, height: unit, rx: 3, fill: c }), txt(xR + nw + 10, rY[i] + 14, r[0], { "font-size": 11.5, "text-anchor": "start", fill: c }), txt(xR + nw + 10, rY[i] + 28, r[1], { "font-size": 10.5, "text-anchor": "start", fill: "var(--ink)", "font-weight": 600 }));
    });
    M.forEach((m, i) => svg.append(sv("rect", { x: xM, y: mY[i], width: nw, height: mCount[i] * unit, rx: 3, fill: colOf(m[2]) }), txt(xM - 8, mY[i] + mCount[i] * unit / 2 + 4, m[1], { "font-size": 11.5, "text-anchor": "end", fill: "var(--ink)", stroke: "var(--surface)", "stroke-width": 4, "paint-order": "stroke" })));
    const lG = L.map((l, i) => { const g = hit(sv("g", { class: "fnode", tabindex: "0", role: "button", "aria-label": l[1] }), () => focus(i)); g.append(sv("rect", { class: "rbg", x: xL, y: lY[i], width: nw, height: lCount[i] * unit, rx: 3, fill: l[2] }), txt(xL - 10, lY[i] + lCount[i] * unit / 2 + 4, l[1], { "font-size": 13, "text-anchor": "end", fill: l[2] })); svg.append(g); return g; });
    svg.append(txt(xL - 70, 12, "THE HOLY PLACE", { "font-size": 9.5, fill: "var(--muted)", "letter-spacing": ".1em" }), txt(xM - 40, 12, "FOR THE PRIEST", { "font-size": 9.5, fill: "var(--muted)", "letter-spacing": ".1em" }), txt(xR + 80, 12, "IN EPHESIANS: FOR EVERY BELIEVER", { "font-size": 9.5, fill: "var(--muted)", "letter-spacing": ".1em" }));
    $("#scFlow").append(svg);
    onSee(svg, () => svg.classList.add("go"), .2);
    let foc = -1;
    function focus(i) { foc = foc === i ? -1 : i; items.forEach(g => g.style.opacity = foc < 0 || g.dataset.l === L[foc][0] ? 1 : .15); }

    // sorter flowchart
    const SO = SC().sort, fw = 520;
    const fc = sv("svg", { viewBox: `0 0 ${fw} 360`, role: "img", "aria-label": "Flowchart: an idea; does it bring you nearer to God? If no, it is not what Ephesians 1:3 means. If yes, is it given to every believer in Christ? If not, it is a gift for the body. If yes, it lands in the lampstand, table or incense." });
    const box = (cx, cy, w, h, lines, c, cls) => sv("g", { class: "fc-n " + (cls || "") }, sv("rect", { x: cx - w / 2, y: cy - h / 2, width: w, height: h, rx: 10, fill: "var(--surface)", stroke: c, "stroke-width": 2.5 }), ...tlines(cx, cy + 4 - (lines.length - 1) * 6.5, lines, { "font-size": 11.5, fill: c }));
    const dia = (cx, cy, w, h, lines, cls) => sv("g", { class: "fc-n " + cls }, sv("path", { d: `M${cx} ${cy - h / 2} L${cx + w / 2} ${cy} L${cx} ${cy + h / 2} L${cx - w / 2} ${cy} Z`, fill: "var(--surface)", stroke: "var(--ink)", "stroke-width": 2 }), ...tlines(cx, cy + 4 - (lines.length - 1) * 6.5, lines, { "font-size": 11.5 }));
    const ar = (d, lab, lx, ly) => sv("g", {}, sv("path", { d, fill: "none", stroke: "var(--muted)", "stroke-width": 2, "marker-end": "url(#fcArr)" }), lab ? txt(lx, ly, lab, { "font-size": 10.5, fill: "var(--muted)", "font-style": "italic" }) : null);
    fc.append(sv("defs", {}, sv("marker", { id: "fcArr", viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto" }, sv("path", { d: "M0 0 L10 5 L0 10 Z", fill: "var(--muted)" }))),
      ar("M260 48 V72"), ar("M145 108 H122", "no", 134, 100), ar("M260 144 V164", "yes", 274, 158), ar("M375 200 H396", "no", 386, 192), ar("M260 236 V256 H120 V276"), ar("M260 256 V276"), ar("M260 256 H400 V276"), txt(286, 252, "yes", { "font-size": 10.5, fill: "var(--muted)", "font-style": "italic" }),
      box(260, 30, 220, 34, ["An idea of “spiritual blessing”"], "var(--ink)", "fc-start"),
      dia(260, 108, 230, 72, ["Does it bring you", "nearer to God?"], "fc-q1"),
      box(64, 108, 112, 58, ["Not what", "Ephesians 1:3", "means"], "var(--flame)", "fc-no"),
      dia(260, 200, 230, 72, ["Is it given to every", "believer in Christ?"], "fc-q2"),
      box(456, 200, 112, 58, ["A gift for", "the body", "(1 Cor 12:7)"], "var(--babel)", "fc-gift"),
      box(120, 304, 120, 52, ["Lampstand", "you are enlightened"], "var(--accent)", "fc-menorah"),
      box(260, 304, 120, 52, ["Table", "you belong"], "var(--eden)", "fc-bread"),
      box(400, 304, 120, 52, ["Incense", "you are near"], "var(--babel)", "fc-incense"));
    const tok = sv("circle", { r: 9, fill: "var(--accent)", stroke: "var(--surface)", "stroke-width": 3, cx: 260, cy: 30, opacity: 0 });
    fc.append(tok);
    $("#scSortChart").append(fc);
    const btns = SO.map((s, i) => el("button", { class: "sort-item", type: "button", text: s.t, onclick: () => run(i) }));
    $("#scSortList").append(...btns);
    const route = s => { const p = [[260, 30], [260, 108]]; if (!s.near) return p.concat([[64, 108]]); p.push([260, 200]); if (!s.all) return p.concat([[456, 200]]); const bx = { menorah: 120, bread: 260, incense: 400 }[s.bin]; return p.concat([[260, 256], [bx, 256], [bx, 304]]); };
    let busy = 0;
    async function run(i) {
      const me = ++busy, s = SO[i]; selectSet(btns, i); btns[i].classList.add("done");
      $$(".fc-n", fc).forEach(n => n.classList.remove("hit"));
      tok.setAttribute("opacity", 1); const pts = route(s);
      tok.setAttribute("cx", pts[0][0]); tok.setAttribute("cy", pts[0][1]);
      for (let k = 1; k < pts.length; k++) { const [ax, ay] = pts[k - 1], [bx, by] = pts[k]; await new Promise(r => tween(0, 1, 420, t => { tok.setAttribute("cx", ax + (bx - ax) * t); tok.setAttribute("cy", ay + (by - ay) * t); if (t >= 1) r(); })); if (me !== busy) return; }
      const end = !s.near ? "fc-no" : !s.all ? "fc-gift" : "fc-" + s.bin;
      $("." + end, fc).classList.add("hit");
      const verdict = !s.near ? "Not what Ephesians 1:3 means" : !s.all ? "A real gift, but not Ephesians 1:3’s meaning" : { menorah: "Lampstand: you are enlightened", bread: "Table: you belong", incense: "Incense: you are near and accepted" }[s.bin];
      info("#scSortPanel", "The flowchart says", s.t, "", s.n, [el("p", { class: "use" }, el("b", { text: verdict }))]);
    }
    info("#scSortPanel", "Sort the blessings", "Choose an idea on the left", "", "Each idea runs through two questions: does it bring you nearer to God, and is it given to every believer in Christ? Paul’s blessings pass both. They are privileges of the holy place, not powers that set some believers above others.");
  }

  function initScWhy() {
    const Y = SC().why, host = $("#scWhy");
    const steps = Y.map(([r, t, d], i) => el("div", { class: "why-step", style: { "--d": i * .15 + "s" } }, el("span", { class: "why-n", text: String(i + 1) }), el("b", { text: t }), el("span", { class: "ref", text: r }), el("p", { html: refify(d) })));
    steps.forEach((s, i) => { host.append(s); if (i < steps.length - 1) host.append(el("span", { class: "why-arr", "aria-hidden": "true" })); });
    let k = 0; onSee(host, () => { host.classList.add("go"); if (!reduceMotion) setInterval(() => { steps.forEach((s, j) => s.classList.toggle("lit", j === k)); k = (k + 1) % steps.length; }, 1500); }, .2);

    // five uses
    const F = SC().five, vv = [23, 22, 21, 32, 33, 24], tot = vv.reduce((a, b) => a + b, 0), W = 1000, x0 = 40, x1 = W - 40, yR = 150;
    const X = (c, v) => x0 + (vv.slice(0, c - 1).reduce((a, b) => a + b, 0) + v) / tot * (x1 - x0);
    const svg = sv("svg", { viewBox: `0 0 ${W} 240`, role: "img", "aria-label": "Ephesians chapters 1 to 6 with five markers where 'in the heavenly places' occurs: 1:3, 1:20, 2:6, 3:10 and 6:12", style: { minWidth: "700px" } });
    let cx = x0; vv.forEach((v, i) => { const w = v / tot * (x1 - x0); svg.append(sv("rect", { x: cx + 2, y: yR, width: w - 4, height: 24, rx: 6, fill: i < 3 ? "var(--accent)" : "var(--eden)", "fill-opacity": .18 }), txt(cx + w / 2, yR + 16, "Ephesians " + (i + 1), { "font-size": 11, fill: "var(--muted)" })); cx += w; });
    svg.append(txt(X(2, 11), yR + 50, "Chapters 1–3: what we have and where we stand", { "font-size": 11, fill: "var(--accent)" }), txt(X(5, 16), yR + 50, "Chapters 4–6: how we walk and stand", { "font-size": 11, fill: "var(--eden)" }));
    const gs = F.map((f, i) => {
      const [c, v] = f.ref.replace("Eph ", "").split(":").map(Number), x = X(c, v), up = i % 2 ? 66 : 30, left = i === 1 || i === 4;
      const g = hit(sv("g", { class: "fnode", tabindex: "0", role: "button", "aria-label": `${f.ref}: ${f.who}` }), () => sel(i));
      g.append(sv("line", { x1: x, y1: up + 18, x2: x, y2: yR, stroke: f.c, "stroke-width": 2, "stroke-dasharray": "3 4" }), sv("circle", { class: "rbg pop-in", cx: x, cy: up, r: 16, fill: "var(--surface)", stroke: f.c, "stroke-width": 3, style: { animationDelay: i * .15 + "s" } }),
        txt(x, up + 4, String(i + 1), { "font-size": 12, fill: f.c }), txt(x + (left ? -22 : 22), up - 2, f.ref, { "font-size": 11, "text-anchor": left ? "end" : "start", fill: f.c }), txt(x + (left ? -22 : 22), up + 12, f.who, { "font-size": 11, "text-anchor": left ? "end" : "start" }), sv("circle", { cx: x, cy: yR + 12, r: 5, fill: f.c }));
      svg.append(g); return g;
    });
    $("#scFive").append(svg);
    function sel(i) { gs.forEach((g, j) => $(".rbg", g).setAttribute("fill", j === i ? "var(--glow)" : "var(--surface)")); const f = F[i]; info("#scFivePanel", `“In the heavenly places” · ${i + 1} of 5`, f.who, f.ref, f.d); }
    sel(0);
  }

  /* ===== "And there was no more sea" ===== */
  function initScSea() {
    const S = SC().sea;
    const svg = sv("svg", { viewBox: "0 0 520 400", role: "img", "aria-label": "Morphing scene: the tabernacle laver, Solomon's bronze Sea on twelve oxen with priests washing, the sea of glass before the throne, the overcomers standing on it, and finally no sea but the river of life flowing from the throne" });
    svg.append(sv("defs", {},
      sv("linearGradient", { id: "seaW", x1: 0, y1: 0, x2: 1, y2: 0 }, sv("stop", { offset: 0, "stop-color": "#2f6f86" }), sv("stop", { offset: .5, "stop-color": "#6fb3c6" }), sv("stop", { offset: 1, "stop-color": "#2f6f86" })),
      sv("linearGradient", { id: "seaBr", x1: 0, y1: 0, x2: 0, y2: 1 }, sv("stop", { offset: 0, "stop-color": "#b9813f" }), sv("stop", { offset: 1, "stop-color": "#6e4520" })),
      sv("linearGradient", { id: "seaG", x1: 0, y1: 0, x2: 1, y2: 1 }, sv("stop", { offset: 0, "stop-color": "#e8f6fb" }), sv("stop", { offset: .5, "stop-color": "#b8e0ec" }), sv("stop", { offset: 1, "stop-color": "#f4fbfd" })),
      sv("linearGradient", { id: "seaRv", x1: 0, y1: 0, x2: 0, y2: 1 }, sv("stop", { offset: 0, "stop-color": "#fff6d6" }), sv("stop", { offset: 1, "stop-color": "#7cc6dc" }))),
      sv("rect", { x: 0, y: 338, width: 520, height: 62, fill: "var(--line)", "fill-opacity": .35 }));
    const G = name => { const g = sv("g", { class: "sg", "data-g": name }); svg.append(g); return g; };
    // throne and rainbow (Rev 4:3)
    const throne = G("throne");
    throne.append(sv("path", { d: "M150 120 A110 70 0 0 1 370 120", fill: "none", stroke: "#4fae7b", "stroke-width": 6, "stroke-opacity": .55 }), sv("path", { d: "M160 120 A100 62 0 0 1 360 120", fill: "none", stroke: "var(--accent)", "stroke-width": 4, "stroke-opacity": .5 }),
      sv("circle", { class: "pulse", cx: 260, cy: 92, r: 30, fill: "var(--accent)", "fill-opacity": .25 }), sv("path", { d: "M242 112 V78 Q260 66 278 78 V112 Z", fill: "var(--accent)" }), sv("rect", { x: 236, y: 108, width: 48, height: 8, rx: 2, fill: "var(--accent)" }), txt(260, 44, "the throne", { "font-size": 10.5, fill: "var(--accent)" }));
    // laver on a stand (Exod 30)
    const laver = G("laver");
    laver.append(sv("path", { d: "M250 336 L256 262 H264 L270 336 Z", fill: "url(#seaBr)" }), sv("rect", { x: 236, y: 332, width: 48, height: 6, fill: "#6e4520" }),
      sv("path", { d: "M200 230 Q206 266 260 266 Q314 266 320 230 Z", fill: "url(#seaBr)" }), sv("ellipse", { cx: 260, cy: 230, rx: 60, ry: 11, fill: "#8a5a2b" }), sv("ellipse", { class: "s-water", cx: 260, cy: 230, rx: 54, ry: 8, fill: "url(#seaW)" }));
    // Solomon's Sea on twelve oxen
    const sea = G("sea");
    [150, 205, 260, 315, 370].forEach((x, i) => sea.append(sv("g", {}, sv("rect", { x: x - 18, y: 290, width: 36, height: 34, rx: 8, fill: "#8a5a2b" }), sv("rect", { x: x - 14, y: 322, width: 7, height: 16, fill: "#6e4520" }), sv("rect", { x: x + 7, y: 322, width: 7, height: 16, fill: "#6e4520" }),
      sv("circle", { cx: x, cy: 300, r: 11, fill: "#9a6a35" }), sv("path", { d: `M${x - 10} 294 q-10 -8 -6 -16 M${x + 10} 294 q10 -8 6 -16`, stroke: "#e8d9b0", "stroke-width": 3, fill: "none", "stroke-linecap": "round" }))));
    sea.append(sv("path", { d: "M110 170 Q118 272 210 284 L310 284 Q402 272 410 170 Z", fill: "url(#seaBr)" }), sv("ellipse", { cx: 260, cy: 170, rx: 152, ry: 24, fill: "#8a5a2b" }),
      sv("ellipse", { class: "s-water", cx: 260, cy: 170, rx: 142, ry: 18, fill: "url(#seaW)" }),
      ...Array.from({ length: 13 }, (_, i) => { const x = 128 + i * 22, y = 180 + Math.sin(i / 12 * Math.PI) * 14; return sv("path", { d: `M${x - 8} ${y} q8 -12 16 0`, fill: "none", stroke: "#d8b26a", "stroke-width": 2 }); }));
    const dim = G("dim");
    dim.append(sv("path", { d: "M108 132 H412 M108 126 V138 M412 126 V138", stroke: "var(--muted)", "stroke-width": 1.5 }), txt(260, 124, "10 cubits brim to brim (about 4.5 m)", { "font-size": 10.5, fill: "var(--muted)" }),
      sv("path", { d: "M440 170 V284 M434 170 H446 M434 284 H446", stroke: "var(--muted)", "stroke-width": 1.5 }), txt(452, 230, "5 cubits", { "font-size": 10.5, fill: "var(--muted)", "text-anchor": "start" }),
      txt(260, 362, "12 oxen, 3 facing each direction · 30 cubits around · lily-blossom brim", { "font-size": 10.5, fill: "var(--muted)" }));
    // priest washing
    const pr = G("priest");
    pr.append(person(462, 290, .9, "#8a7a5c"), sv("path", { d: "M452 262 L430 196", stroke: "#8a7a5c", "stroke-width": 5, "stroke-linecap": "round" }), ...[0, 1, 2].map(k => sv("circle", { class: "s-drop", cx: 432 - k * 5, cy: 204, r: 3, fill: "#6fb3c6", style: { animationDelay: k * .35 + "s" } })), txt(462, 318, "a priest washes", { "font-size": 10.5, fill: "var(--muted)" }));
    // sea of glass
    const glass = G("glass");
    glass.append(sv("ellipse", { cx: 260, cy: 262, rx: 232, ry: 40, fill: "url(#seaG)", stroke: "#cfe9f1", "stroke-width": 2 }), ...[[150, 254], [230, 270], [320, 250], [380, 272], [200, 244]].map(([x, y], i) => sv("path", { class: "s-spark", d: `M${x} ${y - 6} L${x + 2} ${y} L${x} ${y + 6} L${x - 2} ${y} Z`, fill: "#fff", style: { animationDelay: i * .4 + "s" } })), txt(260, 318, "“like crystal”", { "font-size": 11, fill: "var(--muted)", "font-style": "italic" }));
    const fire = G("fire");
    fire.append(...[60, 110, 170, 350, 410, 460].map((x, i) => sv("path", { class: "s-flame", d: `M${x} ${262 - Math.abs(260 - x) * .05} q-8 -14 0 -28 q8 14 0 28 Z`, fill: "var(--flame)", "fill-opacity": .7, style: { animationDelay: i * .2 + "s" } })),
      ...[200, 235, 270, 305].map(x => person(x, 262, .6, "#6f6450")), ...[200, 235, 270, 305].map(x => sv("path", { d: `M${x + 8} 246 q6 -10 0 -18`, stroke: "var(--accent)", "stroke-width": 2, fill: "none" })));
    // river of life and trees (Rev 22:1–2)
    const river = G("river");
    river.append(sv("path", { d: "M252 118 C252 200 216 260 196 338 L324 338 C304 260 268 200 268 118 Z", fill: "url(#seaRv)", "fill-opacity": .9 }),
      sv("path", { class: "s-flow", d: "M260 120 C260 200 250 270 252 336", stroke: "#fff", "stroke-width": 3, fill: "none", "stroke-dasharray": "6 14" }),
      ...[[150, 300], [370, 300], [176, 240], [344, 240]].map(([x, y]) => sv("g", {}, sv("rect", { x: x - 3, y, width: 6, height: 38, fill: "#6b4a2b" }), sv("circle", { cx: x, cy: y - 4, r: 20, fill: "var(--eden)" }), ...[[-8, -6], [6, -10], [2, 4]].map(([a, b]) => sv("circle", { cx: x + a, cy: y + b, r: 3, fill: "var(--flame)" })))),
      txt(260, 362, "a pure river of water of life (Rev 22:1)", { "font-size": 11, fill: "var(--muted)" }));
    const lab = txt(260, 388, "", { "font-size": 13, class: "gv-lab" }); svg.append(lab);
    $("#scSea").append(svg);
    const vis = { laver: ["laver"], sea: ["sea", "dim"], wash: ["sea", "priest"], glass: ["glass", "throne"], fire: ["glass", "fire", "throne"], none: ["river", "throne"] };
    const groups = $$(".sg", svg);
    const btns = S.map((s, i) => el("button", { class: "chip", type: "button", text: `${i + 1}. ${s.t.replace(/^(The|A) (.)/, (m, a, c) => c.toUpperCase())}`, onclick: () => sel(i) }));
    $("#scSeaBtns").append(...btns);
    function sel(i) {
      selectSet(btns, i); const s = S[i];
      groups.forEach(g => g.classList.toggle("on", vis[s.k].includes(g.dataset.g)));
      lab.textContent = s.cap;
      info("#scSeaPanel", `Stage ${i + 1} of ${S.length}`, s.t, s.ref, s.d, i === S.length - 1 ? [el("p", { class: "use", text: "In place of the basin of washing: a river of life. Not another ritual, but the presence of God." })] : null);
    }
    sel(0);
    let playing = false;
    const play = async () => { if (playing) return; playing = true; for (let i = 0; i < S.length; i++) { sel(i); await sleep(i ? 2200 : 400); } playing = false; };
    $("#scSeaPlay").addEventListener("click", play);
    onSee(svg, () => setTimeout(play, reduceMotion ? 0 : 400));
  }

  function initScNoSea() {
    // wave thread
    const T = SC().seaThread, K = SC().seaKeys, col = k => K.find(x => x[0] === k)[2];
    const W = 1000, H = 350, x0 = 70, x1 = 940, mid = 150, n = T.length, xs = T.map((_, i) => x0 + i * (x1 - x0) / (n - 1)), amp = a => a / 100 * 38;
    const ampAt = x => { if (x <= xs[0]) return amp(T[0].a); for (let i = 1; i < n; i++) if (x <= xs[i]) { const t = (x - xs[i - 1]) / (xs[i] - xs[i - 1]); return amp(T[i - 1].a + (T[i].a - T[i - 1].a) * t); } return 0; };
    const svg = sv("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "A wave across the Bible: from the deep in Genesis through the flood, the Red Sea, the temple Sea, the beasts from the sea and Jesus stilling the storm, settling to a still sea of glass and ending flat at no more sea", style: { minWidth: "760px" } });
    svg.append(sv("defs", {}, sv("linearGradient", { id: "seaFill", x1: 0, y1: 0, x2: 0, y2: 1 }, sv("stop", { offset: 0, "stop-color": "#3d8aa3", "stop-opacity": .35 }), sv("stop", { offset: 1, "stop-color": "#3d8aa3", "stop-opacity": .02 }))));
    const area = sv("path", { fill: "url(#seaFill)" }), line = sv("path", { fill: "none", stroke: "#3d8aa3", "stroke-width": 3 });
    svg.append(area, line, sv("line", { x1: x1, y1: mid - 50, x2: x1, y2: mid + 60, stroke: "var(--accent)", "stroke-dasharray": "4 5" }), txt(x1, mid - 58, "no more sea", { "font-size": 11, fill: "var(--accent)" }));
    let ph = 0;
    const draw = () => { let d = ""; for (let x = x0 - 20; x <= x1; x += 4) { const y = mid + ampAt(x) * Math.sin(x / 20 + ph) * (x < x0 ? 1 : 1); d += (d ? " L" : "M") + x + " " + y.toFixed(1); } line.setAttribute("d", d); area.setAttribute("d", d + ` L${x1} ${mid + 70} L${x0 - 20} ${mid + 70} Z`); };
    draw();
    let run = false, raf = 0, last = 0;
    const tick = t => { if (!run) return; if (t - last > 33) { ph += .12; draw(); last = t; } raf = requestAnimationFrame(tick); };
    if (!reduceMotion) new IntersectionObserver(es => es.forEach(e => { run = e.isIntersecting; if (run) raf = requestAnimationFrame(tick); else cancelAnimationFrame(raf); }), { threshold: .1 }).observe(svg);
    const gs = T.map((t, i) => {
      const g = hit(sv("g", { class: "fnode", tabindex: "0", role: "button", "aria-label": `${t.ref}: ${t.t}` }), () => pick(i)), y = mid - amp(t.a) - 22;
      g.append(sv("line", { x1: xs[i], y1: y + 9, x2: xs[i], y2: mid + 74, stroke: col(t.k), "stroke-opacity": .35, "stroke-dasharray": "2 4" }), sv("circle", { class: "rbg", cx: xs[i], cy: y, r: 9, fill: "var(--surface)", stroke: col(t.k), "stroke-width": 3 }),
        ...tlines(xs[i], mid + 92 + (i % 2) * 44, wrapWords(t.t, 16), { "font-size": 10.5 }, 12), txt(xs[i], mid + 92 + (i % 2) * 44 + wrapWords(t.t, 16).length * 12, t.ref, { "font-size": 9.5, fill: col(t.k) }));
      svg.append(g); return { g, t };
    });
    $("#scSeaThread").append(svg);
    const chips = [["all", "All"], ...K].map(([k, t]) => el("button", { class: "chip", type: "button", text: t, onclick: () => filt(k) }));
    $("#scSeaKeys").append(...chips);
    function filt(k) { selectSet(chips, k === "all" ? 0 : K.findIndex(x => x[0] === k) + 1); gs.forEach(o => o.g.style.opacity = k === "all" || o.t.k === k ? 1 : .18); const i = gs.findIndex(o => k === "all" || o.t.k === k); if (k !== "all") pick(i); }
    function pick(i) { gs.forEach((o, j) => $(".rbg", o.g).setAttribute("fill", j === i ? "var(--glow)" : "var(--surface)")); const t = T[i], kk = K.find(x => x[0] === t.k); info("#scSeaThreadPanel", `${kk[1]} · ${i + 1} of ${n}`, t.t, t.ref, t.d); }
    selectSet(chips, 0); pick(n - 1);

    // convergence
    const Mn = SC().seaMeanings, C = 220;
    const cv = sv("svg", { viewBox: "0 0 440 400", role: "img", "aria-label": "Four things the sea stood for, washing, chaos, death and separation, all flow into one centre: no more sea" });
    const pos = [[78, 70], [362, 70], [78, 330], [362, 330]];
    const cg = Mn.map((m, i) => {
      const [x, y] = pos[i], c = col(m.k), p = `M${x} ${y} Q${(x + C) / 2 + (i % 2 ? -40 : 40)} ${(y + 200) / 2} ${C} 200`;
      cv.append(sv("path", { class: "draw", d: p, fill: "none", stroke: c, "stroke-width": 3, pathLength: 1, "stroke-opacity": .7 }));
      if (!reduceMotion) { const dot = sv("circle", { r: 5, fill: c }); dot.append(sv("animateMotion", { dur: "2.8s", begin: i * .5 + "s", repeatCount: "indefinite", path: p })); cv.append(dot); }
      const g = hit(sv("g", { class: "fnode", tabindex: "0", role: "button", "aria-label": m.t }), () => pk(i));
      g.append(sv("circle", { class: "rbg", cx: x, cy: y, r: 46, fill: "var(--surface)", stroke: c, "stroke-width": 3 }), sv("path", { d: `M${x - 22} ${y - 14} q5.5 -6 11 0 t11 0 t11 0 t11 0`, fill: "none", stroke: c, "stroke-width": 2 }), ...tlines(x, y + 6, wrapWords(m.t, 12), { "font-size": 11, fill: c }, 13));
      cv.append(g); return g;
    });
    cv.append(sv("circle", { class: "pulse", cx: C, cy: 200, r: 72, fill: "var(--accent)", "fill-opacity": .14 }), sv("circle", { cx: C, cy: 200, r: 58, fill: "var(--surface)", stroke: "var(--accent)", "stroke-width": 3 }),
      sv("path", { d: `M${C - 30} 176 H${C + 30}`, stroke: "#3d8aa3", "stroke-width": 3 }), sv("path", { d: `M${C - 30} 168 L${C + 30} 184 M${C + 30} 168 L${C - 30} 184`, stroke: "var(--flame)", "stroke-width": 2.5 }),
      txt(C, 206, "no more sea", { "font-size": 14, fill: "var(--accent)" }), txt(C, 224, "Rev 21:1", { "font-size": 10.5, fill: "var(--muted)" }));
    $("#scSeaMeet").append(cv);
    function pk(i) { cg.forEach((g, j) => $(".rbg", g).setAttribute("fill", j === i ? "var(--glow)" : "var(--surface)")); const m = Mn[i]; info("#scSeaMeetPanel", `What the sea stood for · ${i + 1} of 4`, m.t, m.ref, m.d, [el("p", { class: "use", text: "“Behold, the tabernacle of God is with men, and He will dwell with them” (Rev 21:3). Nothing is left to wash away, to fear, to hold the dead, or to keep us apart." })]); }
    pk(0);

    // two-lane race
    const L = SC().lanes, LW = 1000;
    const ls = sv("svg", { viewBox: `0 0 ${LW} 290`, role: "img", "aria-label": "Two lanes: the old order passes six stops and gates, from the outer court to the most holy place for the high priest once a year; in Christ, three stops lead straight into most holy place access", style: { minWidth: "760px" } });
    const lane = (y, title, steps, c) => {
      ls.append(sv("rect", { x: 10, y: y - 52, width: LW - 20, height: 118, rx: 14, fill: c, "fill-opacity": .07 }), txt(24, y - 34, title, { "text-anchor": "start", "font-size": 11, fill: c, "letter-spacing": ".1em" }));
      const xs2 = steps.map((_, i) => 90 + i * (LW - 180) / (steps.length - 1));
      ls.append(sv("path", { d: `M${xs2[0]} ${y} H${xs2[xs2.length - 1]}`, stroke: c, "stroke-width": 3, "stroke-dasharray": steps.length > 3 ? "4 6" : "none" }));
      steps.forEach(([t, s], i) => { ls.append(sv("circle", { cx: xs2[i], cy: y, r: 9, fill: "var(--surface)", stroke: c, "stroke-width": 3 }), txt(xs2[i], y + 28, t, { "font-size": 11.5 }), txt(xs2[i], y + 42, s, { "font-size": 10, fill: "var(--muted)" })); if (steps.length > 3 && i && i < steps.length) ls.append(sv("rect", { x: (xs2[i] + xs2[i - 1]) / 2 - 3, y: y - 20, width: 6, height: 40, rx: 2, fill: c, "fill-opacity": .45 })); });
      return xs2;
    };
    const xa = lane(80, "THE OLD ORDER: COURTS, WASHINGS, VEILS", L.old, "var(--muted)"), xb = lane(220, "IN CHRIST: THE NEW AND LIVING WAY", L.new, "var(--accent)");
    const ta = sv("circle", { r: 11, fill: "var(--muted)", cx: xa[0], cy: 80 }), tb = sv("circle", { r: 11, fill: "var(--accent)", cx: xb[0], cy: 220 });
    const ca = txt(LW - 24, 46, "", { "font-size": 11, "text-anchor": "end", fill: "var(--muted)" }), cb = txt(LW - 24, 186, "", { "font-size": 11, "text-anchor": "end", fill: "var(--accent)" });
    ls.append(ta, tb, ca, cb);
    $("#scLanes").append(ls);
    const mv = (n, a, b, ms) => new Promise(r => tween(a, b, ms, v => { n.setAttribute("cx", v); if (v === b) r(); }));
    let racing = false;
    const race = async () => {
      if (racing) return; racing = true; ta.setAttribute("cx", xa[0]); tb.setAttribute("cx", xb[0]); ca.textContent = ""; cb.textContent = "";
      const A = (async () => { for (let i = 1; i < xa.length; i++) { await sleep(500); await mv(ta, xa[i - 1], xa[i], 700); } ca.textContent = "arrives: one man, once a year"; })();
      const B = (async () => { await mv(tb, xb[0], xb[2], 1400); cb.textContent = "arrives: every believer, with boldness"; })();
      await Promise.all([A, B]); racing = false;
    };
    $("#scLanePlay").addEventListener("click", race);
    onSee(ls, () => setTimeout(race, reduceMotion ? 0 : 300), .3);

    // Hebrews 9 checklist
    const hb = $("#scHeb9");
    SC().heb9.forEach(([t, yes, r], i) => hb.append(el("div", { class: "hb-item " + (yes ? "yes" : "no"), style: { "--d": i * .12 + "s" } }, el("span", { class: "hb-mark", "aria-hidden": "true", text: yes ? "✓" : "–" }), el("b", { text: t }), el("span", { class: "ref", text: r }))));
    hb.append(el("p", { class: "use hb-note", html: refify("The washings belonged to “various washings, and fleshly ordinances imposed until the time of reformation” (Heb 9:10). The writer’s destination is the most holy place: “having boldness to enter the Holiest by the blood of Jesus” (Heb 10:19).") }));
    onSee(hb, () => hb.classList.add("go"), .05);
  }
