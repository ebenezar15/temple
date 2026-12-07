/* Part VIII·d addition: out of darkness into light — the covenant upgrade to priesthood */

/* 1 · The veil scene, step by step */
DATA.sc.scene = [
  { k: "dark", t: "Outside, in the dark", ref: "Eph 2:12; Num 18:7", d: "The common worshipper never saw inside. “The outsider who comes near shall be put to death” (Num 18:7). Ephesians describes us the same way: “without Christ … strangers from the covenants of promise, having no hope and without God in the world” (Eph 2:12).", cap: "far off" },
  { k: "torn", t: "The veil is torn from top to bottom", ref: "Mark 15:38; Heb 10:19–20", d: "When Jesus died, “the veil of the temple was torn in two from top to bottom” (Mark 15:38). Torn from the top: God opened it, not man. Hebrews calls it “a new and living way which He consecrated for us, through the veil, that is, His flesh” (Heb 10:20).", cap: "the way opened" },
  { k: "light", t: "The lampstand: you are enlightened", ref: "Exod 27:20–21; Eph 1:18; 5:8", d: "The holy place had no window; its only light was the seven-branched lampstand. Now “the eyes of your understanding being enlightened” (Eph 1:18). “You were once darkness, but now you are light in the Lord” (Eph 5:8). Not magical power: knowing God.", cap: "illumination" },
  { k: "bread", t: "The table: you belong", ref: "Lev 24:5–9; John 6:35; Eph 2:19", d: "Twelve loaves set “before the LORD”, eaten only by priests in a holy place (Lev 24:9). Eating is covenant participation. Christ, the bread of life, now feeds every believer: “no longer strangers … but members of the household of God” (Eph 2:19).", cap: "communion" },
  { k: "incense", t: "The incense: you are near and heard", ref: "Exod 30:1–8; Ps 141:2; Eph 2:18; Heb 4:16", d: "The golden altar stood right before the second veil, its smoke rising morning and evening. King Uzziah was struck with leprosy for daring to burn incense (2 Chr 26:16–21). Now “through Him we both have access by one Spirit to the Father” (Eph 2:18). “Let us therefore come boldly” (Heb 4:16): priestly language.", cap: "access" },
  { k: "priest", t: "Raised, seated, robed as a priest", ref: "Eph 2:6; 1 Pet 2:9; Rev 1:6", d: "“Raised us up together, and made us sit together in the heavenly places in Christ Jesus” (Eph 2:6). The common man has been moved by covenant from outside to inside, from darkness to light: “a royal priesthood … that you may proclaim the praises of Him who called you out of darkness into His marvelous light” (1 Pet 2:9).", cap: "a royal priesthood" }
];

/* 2 · Herod’s temple: degrees of access (the Mishnah, Kelim 1:6–9, lists ten degrees of holiness) */
DATA.sc.courts = [
  { t: "Court of the Gentiles", d: "Open to everyone, including Gentiles. Here the money-changers traded (Mark 11:15–17), in the only space where the nations could pray." },
  { t: "The dividing wall (soreg)", d: "A low stone barrier with warning notices in Greek and Latin. One found in 1871 reads that any foreigner who passes it “will have himself to blame for his death which follows.” Paul was nearly killed when he was accused of bringing a Gentile past it (Acts 21:28–31)." },
  { t: "Court of the Women", d: "Every Israelite, man or woman, could enter. The treasury chests stood here (Mark 12:41–44)." },
  { t: "Court of Israel", d: "Israelite men could stand here to watch the sacrifices offered." },
  { t: "Court of the Priests", d: "Only priests on duty: the great altar and the laver." },
  { t: "The Holy Place", d: "Only priests chosen for the day’s service, to trim the lamps, set the bread and burn the incense (Luke 1:8–10)." },
  { t: "The Holy of Holies", d: "Only the high priest, once a year, “not without blood” (Heb 9:7)." }
];
DATA.sc.people = [
  { t: "A Gentile", reach: 0, d: "Stopped at the dividing wall: “aliens from the commonwealth of Israel” (Eph 2:12)." },
  { t: "An Israelite woman", reach: 2, d: "Through the wall, but no further than the Court of the Women." },
  { t: "An Israelite man", reach: 3, d: "Into the Court of Israel, watching from outside the priests’ court." },
  { t: "A priest", reach: 5, d: "Into the Holy Place on his day of service: the light, the bread, the incense." },
  { t: "The high priest", reach: 6, d: "Beyond the second veil once a year with blood (Lev 16)." },
  { t: "Anyone in Christ", reach: 5, christ: true, d: "“He Himself is our peace, who has made both one, and has broken down the middle wall of separation” (Eph 2:14). Jew and Gentile, man and woman (Gal 3:28), all brought in as priests, with a forerunner who has entered the presence itself (Heb 6:19–20)." }
];

