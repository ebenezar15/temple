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
