/* ================ Part XIV: one rule for every promise ================ */
DATA.pm = {};

/* 1 · The double standard */
DATA.pm.items = [
  { id: "health", side: "b", t: "Health and healing", ref: "Exod 15:26; Ps 103:3; Isa 53:4; Matt 8:17", pop: "s", d: "Often read as “spiritual healing from sin” only. But Matthew applies Isaiah 53:4 to Jesus healing bodies: “He took our illnesses and bore our diseases” (Matt 8:16–17)." },
  { id: "life", side: "b", t: "Long and full life", ref: "Deut 30:20; Ps 91:16; John 10:10", pop: "s", d: "Often read as “eternal life later”. Scripture promises both: life with God now in the body and resurrection life to come." },
  { id: "provision", side: "b", t: "Prosperity and provision", ref: "Deut 8:18; Ps 23:1; Phil 4:19; 2 Cor 9:8", pop: "s", d: "Often read as “riches in heaven” only. Paul promises God will supply every need and make you abound “in every good work”." },
  { id: "peace", side: "b", t: "Peace and safety", ref: "Lev 26:6; Ps 4:8; Isa 32:18", pop: "s", d: "Often read as “inner peace” only. Šālôm in Scripture is wholeness: body, home, land and relationships." },
  { id: "people", side: "i", t: "Israel, the people", ref: "Gen 12:2; Rom 9:6–8; Gal 3:29", pop: "p", d: "Often read as ethnic descent only. Paul: “not all who are descended from Israel belong to Israel … the children of the promise are counted as offspring.”" },
  { id: "land", side: "i", t: "The land", ref: "Gen 17:8; Rom 4:13; Matt 5:5", pop: "p", d: "Often read as a strip of Middle Eastern territory only. Paul says the promise to Abraham was that he would be “heir of the world”." },
  { id: "temple", side: "i", t: "The temple", ref: "Ezek 40–48; John 2:21; Eph 2:21; Rev 21:22", pop: "p", d: "Often read as a future stone building with sacrifices. Jesus called his body the temple; the church is “a holy temple in the Lord”; the new Jerusalem has no temple, “for its temple is the Lord God the Almighty and the Lamb”." },
  { id: "city", side: "i", t: "Jerusalem", ref: "Ps 122; Gal 4:25–26; Heb 12:22; Rev 21:2", pop: "p", d: "Often read as the present city only. Paul contrasts “the present Jerusalem” with “the Jerusalem above … she is our mother”." }
];
DATA.pm.modes = [
  ["pop", "The two-track reading", "Blessings are made spiritual; Israel is kept physical. Two different rules applied to the same Old Testament."],
  ["one", "One rule: fulfilled in Christ", "Every promise finds its Yes in Christ (2 Cor 1:20): fulfilled spiritually in him and embodied in a renewed people, body and world."]
];

/* 2 · All the promises find their Yes in him */
DATA.pm.yes = [
  { t: "The seed", old: ["“To your offspring”", "Gen 12:7; 22:18"], neu: ["“Who is Christ” · “you are Abraham’s offspring”", "Gal 3:16, 29"] },
  { t: "The land", old: ["“All the land … for ever”", "Gen 13:15; 17:8"], neu: ["“Heir of the world” · the meek inherit the earth", "Rom 4:13; Matt 5:5"] },
  { t: "The temple", old: ["“My house … in Jerusalem”", "1 Kgs 9:3; Ezek 40–48"], neu: ["His body · the church · God and the Lamb", "John 2:21; Eph 2:21; Rev 21:22"] },
  { t: "The king", old: ["David’s throne forever", "2 Sam 7:12–16"], neu: ["Raised to sit on David’s throne", "Acts 2:30–36; Luke 1:32"] },
  { t: "Israel", old: ["“A kingdom of priests and a holy nation”", "Exod 19:5–6"], neu: ["“A royal priesthood, a holy nation”", "1 Pet 2:9–10; Gal 6:16"] },
  { t: "Jerusalem", old: ["Zion, the city of God", "Ps 48; Isa 2:2–4"], neu: ["“You have come to Mount Zion … the heavenly Jerusalem”", "Heb 12:22; Gal 4:26"] },
  { t: "Healing", old: ["“I am the Lord, your healer”", "Exod 15:26; Isa 53:4–5"], neu: ["Bodies healed; mortal bodies given life", "Matt 8:16–17; Rom 8:11; Jas 5:14–15"] },
  { t: "Provision", old: ["Barns filled, rain in season", "Deut 28:8–12; Ps 23"], neu: ["“All these things will be added to you”", "Matt 6:33; Phil 4:19; 2 Cor 9:8–11"] },
  { t: "Rest", old: ["Rest in the land under Joshua", "Josh 21:44"], neu: ["“A Sabbath rest remains for the people of God”", "Heb 4:8–10"] },
  { t: "Blessing", old: ["“In you all the families of the earth shall be blessed”", "Gen 12:3"], neu: ["“The blessing of Abraham … to the Gentiles”", "Gal 3:8–14; Acts 3:25–26"] }
];

