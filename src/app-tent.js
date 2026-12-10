  /* ================ Part I·c: the tabernacle, God's dwelling among his people ================ */
  const TN = () => DATA.tn;
  const tnMark = (n, at, until) => { n.classList.add("tnx"); n.dataset.at = at; if (until != null) n.dataset.until = until; return n; };
  const tnStep = (root, i) => $$(".tnx", root).forEach(n => { const a = +n.dataset.at, u = n.dataset.until; n.classList.toggle("on", i >= a && (u === undefined || i < +u)); });
  const tnGo = (node, th) => onSee(node, () => node.classList.add("go"), th || .15);
  function tnChips(sel, items, label, fn) {
    const chips = items.map((it, i) => el("button", { class: "chip", type: "button", "aria-pressed": "false", text: label(it, i), onclick: () => { chips.user = true; fn(i); } }));
    $(sel).append(...chips); return chips;
  }
  function tnAuto(node, chips, fn, ms) {
    onSee(node, async () => { if (reduceMotion) return; for (let i = 1; i < chips.length; i++) { await sleep(ms); if (chips.user) return; fn(i); } }, .45);
  }
  const tnIcon = (d, cls) => sv("svg", { viewBox: "-18 -18 36 36", class: cls || "icon", "aria-hidden": "true" }, sv("path", { d, fill: "none", stroke: "currentColor", "stroke-width": 2.2, "stroke-linecap": "round", "stroke-linejoin": "round" }));
  const TN_ICONS = {
    east: "M-13 0 H13 M6 -7 L13 0 L6 7",
    cherub: "M0 -2 L-14 -12 Q-12 2 -4 4 M0 -2 L14 -12 Q12 2 4 4 M-4 4 L0 14 L4 4",
    tree: "M0 14 V-4 M0 -2 Q-12 -4 -10 -14 M0 -2 Q12 -4 10 -14 M0 5 Q-14 3 -14 -8 M0 5 Q14 3 14 -8",
    job: "M-10 14 L4 0 M4 0 L10 -6 Q14 -12 8 -14 Q4 -8 0 -6 Z M-12 -4 Q-6 -2 -4 4",
    gold: "M0 -12 L10 -2 L0 12 L-10 -2 Z M-10 -2 H10 M-4 -2 L0 12 L4 -2"
  };
  // a small gabled tent in plan-side view
  const tnTent = (x, y, s, glow) => sv("g", { transform: `translate(${x} ${y}) scale(${s || 1})` },
    glow ? sv("circle", { cx: 0, cy: -14, r: 34, fill: "var(--accent)", "fill-opacity": .25, class: "pulse" }) : null,
    sv("rect", { x: -26, y: -22, width: 52, height: 22, fill: "#6e5a44" }), sv("path", { d: "M-30 -20 L-22 -32 H22 L30 -20 Z", fill: "#5d4a37" }), sv("rect", { x: 16, y: -20, width: 7, height: 20, fill: "#2d4f9e" }));

  /* 1 · why a tent */
  function initTnWhy() {
    const svg = sv("svg", { viewBox: "0 0 520 320", class: "tn-o", role: "img", "aria-label": "Animated: Moses walks up to the tent he has finished; the cloud comes down, the glory fills it and he cannot go in" });
    svg.append(sv("defs", {}, sv("radialGradient", { id: "tnGlory" }, sv("stop", { offset: 0, "stop-color": "#fff3c4", "stop-opacity": .95 }), sv("stop", { offset: .55, "stop-color": "#e3b75b", "stop-opacity": .5 }), sv("stop", { offset: 1, "stop-color": "#e3b75b", "stop-opacity": 0 }))),
      sv("rect", { x: 0, y: 250, width: 520, height: 70, fill: "var(--line)", "fill-opacity": .45 }));
    svg.append(sv("circle", { class: "tn-o-glow", cx: 360, cy: 196, r: 150, fill: "url(#tnGlory)" }),
      sv("rect", { x: 250, y: 170, width: 220, height: 80, fill: "#6e5a44" }), sv("path", { d: "M242 172 L258 150 H462 L478 172 Z", fill: "#5d4a37" }),
      sv("rect", { x: 250, y: 176, width: 14, height: 74, fill: "#2d4f9e" }), sv("rect", { x: 250, y: 176, width: 14, height: 74, fill: "url(#tnGlory)", class: "tn-o-door" }));
    svg.append(sv("g", { class: "tn-o-cloud" }, ...[[300, 140, 46, 22], [350, 126, 60, 28], [410, 138, 50, 24], [360, 152, 80, 20]].map(([cx, cy, rx, ry]) => sv("ellipse", { cx, cy, rx, ry, fill: "#f2efe6", stroke: "#cfc6b0", "stroke-width": 1.5 }))));
    svg.append(sv("g", { class: "tn-o-me" }, person(80, 250, 1.5, "#8a7a5c")), sv("g", { class: "tn-o-q" }, txt(206, 200, "?", { "font-size": 40, fill: "var(--accent)" })));
    svg.append(txt(260, 286, "Exodus 40:35", { "font-size": 12, fill: "var(--accent)" }), txt(260, 304, "“Moses was not able to enter the tent of meeting”", { "font-size": 13 }), txt(110, 40, "outside", { "font-size": 12, fill: "var(--muted)" }), txt(360, 40, "inside", { "font-size": 12, fill: "var(--muted)" }));
    $("#tnOutside").append(svg); tnGo(svg);

    $("#tnTeasers").append(...TN().teasers.map(t => {
      const b = el("button", { class: "clue tn-clue", type: "button", "aria-pressed": "false" }, el("div", { class: "clue-inner" },
        el("div", { class: "clue-face front" }, tnIcon(t.icon), el("h3", { text: t.q }), el("span", { class: "hint", text: "Tap to find out" })),
        el("div", { class: "clue-face back" }, el("span", { class: "ref", text: t.ref }), el("p", { text: t.a }))));
      b.addEventListener("click", () => { const on = b.classList.toggle("flipped"); b.setAttribute("aria-pressed", String(on)); });
      return b;
    }));

    const C = [["Creation of the universe", "Genesis 1–2", 2, "var(--eden)", 1], ["This one tent", "Exodus 25–31; 35–40", 13, "var(--accent)", 1], ["How people may come in", "Leviticus 1–27", 27, "var(--babel)", .5]];
    const cs = sv("svg", { viewBox: "0 0 520 236", class: "tn-chap", role: "img", "aria-label": "Chapters: creation 2, the tabernacle 13, Leviticus 27" });
    C.forEach(([t, r, n, c, o], row) => {
      const y = 26 + row * 74;
      cs.append(txt(10, y, t, { "text-anchor": "start", "font-size": 14 }), txt(510, y, `${n} chapters`, { "text-anchor": "end", "font-size": 14, fill: c }), txt(10, y + 16, r, { "text-anchor": "start", "font-size": 11, "font-weight": 600, fill: "var(--muted)" }));
      for (let k = 0; k < n; k++) cs.append(sv("rect", { class: "tn-blk", x: 10 + k * 18.5, y: y + 24, width: 15, height: 28, rx: 2, fill: c, "fill-opacity": o, style: { transitionDelay: row * .5 + k * .05 + "s" } }));
    });
    $("#tnChapters").append(cs); tnGo(cs);
  }

  /* 2 · Sinai and the garden */
  function initTnSinai() {
    const S = [
      ["The mountain on fire", "Exod 19:16–19", "Thunder, lightning, a thick cloud and a very loud trumpet. The smoke rose like the smoke of a kiln, the whole mountain shook, and the trumpet grew louder and louder."],
      ["“Do not let God speak to us”", "Exod 20:18–21", "The people trembled and stood far off: “You speak to us, and we will listen; but do not let God speak to us, lest we die.” After ten sentences from God himself, they wanted a middleman."],
      ["Moses goes up for 40 days", "Exod 24:15–18", "Moses entered the cloud. To the people the glory of the LORD looked like a devouring fire on the top of the mountain. He stayed 40 days and 40 nights."],
      ["“That I may dwell in their midst”", "Exod 25:8", "What God wanted from the people who had asked him to keep his distance: “Let them make me a sanctuary, that I may dwell in their midst.” The fire on the mountain wanted to come down and live in a tent inside the camp."]
    ];
    const svg = sv("svg", { viewBox: "0 0 520 370", class: "tn-sinai", role: "img", "aria-label": "Mount Sinai on fire; the people back away; Moses climbs into the cloud; then the fire comes down to a tent in the middle of the camp" });
    const mtn = sv("g", { class: "tn-mtn" }, sv("path", { d: "M30 310 L190 96 L222 112 L256 70 L292 110 L330 92 L490 310 Z", fill: "#6b5b4b" }), sv("path", { d: "M190 96 L222 112 L256 70 L292 110 L330 92 L300 150 L256 120 L210 150 Z", fill: "#4c4036" }));
    const smoke = sv("g", {}, ...[0, 1, 2, 3, 4, 5].map(k => sv("circle", { class: "tn-smoke", cx: 236 + (k % 3) * 20, cy: 62, r: 16 + (k % 2) * 6, fill: "#9a9488", style: { animationDelay: k * .7 + "s" } })));
    const fire = sv("g", {}, ...[226, 244, 262, 280].map((x, k) => sv("path", { class: "flick", d: `M${x} 84 q-9 -14 0 -30 q9 16 0 30 Z`, fill: k % 2 ? "var(--flame)" : "#f0a43a", style: { animationDelay: k * .12 + "s" } })));
    const rings = tnMark(sv("g", {}, ...[0, 1, 2].map(k => sv("circle", { class: "tn-ring", cx: 256, cy: 66, r: 40, fill: "none", stroke: "var(--accent)", "stroke-width": 3, style: { animationDelay: k * .8 + "s" } }))), 0, 2);
    const bolt = tnMark(sv("path", { class: "tn-bolt", d: "M330 30 L312 70 L326 70 L304 118", stroke: "#fff3c4", "stroke-width": 3, fill: "none" }), 0, 2);
    svg.append(rings, mtn, smoke, fire, bolt, sv("rect", { x: 0, y: 310, width: 520, height: 60, fill: "var(--line)", "fill-opacity": .5 }));
    const people = sv("g", { class: "tn-people" }, ...[110, 140, 170, 200, 320, 350, 380, 410].map(x => person(x, 346, .62, "#8a7a5c")));
    const tent = tnMark(tnTent(262, 352, .9, true), 3);
    const descent = tnMark(sv("g", {}, sv("path", { d: "M256 76 C 300 160 220 240 262 318", stroke: "var(--flame)", "stroke-width": 3, "stroke-dasharray": "6 6", fill: "none" }),
      sv("circle", { r: 7, fill: "var(--flame)" }, reduceMotion ? null : sv("animateMotion", { dur: "2.6s", repeatCount: "indefinite", path: "M256 76 C 300 160 220 240 262 318" }))), 3);
    const moses = sv("g", { class: "tn-moses" }, person(256, 346, .7, "var(--babel)"));
    const bubble = tnMark(sv("g", {}, sv("rect", { x: 300, y: 250, width: 200, height: 40, rx: 10, fill: "var(--surface)", stroke: "var(--line)" }), txt(400, 266, "“You speak to us …", { "font-size": 11.5 }), txt(400, 281, "lest we die”", { "font-size": 11.5 })), 1, 2);
    const label = sv("g", {}, tnMark(txt(260, 24, "smoke like a kiln · the whole mountain shook", { "font-size": 12, fill: "var(--flame)" }), 0, 2), tnMark(txt(256, 24, "Moses in the cloud, 40 days", { "font-size": 12, fill: "var(--babel)" }), 2, 3), tnMark(txt(260, 24, "the fire wants to live in the camp", { "font-size": 12, fill: "var(--accent)" }), 3));
    svg.append(descent, tent, people, moses, bubble, label);
    $("#tnSinai").append(svg);
    const chips = tnChips("#tnSinaiSteps", S, (s, i) => `${i + 1} · ${s[0].replace(/[“”]/g, "")}`, sel);
    function sel(i) {
      selectSet(chips, i); tnStep(svg, i);
      svg.classList.toggle("shake", i <= 1); svg.classList.toggle("back", i === 1); svg.classList.toggle("up", i === 2); svg.classList.toggle("dwell", i === 3);
      info("#tnSinaiPanel", `Sinai · ${i + 1} of ${S.length}`, S[i][0], S[i][1], S[i][2]);
    }
    sel(0); tnAuto(svg, chips, sel, 3800);

    // nearness chart (illustrative)
    const N = TN().near, W = 620, x0 = 70, x1 = W - 90, y = v => 228 - v * 1.85;
    const xs = N.map((_, i) => x0 + i * (x1 - x0) / (N.length - 1)), ys = N.map(n => y(n.v));
    const ns = sv("svg", { viewBox: `0 0 ${W} 270`, role: "img", "aria-label": "Illustrative chart: God lives with people in Eden, then only visits, then the people stand far off at Sinai, then God promises to dwell in their midst" });
    const seg = (a, b) => `C${(xs[a] + xs[b]) / 2} ${ys[a]} ${(xs[a] + xs[b]) / 2} ${ys[b]} ${xs[b]} ${ys[b]}`;
    let d = `M${xs[0]} ${ys[0]}`; for (let i = 1; i < N.length - 1; i++) d += seg(i - 1, i);
    ns.append(sv("line", { x1: x0 - 20, y1: 236, x2: x1 + 20, y2: 236, stroke: "var(--line)", "stroke-width": 2 }),
      txt(20, 50, "nearer", { "font-size": 11, fill: "var(--muted)", transform: "rotate(-90 20 50)" }), txt(20, 210, "farther", { "font-size": 11, fill: "var(--muted)", transform: "rotate(-90 20 210)" }),
      sv("path", { class: "draw", d, stroke: "var(--accent)", "stroke-width": 4, fill: "none", pathLength: 1, style: { "--len": 1 } }),
      sv("path", { class: "tn-promise", d: `M${xs[N.length - 2]} ${ys[N.length - 2]}` + seg(N.length - 2, N.length - 1), stroke: "var(--eden)", "stroke-width": 4, "stroke-dasharray": "8 7", fill: "none" }));
    const pts = N.map((n, i) => {
      const g = hit(sv("g", { class: "fnode", tabindex: "0", role: "button", "aria-label": n.t }), () => pick(i));
      g.append(sv("circle", { class: "rbg", cx: xs[i], cy: ys[i], r: 9, fill: "var(--surface)", stroke: n.promise ? "var(--eden)" : "var(--accent)", "stroke-width": 3 }),
        txt(xs[i], n.v < 30 ? ys[i] + 26 : ys[i] - 16, n.t, { "font-size": 11.5 }), txt(xs[i], n.v < 30 ? ys[i] + 40 : ys[i] + 24, n.ref, { "font-size": 10.5, "font-weight": 600, "font-style": "italic", fill: "var(--muted)" }));
      ns.append(g); return g;
    });
    $("#tnNear").append(ns); onSee(ns, () => { ns.classList.add("go"); $$(".draw", ns).forEach(p => p.classList.add("go")); });
    function pick(i) { pts.forEach((g, j) => $(".rbg", g).setAttribute("fill", j === i ? "var(--glow)" : "var(--surface)")); info("#tnNearPanel", `Illustrative · ${i + 1} of ${N.length}`, N[i].t, N[i].ref, N[i].d); }
    pick(0);

    $("#tnFour").append(...TN().four.map((f, i) => el("div", { class: "card tn-token", style: { "--d": i * .12 + "s" } }, el("div", { class: "tn-tk" }, el("b", { text: i + 1 }), tnIcon(TN_ICONS[f.k])), el("h3", { text: f.t }), el("p", { text: f.d }))));
    tnGo($("#tnFour"));
  }

  /* 3 · a copy of heaven; the word family */
  function initTnPattern() {
    const box = $("#tnMaterials");
    box.append(...TN().materials.map(([n, c], i) => el("span", { class: "tn-mat", style: { "--d": i * .07 + "s" } }, el("i", { style: { background: c } }), n)));
    tnGo(box);
    const svg = sv("svg", { viewBox: "0 0 420 380", class: "tn-pat", role: "img", "aria-label": "The heavenly pattern shown to Moses projected down into a smaller earthly copy: the tabernacle" });
    svg.append(txt(210, 20, "the pattern shown on the mountain", { "font-size": 13, fill: "var(--accent)" }), txt(210, 37, "Exod 25:9, 40", { "font-size": 11, "font-weight": 600, fill: "var(--muted)" }));
    const heav = sv("g", { class: "tn-heav" }, sv("rect", { x: 40, y: 52, width: 340, height: 130, rx: 6, fill: "var(--accent)", "fill-opacity": .06, stroke: "var(--accent)", "stroke-width": 2, "stroke-dasharray": "8 6" }),
      sv("rect", { x: 80, y: 94, width: 130, height: 46, fill: "none", stroke: "var(--accent)", "stroke-width": 2, "stroke-dasharray": "8 6" }), sv("line", { x1: 123, y1: 94, x2: 123, y2: 140, stroke: "var(--accent)", "stroke-width": 2, "stroke-dasharray": "4 4" }),
      sv("rect", { x: 280, y: 108, width: 20, height: 20, fill: "none", stroke: "var(--accent)", "stroke-width": 2, "stroke-dasharray": "4 4" }),
      ...[[60, 70], [370, 66], [250, 80], [340, 160], [120, 168], [230, 150]].map(([cx, cy], k) => sv("path", { class: "tn-twinkle", d: `M${cx} ${cy - 7} L${cx + 2} ${cy - 2} L${cx + 7} ${cy} L${cx + 2} ${cy + 2} L${cx} ${cy + 7} L${cx - 2} ${cy + 2} L${cx - 7} ${cy} L${cx - 2} ${cy - 2} Z`, fill: "var(--accent)", style: { animationDelay: k * .4 + "s" } })));
    const proj = sv("g", {}, ...[[40, 182, 110, 252], [380, 182, 310, 252], [80, 140, 140, 290], [210, 140, 205, 290]].map(([a, b, c, e], k) => sv("path", { class: "draw", d: `M${a} ${b} L${c} ${e}`, stroke: "var(--accent)", "stroke-width": 1.5, "stroke-dasharray": "3 5", fill: "none", pathLength: 1, style: { "--len": 1, transitionDelay: k * .2 + "s" } })));
    const copy = sv("g", { class: "tn-copy" }, sv("ellipse", { cx: 210, cy: 344, rx: 120, ry: 10, fill: "var(--ink)", "fill-opacity": .12 }),
      sv("rect", { x: 110, y: 252, width: 200, height: 84, fill: "#efe8d6", stroke: "#bfb08c", "stroke-width": 2 }), sv("rect", { x: 140, y: 280, width: 70, height: 24, fill: "#6e5a44" }), sv("line", { x1: 163, y1: 280, x2: 163, y2: 304, stroke: "#c9a24a", "stroke-width": 2 }),
      sv("rect", { x: 262, y: 286, width: 12, height: 12, fill: "#b07a45" }), sv("rect", { x: 304, y: 280, width: 6, height: 24, fill: "#2d4f9e" }));
    svg.append(heav, proj, copy, txt(210, 370, "a copy and shadow of the heavenly things · Heb 8:5", { "font-size": 12 }));
    $("#tnPattern").append(svg); onSee(svg, () => { svg.classList.add("go"); $$(".draw", svg).forEach(p => p.classList.add("go")); });

    // word family
    const Wd = TN().words, byId = Object.fromEntries(Wd.map(w => [w.id, w]));
    const ws = sv("svg", { viewBox: "0 0 620 330", role: "img", "aria-label": "Word family: tabernaculum and tavern; shakan, mishkan and Shekinah; skēnē in the Greek Old Testament, John 1:14 and Revelation 21:3" });
    TN().wordLinks.forEach(([a, b], k) => {
      const A = byId[a], B = byId[b];
      const d = A.x === B.x ? `M${A.x} ${A.y + 28} L${B.x} ${B.y - 28}` : `M${A.x + 90} ${A.y} C${A.x + 110} ${A.y} ${B.x - 110} ${B.y} ${B.x - 90} ${B.y}`;
      ws.append(sv("path", { class: "draw", d, stroke: "var(--accent)", "stroke-width": 2.5, fill: "none", pathLength: 1, style: { "--len": 1, transitionDelay: k * .35 + "s" } }));
    });
    const nodes = Wd.map((w, i) => {
      const g = hit(sv("g", { class: "fnode", tabindex: "0", role: "button", "aria-label": `${w.w}: ${w.g}` }), () => pickW(i));
      const greekOrHeb = /Hebrew|Greek|John|Rev/.test(w.lang);
      g.append(sv("rect", { class: "rbg", x: w.x - 90, y: w.y - 28, width: 180, height: 56, rx: 10, fill: "var(--surface)", stroke: greekOrHeb ? "var(--babel)" : "var(--accent)", "stroke-width": 2 }),
        txt(w.x, w.y - 11, w.lang.toUpperCase(), { "font-size": 9.5, "font-weight": 700, fill: "var(--muted)", "letter-spacing": ".08em" }),
        txt(w.x, w.y + 6, w.w, { "font-size": 14 }), txt(w.x, w.y + 21, w.g, { "font-size": 10.5, "font-weight": 600, fill: "var(--muted)" }));
      ws.append(g); return g;
    });
    $("#tnWords").append(ws); onSee(ws, () => $$(".draw", ws).forEach(p => p.classList.add("go")));
    function pickW(i) { nodes.forEach((g, j) => $(".rbg", g).setAttribute("fill", j === i ? "var(--glow)" : "var(--surface)")); const w = Wd[i]; info("#tnWordPanel", w.lang, w.w, "", w.d); }
    pickW(3);
  }

  /* 4 · ancient context */
  function initTnContext() {
    const mini = (title, cap, build) => { const s = sv("svg", { viewBox: "0 0 300 150", role: "img", "aria-label": title }); build(s); const c = el("div", { class: "card tn-mini" }, s, el("h3", { text: title }), el("p", { text: cap })); tnGo(s); return c; };
    $("#tnStoneTent").append(
      mini("A stone temple: you travel to him", "The god has a city, and worshippers make the journey to his house.", s => {
        s.append(sv("rect", { x: 0, y: 120, width: 300, height: 30, fill: "var(--line)", "fill-opacity": .5 }), sv("path", { d: "M190 120 L230 70 L290 120 Z", fill: "#a89a86" }),
          sv("rect", { x: 220, y: 54, width: 46, height: 30, fill: "#8a7f72" }), sv("path", { d: "M214 56 L243 34 L272 56 Z", fill: "#766b5f" }));
        [0, 1, 2].forEach(k => s.append(sv("g", { class: "tn-trav", style: { animationDelay: k * 1.2 + "s" } }, person(20, 122, .55, "#8a7a5c"))));
      }),
      mini("A tent: he goes with you", "This God packs up and goes wherever his people go.", s => {
        s.append(sv("rect", { x: 0, y: 120, width: 300, height: 30, fill: "var(--line)", "fill-opacity": .5 }));
        s.append(sv("g", { class: "tn-move" }, tnTent(60, 120, 1, true), person(14, 122, .55, "#8a7a5c"), person(112, 122, .55, "#8a7a5c"), person(130, 122, .55, "#8a7a5c")));
      }));

    const P = TN().plans;
    const svg = sv("svg", { viewBox: "0 0 520 300", class: "tn-plans", role: "img", "aria-label": "Simplified plans of an ancient temple, Pharaoh Ramesses II's war camp at Kadesh and the tabernacle: each has a court, an outer room and an inner room" });
    svg.append(txt(470, 30, "east →", { "font-size": 11, fill: "var(--muted)" }), txt(48, 30, "← west", { "font-size": 11, fill: "var(--muted)" }));
    const lab = (x, y, s) => txt(x, y, s, { "font-size": 10.5, "font-weight": 700, fill: "var(--muted)" });
    const G = {
      temple: sv("g", { class: "tn-plan" }, sv("rect", { x: 40, y: 60, width: 440, height: 220, fill: "#a89a86", "fill-opacity": .12, stroke: "#8a7f72", "stroke-width": 8 }),
        sv("rect", { x: 80, y: 120, width: 220, height: 100, fill: "#d6cdbd", stroke: "#8a7f72", "stroke-width": 6 }), sv("line", { x1: 140, y1: 120, x2: 140, y2: 220, stroke: "#8a7f72", "stroke-width": 6 }),
        sv("rect", { x: 92, y: 136, width: 36, height: 68, fill: "#2a2530" }), person(110, 186, .9, "#c9a24a"), sv("circle", { cx: 160, cy: 170, r: 7, fill: "#b07a45" }),
        lab(390, 100, "courtyard"), lab(220, 114, "outer room"), lab(110, 238, "inner room: the statue")),
      camp: sv("g", { class: "tn-plan" }, sv("rect", { x: 40, y: 60, width: 440, height: 220, fill: "#c9a86a", "fill-opacity": .1, stroke: "#8c6a3c", "stroke-width": 8, "stroke-dasharray": "10 5" }),
        ...Array.from({ length: 18 }, (_, k) => sv("circle", { cx: 70 + (k % 9) * 48, cy: k < 9 ? 84 : 256, r: 4, fill: "#8c6a3c" })),
        sv("rect", { x: 180, y: 140, width: 160, height: 60, fill: "#e6d6b0", stroke: "#8c6a3c", "stroke-width": 4 }), sv("line", { x1: 220, y1: 140, x2: 220, y2: 200, stroke: "#8c6a3c", "stroke-width": 4 }),
        sv("ellipse", { cx: 200, cy: 170, rx: 6, ry: 11, fill: "#c9a24a" }), sv("path", { d: "M194 170 Q184 150 186 144 Q192 158 196 162 M206 170 Q216 150 214 144 Q208 158 204 162", stroke: "#2d4f9e", "stroke-width": 3, fill: "none" }),
        lab(390, 112, "the army camp"), lab(280, 134, "king’s tent: front room"), lab(200, 218, "throne room")),
      tab: sv("g", { class: "tn-plan" }, sv("rect", { x: 40, y: 60, width: 440, height: 220, fill: "#efe8d6", "fill-opacity": .5, stroke: "#cbbf9f", "stroke-width": 5 }),
        sv("line", { x1: 480, y1: 126, x2: 480, y2: 214, stroke: "url(#tnGate)", "stroke-width": 7 }),
        sv("rect", { x: 100, y: 148, width: 132, height: 44, fill: "#6e5a44" }), sv("line", { x1: 144, y1: 148, x2: 144, y2: 192, stroke: "#8c1f2c", "stroke-width": 3 }),
        sv("rect", { x: 112, y: 164, width: 20, height: 12, fill: "#c9a24a" }), sv("circle", { cx: 122, cy: 160, r: 10, fill: "var(--accent)", "fill-opacity": .35, class: "pulse" }),
        sv("rect", { x: 380, y: 159, width: 22, height: 22, fill: "#b07a45" }), sv("circle", { cx: 330, cy: 170, r: 7, fill: "#b07a45" }),
        lab(390, 100, "courtyard"), lab(190, 140, "holy place"), lab(122, 210, "most holy: no statue"), lab(391, 198, "altar"), lab(330, 192, "basin"))
    };
    svg.append(sv("defs", {}, sv("linearGradient", { id: "tnGate", x1: 0, y1: 0, x2: 0, y2: 1 }, sv("stop", { offset: 0, "stop-color": "#2d4f9e" }), sv("stop", { offset: .5, "stop-color": "#6b3a8f" }), sv("stop", { offset: 1, "stop-color": "#b8312f" }))), G.temple, G.camp, G.tab);
    $("#tnPlans").append(svg);
    const modes = [...P, { k: "all", t: "All three, overlaid", ref: "Proportions compared", d: "Laid on top of each other, the three share the same skeleton: a court about twice as long as it is wide, a long front room and a smaller room at the back. What fills the back room is the difference: a statue, a king’s throne, or an empty space between cherubim." }];
    const chips = tnChips("#tnPlanChips", modes, m => m.t, sel);
    function sel(i) {
      selectSet(chips, i); const m = modes[i];
      Object.entries(G).forEach(([k, g]) => { g.classList.toggle("on", m.k === "all" || m.k === k); g.classList.toggle("ghost", m.k === "all"); });
      info("#tnPlanPanel", "Three houses", m.t, m.ref, m.d);
    }
    sel(2); tnAuto(svg, chips, i => sel((i + 2) % 4), 3600);
  }

  /* 5 · the calf; where is the tent? */
  function initTnCalf() {
    const C = TN().calf;
    const svg = sv("svg", { viewBox: "0 0 520 300", class: "tn-goldsvg", role: "img", "aria-label": "The gold from Egypt flows into a golden calf, which is ground to powder; the same gold is later given for God's house" });
    const pth = { e: "M100 172 L182 166", a: "M218 156 C 290 150 320 86 392 86", b: "M218 178 C 290 184 320 236 392 236" };
    const flow = (d, at, until) => tnMark(sv("g", {}, sv("path", { d, stroke: "#d4a73a", "stroke-width": 3, "stroke-dasharray": "5 6", fill: "none", "stroke-opacity": .7 }),
      ...(reduceMotion ? [] : [0, 1, 2, 3].map(k => sv("circle", { r: 4.5, fill: "#d4a73a" }, sv("animateMotion", { dur: "2.2s", begin: -k * .55 + "s", repeatCount: "indefinite", path: d }))))), at, until);
    svg.append(sv("path", { d: "M20 206 L60 140 L100 206 Z", fill: "#c9a86a" }), sv("path", { d: "M60 140 L100 206 L76 206 Z", fill: "#a8884e" }), txt(60, 228, "Egypt", { "font-size": 12 }), txt(60, 244, "Exod 12:35–36", { "font-size": 10.5, fill: "var(--muted)" }),
      sv("g", {}, ...[[192, 160], [206, 172], [196, 182]].map(([cx, cy]) => sv("circle", { cx, cy, r: 8, fill: "none", stroke: "#d4a73a", "stroke-width": 3.5 }))), txt(200, 208, "gold earrings", { "font-size": 12 }),
      flow(pth.e, 0, 1), flow(pth.a, 1, 3), flow(pth.b, 4));
    const calf = tnMark(sv("g", { class: "tn-calf" }, sv("path", { d: "M400 92 Q398 72 414 68 L440 66 Q458 54 470 62 L480 58 L482 68 Q488 74 480 80 L468 82 Q466 98 458 102 L454 118 L448 118 L448 102 L422 102 L420 118 L414 118 L412 100 Q402 102 400 92 Z", fill: "#d4a73a" }), txt(440, 140, "a calf · Exod 32", { "font-size": 12 })), 1, 3);
    const dust = tnMark(sv("g", {}, ...Array.from({ length: 16 }, (_, k) => sv("circle", { class: "tn-dust", cx: 404 + (k * 37) % 80, cy: 80 + (k * 13) % 30, r: 2.5, fill: "#d4a73a", style: { animationDelay: (k % 5) * .2 + "s" } })), txt(440, 140, "ground to powder · Exod 32:20", { "font-size": 12, fill: "var(--flame)" })), 3, 4);
    const house = tnMark(sv("g", {}, tnTent(444, 250, 1.3, true), txt(444, 280, "God’s house · Exod 35:22", { "font-size": 12 })), 4);
    svg.append(calf, dust, house, tnMark(txt(260, 26, "Aaron: “out came this calf”", { "font-size": 12.5, fill: "var(--muted)" }), 2, 3));
    $("#tnGold").append(svg);
    const chips = tnChips("#tnGoldSteps", C, (c, i) => `${i + 1} · ${c.t.replace(/[“”]/g, "")}`, sel);
    function sel(i) { selectSet(chips, i); tnStep(svg, i); info("#tnGoldPanel", `Follow the gold · ${i + 1} of ${C.length}`, C[i].t, C[i].ref, C[i].d); }
    sel(0); tnAuto(svg, chips, sel, 3600);

    // where is the tent?
    const S = TN().campSteps;
    const cs = sv("svg", { viewBox: "0 0 520 340", class: "tn-campsvg", role: "img", "aria-label": "A square camp of tribes; the tent moves from the centre, is cancelled, is pitched far outside the camp, and returns to the centre" });
    cs.append(sv("rect", { x: 60, y: 50, width: 280, height: 240, rx: 8, fill: "var(--eden)", "fill-opacity": .08, stroke: "var(--eden)", "stroke-opacity": .4, "stroke-dasharray": "6 5" }));
    const tri = (x, y) => sv("path", { d: `M${x - 9} ${y + 7} L${x} ${y - 8} L${x + 9} ${y + 7} Z`, fill: "#b9a27a" });
    [130, 200, 270].forEach(x => cs.append(tri(x, 72), tri(x, 268))); [110, 170, 230].forEach(y => cs.append(tri(82, y), tri(318, y)));
    cs.append(txt(200, 40, "the camp", { "font-size": 12, fill: "var(--muted)" }),
      tnMark(sv("g", {}, sv("path", { d: "M340 170 L420 170", stroke: "var(--muted)", "stroke-width": 2, "stroke-dasharray": "4 5" }), txt(450, 238, "far outside the camp", { "font-size": 11.5, fill: "var(--muted)" })), 2, 4),
      tnMark(sv("g", { class: "tn-pillar" }, sv("path", { d: "M436 84 Q426 110 440 130 Q428 146 450 158 L466 158 Q480 140 466 128 Q478 104 462 84 Z", fill: "#e9e4d6", stroke: "#cfc6b0" })), 2, 4));
    const tentG = sv("g", { class: "tn-ctent", style: { transform: "translate(200px, 184px)" } }, sv("circle", { class: "tn-cglow", cx: 0, cy: -14, r: 40, fill: "var(--accent)", "fill-opacity": .3 }), tnTent(0, 0, 1.2));
    const xMark = tnMark(sv("path", { d: "M176 140 L224 188 M224 140 L176 188", stroke: "var(--flame)", "stroke-width": 6, "stroke-linecap": "round" }), 1, 2);
    const moses = tnMark(sv("g", {}, person(404, 196, .7, "var(--babel)"), sv("path", { class: "tn-say", d: "M416 160 q10 -8 20 0 M412 150 q14 -12 28 0", stroke: "var(--babel)", "stroke-width": 2, fill: "none" })), 3, 4);
    cs.append(tentG, xMark, moses);
    $("#tnCamp").append(cs);
    const chips2 = tnChips("#tnCampSteps", S, (s, i) => `${i + 1} · ${s.t.replace(/[“”]/g, "")}`, sel2);
    function sel2(i) {
      selectSet(chips2, i); tnStep(cs, i); const s = S[i];
      tentG.style.transform = s.pos === "outside" ? "translate(450px, 196px)" : "translate(200px, 184px)";
      tentG.style.opacity = s.pos === "none" ? .25 : 1; cs.classList.toggle("glow", s.pos === "centre");
      info("#tnCampPanel", `Exodus 25 → 33 · ${i + 1} of ${S.length}`, s.t, s.ref, s.d);
    }
    sel2(0); tnAuto(cs, chips2, sel2, 3800);
  }

  /* 6 · giving, totals, bases, Bezalel */
  function initTnGiving() {
    const svg = sv("svg", { viewBox: "0 0 400 340", class: "tn-give", role: "img", "aria-label": "Gifts pour into a vessel past the line marked enough until it overflows and an order goes out: stop" });
    svg.append(sv("defs", {}, sv("clipPath", { id: "tnVessel" }, sv("path", { d: "M80 130 L100 300 H300 L320 130 Z" }))),
      sv("rect", { class: "tn-fill", x: 70, y: 120, width: 260, height: 180, fill: "#d4a73a", "fill-opacity": .75, "clip-path": "url(#tnVessel)" }),
      sv("path", { d: "M80 130 L100 300 H300 L320 130", stroke: "var(--ink)", "stroke-width": 4, fill: "none" }),
      sv("line", { x1: 86, y1: 190, x2: 314, y2: 190, stroke: "var(--eden)", "stroke-width": 2.5, "stroke-dasharray": "7 5" }), txt(60, 194, "enough", { "font-size": 12, fill: "var(--eden)", "text-anchor": "end" }),
      sv("g", { class: "tn-spill" }, sv("path", { d: "M80 130 Q66 160 70 210", stroke: "#d4a73a", "stroke-width": 8, fill: "none", "stroke-linecap": "round" }), sv("path", { d: "M320 130 Q336 160 332 220", stroke: "#d4a73a", "stroke-width": 8, fill: "none", "stroke-linecap": "round" })));
    const items = [["ring", "#d4a73a"], ["yarn", "#2d4f9e"], ["mirror", "#b07a45"], ["ring", "#b9bec7"], ["yarn", "#b8312f"], ["ring", "#d4a73a"], ["yarn", "#6b3a8f"], ["mirror", "#b07a45"]];
    items.forEach(([k, c], i) => {
      const x = 130 + (i * 23) % 140, shape = k === "ring" ? sv("circle", { cx: x, cy: 0, r: 8, fill: "none", stroke: c, "stroke-width": 4 }) : k === "yarn" ? sv("path", { d: `M${x - 8} 0 q4 -8 8 0 t8 0`, stroke: c, "stroke-width": 4, fill: "none" }) : sv("ellipse", { cx: x, cy: 0, rx: 7, ry: 10, fill: c });
      svg.append(sv("g", { class: "tn-drop", style: { animationDelay: i * .35 + "s" } }, shape));
    });
    svg.append(sv("g", { class: "tn-stop" }, sv("path", { d: "M330 20 h28 l20 20 v28 l-20 20 h-28 l-20 -20 v-28 Z", fill: "var(--flame)" }), txt(344, 52, "STOP", { "font-size": 14, fill: "#fff" }), txt(344, 66, "enough!", { "font-size": 9.5, fill: "#fff" })),
      txt(200, 326, "“much more than enough” · Exod 36:5–7", { "font-size": 12.5 }));
    $("#tnGive").append(svg); tnGo(svg, .4);

    const T = TN().totals, ts = sv("svg", { viewBox: "0 0 420 230", class: "tn-totals", role: "img", "aria-label": "Approximate weight of gold, silver and bronze given for the tabernacle" });
    ts.append(txt(10, 18, "Metal given, approximate tonnes", { "text-anchor": "start", "font-size": 12, fill: "var(--muted)" }));
    T.forEach((t, i) => {
      const y = 46 + i * 64, w = t.tonnes * 68;
      ts.append(txt(10, y, t.t, { "text-anchor": "start", "font-size": 13 }), txt(410, y, t.ref, { "text-anchor": "end", "font-size": 10.5, "font-weight": 600, fill: "var(--muted)" }),
        sv("rect", { class: "tn-bar", x: 10, y: y + 8, width: w, height: 22, rx: 4, fill: t.c, style: { transitionDelay: i * .3 + "s" } }),
        txt(18 + w, y + 24, `≈ ${t.tonnes} t · ${t.us}`, { "text-anchor": "start", "font-size": 11.5 }), txt(10, y + 46, t.amt, { "text-anchor": "start", "font-size": 10.5, "font-weight": 600, fill: "var(--muted)" }));
    });
    $("#tnTotals").append(ts); tnGo(ts);

    const ss = sv("svg", { viewBox: "0 0 420 300", class: "tn-socks", role: "img", "aria-label": "603,550 men times half a shekel equals 301,775 shekels: 100 talents for 100 silver bases and 1,775 shekels for hooks" });
    const n = sv("tspan", {}, "301,775");
    ss.append(txt(210, 24, "603,550 men × ½ shekel each", { "font-size": 14 }), sv("text", { x: 210, y: 46, "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: "var(--accent)" }, "= ", n, " shekels of silver"),
      txt(210, 66, "= 100 talents + 1,775 shekels  ·  Exod 38:25–28", { "font-size": 11.5, "font-weight": 600, fill: "var(--muted)" }));
    for (let k = 0; k < 100; k++) { const x = 64 + (k % 10) * 30, y = 84 + Math.floor(k / 10) * 17; ss.append(sv("path", { class: "tn-sock", d: `M${x} ${y + 2} h24 v11 h-24 Z M${x + 7} ${y + 2} v-3 h10 v3`, fill: "#b9bec7", stroke: "#8f96a3", "stroke-width": .8, style: { transitionDelay: k * .018 + "s" } })); }
    ss.append(txt(210, 270, "100 bases, one talent each, under the frames", { "font-size": 12.5 }), txt(210, 288, "the house stood on something from every counted man", { "font-size": 11, "font-weight": 600, fill: "var(--muted)" }));
    $("#tnSockets").append(ss); tnGo(ss); countUp(n, 301775, 1600);

    const K = TN().skills, bs = sv("svg", { viewBox: "0 0 400 340", class: "tn-bez", role: "img", "aria-label": "Bezalel, filled with the Spirit of God, at the centre of six crafts: artistic designs, gold, silver, bronze, cutting stones and carving wood" });
    bs.append(sv("circle", { class: "tn-spin", cx: 200, cy: 170, r: 148, fill: "none", stroke: "var(--accent)", "stroke-width": 2, "stroke-dasharray": "2 9", "stroke-linecap": "round" }));
    K.forEach((k, i) => {
      const a = -Math.PI / 2 + i * Math.PI / 3, x = 200 + Math.cos(a) * 118, y = 170 + Math.sin(a) * 118;
      bs.append(sv("path", { class: "draw", d: `M200 170 L${x} ${y}`, stroke: "var(--accent)", "stroke-width": 2, fill: "none", pathLength: 1, style: { "--len": 1, transitionDelay: i * .2 + "s" } }),
        sv("circle", { cx: x, cy: y, r: 34, fill: "var(--surface)", stroke: "var(--accent)", "stroke-width": 2.5 }), ...tlines(x, y - (wrapWords(k, 9).length - 1) * 6 + 4, wrapWords(k, 9), { "font-size": 11.5 }, 13));
    });
    bs.append(sv("circle", { cx: 200, cy: 170, r: 62, fill: "var(--accent)", "fill-opacity": .18, class: "pulse" }), sv("circle", { cx: 200, cy: 170, r: 52, fill: "var(--surface)", stroke: "var(--accent)", "stroke-width": 3 }),
      txt(200, 162, "Bezalel", { "font-size": 14 }), txt(200, 178, "filled with the", { "font-size": 10.5, "font-weight": 600, fill: "var(--muted)" }), txt(200, 191, "Spirit of God", { "font-size": 10.5, "font-weight": 600, fill: "var(--muted)" }));
    $("#tnBezalel").append(bs); onSee(bs, () => $$(".draw", bs).forEach(p => p.classList.add("go")));
  }

  /* 7 · the camp: seven layers, zooming in */
  function initTnCamp() {
    const L = TN().layers, T = TN().tribes;
    const boxes = [[0, 0, 600], [100, 100, 400], [165, 165, 270], [322, 242, 116], [292, 248, 104], [246, 256, 88], [212, 272, 56]];
    const svg = sv("svg", { viewBox: "0 0 600 600", class: "tn-zoom", role: "img", "aria-label": "Plan of the camp: twelve tribes around a ring of Levites, the courtyard, the altar, the basin, the tent and the veil, zooming inward layer by layer" });
    svg.append(sv("defs", {}, sv("linearGradient", { id: "tnVeilG", x1: 0, y1: 0, x2: 0, y2: 1 }, sv("stop", { offset: 0, "stop-color": "#2d4f9e" }), sv("stop", { offset: .5, "stop-color": "#6b3a8f" }), sv("stop", { offset: 1, "stop-color": "#b8312f" }))),
      sv("rect", { x: 20, y: 20, width: 560, height: 560, rx: 10, fill: "var(--eden)", "fill-opacity": .14 }), sv("rect", { x: 110, y: 110, width: 380, height: 380, fill: "var(--surface)" }),
      sv("rect", { x: 110, y: 110, width: 380, height: 380, fill: "var(--babel)", "fill-opacity": .12 }), sv("rect", { x: 165, y: 165, width: 270, height: 270, fill: "var(--surface)" }));
    // tribes
    const side = (names, pos) => names.forEach((nm, k) => {
      const t = [200, 300, 400][k];
      const [x, y, r] = pos === "east" ? [548, t, 90] : pos === "west" ? [52, t, -90] : pos === "north" ? [t, 56, 0] : [t, 552, 0];
      const ix = pos === "east" ? x - 26 : pos === "west" ? x + 26 : x, iy = pos === "north" ? y + 24 : pos === "south" ? y - 28 : y;
      svg.append(sv("path", { d: `M${ix - 9} ${iy + 7} L${ix} ${iy - 8} L${ix + 9} ${iy + 7} Z`, fill: "#b9a27a" }),
        txt(x, y + 5, nm, { "font-size": 15, transform: r ? `rotate(${r} ${x} ${y})` : null }));
    });
    side(T.east, "east"); side(T.west, "west"); side(T.north, "north"); side(T.south, "south");
    svg.append(txt(300, 13, "NORTH", { "font-size": 10, fill: "var(--muted)", "letter-spacing": ".2em" }), txt(592, 300, "EAST", { "font-size": 10, fill: "var(--muted)", transform: "rotate(90 592 300)" }));
    for (let k = 0; k < 60; k++) { const a = k * 2.399, r = 205 + (k % 5) * 12; const x = 300 + Math.cos(a) * r, y = 300 + Math.sin(a) * r; if (Math.max(Math.abs(x - 300), Math.abs(y - 300)) > 200 && Math.max(Math.abs(x - 300), Math.abs(y - 300)) < 272) svg.append(sv("circle", { cx: x, cy: y, r: 3, fill: "var(--eden)", "fill-opacity": .6 })); }
    // levites
    const lv = T.levites;
    svg.append(txt(300, 142, lv.north, { "font-size": 12, fill: "var(--babel)" }), txt(300, 468, lv.south, { "font-size": 12, fill: "var(--babel)" }),
      txt(140, 300, lv.west, { "font-size": 12, fill: "var(--babel)", transform: "rotate(-90 140 300)" }), txt(462, 300, lv.east, { "font-size": 12, fill: "var(--babel)", transform: "rotate(90 462 300)" }));
    // courtyard and furniture
    svg.append(sv("rect", { x: 180, y: 240, width: 240, height: 120, fill: "#efe8d6", stroke: "#cbbf9f", "stroke-width": 2 }), sv("line", { x1: 420, y1: 276, x2: 420, y2: 324, stroke: "url(#tnVeilG)", "stroke-width": 3 }),
      sv("rect", { x: 379, y: 294, width: 12, height: 12, fill: "#b07a45" }), sv("path", { class: "flick", d: "M385 296 q-3 -5 0 -9 q3 4 0 9 Z", fill: "var(--flame)" }),
      sv("circle", { cx: 352, cy: 300, r: 4, fill: "#86a3e6", stroke: "#b07a45", "stroke-width": 1.5 }),
      sv("rect", { x: 216, y: 288, width: 72, height: 24, fill: "#6e5a44" }), sv("rect", { x: 218, y: 290, width: 68, height: 20, fill: "none", stroke: "#c9a24a", "stroke-width": .6 }),
      sv("line", { x1: 288, y1: 288, x2: 288, y2: 312, stroke: "url(#tnVeilG)", "stroke-width": 1.6 }), sv("line", { x1: 240, y1: 288, x2: 240, y2: 312, stroke: "url(#tnVeilG)", "stroke-width": 1.2 }),
      sv("rect", { x: 225, y: 298.2, width: 6, height: 3.6, fill: "#e3b75b" }), sv("circle", { cx: 228, cy: 300, r: 3, fill: "#e3b75b", "fill-opacity": .35, class: "pulse" }),
      sv("rect", { x: 258, y: 291.5, width: 5, height: 2.4, fill: "#e3b75b" }), sv("circle", { cx: 262, cy: 308, r: 1, fill: "#f0a43a", class: "pulse" }), sv("rect", { x: 244, y: 299, width: 2.4, height: 2.4, fill: "#e3b75b" }));
    // worshippers, priests, high priest
    [[404, 286], [410, 300], [404, 314], [398, 330], [400, 270]].forEach(([cx, cy]) => svg.append(sv("circle", { cx, cy, r: 2.2, fill: "var(--eden)" })));
    [[360, 296], [318, 304]].forEach(([cx, cy]) => svg.append(sv("circle", { cx, cy, r: 1.3, fill: "var(--babel)" })));
    svg.append(sv("circle", { cx: 243, cy: 304, r: .8, fill: "var(--accent)" }), sv("circle", { cx: 243, cy: 304, r: 2, fill: "var(--accent)", "fill-opacity": .3, class: "pulse" }));
    // highlights and labels per layer
    const hl = [
      sv("path", { d: "M20 20 H580 V580 H20 Z M110 110 V490 H490 V110 Z", "fill-rule": "evenodd", fill: "var(--accent)", "fill-opacity": .12, stroke: "var(--accent)", "stroke-width": 4 }),
      sv("path", { d: "M110 110 H490 V490 H110 Z M165 165 V435 H435 V165 Z", "fill-rule": "evenodd", fill: "var(--accent)", "fill-opacity": .12, stroke: "var(--accent)", "stroke-width": 3 }),
      sv("rect", { x: 180, y: 240, width: 240, height: 120, fill: "none", stroke: "var(--accent)", "stroke-width": 2.5 }),
      sv("rect", { x: 376, y: 291, width: 18, height: 18, fill: "none", stroke: "var(--accent)", "stroke-width": 1.2 }),
      sv("circle", { cx: 352, cy: 300, r: 7, fill: "none", stroke: "var(--accent)", "stroke-width": 1 }),
      sv("line", { x1: 288, y1: 286, x2: 288, y2: 314, stroke: "var(--accent)", "stroke-width": 1.4 }),
      sv("line", { x1: 240, y1: 287, x2: 240, y2: 313, stroke: "var(--accent)", "stroke-width": .9 })
    ].map((n, i) => { const [bx, by, bw] = boxes[i], fs = bw / 30; const g = sv("g", { class: "tn-hl" }, n); svg.append(g); return g; });
    $("#tnZoom").append(svg);
    const lis = $$("#tnLayerList li");
    let cur = boxes[0], seq = 0;
    const chips = tnChips("#tnZoomSteps", L, (l, i) => `${i + 1}`, i => sel(i));
    chips.forEach((c, i) => c.setAttribute("aria-label", L[i].t));
    function sel(i) {
      selectSet(chips, i); hl.forEach((g, j) => g.classList.toggle("on", j === i)); lis.forEach((li, j) => { li.classList.toggle("on", j === i); li.classList.toggle("past", j < i); });
      const from = cur.slice(), to = boxes[i], my = ++seq;
      tween(0, 1, 1100, k => { if (my !== seq) return; cur = from.map((v, j) => v + (to[j] - v) * k); svg.setAttribute("viewBox", `${cur[0]} ${cur[1]} ${cur[2]} ${cur[2]}`); });
      const l = L[i]; info("#tnZoomPanel", `Layer ${i + 1} of 7 · who may pass: ${l.who}`, l.t, l.ref, l.d);
    }
    sel(0);
    let run = 0;
    chips.forEach(c => c.addEventListener("click", () => run++));
    $("#tnZoomPlay").addEventListener("click", async () => { const my = ++run; for (let i = 0; i < L.length; i++) { if (my !== run) return; sel(i); await sleep(1900); } });
    $("#tnZoomOut").addEventListener("click", () => { run++; sel(0); });

    const F = [["All Israel", "603,550 men counted, with their families", 400, "var(--eden)"], ["Levites", "22,000 males", 270, "var(--babel)"], ["Priests", "Aaron and his sons", 130, "var(--accent)"], ["The high priest", "one man, once a year", 30, "var(--flame)"]];
    const fs = sv("svg", { viewBox: "0 0 420 260", class: "tn-funnel", role: "img", "aria-label": "Who could stand where: all Israel in the camp, the Levites around the tent, the priests inside, and the high priest alone behind the veil" });
    F.forEach(([t, s, w, c], i) => {
      const y = 22 + i * 62;
      fs.append(txt(210, y, `${t} · ${s}`, { "font-size": 12.5 }), sv("rect", { class: "tn-fbar", x: 210 - w / 2, y: y + 8, width: w, height: 26, rx: 6, fill: c, "fill-opacity": .8, style: { transitionDelay: i * .3 + "s" } }));
      if (i < 3) fs.append(sv("path", { d: `M210 ${y + 38} v10 m-5 -5 l5 5 l5 -5`, stroke: "var(--muted)", "stroke-width": 1.5, fill: "none" }));
    });
    $("#tnFunnel").append(fs); tnGo(fs);
  }

  /* 8 · inside the tent */
  function initTnTent() {
    const Cv = TN().coverings;
    const svg = sv("svg", { viewBox: "0 0 520 300", class: "tn-cover", role: "img", "aria-label": "The tent's four coverings, from a plain leather outer layer to an inner linen layer woven with cherubim, over gold-covered frames on silver bases" });
    svg.append(sv("defs", {}, sv("pattern", { id: "tnWeave", width: 28, height: 28, patternUnits: "userSpaceOnUse" }, sv("rect", { width: 28, height: 28, fill: "#efe8d6" }),
      sv("path", { d: "M0 6 H28", stroke: "#2d4f9e", "stroke-width": 3 }), sv("path", { d: "M0 12 H28", stroke: "#6b3a8f", "stroke-width": 3 }), sv("path", { d: "M0 18 H28", stroke: "#b8312f", "stroke-width": 3 }),
      sv("path", { d: "M14 23 L7 19 Q8 25 12 26 M14 23 L21 19 Q20 25 16 26", stroke: "#c9a24a", "stroke-width": 1.4, fill: "none" }))),
      sv("rect", { x: 0, y: 262, width: 520, height: 38, fill: "var(--line)", "fill-opacity": .45 }));
    const frame = sv("g", {}, sv("rect", { x: 110, y: 120, width: 300, height: 132, fill: "#c9a24a" }), ...Array.from({ length: 11 }, (_, k) => sv("line", { x1: 110 + k * 27.3, y1: 120, x2: 110 + k * 27.3, y2: 252, stroke: "#a8842e", "stroke-width": 2 })),
      ...Array.from({ length: 11 }, (_, k) => sv("rect", { x: 106 + k * 27.3, y: 250, width: 10, height: 12, fill: "#b9bec7" })), txt(260, 190, "gold-covered frames", { "font-size": 13, fill: "#3b2a08" }), txt(260, 207, "on silver bases", { "font-size": 11, fill: "#3b2a08" }));
    svg.append(frame);
    const layers = [3, 2, 1, 0].map(j => { const pad = (3 - j) * 8; const g = sv("g", { class: "tn-cov" }, sv("path", { d: `M${100 - pad} 262 V${116 - pad} Q${100 - pad} ${106 - pad} ${110 - pad} ${106 - pad} H${410 + pad} Q${420 + pad} ${106 - pad} ${420 + pad} ${116 - pad} V262 Z`, fill: Cv[j].c, stroke: "rgba(0,0,0,.25)" })); svg.append(g); return [j, g]; }).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    const lab = txt(260, 40, "", { "font-size": 13 }); svg.append(lab);
    $("#tnCover").append(svg);
    const modes = [...Cv.map(c => c.t), "All layers off: gold within"];
    const chips = tnChips("#tnCoverChips", modes, (m, i) => i < 4 ? `${i + 1} · ${m.split(":")[0]}` : "Gold within", sel);
    function sel(i) {
      selectSet(chips, i); layers.forEach((g, j) => { g.classList.toggle("off", j < i); g.classList.toggle("on", j === i); });
      lab.textContent = i < 4 ? `Layer ${i + 1}: ${Cv[i].t.split(":")[0].toLowerCase()}` : "outside bronze · inside gold";
      if (i < 4) { const c = Cv[i]; info("#tnCoverPanel", `Covering ${i + 1} of 4 · ${i === 0 ? "outermost" : i === 3 ? "innermost" : "between"}`, c.t, c.ref, c.d, c.tr ? [el("div", { class: "chips" }, ...c.tr.map(t => el("span", { class: "chip", text: t })))] : []); }
      else info("#tnCoverPanel", "Under the coverings", "Bronze outside, gold within", "Exod 26:19, 29; 27:1–4", "Outside, the metal was bronze: the altar, the basin, the courtyard bases. Inside, it was gold: the frames were overlaid with gold and stood in silver bases, and the furniture of the rooms was gold. The closer to the presence, the more precious everything becomes.");
    }
    sel(0); tnAuto(svg, chips, sel, 3200);

    // the room
    const R = TN().room, rs = sv("svg", { viewBox: "0 0 520 300", class: "tn-room", role: "img", "aria-label": "Plan of the holy place and most holy place: lampstand on the left (south), table of bread on the right (north), incense altar before the veil, and the ark behind it" });
    rs.append(sv("defs", {}, sv("radialGradient", { id: "tnLamp" }, sv("stop", { offset: 0, "stop-color": "#ffd98a", "stop-opacity": .75 }), sv("stop", { offset: 1, "stop-color": "#ffd98a", "stop-opacity": 0 }))),
      sv("rect", { x: 0, y: 0, width: 520, height: 300, fill: "#15131b" }), sv("rect", { x: 60, y: 80, width: 360, height: 140, fill: "#221e29", stroke: "#c9a24a", "stroke-width": 3 }),
      sv("circle", { class: "tn-lampglow", cx: 300, cy: 196, r: 150, fill: "url(#tnLamp)" }), sv("line", { x1: 420, y1: 80, x2: 420, y2: 220, stroke: "url(#tnVeilG2)", "stroke-width": 7 }),
      sv("linearGradient", { id: "tnVeilG2", x1: 0, y1: 0, x2: 0, y2: 1 }, sv("stop", { offset: 0, "stop-color": "#2d4f9e" }), sv("stop", { offset: .5, "stop-color": "#6b3a8f" }), sv("stop", { offset: 1, "stop-color": "#b8312f" })),
      txt(476, 154, "door", { "font-size": 11, fill: "#9da3b8" }), txt(476, 168, "(east)", { "font-size": 10, fill: "#9da3b8" }), txt(30, 154, "west", { "font-size": 10, fill: "#9da3b8" }),
      txt(300, 70, "north · right as you walk in", { "font-size": 10, fill: "#9da3b8" }), txt(300, 240, "south · left as you walk in", { "font-size": 10, fill: "#9da3b8" }));
    const item = {
      table: sv("g", {}, sv("rect", { x: 268, y: 96, width: 64, height: 26, rx: 2, fill: "#c9a24a" }), ...Array.from({ length: 12 }, (_, k) => sv("ellipse", { cx: 280 + (k % 6) * 8, cy: k < 6 ? 104 : 114, rx: 5, ry: 3.5, fill: "#e8c58a" }))),
      lamp: sv("g", {}, sv("path", { d: "M300 214 V184 M282 184 Q282 202 300 202 Q318 202 318 184 M288 184 Q288 196 300 196 Q312 196 312 184 M294 184 Q294 190 300 190 Q306 190 306 184", stroke: "#e3b75b", "stroke-width": 2.5, fill: "none" }),
        ...[282, 288, 294, 300, 306, 312, 318].map((x, k) => sv("path", { class: "flick", d: `M${x} 182 q-3 -6 0 -11 q3 5 0 11 Z`, fill: "#f0a43a", style: { animationDelay: k * .09 + "s" } }))),
      incense: sv("g", {}, sv("rect", { x: 196, y: 142, width: 16, height: 16, fill: "#c9a24a" }), ...[0, 1].map(k => sv("path", { class: "tn-smk", d: `M${200 + k * 8} 140 q-6 -10 0 -18 q6 -8 0 -16`, stroke: "#cfc8d8", "stroke-width": 2, fill: "none", style: { animationDelay: k * .8 + "s" } }))),
      veil: sv("g", {}, sv("line", { x1: 180, y1: 80, x2: 180, y2: 220, stroke: "url(#tnVeilG2)", "stroke-width": 9 }), ...[110, 150, 190].map(y => sv("path", { d: `M180 ${y} l-7 -5 q1 8 5 9 M180 ${y} l7 -5 q-1 8 -5 9`, stroke: "#e3b75b", "stroke-width": 1.3, fill: "none" }))),
      ark: sv("g", {}, sv("circle", { cx: 120, cy: 150, r: 34, fill: "#e3b75b", "fill-opacity": .18, class: "pulse" }), sv("rect", { x: 102, y: 140, width: 36, height: 22, fill: "#e3b75b" }),
        sv("path", { d: "M106 140 Q104 120 120 128 M134 140 Q136 120 120 128", stroke: "#fff3c4", "stroke-width": 2, fill: "none" }), txt(120, 196, "most holy place", { "font-size": 10, fill: "#9da3b8" }))
    };
    const hot = { table: [300, 109, 38], lamp: [300, 196, 30], incense: [204, 140, 26], veil: [180, 150, 22], ark: [120, 150, 36] };
    const hs = R.map((r, i) => { const g = hit(sv("g", { class: "fnode tn-hot", tabindex: "0", role: "button", "aria-label": r.t }), () => pick(i)); const [x, y, rr] = hot[r.k]; g.append(item[r.k], sv("circle", { class: "rbg", cx: x, cy: y, r: rr, fill: "transparent", stroke: "transparent", "stroke-width": 2 })); rs.append(g); return g; });
    $("#tnRoom").append(rs);
    function pick(i) { hs.forEach((g, j) => $(".rbg", g).setAttribute("stroke", j === i ? "#e3b75b" : "transparent")); const r = R[i]; info("#tnRoomPanel", "Inside the tent", r.t, r.ref, r.d); }
    pick(1);

    // throne compare
    const card = (title, cap, build) => { const s = sv("svg", { viewBox: "0 0 280 200", role: "img", "aria-label": title }); build(s); return el("div", { class: "card tn-mini" }, s, el("h3", { text: title }), el("p", { html: refify(cap) })); };
    $("#tnThrone").append(
      card("Every other temple: a statue", "Priests woke the statue each morning, washed it and set meals before it.", s => {
        s.append(sv("rect", { width: 280, height: 200, rx: 10, fill: "#1d1b24" }), sv("rect", { x: 110, y: 150, width: 60, height: 24, fill: "#5a4a3c" }), person(140, 148, 2.2, "#c9a24a"),
          sv("ellipse", { cx: 84, cy: 168, rx: 14, ry: 5, fill: "#b07a45" }), sv("ellipse", { cx: 196, cy: 168, rx: 14, ry: 5, fill: "#b07a45" }), txt(140, 30, "a god you can see", { "font-size": 12, fill: "#9da3b8" }));
      }),
      card("Here: an empty throne", "“From between the two cherubim … I will speak with you” (Exod 25:22). A throne with no statue on it.", s => {
        s.append(sv("rect", { width: 280, height: 200, rx: 10, fill: "#1d1b24" }), sv("ellipse", { cx: 140, cy: 100, rx: 46, ry: 40, fill: "#e3b75b", "fill-opacity": .2, class: "pulse" }),
          sv("ellipse", { cx: 140, cy: 100, rx: 34, ry: 30, fill: "none", stroke: "#e3b75b", "stroke-width": 1.5, "stroke-dasharray": "4 5" }), txt(140, 104, "empty", { "font-size": 11, fill: "#e3b75b" }),
          sv("rect", { x: 86, y: 140, width: 108, height: 36, fill: "#c9a24a" }), sv("rect", { x: 82, y: 134, width: 116, height: 8, fill: "#e3b75b" }),
          sv("path", { d: "M92 134 Q70 80 128 70 M188 134 Q210 80 152 70", stroke: "#e3b75b", "stroke-width": 5, fill: "none", "stroke-linecap": "round" }), txt(140, 30, "enthroned on the cherubim", { "font-size": 12, fill: "#9da3b8" }));
      }));

    // the high priest
    const sons = TN().sons, gems = ["#c0392b", "#d4a017", "#2e8b57", "#1f6f8b", "#2d4f9e", "#e8e8f0", "#b5651d", "#7b5ea7", "#8a5a2b", "#3aa6a0", "#3b3b44", "#7aa33a"];
    const ps = sv("svg", { viewBox: "0 0 360 380", class: "tn-priest", role: "img", "aria-label": "The high priest with two onyx stones on his shoulders and twelve stones on his breastpiece, each bearing a tribe's name" });
    ps.append(sv("path", { d: "M120 100 L90 330 H270 L240 100 Z", fill: "#2d4f9e" }), sv("circle", { cx: 180, cy: 62, r: 24, fill: "#c9a07a" }), sv("path", { d: "M154 52 Q180 22 206 52 Z", fill: "#f2efe6" }),
      sv("path", { d: "M124 100 H236 L230 240 H130 Z", fill: "#c9a24a" }), sv("path", { d: "M124 100 H236", stroke: "#6b3a8f", "stroke-width": 6 }));
    for (let k = 0; k < 14; k++) { const x = 98 + k * 12.5; ps.append(sv("g", { class: k % 2 ? "tn-bell" : "", style: { transformOrigin: `${x}px 330px` } }, k % 2 ? sv("path", { d: `M${x - 4} 340 Q${x - 4} 330 ${x} 330 Q${x + 4} 330 ${x + 4} 340 Z`, fill: "#e3b75b" }) : sv("circle", { cx: x, cy: 336, r: 4.5, fill: "#b8312f" }))); }
    const stoneG = [];
    [[140, 104], [220, 104]].forEach(([x, y], k) => { const g = hit(sv("g", { class: "fnode tn-stone", tabindex: "0", role: "button", "aria-label": `Shoulder stone ${k + 1}` }), () => pickS(-1 - k)); g.append(sv("circle", { class: "rbg", cx: x, cy: y, r: 13, fill: "#1e1e24", stroke: "#e3b75b", "stroke-width": 2.5 }), sv("circle", { cx: x - 4, cy: y - 4, r: 3, fill: "#fff", "fill-opacity": .4 })); ps.append(g); stoneG.push(g); });
    ps.append(sv("rect", { x: 148, y: 124, width: 64, height: 88, rx: 4, fill: "#e8d9a8", stroke: "#a8842e", "stroke-width": 2 }));
    sons.forEach((s, k) => { const x = 160 + (k % 3) * 20, y = 138 + Math.floor(k / 3) * 20; const g = hit(sv("g", { class: "fnode tn-stone", tabindex: "0", role: "button", "aria-label": s, style: { transitionDelay: k * .12 + "s" } }), () => pickS(k)); g.append(sv("rect", { class: "rbg", x: x - 7, y: y - 7, width: 14, height: 14, rx: 3, fill: gems[k], stroke: "#a8842e", "stroke-width": 1.5 })); ps.append(g); stoneG.push(g); });
    ps.append(txt(180, 368, "names on his shoulders and on his heart", { "font-size": 12 }));
    $("#tnPriest").append(ps); tnGo(ps);
    function pickS(k) {
      stoneG.forEach(g => $(".rbg", g).setAttribute("stroke-width", 1.5));
      if (k < 0) { const half = k === -1 ? sons.slice(0, 6) : sons.slice(6); $(".rbg", stoneG[-1 - k]).setAttribute("stroke-width", 4); info("#tnPriestPanel", "Onyx stone on the shoulder", `Six names, in birth order`, "Exod 28:9–12", `${half.join(", ")}. “Aaron shall bear their names before the LORD on his two shoulders for remembrance.”`); }
      else { $(".rbg", stoneG[2 + k]).setAttribute("stroke-width", 3.5); info("#tnPriestPanel", `Breastpiece stone ${k + 1} of 12`, sons[k], "Exod 28:21, 29", "“So Aaron shall bear the names of the sons of Israel in the breastpiece of judgment on his heart, when he goes into the Holy Place.” When this one man walked in, the whole nation symbolically went with him."); }
    }
    pickS(3);
  }

  /* 9 · Eden folded into a tent */
  function initTnEden() {
    const E = TN().eden, box = $("#tnEden");
    box.append(el("div", { class: "tn-erow tn-ehead" }, el("b", { text: "Eden" }), el("span"), el("b", { text: "Tabernacle" })));
    E.forEach((r, i) => box.append(el("div", { class: "tn-erow", style: { "--d": i * .25 + "s" } },
      el("div", { class: "tn-ecard e" }, el("div", { class: "tn-tk" }, tnIcon(TN_ICONS[r.k])), el("p", { html: r.e }), el("span", { class: "ref", text: r.eref })),
      el("div", { class: "tn-econn", "aria-hidden": "true" }, sv("svg", { viewBox: "0 0 80 40" }, sv("path", { d: "M4 20 H70 M62 12 L72 20 L62 28", stroke: "var(--accent)", "stroke-width": 3, fill: "none", "stroke-linecap": "round" }), sv("circle", { class: "tn-edot", cx: 4, cy: 20, r: 4, fill: "var(--accent)" }))),
      el("div", { class: "tn-ecard t" }, el("p", { html: r.t }), el("span", { class: "ref", text: r.tref })))));
    tnGo(box, .15);

    const svg = sv("svg", { viewBox: "0 0 520 240", class: "tn-walk", role: "img", "aria-label": "Two scenes alternate: Adam and Eve driven east out of the garden past the cherubim; then a priest walking west into the tabernacle as far as the veil" });
    svg.append(txt(30, 20, "← west: toward God", { "font-size": 11, fill: "var(--muted)", "text-anchor": "start" }), txt(490, 20, "east: away →", { "font-size": 11, fill: "var(--muted)", "text-anchor": "end" }), sv("rect", { x: 0, y: 190, width: 520, height: 50, fill: "var(--line)", "fill-opacity": .45 }));
    const A = sv("g", { class: "tn-wa" }, sv("rect", { x: 0, y: 30, width: 230, height: 160, fill: "var(--eden)", "fill-opacity": .12 }),
      sv("path", { d: "M70 190 V120 M70 128 Q44 120 46 94 M70 128 Q96 120 94 94 M70 140 Q40 138 36 112 M70 140 Q100 138 104 112", stroke: "var(--eden)", "stroke-width": 6, fill: "none", "stroke-linecap": "round" }), sv("circle", { cx: 70, cy: 96, r: 30, fill: "var(--eden)", "fill-opacity": .35 }),
      sv("g", {}, sv("path", { d: "M230 120 L210 96 Q206 124 222 132 M230 120 L250 96 Q254 124 238 132 M222 132 L230 160 L238 132", stroke: "var(--accent)", "stroke-width": 3, fill: "none" }), sv("path", { class: "tn-sword", d: "M230 70 V40", stroke: "var(--flame)", "stroke-width": 5, "stroke-linecap": "round" })),
      sv("g", { class: "tn-wa-p" }, person(120, 190, 1, "#8a7a5c"), person(140, 190, .92, "#8a7a5c")), txt(260, 224, "Genesis 3:24 · driven out east, past the cherubim", { "font-size": 12.5 }));
    const B = sv("g", { class: "tn-wb" }, sv("rect", { x: 40, y: 120, width: 100, height: 70, fill: "#6e5a44" }), sv("rect", { x: 140, y: 120, width: 130, height: 70, fill: "#5d4a37" }),
      sv("rect", { x: 66, y: 160, width: 30, height: 16, fill: "#e3b75b" }), sv("circle", { cx: 81, cy: 160, r: 16, fill: "#e3b75b", "fill-opacity": .3, class: "pulse" }),
      sv("line", { x1: 140, y1: 120, x2: 140, y2: 190, stroke: "url(#tnVeilG)", "stroke-width": 6 }), sv("path", { d: "M140 140 l-9 -6 q1 10 6 11 M140 140 l9 -6 q-1 10 -6 11", stroke: "#e3b75b", "stroke-width": 2, fill: "none" }),
      sv("path", { d: "M200 186 V150 M186 150 Q186 166 200 166 Q214 166 214 150", stroke: "#e3b75b", "stroke-width": 3, fill: "none" }), ...[186, 200, 214].map(x => sv("path", { class: "flick", d: `M${x} 148 q-3 -6 0 -11 q3 5 0 11 Z`, fill: "#f0a43a" })),
      sv("circle", { cx: 330, cy: 176, r: 9, fill: "#86a3e6", stroke: "#b07a45", "stroke-width": 3 }), sv("rect", { x: 390, y: 160, width: 30, height: 30, fill: "#b07a45" }), sv("line", { x1: 480, y1: 130, x2: 480, y2: 190, stroke: "url(#tnVeilG)", "stroke-width": 6 }),
      sv("g", { class: "tn-wb-p" }, person(500, 190, 1, "var(--babel)")), txt(260, 224, "The tabernacle · walking west, as far as allowed", { "font-size": 12.5 }));
    svg.append(A, B);
    $("#tnWalk").append(svg); tnGo(svg);

    const ws = sv("svg", { viewBox: "0 0 640 180", role: "img", "aria-label": "Genesis 2:15 work and keep; Numbers 3:7–8 keep guard and minister: the same two Hebrew words" });
    ws.append(sv("rect", { x: 10, y: 10, width: 250, height: 160, rx: 12, fill: "var(--eden)", "fill-opacity": .1 }), sv("rect", { x: 380, y: 10, width: 250, height: 160, rx: 12, fill: "var(--babel)", "fill-opacity": .1 }),
      txt(135, 36, "Adam in the garden · Gen 2:15", { "font-size": 13 }), txt(505, 36, "Levites at the tent · Num 3:7–8", { "font-size": 13 }),
      txt(135, 86, "“to work it”", { "font-size": 13 }), txt(135, 104, "ʿāvad", { "font-size": 12, fill: "var(--eden)", "font-style": "italic" }),
      txt(135, 136, "“and keep it”", { "font-size": 13 }), txt(135, 154, "shāmar", { "font-size": 12, fill: "var(--accent)", "font-style": "italic" }),
      txt(505, 86, "“keep guard”", { "font-size": 13 }), txt(505, 104, "shāmar", { "font-size": 12, fill: "var(--accent)", "font-style": "italic" }),
      txt(505, 136, "“minister”", { "font-size": 13 }), txt(505, 154, "ʿāvad", { "font-size": 12, fill: "var(--eden)", "font-style": "italic" }),
      sv("path", { class: "draw", d: "M190 100 C 300 100 290 150 450 150", stroke: "var(--eden)", "stroke-width": 3, fill: "none", pathLength: 1, style: { "--len": 1 } }),
      sv("path", { class: "draw", d: "M190 150 C 330 150 300 100 450 100", stroke: "var(--accent)", "stroke-width": 3, fill: "none", pathLength: 1, style: { "--len": 1, transitionDelay: ".6s" } }));
    $("#tnWords2").append(ws); onSee(ws, () => $$(".draw", ws).forEach(p => p.classList.add("go")));
  }

  /* 10 · glory and atonement */
  function initTnGlory() {
    const box = $("#tnCreation");
    box.append(el("div", { class: "tn-pair tn-phead" }, el("b", { text: "Creation" }), el("span"), el("b", { text: "The tent" })),
      ...TN().newCreation.map(([a, ar, b, br], i) => el("div", { class: "tn-pair", style: { "--d": i * .2 + "s" } }, el("div", {}, el("p", { text: a }), el("span", { class: "ref", text: ar })), el("i", { text: "↔" }), el("div", {}, el("p", { text: b }), el("span", { class: "ref", text: br })))));
    tnGo(box);

    const S = [["Moses finishes the work", "Exod 40:33"], ["The cloud covers the tent", "Exod 40:34–35"], ["A voice from inside", "Lev 1:1"]];
    const svg = sv("svg", { viewBox: "0 0 520 320", class: "tn-cloudsvg", role: "img", "aria-label": "Moses finishes the tent; the cloud covers it and the glory fills it so he cannot enter; then God calls to him from inside" });
    svg.append(sv("rect", { x: 0, y: 260, width: 520, height: 60, fill: "var(--line)", "fill-opacity": .45 }),
      tnMark(sv("circle", { cx: 360, cy: 200, r: 150, fill: "url(#tnGlory)" }), 1),
      sv("rect", { x: 250, y: 180, width: 220, height: 80, fill: "#6e5a44" }), sv("path", { d: "M242 182 L258 160 H462 L478 182 Z", fill: "#5d4a37" }), sv("rect", { x: 250, y: 186, width: 14, height: 74, fill: "#2d4f9e" }),
      tnMark(sv("g", { class: "tn-cl" }, ...[[300, 150, 46, 22], [350, 136, 60, 28], [410, 148, 50, 24], [360, 162, 80, 20]].map(([cx, cy, rx, ry]) => sv("ellipse", { cx, cy, rx, ry, fill: "#f2efe6", stroke: "#cfc6b0", "stroke-width": 1.5 }))), 1),
      tnMark(sv("g", {}, ...[0, 1, 2].map(k => sv("path", { class: "tn-voice", d: `M${236 - k * 22} ${190 - k * 10} q-14 20 0 40`, stroke: "var(--accent)", "stroke-width": 3, fill: "none", style: { animationDelay: k * .3 + "s" } }))), 2));
    const me = sv("g", { class: "tn-cl-me" }, person(0, 0, 1.5, "var(--babel)"));
    svg.append(me);
    const lab = txt(260, 300, "", { "font-size": 13 }); svg.append(lab, tnMark(txt(260, 40, "“the glory of the LORD filled the tabernacle”", { "font-size": 13, fill: "var(--accent)" }), 1), tnMark(txt(120, 150, "“The LORD called Moses …", { "font-size": 12 }), 2), tnMark(txt(120, 166, "from the tent of meeting”", { "font-size": 12 }), 2));
    $("#tnCloud").append(svg);
    const chips = tnChips("#tnCloudSteps", S, (s, i) => `${i + 1} · ${s[0]}`, sel);
    function sel(i) { selectSet(chips, i); tnStep(svg, i); me.style.transform = i === 0 ? "translate(232px, 260px)" : "translate(110px, 260px)"; lab.textContent = `${S[i][0]} · ${S[i][1]}`; }
    sel(0); tnAuto(svg, chips, sel, 3200);

    // two fires
    const fire = (title, ref, quote, build) => { const s = sv("svg", { viewBox: "0 0 280 170", role: "img", "aria-label": title }); build(s); tnGo(s); return el("div", { class: "card tn-mini tn-fire" }, s, el("h3", { text: title }), el("span", { class: "ref", text: ref }), el("p", { html: quote })); };
    const beam = s => s.append(sv("path", { class: "tn-beam", d: "M30 20 Q120 10 150 90", stroke: "var(--flame)", "stroke-width": 8, fill: "none", "stroke-linecap": "round", pathLength: 1 }), sv("rect", { x: 6, y: 10, width: 40, height: 20, fill: "#6e5a44" }));
    $("#tnFires").append(
      fire("The fire that accepts", "Lev 9:24", "“And <mark>fire came out from before the LORD and consumed</mark> the burnt offering … and when all the people saw it, they shouted and fell on their faces.”", s => {
        beam(s); s.append(sv("rect", { x: 128, y: 100, width: 50, height: 40, fill: "#b07a45" }), ...[134, 148, 162].map((x, k) => sv("path", { class: "flick tn-burst", d: `M${x} 100 q-8 -14 0 -28 q8 14 0 28 Z`, fill: k % 2 ? "var(--flame)" : "#f0a43a" })),
          ...[205, 230, 255].map(x => sv("g", { transform: `rotate(-60 ${x} 150)` }, person(x, 150, .6, "#8a7a5c"))));
      }),
      fire("The fire that consumes", "Lev 10:1–2", "“And <mark>fire came out from before the LORD and consumed</mark> them, and they died before the LORD.” The wording is identical both times.", s => {
        beam(s); s.append(sv("g", { class: "tn-fade" }, person(140, 150, .9, "#8a7a5c"), person(170, 150, .9, "#8a7a5c")), ...[140, 170].map(x => sv("path", { d: `M${x + 10} 132 l14 -4 m-6 0 v10 h12 v-10`, stroke: "#c9a24a", "stroke-width": 2, fill: "none" })),
          ...[146, 166].map((x, k) => sv("path", { class: "flick tn-burst", d: `M${x} 120 q-8 -14 0 -28 q8 14 0 28 Z`, fill: k % 2 ? "var(--flame)" : "#f0a43a" })));
      }));

    // day of atonement flow
    const A = TN().atone, fl = $("#tnAtone");
    fl.append(el("div", { class: "tn-track", "aria-hidden": "true" }, el("i")), ...A.map((a, i) => el("div", { class: "tn-fstep", style: { "--d": i * .15 + "s" } }, el("b", { text: i + 1 }), el("h4", { text: a.t }), el("span", { class: "ref", text: a.ref }), el("p", { html: refify(a.d) }))));
    tnGo(fl, .2);

    const bs = sv("svg", { viewBox: "0 0 420 200", class: "tn-bells", role: "img", "aria-label": "The hem of the high priest's robe with golden bells and pomegranates; the bells ring as he moves" });
    bs.append(sv("path", { d: "M20 40 H400 V110 Q210 130 20 110 Z", fill: "#2d4f9e" }));
    for (let k = 0; k < 15; k++) { const x = 34 + k * 25.5; bs.append(sv("g", { class: k % 2 ? "tn-bell" : "tn-pom", style: { transformOrigin: `${x}px 116px`, animationDelay: (k % 4) * .15 + "s" } }, k % 2 ? sv("path", { d: `M${x - 8} 140 Q${x - 8} 118 ${x} 118 Q${x + 8} 118 ${x + 8} 140 Z M${x - 2} 140 h4 v4 h-4 Z`, fill: "#e3b75b" }) : sv("g", {}, sv("circle", { cx: x, cy: 130, r: 9, fill: "#b8312f" }), sv("path", { d: `M${x - 4} 121 l2 -5 l2 4 l2 -4 l2 5`, stroke: "#b8312f", "stroke-width": 2, fill: "none" })))); }
    bs.append(...[0, 1].map(k => sv("path", { class: "tn-voice", d: `M${380 + k * 14} ${130 - k * 6} q12 14 0 28`, stroke: "var(--accent)", "stroke-width": 2.5, fill: "none", style: { animationDelay: k * .3 + "s" } })),
      txt(210, 178, "“its sound shall be heard … so that he does not die” · Exod 28:35", { "font-size": 12 }));
    $("#tnBells").append(bs); tnGo(bs);

    const ps = sv("svg", { viewBox: "0 0 520 180", role: "img", "aria-label": "Out of Egypt, through the sea, to Sinai, to the tent: brought out that I might dwell among them" });
    const route = "M70 100 C 150 60 190 140 250 100 S 360 60 440 100";
    ps.append(sv("path", { class: "draw", d: route, stroke: "var(--accent)", "stroke-width": 4, fill: "none", pathLength: 1, style: { "--len": 1 } }),
      reduceMotion ? sv("g") : sv("circle", { r: 7, fill: "var(--accent)" }, sv("animateMotion", { dur: "4s", repeatCount: "indefinite", path: route })),
      sv("path", { d: "M50 120 L70 86 L90 120 Z", fill: "#c9a86a" }), txt(70, 140, "Egypt", { "font-size": 12.5 }), txt(70, 156, "“brought them out”", { "font-size": 10.5, fill: "var(--muted)" }),
      sv("path", { d: "M160 104 q8 -8 16 0 t16 0 t16 0", stroke: "var(--babel)", "stroke-width": 3, fill: "none" }), txt(185, 132, "the sea", { "font-size": 11, fill: "var(--muted)" }),
      sv("path", { d: "M296 98 L316 66 L336 98 Z", fill: "#6b5b4b" }), txt(316, 118, "Sinai", { "font-size": 11, fill: "var(--muted)" }),
      tnTent(444, 112, 1.2, true), txt(444, 140, "“that I might dwell", { "font-size": 12.5, fill: "var(--accent)" }), txt(444, 156, "among them”", { "font-size": 12.5, fill: "var(--accent)" }), txt(260, 26, "Exodus 29:46: the point of the Exodus", { "font-size": 12.5 }));
    $("#tnPurpose").append(ps); onSee(ps, () => $$(".draw", ps).forEach(p => p.classList.add("go")));
  }

  /* 11 · history */
  function initTnHistory() {
    const svg = sv("svg", { viewBox: "0 0 420 260", class: "tn-cm", role: "img", "aria-label": "The cloud rests on the tent and the camp stays; the cloud lifts and the camp packs up and follows" });
    svg.append(sv("rect", { x: 0, y: 210, width: 420, height: 50, fill: "var(--line)", "fill-opacity": .45 }), sv("g", { class: "tn-cm-cloud" }, sv("path", { d: "M184 70 Q172 100 190 118 Q176 136 200 150 L222 150 Q240 132 222 118 Q238 96 220 70 Z", fill: "#e9e4d6", stroke: "#cfc6b0", "stroke-width": 1.5 })),
      tnTent(210, 210, 1.4), sv("g", { class: "tn-cm-camp" }, ...[50, 90, 130, 290, 330, 370].map(x => sv("path", { d: `M${x - 14} 210 L${x} 186 L${x + 14} 210 Z`, fill: "#b9a27a" }))),
      sv("g", { class: "tn-cm-march" }, sv("path", { d: "M150 236 H270 M258 228 L272 236 L258 244", stroke: "var(--accent)", "stroke-width": 3, fill: "none" }), txt(210, 254, "they set out", { "font-size": 11.5, fill: "var(--accent)" })));
    const cnt = txt(210, 34, "whether it stayed two days …", { "font-size": 13 }); svg.append(cnt, txt(210, 52, "Num 9:21–22", { "font-size": 10.5, fill: "var(--muted)" }));
    $("#tnCloudMove").append(svg); tnGo(svg);
    if (!reduceMotion) { const words = ["whether it stayed two days …", "… or a month …", "… or longer …", "sometimes only one night"]; let k = 0; setInterval(() => { k = (k + 1) % words.length; cnt.textContent = words[k]; }, 2500); }
    tnGo($("#tnPack"), .2);

    // two lanes
    const Ln = TN().lanes, xs = Ln.map((_, i) => 54 + i * 79);
    const ls = sv("svg", { viewBox: "0 0 660 280", role: "img", "aria-label": "The ark and the tent together from Sinai to Shiloh, separated after the ark is captured, reunited in Solomon's temple" });
    const lane = (y, c, delay) => sv("path", { class: "draw", d: `M${xs[0]} 120 L${xs[2]} 120 C ${xs[2] + 40} 120 ${xs[3] - 40} ${y} ${xs[3]} ${y} L${xs[6]} ${y} C ${xs[6] + 40} ${y} ${xs[7] - 40} 120 ${xs[7]} 120`, stroke: c, "stroke-width": 5, fill: "none", pathLength: 1, "stroke-linecap": "round", style: { "--len": 1, transitionDelay: delay } });
    ls.append(lane(64, "#8c6a3c", "0s"), lane(176, "var(--accent)", ".4s"), txt(xs[4] + 40, 50, "the tent: Shiloh → Nob → Gibeon", { "font-size": 12, fill: "#8c6a3c" }), txt(xs[4] + 40, 202, "the ark", { "font-size": 12, fill: "var(--accent)" }),
      txt(xs[1], 106, "together", { "font-size": 11.5, fill: "var(--muted)" }), txt(xs[3], 202, "Ichabod: “no glory”", { "font-size": 11, fill: "var(--flame)" }));
    const marks = Ln.map((l, i) => {
      const g = hit(sv("g", { class: "fnode", tabindex: "0", role: "button", "aria-label": l.t }), () => pickL(i));
      const ys = l.tent === "with" ? [120] : [64, 176];
      ys.forEach(y => g.append(sv("circle", { class: "rbg", cx: xs[i], cy: y, r: 9, fill: "var(--surface)", stroke: y === 64 ? "#8c6a3c" : "var(--accent)", "stroke-width": 3 })));
      g.append(...tlines(xs[i], 234, wrapWords(l.t, 12), { "font-size": 11 }, 13), txt(xs[i], 234 + wrapWords(l.t, 12).length * 13 + 2, l.ref.split(";")[0], { "font-size": 9.5, "font-weight": 600, fill: "var(--muted)" }));
      ls.append(g); return g;
    });
    $("#tnLanes").append(ls); onSee(ls, () => $$(".draw", ls).forEach(p => p.classList.add("go")));
    function pickL(i) { marks.forEach((g, j) => $$(".rbg", g).forEach(c => c.setAttribute("fill", j === i ? "var(--glow)" : "var(--surface)"))); const l = Ln[i]; info("#tnLanePanel", `Where was the presence? · ${i + 1} of ${Ln.length}`, l.t, l.ref, l.d); }
    pickL(3);

    // walking about
    const W = TN().walk, ws = sv("svg", { viewBox: "0 0 640 180", role: "img", "aria-label": "The same Hebrew form, walking about, in Genesis 3:8, Leviticus 26:12, Deuteronomy 23:14 and 2 Samuel 7:6" });
    const pos = [[110, 46], [110, 134], [530, 46], [530, 134]];
    W.forEach(([r, p], i) => { const [x, y] = pos[i]; ws.append(sv("path", { class: "draw", d: `M320 90 L${x + (x < 320 ? 100 : -100)} ${y}`, stroke: "var(--accent)", "stroke-width": 2, fill: "none", pathLength: 1, style: { "--len": 1, transitionDelay: i * .2 + "s" } }),
      sv("rect", { x: x - 100, y: y - 34, width: 200, height: 68, rx: 10, fill: "var(--surface)", stroke: i === 3 ? "var(--flame)" : "var(--accent)", "stroke-width": 2 }), txt(x, y - 14, r, { "font-size": 13 }), ...tlines(x, y + 4, wrapWords(p, 30), { "font-size": 10.5, "font-weight": 600, fill: "var(--muted)" }, 13)); });
    ws.append(sv("ellipse", { cx: 320, cy: 90, rx: 92, ry: 44, fill: "var(--surface)" }), sv("ellipse", { cx: 320, cy: 90, rx: 92, ry: 44, fill: "var(--glow)", stroke: "var(--accent)", "stroke-width": 2.5 }), txt(320, 80, "מִתְהַלֵּךְ", { "font-size": 18 }), txt(320, 99, "walking about", { "font-size": 12 }), txt(320, 114, "(hithpael of hālak)", { "font-size": 10, "font-weight": 600, fill: "var(--muted)" }));
    $("#tnWalkWord").append(ws); onSee(ws, () => $$(".draw", ws).forEach(p => p.classList.add("go")));

    // tabernacle → temple scale
    const ss = sv("svg", { viewBox: "0 0 420 300", class: "tn-scale", role: "img", "aria-label": "The tabernacle plan, 30 by 10 cubits, doubles into Solomon's temple, 60 by 20 cubits; the most holy place stays a perfect cube" });
    ss.append(sv("g", { class: "tn-sc-temple" }, sv("rect", { x: 90, y: 110, width: 240, height: 80, fill: "#d6cdbd", stroke: "#8a7f72", "stroke-width": 3 }), sv("line", { x1: 170, y1: 110, x2: 170, y2: 190, stroke: "#8a7f72", "stroke-width": 3 }),
      ...[200, 240, 280].map(x => sv("path", { d: `M${x} 186 V160 M${x} 166 q-8 -4 -10 -12 M${x} 166 q8 -4 10 -12 M${x} 172 q-10 -2 -12 -8 M${x} 172 q10 -2 12 -8`, stroke: "var(--eden)", "stroke-width": 2, fill: "none" })),
      ...[220, 260].map(x => sv("path", { d: `M${x} 126 l-7 -5 q1 8 5 9 M${x} 126 l7 -5 q-1 8 -5 9`, stroke: "#a8842e", "stroke-width": 1.6, fill: "none" }))),
      sv("g", { class: "tn-sc-tab" }, sv("rect", { x: 90, y: 130, width: 120, height: 40, fill: "#6e5a44", "fill-opacity": .9 }), sv("line", { x1: 130, y1: 130, x2: 130, y2: 170, stroke: "#b8312f", "stroke-width": 2 }), sv("rect", { x: 100, y: 145, width: 16, height: 10, fill: "#e3b75b" })),
      sv("g", { class: "tn-sc-l1" }, txt(210, 40, "Tabernacle: 30 × 10 cubits", { "font-size": 13 }), txt(210, 58, "most holy place 10 × 10 × 10", { "font-size": 11.5, fill: "var(--muted)" })),
      sv("g", { class: "tn-sc-l2" }, txt(210, 40, "Solomon’s temple: 60 × 20 cubits", { "font-size": 13 }), txt(210, 58, "most holy place 20 × 20 × 20 · 1 Kgs 6:2, 20", { "font-size": 11.5, fill: "var(--muted)" })),
      txt(210, 230, "carved with cherubim, palm trees and open flowers", { "font-size": 11.5, class: "tn-sc-l2" }), txt(210, 280, "Tap to compare", { "font-size": 11, fill: "var(--muted)" }));
    const box = $("#tnScale"); box.append(ss); box.style.cursor = "pointer";
    box.addEventListener("click", () => ss.classList.toggle("big"));
    onSee(ss, () => setTimeout(() => ss.classList.add("big"), reduceMotion ? 0 : 900));
  }

  /* 12 · the dwelling place fulfilled */
  function initTnFulfilled() {
    const T = TN().thread, xs = T.map((_, i) => 60 + i * 108);
    const svg = sv("svg", { viewBox: "0 0 660 190", role: "img", "aria-label": "The tent thread: Exodus 25:8, John 1:14, Matthew 27:51, Revelation 21:3, Revelation 21:16 and Revelation 22:4" });
    svg.append(sv("path", { class: "draw", d: `M${xs[0]} 70 L${xs[xs.length - 1]} 70`, stroke: "var(--accent)", "stroke-width": 4, fill: "none", pathLength: 1, style: { "--len": 1 } }));
    const mk = sv("circle", { class: "tn-mk", cx: xs[0], cy: 70, r: 26, fill: "var(--accent)", "fill-opacity": .25 }); svg.append(mk);
    const glyph = ["M-10 6 L0 -10 L10 6 Z M-3 6 V0 H3 V6", "M0 -12 A4 4 0 1 0 0.1 -12 M-8 10 Q-8 -2 0 -2 Q8 -2 8 10 M-14 -14 L-10 -10 M14 -14 L10 -10 M0 -18 V-15", "M-10 -12 V12 M10 -12 V12 M-2 -12 L2 -2 L-2 4 L2 12", "M-12 6 L0 -10 L12 6 Z M-16 -14 L-12 -10 M16 -14 L12 -10", "M-8 -4 L0 -10 L8 -4 V8 L0 14 L-8 8 Z M-8 -4 L0 2 L8 -4 M0 2 V14", "M0 -10 A10 10 0 1 0 0.1 -10 M-4 -2 h1 M4 -2 h1 M-4 4 Q0 7 4 4"];
    const nodes = T.map((t, i) => {
      const g = hit(sv("g", { class: "fnode", tabindex: "0", role: "button", "aria-label": `${t.t} (${t.ref})` }), () => { play.stop = true; pick(i); });
      g.append(sv("circle", { class: "rbg", cx: xs[i], cy: 70, r: 20, fill: "var(--surface)", stroke: "var(--accent)", "stroke-width": 3 }), sv("path", { d: glyph[i], transform: `translate(${xs[i]} 70)`, stroke: "var(--ink)", "stroke-width": 2, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }),
        ...tlines(xs[i], 116, wrapWords(t.t.replace(/[“”]/g, ""), 16), { "font-size": 11 }, 13), txt(xs[i], 30, t.ref, { "font-size": 11, "font-weight": 700, fill: "var(--accent)" }));
      svg.append(g); return g;
    });
    $("#tnThread").append(svg); onSee(svg, () => $$(".draw", svg).forEach(p => p.classList.add("go")));

    const cs = sv("svg", { viewBox: "0 0 360 300", class: "tn-cube", role: "img", "aria-label": "The cube-shaped most holy place, its veil torn, then the whole city as a cube where God dwells with his people" });
    const cube = (cx, cy, s, op) => sv("g", {}, sv("path", { d: `M${cx} ${cy - s} L${cx + s * .87} ${cy - s / 2} L${cx} ${cy} L${cx - s * .87} ${cy - s / 2} Z`, fill: "#e3b75b", "fill-opacity": op }),
      sv("path", { d: `M${cx - s * .87} ${cy - s / 2} L${cx} ${cy} V${cy + s} L${cx - s * .87} ${cy + s / 2} Z`, fill: "#c9a24a", "fill-opacity": op }), sv("path", { d: `M${cx + s * .87} ${cy - s / 2} L${cx} ${cy} V${cy + s} L${cx + s * .87} ${cy + s / 2} Z`, fill: "#a8842e", "fill-opacity": op }));
    cs.append(tnMark(sv("g", {}, cube(180, 150, 46, 1), txt(180, 250, "the room behind the veil", { "font-size": 12.5 }), txt(180, 266, "a cube, about 15 ft each way", { "font-size": 11, fill: "var(--muted)" })), 0, 3),
      tnMark(sv("g", {}, sv("circle", { cx: 300, cy: 70, r: 30, fill: "url(#tnGlory)" }), person(300, 100, 1.1, "var(--babel)"), txt(300, 126, "the Word", { "font-size": 11 })), 1, 2),
      tnMark(sv("g", { class: "tn-veils" }, sv("rect", { class: "tn-vl", x: 110, y: 70, width: 70, height: 160, fill: "url(#tnVeilG)" }), sv("rect", { class: "tn-vr", x: 180, y: 70, width: 70, height: 160, fill: "url(#tnVeilG)" })), 0, 3),
      tnMark(txt(180, 50, "torn from top to bottom", { "font-size": 12, fill: "var(--accent)" }), 2, 3),
      tnMark(sv("g", {}, sv("circle", { cx: 180, cy: 150, r: 140, fill: "url(#tnGlory)", class: "tn-face" }), cube(180, 140, 100, .55), ...Array.from({ length: 24 }, (_, k) => sv("circle", { cx: 120 + (k * 47) % 120, cy: 130 + (k * 29) % 90, r: 3, fill: "var(--ink)", "fill-opacity": .55 })),
        txt(180, 270, "the city: length, width and height equal", { "font-size": 12.5 }), txt(180, 286, "12,000 stadia, about 1,400 miles each way · not to scale", { "font-size": 10.5, fill: "var(--muted)" })), 3));
    $("#tnCube").append(cs);
    const play = { stop: false };
    function pick(i) { nodes.forEach((g, j) => $(".rbg", g).setAttribute("fill", j === i ? "var(--glow)" : "var(--surface)")); mk.setAttribute("cx", xs[i]); tnStep(cs, i); cs.classList.toggle("torn", i >= 2); cs.classList.toggle("face", i === 5); const t = T[i]; info("#tnThreadPanel", `The tent thread · ${i + 1} of ${T.length}`, t.t, t.ref, t.d); }
    pick(0);
    $("#tnThreadPlay").addEventListener("click", async () => { play.stop = false; for (let i = 0; i < T.length; i++) { if (play.stop) return; pick(i); await sleep(2600); } });
  }

  /* 13 · closing the distance */
  function initTnClosing() {
    const G = TN().gap, svg = sv("svg", { viewBox: "0 0 620 300", class: "tn-gap", role: "img", "aria-label": "Illustrative: barriers between people and God's presence rise from none in Eden to seven at the tabernacle, then fall to none in the New Jerusalem" });
    const xs = G.map((_, i) => 70 + i * 82), base = 230, h = n => n * 26;
    svg.append(sv("line", { x1: 30, y1: base, x2: 600, y2: base, stroke: "var(--line)", "stroke-width": 2 }));
    const line = `M${xs.map((x, i) => `${x} ${base - h(G[i].n) - 4}`).join(" L")}`;
    const bars = G.map((g, i) => {
      const gr = hit(sv("g", { class: "fnode", tabindex: "0", role: "button", "aria-label": `${g.t}: ${g.n} barriers` }), () => pick(i));
      gr.append(sv("rect", { class: "tn-gbar rbg", x: xs[i] - 24, y: base - h(g.n), width: 48, height: Math.max(h(g.n), 2), rx: 4, fill: g.n === 0 ? "var(--eden)" : g.n >= 5 ? "var(--flame)" : "var(--accent)", "fill-opacity": .8, style: { transitionDelay: i * .15 + "s" } }),
        txt(xs[i], base - h(g.n) - 12, g.n === 0 ? "none" : g.n, { "font-size": 13 }), ...tlines(xs[i], base + 20, wrapWords(g.t, 11), { "font-size": 11.5 }, 13));
      svg.append(gr); return gr;
    });
    svg.append(sv("path", { class: "draw", d: line, stroke: "var(--ink)", "stroke-opacity": .5, "stroke-width": 2, "stroke-dasharray": "4 5", fill: "none", pathLength: 1, style: { "--len": 1, transitionDelay: "1.2s" } }), txt(30, 22, "barriers between people and the presence", { "font-size": 12, fill: "var(--muted)", "text-anchor": "start" }));
    $("#tnGap").append(svg); onSee(svg, () => { svg.classList.add("go"); $$(".draw", svg).forEach(p => p.classList.add("go")); });
    function pick(i) { bars.forEach((b, j) => $(".rbg", b).setAttribute("stroke", j === i ? "var(--ink)" : "none")); const g = G[i]; info("#tnGapPanel", `Illustrative · ${g.n === 0 ? "no barriers" : g.n + (g.n === 1 ? " barrier" : " barriers")}`, g.t, g.ref, g.d); }
    pick(6);
  }

  function initTnStudy() {
    objectionList("#tnObjections", "#tnObjFilter", TN().objections);
    $("#tnVerdict").textContent = TN().verdict;
    studyGuide("#tnQuestions", "#tnMemory", TN().study, TN().memory);
  }