/* 3 · Ephesians 2: before and after */
DATA.sc.upgrade = [
  ["Dead in trespasses", "Made alive together with Christ", "Eph 2:1, 5"],
  ["Walking by the prince of the power of the air", "Raised and seated with him in the heavenly places", "Eph 2:2, 6"],
  ["Without Christ, without hope, without God", "Brought near by the blood of Christ", "Eph 2:12–13"],
  ["Divided by a wall", "One new man; the wall broken down", "Eph 2:14–15"],
  ["Strangers and foreigners", "Fellow citizens, members of God’s household", "Eph 2:19"],
  ["Outside the house", "Built together into a dwelling place of God", "Eph 2:21–22"],
  ["Darkness", "Light in the Lord", "Eph 5:8; 1 Pet 2:9"]
];

/* 4 · Priesthood lost and restored across the Bible */
DATA.sc.priests = [
  { ref: "Gen 2:15", t: "Adam serves in the garden", d: "“To tend and keep it”: the same pair of verbs used for priests serving in the tabernacle (Num 3:7–8). Eden was the first sanctuary.", lvl: 3 },
  { ref: "Exod 19:6", t: "A whole nation offered priesthood", d: "“You shall be to Me a kingdom of priests and a holy nation.” The offer was to all Israel.", lvl: 3 },
  { ref: "Exod 20:18–21", t: "The people stand far off", d: "Afraid of the voice and fire, “the people stood afar off, but Moses drew near the thick darkness where God was.”", lvl: 1 },
  { ref: "Num 3:10; 18:7", t: "Priesthood narrowed to Aaron’s sons", d: "“The outsider who comes near shall be put to death.” Access is now restricted to one family.", lvl: 1 },
  { ref: "2 Chr 26:16–21", t: "Uzziah struck for burning incense", d: "Even a king could not take the priests’ place at the altar of incense.", lvl: 0 },
  { ref: "Isa 61:6", t: "A promise of priesthood for all", d: "“You shall be named the priests of the LORD.” The prophets look forward to the original offer restored.", lvl: 2 },
  { ref: "Mark 15:38", t: "The veil torn", d: "God opens the way from the top down.", lvl: 4 },
  { ref: "1 Pet 2:5, 9", t: "A royal priesthood", d: "Peter quotes Exodus 19:6 and applies it to every believer.", lvl: 5 },
  { ref: "Rev 1:6; 5:10", t: "Kings and priests to God", d: "“And we shall reign on the earth.”", lvl: 5 },
  { ref: "Rev 22:3–4", t: "They shall see His face", d: "In the city the whole new creation is the holy of holies (a perfect cube, Rev 21:16; compare 1 Kgs 6:20), and “His servants shall serve Him. They shall see His face.”", lvl: 6 }
];

/* 5 · Sankey: from the furniture to Ephesians */
DATA.sc.flow = {
  left: [["menorah", "Lampstand", "var(--accent)"], ["bread", "Table of bread", "var(--eden)"], ["incense", "Altar of incense", "var(--babel)"]],
  mid: [["light", "Illumination", "menorah"], ["know", "Knowing God", "menorah"], ["fellow", "Fellowship", "bread"], ["belong", "Belonging", "bread"], ["access", "Access", "incense"], ["accept", "Acceptance", "incense"]],
  right: [
    ["Eph 1:17–18", "“The eyes of your understanding being enlightened”", "light"],
    ["Eph 5:8", "“Now you are light in the Lord”", "light"],
    ["Eph 3:18–19", "“To know the love of Christ which passes knowledge”", "know"],
    ["Eph 3:6", "“Fellow heirs, of the same body, and partakers”", "fellow"],
    ["Eph 2:19", "“Members of the household of God”", "belong"],
    ["Eph 2:18", "“Access by one Spirit to the Father”", "access"],
    ["Eph 3:12", "“Boldness and access with confidence”", "access"],
    ["Eph 1:6", "“Accepted in the Beloved”", "accept"]
  ]
};

/* 6 · Sorting flowchart */
DATA.sc.sort = [
  { t: "Being enlightened to know God", near: true, all: true, bin: "menorah", n: "Eph 1:17–18: every believer, not a few." },
  { t: "Power to dominate other people", near: false, all: false, bin: null, n: "Jesus: “It shall not be so among you” (Mark 10:42–44). Authority in the kingdom is for serving." },
  { t: "Belonging in God’s household", near: true, all: true, bin: "bread", n: "Eph 2:19: no longer strangers." },
  { t: "Secret knowledge for a spiritual elite", near: false, all: false, bin: null, n: "Paul prays that all the saints may comprehend (Eph 3:18). The mystery is now revealed (3:5, 9)." },
  { t: "Boldness to approach the Father", near: true, all: true, bin: "incense", n: "Eph 3:12; Heb 4:16." },
  { t: "Being more spiritual than other Christians", near: false, all: false, bin: null, n: "The blessings are “in Christ”, given to all who are in him (Eph 1:3). There is no upper class in the holy place." },
  { t: "Adoption as sons", near: true, all: true, bin: "bread", n: "Eph 1:5: sons eat at the Father’s table." },
  { t: "Gifts of the Spirit, such as healing or prophecy", near: true, all: false, bin: "gift", n: "Real and good (1 Cor 12:7–11), but distributed “to each one individually as He wills” for the good of the body. Ephesians 1:3 is about what every believer already has in Christ." },
  { t: "Forgiveness and acceptance", near: true, all: true, bin: "incense", n: "Eph 1:6–7: accepted in the Beloved, redeemed through his blood." },
  { t: "The Spirit’s seal", near: true, all: true, bin: "menorah", n: "Eph 1:13–14: the guarantee of the inheritance. The seven lamps are linked with the Spirit in Zech 4:2–6 and Rev 4:5." }
];