/* 3 · The thread */
DATA.pm.purposeKeys = [
  ["body", "Health and the body", "var(--eden)"],
  ["provision", "Provision and prosperity", "var(--accent)"],
  ["land", "Land and inheritance", "#b0703a"],
  ["people", "Who Israel is", "var(--babel)"],
  ["temple", "Temple, city and presence", "#7a5ea8"],
  ["christ", "Fulfilled in Christ", "var(--flame)"]
];
DATA.pm.thread = [
  { b: "Gen 1:28", t: "Be fruitful and have dominion", p: ["provision", "land"], d: "The first blessing is physical: fruitfulness, filling and ruling the earth." },
  { b: "Gen 12:1–3", t: "The call of Abraham", p: ["land", "people"], d: "A land, a great nation, a great name, and blessing for “all the families of the earth”." },
  { b: "Gen 15:5–6", t: "Count the stars", p: ["people", "christ"], d: "Abraham believed, and it was counted to him as righteousness: the family is born of faith (Rom 4:3)." },
  { b: "Gen 17:8", t: "An everlasting possession", p: ["land"], d: "The land of Canaan promised “for an everlasting possession” (ʿôlām)." },
  { b: "Exod 4:22", t: "Israel is my firstborn son", p: ["people"], d: "Israel’s identity is sonship; Jesus later embodies Israel as the true Son (Matt 2:15)." },
  { b: "Exod 15:26", t: "I am the Lord your healer", p: ["body"], d: "Yahweh Rophe: the promise is about bodies, “none of the diseases”." },
  { b: "Exod 19:5–6", t: "A kingdom of priests", p: ["people"], d: "Israel’s calling: a priestly nation for the world." },
  { b: "Lev 26:3–13", t: "Blessings of the covenant", p: ["provision", "body", "temple"], d: "Rain, harvest, safety, fruitfulness, and above all “I will walk among you”." },
  { b: "Deut 8:18", t: "Power to get wealth", p: ["provision"], d: "“He gives you power to get wealth, that he may confirm his covenant”: prosperity with a purpose." },
  { b: "Deut 28:1–14", t: "Blessed in city and field", p: ["provision", "body", "land"], d: "Fourteen verses of blessing, almost all of them tangible." },
  { b: "Josh 21:43–45", t: "Not one word failed", p: ["land"], d: "“The Lord gave to Israel all the land that he swore … Not one word of all the good promises … had failed.”" },
  { b: "2 Sam 7:12–16", t: "David’s throne forever", p: ["christ", "people"], d: "An everlasting house, kingdom and throne for David’s son." },
  { b: "Ps 2:8", t: "The ends of the earth your possession", p: ["land", "christ"], d: "The messianic King inherits not one land but “the nations … the ends of the earth”." },
  { b: "Ps 103:2–5", t: "Who heals all your diseases", p: ["body"], d: "Forgiveness and healing named side by side: “who forgives all your iniquity, who heals all your diseases”." },
  { b: "Isa 2:2–4", t: "All nations stream to Zion", p: ["temple", "people"], d: "The mountain of the Lord’s house draws the nations." },
  { b: "Isa 53:4–5", t: "He bore our sicknesses", p: ["body", "christ"], d: "“Surely he has borne our griefs (ḥŏlî, sicknesses) and carried our sorrows (pains).”" },
  { b: "Jer 31:31–34", t: "A new covenant", p: ["people", "christ"], d: "Promised “with the house of Israel”, applied in Hebrews to all who belong to Christ (Heb 8:8–13)." },
  { b: "Ezek 47:1–12", t: "The river from the temple", p: ["temple", "body"], d: "A river heals everything it touches; leaves for healing (Rev 22:2)." },
  { b: "Mal 3:10", t: "Open the windows of heaven", p: ["provision"], d: "A covenant promise of overflowing provision." },
  { b: "Matt 3:9", t: "Children for Abraham from stones", p: ["people"], d: "John the Baptist: descent alone does not make you Abraham’s child." },
  { b: "Matt 8:16–17", t: "He healed all who were sick", p: ["body", "christ"], d: "Matthew says Jesus healed bodies “to fulfil … ‘He took our illnesses and bore our diseases’”." },
  { b: "Matt 6:31–33", t: "All these things will be added", p: ["provision"], d: "Food, drink and clothing are added to those who seek the kingdom first." },
  { b: "John 2:19–21", t: "The temple of his body", p: ["temple", "christ"], d: "“He was speaking about the temple of his body.”" },
  { b: "John 10:10", t: "Life abundantly", p: ["body", "provision"], d: "“I came that they may have life and have it abundantly.”" },
  { b: "Acts 3:25–26", t: "The blessing of Abraham sent to you", p: ["christ", "people"], d: "Peter: God sent his servant “to bless you by turning every one of you from your wickedness”." },
  { b: "Acts 15:14–17", t: "David’s tent rebuilt", p: ["people", "temple"], d: "James reads Amos 9 as fulfilled as Gentiles enter the people of God." },
  { b: "Rom 2:28–29", t: "A Jew is one inwardly", p: ["people"], d: "“Circumcision is a matter of the heart, by the Spirit.”" },
  { b: "Rom 4:13", t: "Heir of the world", p: ["land", "christ"], d: "The promise to Abraham was that he would be “heir of the world”." },
  { b: "Rom 8:11", t: "Life to your mortal bodies", p: ["body"], d: "The Spirit who raised Jesus “will also give life to your mortal bodies”." },
  { b: "Rom 9:6–8", t: "Not all Israel is Israel", p: ["people"], d: "“The children of the promise are counted as offspring.”" },
  { b: "Rom 11:17–26", t: "One olive tree", p: ["people"], d: "Natural branches broken off, wild branches grafted in, natural branches able to be grafted back: one tree." },
  { b: "2 Cor 1:20", t: "All the promises: Yes in him", p: ["christ"], d: "“All the promises of God find their Yes in him.”" },
  { b: "2 Cor 9:8–11", t: "Enriched to be generous", p: ["provision"], d: "“You will be enriched in every way to be generous in every way.”" },
  { b: "Gal 3:16, 29", t: "The seed is Christ", p: ["people", "christ"], d: "“To your offspring, who is Christ … If you are Christ’s, then you are Abraham’s offspring, heirs according to promise.”" },
  { b: "Gal 6:16", t: "The Israel of God", p: ["people"], d: "Paul blesses those who walk by the new creation, “and upon the Israel of God”." },
  { b: "Eph 2:11–22", t: "One new man, one temple", p: ["people", "temple"], d: "Gentiles once “alienated from the commonwealth of Israel” are now fellow citizens and a holy temple." },
  { b: "Heb 11:10–16", t: "A better country", p: ["land", "temple"], d: "Abraham looked for “the city that has foundations” and a heavenly country, which comes down to earth (Rev 21:2)." },
  { b: "Jas 5:14–15", t: "The prayer of faith will save the sick", p: ["body"], d: "Elders anoint the sick, and “the Lord will raise him up”." },
  { b: "3 John 2", t: "That you may prosper and be in health", p: ["body", "provision"], d: "“I pray that all may go well with you and that you may be in good health, as it goes well with your soul.”" },
  { b: "Rev 21:1–3, 22", t: "No temple, for God is its temple", p: ["temple", "land", "christ"], d: "A new earth, a city from heaven, God dwelling with people: every promise fulfilled at once." }
];

/* 4 · How Abraham’s promise grows */
DATA.pm.grow = [
  { k: "land", t: "One land", ref: "Gen 15:18–21", r: 40, d: "From the river of Egypt to the Euphrates: the land of Canaan." },
  { k: "nations", t: "The nations", ref: "Ps 2:8; Ps 72:8", r: 85, d: "The Messiah’s inheritance is “the nations … the ends of the earth”." },
  { k: "world", t: "The world", ref: "Rom 4:13; Matt 5:5", r: 130, d: "Abraham is “heir of the world”; the meek “inherit the earth”." },
  { k: "new", t: "A new creation", ref: "Rev 21:1–3; 2 Pet 3:13", r: 175, d: "A new heaven and earth where righteousness dwells and God lives with his people." }
];
DATA.pm.seed = [
  { t: "Isaac", ref: "Gen 21:12", d: "“Through Isaac shall your offspring be named.” Not every child of Abraham counts." },
  { t: "Jacob / Israel", ref: "Gen 35:10–12; Rom 9:13", d: "The line narrows again: Jacob, not Esau." },
  { t: "The faithful remnant", ref: "Isa 10:20–22; Rom 11:5", d: "“A remnant chosen by grace.” Israel was always defined by promise and faith." },
  { t: "Christ, the one seed", ref: "Gal 3:16; Matt 2:15", d: "The promise narrows to one: “to your offspring, who is Christ.” He is Israel in person." },
  { t: "All who are in Christ", ref: "Gal 3:28–29; Eph 3:6", d: "Then it opens wide: Jew and Gentile, “heirs according to promise”, members of the same body." }
];

/* 5 · Deuteronomy 28 audited */
DATA.pm.deut = [
  ["3", "Blessed in the city and in the field", "material"],
  ["4", "Fruit of your womb", "body"],
  ["4", "Fruit of your ground and livestock", "material"],
  ["5", "Your basket and kneading bowl", "material"],
  ["6", "Coming in and going out", "material"],
  ["7", "Enemies flee seven ways", "material"],
  ["8", "Barns and all you undertake", "material"],
  ["9", "A holy people to himself", "spiritual"],
  ["10", "All peoples will see you are called by his name", "relational"],
  ["11", "Abundant prosperity", "material"],
  ["12", "Rain in its season", "material"],
  ["12", "Lend and not borrow", "material"],
  ["13", "The head and not the tail", "relational"]
];
DATA.pm.deutKeys = [["material", "Material and physical", "var(--accent)"], ["body", "The body", "var(--eden)"], ["relational", "Standing and reputation", "var(--babel)"], ["spiritual", "Holiness", "#7a5ea8"]];

/* 6 · Shadow to substance */
DATA.pm.shadow = [
  { t: "Land", s: "Canaan", sub: "The renewed earth", ref: "Heb 4:8; 11:16; Rom 4:13; Matt 5:5" },
  { t: "Temple", s: "Stone house", sub: "Christ and his people", ref: "John 2:21; 1 Cor 3:16; Eph 2:21; Rev 21:22" },
  { t: "Sacrifice", s: "Bulls and goats", sub: "Christ, once for all", ref: "Heb 10:1–18" },
  { t: "Priesthood", s: "Levites", sub: "A royal priesthood", ref: "1 Pet 2:9; Rev 1:6" },
  { t: "City", s: "Earthly Jerusalem", sub: "The Jerusalem above", ref: "Gal 4:25–26; Heb 12:22; Rev 21:2" },
  { t: "People", s: "Descent from Jacob", sub: "Jew and Gentile in Christ", ref: "Rom 9:6–8; Gal 3:29; Eph 2:14–16" },
  { t: "Healing", s: "Bronze serpent, Jordan", sub: "Healing in his name, bodies raised", ref: "John 3:14; Acts 3:16; Rom 8:11" },
  { t: "Abundance", s: "Barns and vineyards", sub: "Grace abounding to every good work", ref: "2 Cor 9:8; Phil 4:19" }
];