/* 7 · Why the sanctuary pictures heaven */
DATA.sc.why = [
  ["Exod 25:9, 40", "A pattern from heaven", "Moses built the tabernacle “according to the pattern which was shown you on the mountain”."],
  ["Heb 8:5", "Copy and shadow", "The priests “serve the copy and shadow of the heavenly things”."],
  ["Josephus, Antiquities 3.180–181", "How Jews read it", "Josephus explained the tabernacle as an image of the universe, with the innermost room standing for heaven, God’s own place, closed to men."],
  ["Heb 9:24", "Christ entered the real one", "“Christ has not entered the holy places made with hands … but into heaven itself, now to appear in the presence of God for us.”"],
  ["Eph 2:6", "We are seated with him there", "“Made us sit together in the heavenly places in Christ Jesus.” Where the high priest is, his people are."],
  ["Eph 1:3", "So the blessings are sanctuary blessings", "“Every spiritual blessing in the heavenly places”: the privileges of the people who live inside God’s house."]
];

/* 8 · The five uses of "in the heavenly places" in Ephesians */
DATA.sc.five = [
  { ref: "Eph 1:3", who: "Our blessings", c: "var(--accent)", d: "“Blessed us with every spiritual blessing in the heavenly places in Christ.” What the sanctuary held is now ours." },
  { ref: "Eph 1:20", who: "Christ seated", c: "var(--accent)", d: "God “seated Him at His right hand in the heavenly places, far above all principality and power”. The high priest has sat down: the work is finished (Heb 10:12)." },
  { ref: "Eph 2:6", who: "We seated with him", c: "var(--accent)", d: "“Raised us up together, and made us sit together in the heavenly places in Christ Jesus.” Our standing is his standing." },
  { ref: "Eph 3:10", who: "Rulers being taught", c: "var(--babel)", d: "“That now the manifold wisdom of God might be made known by the church to the principalities and powers in the heavenly places.” The church is God’s exhibit to the powers." },
  { ref: "Eph 6:12", who: "Hostile powers resisted", c: "var(--flame)", d: "“We wrestle … against spiritual hosts of wickedness in the heavenly places.” The same realm holds opposing powers, which is why believers stand there in God’s armour." }
];

DATA.wf.objections.push(
  { k: "serious", q: "“Ephesians 6:12 puts evil powers in the heavenly places. So it can’t mean the sanctuary.”", refs: "Eph 3:10; 6:12; Heb 8:5; 9:24",
    not: "This is a fair point: Paul’s phrase is wider than one room.",
    a: "“The heavenly places” is the realm of God’s presence and rule, where powers are also present, taught (3:10) and resisted (6:12). The sanctuary is the picture Scripture itself gives of that realm (Heb 8:5; 9:24), and Paul uses it in Ephesians 2:19–22. The sanctuary explains our position and privileges there; 6:12 explains why we stand there armed." }
);
DATA.wf.study.push({ t: "Out of darkness into light", q: ["Read Ephesians 2:11–22 and list every “before” and “after”. Which change means most to you?", "Uzziah was struck for burning incense (2 Chr 26). What does it mean that you may now come boldly (Heb 4:16)?"] });
DATA.wf.memory.push(["1 Peter 2:9", "“But you are a chosen generation, a royal priesthood, a holy nation, His own special people, that you may proclaim the praises of Him who called you out of darkness into His marvelous light.”"]);
DATA.quiz.push({ q: "What did the stone barrier (soreg) in Herod’s temple warn Gentiles about?", a: ["Paying the temple tax", "Death if they went further in", "Washing before entering", "Bringing animals"], c: 1, x: "A warning stone found in 1871 says a foreigner who passes the barrier will be to blame for his own death. Paul says Christ “has broken down the middle wall of separation” (Eph 2:14)." });
DATA.sc.glossary.push({ w: "soreg", t: "The dividing wall", d: "The barrier in Herod’s temple beyond which Gentiles could not go; compare Ephesians 2:14." });