/* 7 · The consistency matrix */
DATA.pm.matrix = [
  { id: "two", t: "The two-track reading", x: .18, y: .84, c: "var(--muted)", d: "Blessings are spiritualised (“every spiritual blessing” means non-material), while Israel, land and temple stay ethnic and physical. Two rules for one Bible." },
  { id: "prosper", t: "The prosperity extreme", x: .9, y: .7, c: "var(--flame)", d: "Takes material blessing seriously but detaches it from the cross, suffering and generosity; often keeps Israel physical too. Blessing becomes consumption." },
  { id: "ghost", t: "Everything spiritualised", x: .14, y: .16, c: "#7a5ea8", d: "Both Israel and blessing become purely inward and heavenly. Bodies, land and creation drop out: the old error that matter does not matter." },
  { id: "one", t: "One rule: fulfilled in Christ, embodied in creation", x: .78, y: .2, c: "var(--eden)", d: "Every promise runs through Christ (2 Cor 1:20). Israel is Jew and Gentile in him; the land becomes the world; and blessing is both spiritual and physical: healed bodies, provision for generosity, a renewed earth." }
];

/* 8 · Texts examined */
DATA.pm.cats = [["all", "All texts"], ["bless", "Texts used to make blessing “spiritual only”"], ["israel", "Texts used to keep Israel “physical only”"]];
DATA.pm.texts = [
  { id: "eph13", cat: "bless", ref: "Ephesians 1:3", q: "“Blessed us in Christ with every spiritual blessing in the heavenly places.”",
    pop: "God’s blessings now are spiritual, meaning non-material: forget health and provision.",
    w: [["pneumatikos", "spiritual: of, from or by the Spirit"], ["en tois epouraniois", "in the heavenly places"]],
    orig: "Pneumatikos describes the source, not the substance. Paul calls the resurrection body a “spiritual body” (1 Cor 15:44): a real body animated by the Spirit. A spiritual blessing is one given by the Spirit, and the Spirit is “the guarantee of our inheritance” (1:14), which includes the redeemed body and the whole creation (Rom 8:21–23).",
    strong: "Ephesians 1 does focus on adoption, redemption and the Spirit; the point is that Spirit-given blessing does not exclude the material." },
  { id: "col32", cat: "bless", ref: "Colossians 3:1–2", q: "“Set your minds on things that are above, not on things that are on earth.”",
    pop: "Christians should not care about earthly well-being.",
    w: [["ta epi tēs gēs", "the things on the earth"]],
    orig: "Paul immediately defines the earthly things: “sexual immorality, impurity, passion, evil desire, and covetousness, which is idolatry” (3:5). He is contrasting two ways of life, not matter and spirit. The same letter says all things on earth were created through Christ and reconciled to him (1:16, 20).",
    strong: "The call to seek what is above is real; it reorders earthly life rather than abandoning it." },
  { id: "2co418", cat: "bless", ref: "2 Corinthians 4:16–18", q: "“We look not to the things that are seen but to the things that are unseen.”",
    pop: "Physical blessing is temporary and unimportant.",
    w: [["proskaira", "for a season, temporary"]],
    orig: "Paul’s “unseen” hope is the resurrection body: “he who raised the Lord Jesus will raise us also” (4:14) and “we have a building from God” (5:1). He endures present suffering by looking to a future that is more bodily, not less.",
    strong: "The passage teaches endurance in suffering: blessing is not always visible now." },
  { id: "mt619", cat: "bless", ref: "Matthew 6:19–33", q: "“Do not lay up for yourselves treasures on earth.”",
    pop: "Material prosperity is not God’s concern.",
    w: [["thēsaurizō", "to hoard, store up"]],
    orig: "Jesus warns against hoarding and anxiety, then promises: “your heavenly Father knows that you need them all. But seek first the kingdom … and all these things will be added to you” (6:32–33). Provision is promised; greed is forbidden.",
    strong: "Hoarding and anxiety are real dangers; the remedy is seeking the kingdom first." },
  { id: "ph411", cat: "bless", ref: "Philippians 4:11–19", q: "“I have learned in whatever situation I am to be content.”",
    pop: "Contentment means not expecting material blessing.",
    w: [["autarkēs", "self-sufficient, content"], ["perisseuō", "to abound"]],
    orig: "Paul knows “how to be brought low, and … how to abound” (4:12). Eight verses later he promises: “my God will supply every need of yours according to his riches in glory in Christ Jesus” (4:19), in response to the Philippians’ generosity.",
    strong: "Contentment in want is part of the Christian life; it is not a ban on abundance." },
  { id: "2co129", cat: "bless", ref: "2 Corinthians 12:7–10", q: "“My grace is sufficient for you, for my power is made perfect in weakness.”",
    pop: "God does not promise physical healing.",
    w: [["skolops tē sarki", "a thorn in the flesh"], ["astheneia", "weakness"]],
    orig: "The thorn was “a messenger of Satan to harass me”, and readers have never agreed whether it was an illness, persecution or opponents (compare Num 33:55, where “thorns in your sides” are enemies). The same Paul healed the sick (Acts 14:8–10; 28:8–9). Weakness and healing both appear in his life.",
    strong: "Honestly: Paul left Trophimus ill (2 Tim 4:20) and advised Timothy about his stomach (1 Tim 5:23). Healing is promised, but not on demand or on our schedule." },
  { id: "1ti69", cat: "bless", ref: "1 Timothy 6:6–10", q: "“The love of money is a root of all kinds of evils.”",
    pop: "Wealth itself is suspect.",
    w: [["philargyria", "love of money"]],
    orig: "Paul condemns the love of money and the desire to be rich, then instructs the rich: “do good, be rich in good works, generous and ready to share” (6:17–18). God “richly provides us with everything to enjoy” (6:17).",
    strong: "The warning is sharp and needed in every age; it targets desire, not provision." },
  { id: "gal314", cat: "bless", ref: "Galatians 3:14", q: "“So that in Christ Jesus the blessing of Abraham might come to the Gentiles, so that we might receive the promised Spirit through faith.”",
    pop: "The blessing of Abraham is only the Spirit, not anything material.",
    w: [["eulogia", "blessing"], ["epangelia", "promise"]],
    orig: "The Spirit is the first instalment of the whole inheritance (Eph 1:14; Rom 8:23). Abraham’s blessing in Genesis included land, descendants and abundance (Gen 13:2; 24:35), and Paul says the promise was that he would inherit the world (Rom 4:13). The Spirit is how the inheritance begins, not a replacement for it.",
    strong: "This is the strongest text for a Spirit-centred reading of the blessing, and it is right: the Spirit comes first." },
  { id: "gen123", cat: "israel", ref: "Genesis 12:3", q: "“I will bless those who bless you, and him who dishonours you I will curse, and in you all the families of the earth shall be blessed.”",
    pop: "Supporting the modern state of Israel brings blessing on a person or nation.",
    w: [["bārak", "to bless"], ["ʾattâ", "you (singular: Abraham)"]],
    orig: "The promise is to Abraham personally and to his seed, and its goal is the blessing of all families. Paul calls this verse the gospel preached beforehand: “In you shall all the nations be blessed … those who are of faith are blessed along with Abraham” (Gal 3:8–9). Peter says the blessing arrives in Jesus (Acts 3:25–26).",
    strong: "Loving and blessing Jewish people is good and biblical (Rom 11:28; 15:27); the verse’s fulfilment is the blessing of the nations in Christ." },
  { id: "gen178", cat: "israel", ref: "Genesis 17:8", q: "“I will give to you and to your offspring after you … all the land of Canaan, for an everlasting possession.”",
    pop: "The physical land belongs to ethnic Israel forever regardless of faith.",
    w: [["ʾăḥuzzat ʿôlām", "a possession for an age, lasting"]],
    orig: "ʿôlām is also used of the Aaronic priesthood (Exod 40:15) and the Passover (Exod 12:14), which the New Testament says are fulfilled in Christ. Possession of the land was conditional on covenant faithfulness (Lev 26:33; Deut 28:63). Joshua says the promise was fulfilled (Josh 21:43–45), and Hebrews says Joshua’s rest was not the final one (Heb 4:8). The promise grows into “heir of the world” (Rom 4:13).",
    strong: "The promise is called everlasting, and God keeps his word; the question is whether it is kept by enlargement in Christ or by a strip of land alone." },
  { id: "rom1126", cat: "israel", ref: "Romans 11:25–29", q: "“And in this way all Israel will be saved … the gifts and the calling of God are irrevocable.”",
    pop: "Ethnic Israel will be saved as a nation, on a separate track from the church.",
    w: [["pas Israēl", "all Israel"], ["houtōs", "in this way, thus"]],
    orig: "Paul says “in this way” (houtōs), not “then”: by the hardening of part of Israel and the grafting in of Gentiles, then the regrafting of natural branches into the same tree. Whatever “all Israel” means, it is salvation by the Deliverer from Zion who “will banish ungodliness from Jacob” (11:26), by faith in Christ, in one olive tree, not by a separate route.",
    strong: "Honestly: many careful readers take Romans 11 to promise a future turning of the Jewish people to Christ (11:12, 15, 24). That reading still means one tree and one Saviour, not two peoples with two destinies." },
  { id: "rom94", cat: "israel", ref: "Romans 9:4–8", q: "“They are Israelites, and to them belong the adoption, the glory, the covenants … and the promises.”",
    pop: "The promises belong to ethnic Israel, not the church.",
    w: [["Israēlitai", "Israelites"], ["tekna tēs epangelias", "children of the promise"]],
    orig: "Paul lists Israel’s privileges with grief, then immediately says: “it is not as though the word of God has failed. For not all who are descended from Israel belong to Israel … the children of the promise are counted as offspring” (9:6–8). The promises are Israel’s, and Israel is defined by promise.",
    strong: "Paul honours ethnic Israel’s privileges and longs for their salvation (9:1–3; 10:1)." },
  { id: "ps1226", cat: "israel", ref: "Psalm 122:6", q: "“Pray for the peace of Jerusalem!”",
    pop: "A command to support the political city today.",
    w: [["šaʾălû šĕlôm", "ask for the šālôm of"]],
    orig: "A pilgrim song for worshippers going up to the temple. Praying for any city’s peace is good (Jer 29:7). The New Testament points to the city that is now the centre of God’s people: “the Jerusalem above is free, and she is our mother” (Gal 4:26); “you have come to Mount Zion … the heavenly Jerusalem” (Heb 12:22).",
    strong: "Praying for the people of Jerusalem is always right; the psalm is about worship in God’s house." },
  { id: "ezk40", cat: "israel", ref: "Ezekiel 40–48", q: "A future temple with altars, priests and sin offerings.",
    pop: "A literal stone temple with animal sacrifices will be rebuilt.",
    w: [["ḥaṭṭāʾt", "sin offering"], ["Yahweh šāmmâ", "the Lord is there"]],
    orig: "Hebrews says that where forgiveness is complete “there is no longer any offering for sin” (Heb 10:18). John takes up Ezekiel’s vision: the river (Ezek 47 → Rev 22:1–2), the measured city (Ezek 40 → Rev 21:15), and then says “I saw no temple in the city, for its temple is the Lord God the Almighty and the Lamb” (Rev 21:22). Ezekiel’s ending, “The Lord is there” (48:35), is fulfilled in God dwelling with his people.",
    strong: "Ezekiel gives precise measurements, which some take as a sign of literal intent; Revelation shows how the New Testament reads them." },
  { id: "amos911", cat: "israel", ref: "Amos 9:11–12", q: "“In that day I will raise up the booth of David that is fallen.”",
    pop: "A promise to restore national Israel’s political kingdom in the future.",
    w: [["sukkat Dāwīd", "the booth/tent of David"]],
    orig: "At the Jerusalem council James quotes this very text to explain the Gentile mission: God is rebuilding David’s tent now, “that the remnant of mankind may seek the Lord, and all the Gentiles who are called by my name” (Acts 15:14–17).",
    strong: "Amos 9:13–15 also speaks of planting on the land; James’s use shows the fulfilment has begun in Christ’s people." },
  { id: "jer3131", cat: "israel", ref: "Jeremiah 31:31–34", q: "“I will make a new covenant with the house of Israel and the house of Judah.”",
    pop: "The new covenant is for ethnic Israel in the future, not for the church now.",
    w: [["bĕrît ḥădāšâ", "new covenant"]],
    orig: "Jesus inaugurated it at the Last Supper: “This cup … is the new covenant in my blood” (Luke 22:20). Hebrews quotes Jeremiah in full and applies it to believers now (Heb 8:8–13; 10:15–18). Paul calls himself a minister of the new covenant to Gentile Corinth (2 Cor 3:6).",
    strong: "The promise is addressed to Israel and Judah; the New Testament shows Israel being reconstituted around the Messiah, starting with Jewish disciples." },
  { id: "acts16", cat: "israel", ref: "Acts 1:6–8", q: "“Lord, will you at this time restore the kingdom to Israel?”",
    pop: "Jesus confirmed a future political restoration of national Israel.",
    w: [["apokathistēmi", "to restore"]],
    orig: "Jesus redirects the question: “you will receive power … and you will be my witnesses in Jerusalem and in all Judea and Samaria, and to the end of the earth” (1:8). The restoration begins at Pentecost, with Jews from every nation (2:5), and expands outward: Israel restored and widened to the world.",
    strong: "Jesus does not deny the question’s premise; the shape of Acts shows how he answers it." },
  { id: "matt2339", cat: "israel", ref: "Matthew 23:37–39", q: "“You will not see me again, until you say, ‘Blessed is he who comes in the name of the Lord.’”",
    pop: "A promise of a separate national restoration apart from the church.",
    w: [["heōs an", "until"]],
    orig: "Jesus weeps over Jerusalem and holds out hope for it, in the same breath as he announces judgment on the temple (24:1–2). Every Jewish person who welcomes Jesus as the one who comes in the Lord’s name joins the one people of the Messiah (Acts 2:41; 21:20).",
    strong: "“Until” does imply hope for Jerusalem; that hope is fulfilled in turning to Jesus, not apart from him." }
];

/* 9 · Comparison */
DATA.pm.compare = [
  ["Health", "Spiritual healing from sin", "Forgiveness and bodily healing together, with resurrection as the full cure (Ps 103:3; Matt 8:17; Rom 8:11)"],
  ["Prosperity", "Riches in heaven only", "Provision now, for generosity and covenant purpose, with the inheritance to come (Deut 8:18; 2 Cor 9:8–11)"],
  ["Israel", "Ethnic descent only", "Jew and Gentile in the Messiah, one olive tree (Rom 9:6–8; 11:17–24; Gal 3:29)"],
  ["The land", "A territory in the Middle East", "The whole world, then the new earth (Rom 4:13; Matt 5:5; Rev 21:1)"],
  ["The temple", "A rebuilt stone temple", "Christ’s body and his people, then God and the Lamb (John 2:21; Eph 2:21; Rev 21:22)"],
  ["Jerusalem", "The present political city", "The Jerusalem above, coming down (Gal 4:26; Heb 12:22; Rev 21:2)"],
  ["The rule of reading", "Blessings spiritual, Israel physical", "Every promise “Yes in Christ”, spiritual in source and embodied in creation (2 Cor 1:20)"]
];

/* 10 · History */
DATA.pm.history = [
  { era: "c. 155", t: "The true Israel", who: "Justin Martyr, Dialogue with Trypho 11", d: "Justin tells a Jewish teacher that those brought to God through Christ are “the true spiritual Israelite race”. Early Christians read Israel’s promises through Christ." },
  { era: "c. 230", t: "Spiritualising the promises", who: "Origen, On First Principles 2.11", d: "Origen mocks “disciples of the letter alone” who expect the promises to be fulfilled “in bodily pleasure and luxury”. Allegory begins to drain the material out of blessing." },
  { era: "4th–13th c.", t: "Poverty as holiness", who: "Desert monks to Francis of Assisi", d: "Renouncing possessions becomes the mark of a serious Christian. Material blessing is suspect; the spiritual life is the inward life." },
  { era: "1559", t: "Land as a picture of heaven", who: "Calvin, Institutes 2.11.1", d: "Calvin says the promise of the land was “a symbol of the divine benevolence, and a type of the heavenly inheritance”. A consistent reading of Israel, though the heavenly tends to eclipse the earthly." },
  { era: "1830s", t: "Two peoples, two destinies", who: "A new prophetic framework", d: "A new scheme teaches that God has two peoples: an earthly Israel with earthly promises and a heavenly church with spiritual blessings. Here the double standard becomes a system." },
  { era: "Early 1900s", t: "Spread by study notes", who: "Popular study-Bible notes and conferences", d: "Annotated Bibles carry the two-track reading into millions of homes: spiritual blessings for the church, physical land and temple for Israel." },
  { era: "1950s onward", t: "The opposite swing", who: "Prosperity teaching", d: "A reaction makes material blessing central, often detached from the cross, suffering and generosity: the right instinct that God cares about bodies, pushed into consumerism." },
  { era: "Today", t: "Recovering one story", who: "Many evangelical biblical scholars", d: "Biblical theology increasingly reads all the promises as fulfilled in Christ and renewed creation: neither disembodied nor merely ethnic." }
];
DATA.pm.right = [
  ["God keeps his promises", "Rom 11:29; Num 23:19", "The two-track reading rightly insists that God does not break his word to Israel."],
  ["Jewish people matter to God", "Rom 9:1–5; 10:1; 11:1", "It rightly honours Israel’s history and God’s love for the Jewish people."],
  ["Heaven is not money", "Matt 6:19–24; 1 Tim 6:10", "Its caution about wealth guards against greed and a self-serving gospel."]
];

/* 11 · Objections */
DATA.pm.objections = [
  { k: "serious", q: "“Isn’t this saying God has replaced or rejected the Jewish people?”", refs: "Rom 11:1–2, 17–24; Eph 2:14–16",
    not: "No. “Has God rejected his people? By no means!” (Rom 11:1).",
    a: "There is one olive tree. Its root and first branches are Jewish: the patriarchs, the prophets, Jesus, the apostles and the first church. Gentiles are grafted into Israel, not Israel into the church. Jewish people are welcomed by the same Messiah, and Paul longs for them to be (Rom 10:1)." },
  { k: "serious", q: "“So is health and wealth guaranteed to every believer?”", refs: "2 Tim 4:20; Phil 2:27; Heb 11:35–39; 2 Cor 9:8",
    not: "No one is promising on-demand riches or a life without suffering.",
    a: "Scripture promises healing, provision and abundance for generosity, and also says believers suffer, some are not healed in this life, and many faithful “did not receive what was promised” yet. The full answer to every sickness is the resurrection." },
  { k: "serious", q: "“Romans 11:26 says all Israel will be saved.”", refs: "Rom 11:12, 15, 25–27",
    not: "This is a real text and a real hope.",
    a: "Many readers expect a future turning of the Jewish people to Christ, and that fits Romans 11. But Paul says it happens “in this way”: through the Deliverer, in the one tree, by faith. A future for Jewish people in Christ is not a separate track apart from Christ." },
  { k: "serious", q: "“God promised the land as an everlasting possession.”", refs: "Gen 17:8; Rom 4:13; Heb 11:10–16",
    not: "God’s promises are not cancelled.",
    a: "They are enlarged. Abraham himself “was looking forward to the city that has foundations”. Paul says the promise was the world. The meek will inherit the earth, including the land of Israel, in the new creation." },
  { k: "straw", q: "“Ephesians 1:3 limits us to spiritual, non-material blessings.”", refs: "Eph 1:3, 14; 1 Cor 15:44",
    not: "This misreads “spiritual” as “immaterial”.",
    a: "Pneumatikos means given by the Spirit. A “spiritual body” is a real, raised body. Spiritual blessings are the Spirit’s blessings, beginning inwardly and ending with a renewed creation." },
  { k: "straw", q: "“If you don’t support Israel politically, you are cursed (Gen 12:3).”", refs: "Gen 12:3; Gal 3:8–9, 16",
    not: "This turns a promise to Abraham into a foreign policy.",
    a: "The promise is to Abraham and his seed, which is Christ. Nations are blessed by blessing Christ and his people. Loving Jewish people and praying for peace for everyone in that land are good and right; the verse is about the gospel." },
  { k: "serious", q: "“Jesus said ‘blessed are the poor’. Isn’t poverty more spiritual?”", refs: "Luke 4:18; 6:20; 2 Cor 8:9; Jas 2:5",
    not: "God does stand with the poor.",
    a: "Jesus brought “good news to the poor”: relief, not a blessing on poverty itself. Christ “became poor, so that you by his poverty might become rich”. Blessing flows so the church can lift the poor (Acts 4:34)." }
];
DATA.pm.study = [
  { t: "One rule", q: ["List three promises you were taught to read “spiritually” and three you were taught to read “literally”. What rule decided which was which?", "Read 2 Corinthians 1:20. How does Christ change the way you read Genesis 12, Deuteronomy 28 and Ezekiel 40?"] },
  { t: "Israel and the nations", q: ["Read Romans 11:17–24. Draw the olive tree. Where are you? Where are Jewish believers?", "How can Christians love the Jewish people without dividing God’s family into two?"] },
  { t: "Blessing with a purpose", q: ["Deuteronomy 8:18 and 2 Corinthians 9:8–11 give the purpose of prosperity. What is it?", "How do healing in Christ and suffering in Christ fit together in your experience?"] }
];
DATA.pm.memory = [
  ["2 Corinthians 1:20", "“For all the promises of God find their Yes in him.”"],
  ["Galatians 3:29", "“And if you are Christ’s, then you are Abraham’s offspring, heirs according to promise.”"],
  ["Romans 4:13", "“The promise to Abraham and his offspring that he would be heir of the world did not come through the law but through the righteousness of faith.”"],
  ["3 John 2", "“Beloved, I pray that all may go well with you and that you may be in good health, as it goes well with your soul.”"]
];
DATA.quiz.push(
  { q: "According to Romans 4:13, Abraham was promised he would be heir of…", a: ["Canaan only", "The world", "Heaven only", "Egypt"], c: 1, x: "“The promise to Abraham and his offspring that he would be heir of the world.”" },
  { q: "In Galatians 3:16 Paul says the “offspring” of Abraham is…", a: ["The nation of Israel", "Christ", "The Gentiles", "Isaac only"], c: 1, x: "“It does not say, ‘And to offsprings,’ referring to many, but referring to one, ‘And to your offspring,’ who is Christ.”" },
  { q: "The Greek word translated “spiritual” in Ephesians 1:3 means…", a: ["Immaterial", "Imaginary", "Of or from the Spirit", "Only in heaven"], c: 2, x: "Pneumatikos: given by the Spirit. Paul calls the raised body a “spiritual body” (1 Cor 15:44)." }
);
DATA.web.nodes.push({ id: "promise", n: "One rule for every promise", g: 4, d: "All the promises find their Yes in Christ: Israel, land and temple enlarged in him, blessings spiritual in source and embodied in creation (2 Cor 1:20)." });
DATA.web.edges.push(
  ["promise", "abraham", "Heir of the world (Rom 4:13)"],
  ["promise", "jesus", "All the promises are Yes in him (2 Cor 1:20)"],
  ["promise", "temple", "The temple of his body (John 2:21)"],
  ["promise", "newjer", "The Jerusalem above comes down (Rev 21:2)"],
  ["promise", "nations", "In you all the families of the earth blessed (Gen 12:3; Gal 3:8)"]
);
DATA.pm.glossary = [
  { w: "pneumatikos", t: "Spiritual", d: "Of or from the Spirit, not “immaterial”: a raised body is a spiritual body (1 Cor 15:44)." },
  { w: "šālôm", t: "Peace, wholeness", d: "Welfare of body, home, land and relationships (Ps 122:6; Jer 29:7)." },
  { w: "rāp̄āʾ", t: "To heal", d: "Yahweh Rophe, “the Lord your healer” (Exod 15:26)." },
  { w: "ʿôlām", t: "Lasting, age-long", d: "Used of the land, the Aaronic priesthood and the Passover (Gen 17:8; Exod 40:15; 12:14)." },
  { w: "sperma", t: "Seed, offspring", d: "Singular in Galatians 3:16: the one seed is Christ." },
  { w: "klēronomos", t: "Heir", d: "Abraham, heir of the world; believers, heirs according to promise (Rom 4:13; Gal 3:29)." },
  { w: "naḥălâ", t: "Inheritance", d: "Israel’s allotted land, widened to the nations in Psalm 2:8." }
];
if (DATA.sn && DATA.sn.hub) DATA.sn.hub.push({ n: "XIV", t: "One Rule for Every Promise", f: "promise.html", c: "accent", d: "Every promise is Yes in Christ: Israel, land and temple enlarged, blessing spiritual in source and embodied in creation (2 Cor 1:20)." });
DATA.pm.olive = [
  { k: "root", t: "The root: the patriarchs and the promise", ref: "Rom 11:16–18", d: "The tree is holy because its root is holy: Abraham, Isaac, Jacob and the promise God made to them. “You do not support the root, but the root supports you.”" },
  { k: "natural", t: "Natural branches: Israel", ref: "Rom 11:16; 9:4–5", d: "Israel grows from that root: theirs are the covenants, the law, the worship and the Messiah according to the flesh." },
  { k: "broken", t: "Some branches broken off", ref: "Rom 11:17, 20", d: "“They were broken off because of their unbelief.” Not all, and not forever: Paul himself and thousands of Jewish believers remain on the tree." },
  { k: "grafted", t: "Wild branches grafted in", ref: "Rom 11:17–20; Eph 2:12–13", d: "Gentiles, “a wild olive shoot”, are grafted in among the branches to share the root’s nourishing sap, by faith. Not a new tree: Israel’s tree." },
  { k: "regraft", t: "Natural branches grafted back", ref: "Rom 11:23–24", d: "“God has the power to graft them in again … how much more will these, the natural branches, be grafted back into their own olive tree.” One tree, one root, one faith." }
];
