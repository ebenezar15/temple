/* Part I·c: The Tabernacle, God's dwelling among his people */
DATA.tn = {};

/* Four things about the building that are stranger than they look */
DATA.tn.teasers = [
  { q: "The lamp inside is a golden tree.", a: "The lampstand was hammered from one piece of gold, with a trunk, six branches, almond-blossom cups, buds and flowers: an almond tree in full bloom, with fire on its branch tips.", ref: "Exod 25:31–36", icon: "M0 14 V-8 M0 -8 q-10 0 -10 -10 M0 -8 q10 0 10 -10 M0 0 q-14 0 -14 -12 M0 0 q14 0 14 -12 M-6 14 H6" },
  { q: "The curtains have winged guardians woven into them.", a: "Cherubim are worked into the inner curtains and the veil. The last time cherubim appeared, they were posted east of Eden to guard the way to the tree of life.", ref: "Exod 26:1, 31; Gen 3:24", icon: "M0 -2 L-14 -12 Q-12 2 -4 4 M0 -2 L14 -12 Q12 2 4 4 M-4 4 L0 14 L4 4" },
  { q: "Two priests die on their first day of work.", a: "On the day the priesthood began, Aaron’s sons Nadab and Abihu offered “unauthorized fire”, and fire came out from before the LORD and consumed them.", ref: "Lev 10:1–2", icon: "M0 14 Q-10 6 -6 -4 Q-4 2 0 0 Q-4 -8 2 -14 Q4 -6 8 -4 Q12 6 0 14 Z" },
  { q: "Before a single board was cut, God called the plan off.", a: "After the golden calf God said, “I will not go up among you, lest I consume you on the way.” Moses’ intercession brought the tent back.", ref: "Exod 33:3, 14–17", icon: "M-12 -12 L12 12 M12 -12 L-12 12" }
];

/* Illustrative: how near God's dwelling is to people, through the story */
DATA.tn.near = [
  { t: "Eden", v: 95, ref: "Gen 3:8", d: "“They heard the sound of the LORD God walking in the garden in the cool of the day.” The way it is written suggests this was normal: God, his angels and humans living in one place." },
  { t: "Driven out east", v: 12, ref: "Gen 3:23–24", d: "God drove out the man and placed cherubim with a flaming, turning sword at the east of the garden to guard the way to the tree of life." },
  { t: "Abraham", v: 55, ref: "Gen 18:1–2", d: "God visits: he speaks to Abraham and eats at his tent. But the encounter ends and he leaves." },
  { t: "Jacob’s dream", v: 50, ref: "Gen 28:12–17", d: "God appears in a dream at Bethel. Jacob calls it “the house of God … the gate of heaven”, then travels on." },
  { t: "The burning bush", v: 58, ref: "Exod 3:2–6", d: "God speaks from a bush that burns and is not consumed. “Do not come near; take your sandals off your feet.”" },
  { t: "Sinai: “far off”", v: 18, ref: "Exod 20:18–21", d: "The people “stood far off, while Moses drew near to the thick darkness where God was”. They asked for a middleman." },
  { t: "“Dwell in their midst”", v: 80, ref: "Exod 25:8", d: "For the first time since Eden, God says he will move in: “Let them make me a sanctuary, that I may dwell in their midst.”", promise: true }
];

/* The four things from the garden to keep in mind */
DATA.tn.four = [
  { k: "east", t: "The east side", d: "Exiles move east; the way back in faces east." },
  { k: "cherub", t: "The cherubim", d: "Guardians at the gate of the garden." },
  { k: "tree", t: "The tree", d: "The tree of life in the middle of the garden." },
  { k: "job", t: "Adam’s job", d: "To work and keep the garden (Gen 2:15)." }
];

/* Materials (Exod 25:3–7) */
DATA.tn.materials = [
  ["Gold", "#d4a73a"], ["Silver", "#b9bec7"], ["Bronze", "#b07a45"], ["Blue yarn", "#2d4f9e"], ["Purple yarn", "#6b3a8f"], ["Scarlet yarn", "#b8312f"],
  ["Fine linen", "#efe8d6"], ["Goat hair", "#5a4a3c"], ["Ram skins, dyed red", "#8c3a2c"], ["Acacia wood", "#a0703e"], ["Olive oil", "#9aa642"], ["Spices", "#c98b4a"], ["Onyx stones", "#2a2a33"]
];

/* Word tree: tent, dwelling */
DATA.tn.words = [
  { id: "tab", lang: "Latin", w: "tabernaculum", g: "a tent or hut", x: 90, y: 60, d: "“Tabernacle” comes from the Latin <i>tabernaculum</i>, a tent or hut. It shares a root with the word <i>tavern</i>." },
  { id: "tav", lang: "English", w: "tavern", g: "a hut where you stop", x: 90, y: 170, d: "<i>Tavern</i> comes from the same Latin family (<i>taberna</i>, a hut or booth): a place where travellers stop and stay." },
  { id: "shakan", lang: "Hebrew", w: "שָׁכַן shakan", g: "to dwell, settle, camp", x: 300, y: 60, d: "The verb <i>shakan</i> means to dwell, settle down or camp. God’s words on the mountain use it: “that I may dwell (<i>shakan</i>) in their midst” (Exod 25:8)." },
  { id: "mishkan", lang: "Hebrew", w: "מִשְׁכָּן mishkan", g: "the dwelling", x: 300, y: 170, d: "<i>Mishkan</i>, the Hebrew name of the tabernacle, is built from <i>shakan</i>. The tabernacle is literally “the dwelling”: the place where someone lives." },
  { id: "shekinah", lang: "Later Hebrew", w: "Shekinah", g: "the dwelling presence", x: 300, y: 280, d: "Later Jewish writers coined <i>Shekinah</i> from the same root for God’s dwelling presence. The word itself does not appear in the Bible, but the idea does." },
  { id: "skene", lang: "Greek", w: "σκηνή skēnē", g: "tent", x: 520, y: 60, d: "The Greek Old Testament used <i>skēnē</i> (tent) for the tabernacle. The Greek equivalent of “dwell” returns at the end of the story." },
  { id: "john", lang: "John 1:14", w: "ἐσκήνωσεν eskēnōsen", g: "he pitched his tent", x: 520, y: 170, d: "“The Word became flesh and dwelt (<i>eskēnōsen</i>, pitched his tent) among us, and we have seen his glory” (John 1:14)." },
  { id: "rev", lang: "Revelation 21:3", w: "ἡ σκηνὴ τοῦ θεοῦ", g: "the tent of God is with man", x: 520, y: 280, d: "“Behold, the dwelling place (<i>skēnē</i>) of God is with man. He will dwell (<i>skēnōsei</i>) with them” (Rev 21:3)." }
];
DATA.tn.wordLinks = [["tab", "tav"], ["shakan", "mishkan"], ["mishkan", "shekinah"], ["mishkan", "skene"], ["skene", "john"], ["john", "rev"]];

/* Three plans: an ancient temple, Pharaoh's war camp, the tabernacle */
DATA.tn.plans = [
  { k: "temple", t: "An ancient god’s house", ref: "e.g. the house of Marduk, Babylon", d: "In most ancient languages the word for temple simply meant house. They shared a layout: a courtyard, an outer room, then a small dark room at the back holding the god’s statue. Priests woke the statue each morning, washed it and set meals before it." },
  { k: "camp", t: "Pharaoh’s war camp at Kadesh", ref: "Ramesses II, carved on temple walls", d: "The closest known match: the war camp of Ramesses II at the Battle of Kadesh against the Hittites. A rectangle about twice as long as it is wide, with the king’s tent in the middle; that tent has a long front room and a smaller throne room at the back. Some scholars add that the king’s name in the throne room is protected by a pair of winged falcons." },
  { k: "tab", t: "The tabernacle", ref: "Exod 26–27", d: "Courtyard, outer room, inner room: any Israelite would have recognised the genre at once. This is God’s house. The surprise was that it was a tent, and that the inner room held no statue, only a throne with wings over an empty space." }
];

/* The calf: the people's request vs what God was about to give */
DATA.tn.calf = [
  { t: "The gold", ref: "Exod 12:35–36", d: "On the night they left, they asked their Egyptian neighbours for silver and gold jewellery, and received it. “Thus they plundered the Egyptians.” The gold in their ears was a gift from God on the way out, and it was also the gold his house would require." },
  { t: "“Make us gods”", ref: "Exod 32:1–4", d: "Forty days proved too long. “Make us gods who shall go before us. As for this Moses … we do not know what has become of him.” Aaron told them to bring their gold earrings, melted it down and made a golden calf." },
  { t: "“Out came this calf”", ref: "Exod 32:24", d: "When Moses demanded an explanation, Aaron said, “They gave it to me, and I threw it into the fire, and out came this calf”, as if he were as surprised as anyone." },
  { t: "Ground to powder", ref: "Exod 32:19–20", d: "Moses smashed the tablets and the calf was ground to powder. The people had asked for a God they could see, who would go before them. That is nearly what the tabernacle was about to give them: they built their own version before Moses could come down." },
  { t: "The same gold, freely given", ref: "Exod 35:21–22", d: "Later the same people who gave earrings for a calf brought earrings, signet rings and armlets for God’s house." }
];

/* Where is the tent? Exodus 25 → 33 */
DATA.tn.campSteps = [
  { t: "The plan: God at the centre", ref: "Exod 25:8", pos: "centre", d: "“Let them make me a sanctuary, that I may dwell in their midst.” The fire on the mountain wanted to come down and live in a tent inside the camp." },
  { t: "The deal is off", ref: "Exod 33:1–4", pos: "none", d: "“Go up to a land flowing with milk and honey; but I will not go up among you, lest I consume you on the way, for you are a stiff-necked people.” They would still get the land, an angel escort and victory in battle, but not God himself. Exodus calls this a disastrous word, and the people wept." },
  { t: "A tent far outside the camp", ref: "Exod 33:7–11", pos: "outside", d: "Moses pitched an ordinary tent, the “tent of meeting”, far outside the camp. The plan had been for God to live at the centre; now the only place to meet him was far away on the edge." },
  { t: "Moses refuses the land without God", ref: "Exod 33:12–16", pos: "outside", d: "God said, “My presence will go with you, and I will give you rest.” Moses answered, “If your presence will not go with me, do not bring us up from here.” He would rather stay in the desert with God than have the land without him." },
  { t: "“This very thing I will do”", ref: "Exod 33:17", pos: "centre", d: "The tent was back on. But God had named the problem plainly: “lest I consume you”. If he was going to live among these people, something about his house had to keep them alive." }
];

/* Totals (Exod 38:24–29). Tonnes are approximate (shekel ≈ 11.4 g; talent = 3,000 shekels). */
DATA.tn.totals = [
  { t: "Gold", amt: "29 talents, 730 shekels", tonnes: 1.0, us: "roughly 1 ton", note: "Freely given", ref: "Exod 38:24", c: "#d4a73a" },
  { t: "Silver", amt: "100 talents, 1,775 shekels", tonnes: 3.44, us: "almost 4 tons", note: "Half a shekel from every man counted in the census, the same for rich and poor", ref: "Exod 38:25–26; 30:15", c: "#aeb4bf" },
  { t: "Bronze", amt: "70 talents, 2,400 shekels", tonnes: 2.42, us: "about 2.7 tons", note: "Added for comparison: the altar, the basin, the courtyard bases and pegs", ref: "Exod 38:29–31", c: "#b07a45" }
];

/* Bezalel's skills (Exod 31:3–5) */
DATA.tn.skills = ["Artistic designs", "Gold", "Silver", "Bronze", "Cutting stones", "Carving wood"];

/* The camp, from outside in: seven layers */
DATA.tn.layers = [
  { t: "The ring of tribes", who: "All Israel", ref: "Num 2", d: "The book of Numbers places the 12 tribes in a square, three on each side, with the tabernacle in the middle: Judah, Issachar and Zebulun on the east; Reuben, Simeon and Gad on the south; Ephraim, Manasseh and Benjamin on the west; Dan, Asher and Naphtali on the north." },
  { t: "The ring of Levites", who: "Levites", ref: "Num 1:50–53; 3:23–38", d: "Between the tribes and the tent camped a ring of Levites whose whole job was the tent, “so that there may be no wrath on the congregation”. An outsider who came too close was to be executed. Before reaching the fence, you had already passed two rings of people. Moses, Aaron and the priests camped on the east, in front of the entrance." },
  { t: "The linen fence", who: "Worshippers bringing offerings", ref: "Exod 27:9–18", d: "Linen, about 150 ft long and 75 ft wide (100 × 50 cubits), roughly half the length and width of an American football field. It had one gate, on the east side." },
  { t: "The bronze altar", who: "Worshippers bringing offerings", ref: "Exod 27:1–8; Lev 6:13", d: "Just inside the gate, a bronze-covered box about 7.5 ft square. Its fire was never allowed to go out. No one got closer to God without passing it; you did not approach this tent empty-handed." },
  { t: "The bronze basin", who: "Priests", ref: "Exod 30:17–21; 38:8", d: "Made from the mirrors of the ministering women. Priests washed their hands and feet here “so that they may not die”, a phrase that keeps recurring." },
  { t: "The tent doorway", who: "Priests", ref: "Exod 26:36; 28:43", d: "Only priests could enter the tent. Outside, the metal was bronze; inside, it was gold." },
  { t: "The veil", who: "One high priest, once a year", ref: "Exod 26:31–33; Lev 16:2", d: "A curtain of blue, purple and scarlet with cherubim skilfully worked into it. Behind it, the most holy place. Only one priest ever went behind the final curtain." }
];
DATA.tn.tribes = {
  east: ["Judah", "Issachar", "Zebulun"], south: ["Reuben", "Simeon", "Gad"], west: ["Ephraim", "Manasseh", "Benjamin"], north: ["Dan", "Asher", "Naphtali"],
  levites: { east: "Moses · Aaron · priests", south: "Kohathites", west: "Gershonites", north: "Merarites" }
};

/* The four coverings (Exod 26:1–14) */
DATA.tn.coverings = [
  { t: "Outer covering: an unknown leather", c: "#6e5a44", d: "Leather from an animal no one can identify today. The King James says badger skins, some translations say sea cows (or dolphins), and the ESV says goatskins. From outside the tent looked like a long, plain leather box.", ref: "Exod 26:14", tr: ["KJV: badgers’ skins", "NIV 1984: sea cows", "NASB: porpoise skins", "ESV: goatskins"] },
  { t: "Rams’ skins dyed red", c: "#8c3a2c", d: "A covering of rams’ skins dyed red, laid over the goat-hair tent.", ref: "Exod 26:14" },
  { t: "Goat hair", c: "#4b4038", d: "Eleven curtains of goat hair, spun by the women, made a tent over the inner curtains.", ref: "Exod 26:7; 35:26" },
  { t: "Inner linen with cherubim", c: "url(#tnWeave)", d: "All the colour was inside, on the innermost layer: fine twined linen woven in blue, purple and scarlet, with cherubim skilfully worked into it. Only the priests ever saw it, as a ceiling of winged guardians.", ref: "Exod 26:1" }
];

/* Holy place furniture */
DATA.tn.room = [
  { k: "table", t: "Table of bread (right side)", ref: "Exod 25:23–30; Lev 24:5–9; Ps 50:12", d: "A gold table holding 12 loaves, one per tribe, replaced every Sabbath. Unlike pagan temples, where priests fed the statue, this bread sat before God for a week and then the priests ate it. A psalm has God say, “If I were hungry, I would not tell you, for the world and its fullness are mine.” Here God is the host, not the one eating." },
  { k: "lamp", t: "Lampstand (left side)", ref: "Exod 25:31–40", d: "Hammered from a single piece of gold weighing about 75 lb (a talent). Exodus describes six branches, three on each side, each with cups shaped like almond blossoms, with calyxes and flowers. It has a trunk, branches, buds and blossoms: a golden almond tree in full bloom, with fire on its branch tips. The room had no windows; this was its only light." },
  { k: "incense", t: "Incense altar (straight ahead)", ref: "Exod 30:1–8", d: "A small gold altar where incense burned every morning and evening." },
  { k: "veil", t: "The veil", ref: "Exod 26:31–33", d: "Behind the incense altar hung a curtain of blue, purple and scarlet with cherubim skilfully worked into it. The last thing between you and the back room was a wall of winged guardians." },
  { k: "ark", t: "The ark in the cube", ref: "Exod 25:10–22; 1 Sam 4:4", d: "Behind the veil was a perfect cube, 15 ft on every side, holding one object: the Ark of the Covenant, a gold-covered wooden chest about the size of a large cooler, containing the stone tablets. On its lid stood two gold cherubim facing each other with outstretched wings." }
];

/* The high priest's stones: names in birth order (Exod 28:10). The breastplate order is not given; shown here for illustration. */
DATA.tn.sons = ["Reuben", "Simeon", "Levi", "Judah", "Dan", "Naphtali", "Gad", "Asher", "Issachar", "Zebulun", "Joseph", "Benjamin"];

/* Eden ↔ tabernacle */
DATA.tn.eden = [
  { k: "east", e: "Adam and Eve were driven out toward the east", eref: "Gen 3:24", t: "Worshippers enter from the east and walk west, back toward God", tref: "Exod 27:13–16; Num 3:38" },
  { k: "cherub", e: "Cherubim guard the way back in", eref: "Gen 3:24", t: "Cherubim on the ceiling, on the veil and in solid gold on the ark", tref: "Exod 26:1, 31; 25:18–20" },
  { k: "tree", e: "The tree of life", eref: "Gen 2:9", t: "The lampstand, a golden almond tree that never stops burning", tref: "Exod 25:31–36; 27:20" },
  { k: "gold", e: "Genesis 2 notes the land’s gold and onyx", eref: "Gen 2:11–12", t: "Gold is first on the materials list; onyx stones sit on the high priest’s shoulders", tref: "Exod 25:3, 7; 28:9–12" },
  { k: "job", e: "Adam is placed in the garden to work (<i>avad</i>) and keep (<i>shamar</i>) it", eref: "Gen 2:15", t: "Numbers describes the Levites’ duty with the same pair: to keep guard and minister (<i>shamar</i> and <i>avad</i>)", tref: "Num 3:7–8; 18:5–7" }
];

/* Creation ↔ completion of the tent (Exod 39–40) */
DATA.tn.newCreation = [
  ["God saw everything he had made", "Gen 1:31", "Moses saw all the work", "Exod 39:43"],
  ["God blessed the seventh day", "Gen 2:3", "Moses blessed the people", "Exod 39:43"],
  ["God finished his work", "Gen 2:2", "Moses finished the work", "Exod 40:33"],
  ["“In the beginning”", "Gen 1:1", "The first day of the first month", "Exod 40:2, 17"]
];

/* The Day of Atonement flow (Lev 16) */
DATA.tn.atone = [
  { t: "After the death of the two sons", ref: "Lev 16:1", d: "The instructions for the most important day of the year begin “after the death of the two sons of Aaron”." },
  { t: "Not at any time he chooses", ref: "Lev 16:2", d: "Aaron must not come behind the veil at any time he chooses, “so that he may not die”." },
  { t: "Washed, in plain linen", ref: "Lev 16:4", d: "He washed and dressed in plain linen, not the gold and colour of his everyday garments." },
  { t: "First, a cloud of incense", ref: "Lev 16:12–13", d: "He first filled the room with incense, so the cloud covered the mercy seat “so that he does not die”." },
  { t: "Only then, the blood", ref: "Lev 16:14–16", d: "Only then did he bring in the blood and sprinkle it on and before the mercy seat." },
  { t: "Once a year", ref: "Lev 16:34; Heb 9:7", d: "On this one day each year, the high priest went behind the veil." }
];

/* Where were the ark and the tent? (two lanes) */
DATA.tn.lanes = [
  { t: "Sinai", x: 0, tent: "with", ref: "Exod 40", d: "The tent is set up and the ark placed inside on New Year’s Day, almost a year after leaving Egypt." },
  { t: "Wilderness, 40 years", x: 1, tent: "with", ref: "Num 9:15–23; 10:33", d: "The cloud sets the schedule. The ark goes out in front of everyone, where a king goes when his army is on the move." },
  { t: "Shiloh", x: 2, tent: "with", ref: "Josh 18:1; 1 Sam 1:3", d: "In the land, the tent was set up at Shiloh and stayed there for a few hundred years, through the time of the judges." },
  { t: "Ark captured", x: 3, tent: "split", ref: "1 Sam 4:1–22", d: "Israel carried the ark to the front line like a lucky charm. They lost anyway, and the Philistines captured it. At Shiloh the priest’s daughter-in-law named her son Ichabod, roughly “no glory”: the glory had departed from Israel." },
  { t: "Philistine cities", x: 4, tent: "split", ref: "1 Sam 5–6", d: "The ark did come back: the Philistines could not get rid of it fast enough." },
  { t: "Kiriath-jearim", x: 5, tent: "split", ref: "1 Sam 7:1–2", d: "The ark stayed at Kiriath-jearim for twenty years and more. For decades the ark and the tent were in different places (the tent appears at Nob, then Gibeon)." },
  { t: "David’s tent, Jerusalem", x: 6, tent: "split", ref: "2 Sam 6:17; 1 Chr 16:39", d: "King David brought the ark to Jerusalem and placed it in a new tent of his own, while the old tabernacle stood at Gibeon." },
  { t: "Solomon’s temple", x: 7, tent: "with", ref: "1 Kgs 8:4–11", d: "The priests carried the ark into the new building; they also brought up the tent of meeting and all its holy vessels. Then the cloud filled the house." }
];

/* "Walking about" (Hebrew hithhallek) */
DATA.tn.walk = [
  ["Gen 3:8", "the LORD God walking in the garden"],
  ["Lev 26:12", "“I will walk among you and will be your God”"],
  ["Deut 23:14", "“the LORD your God walks in the midst of your camp”"],
  ["2 Sam 7:6", "“I have been moving about in a tent for my dwelling”"]
];

/* The skēnē thread */
DATA.tn.thread = [
  { t: "“That I may dwell in their midst”", ref: "Exod 25:8", d: "God asks for a tent so he can live with his people. On its first day, even Moses was stuck outside." },
  { t: "The Word pitched his tent", ref: "John 1:14", d: "“And the Word became flesh and dwelt among us, and we have seen his glory, glory as of the only Son from the Father, full of grace and truth.” The Greek verb is built on <i>skēnē</i>, tent: the same word used for the tabernacle in the Greek Old Testament that John’s readers knew. The same glory that kept Moses outside the tent, John says they saw in a person: Jesus." },
  { t: "The veil torn", ref: "Matt 27:51", d: "When Jesus died, Matthew records what happened to the temple veil, the one with cherubim on it: “the curtain of the temple was torn in two, from top to bottom.”" },
  { t: "The tent of God is with man", ref: "Rev 21:3", d: "“Behold, the dwelling place of God is with man. He will dwell with them, and they will be his people, and God himself will be with them as their God.” “Dwelling place” is <i>skēnē</i> again." },
  { t: "A city shaped like the back room", ref: "Rev 21:16, 22", d: "When an angel measures the city, its length, width and height are equal. It is a cube, the shape of the room behind the veil. Now the whole city is that room, and everyone is allowed to live inside it. John saw no temple in the city, “for its temple is the Lord God the Almighty and the Lamb.”" },
  { t: "They will see his face", ref: "Rev 22:3–4", d: "Of the people who live there, it says they will see his face: something that in the Old Testament would have killed them (Exod 33:20)." }
];

/* Illustrative: barriers between people and the presence */
DATA.tn.gap = [
  { t: "Eden", n: 0, ref: "Gen 3:8", d: "God walks in the garden. No barrier at all." },
  { t: "East of Eden", n: 1, ref: "Gen 3:24", d: "Cherubim and a flaming sword guard the way back in." },
  { t: "Sinai", n: 3, ref: "Exod 19:12, 21–24", d: "Limits set around the mountain; the people stand far off; only Moses goes up." },
  { t: "Tabernacle", n: 7, ref: "Num 2–3; Exod 26–27", d: "Seven layers from the edge of the camp to the ark, so a holy God can live at the centre of an ordinary camp." },
  { t: "The Word dwelt", n: 2, ref: "John 1:14", d: "God’s glory seen in a person, though the temple veil still stands." },
  { t: "Veil torn", n: 1, ref: "Matt 27:51; Heb 10:19–20", d: "The curtain is torn from top to bottom; a new and living way opened through his flesh." },
  { t: "New Jerusalem", n: 0, ref: "Rev 21:3, 22; 22:4", d: "No temple, no curtain. They will see his face." }
];

/* Objections and misunderstandings */
DATA.tn.objections = [
  { k: "serious", q: "Isn’t the tabernacle just a copy of pagan temples?", refs: "Exod 25:9; Ps 50:12",
    not: "Not claimed: that Israel’s worship had nothing in common with its neighbours. The layout (court, outer room, inner room) really is the ancient genre of a god’s house.",
    a: "Shared form is how a message is understood; the differences are where the message is. This house is a tent that travels with its people, its inner room holds no statue, and its bread is eaten by the priests rather than fed to the god (Ps 50:12). Where the other reading has a point: Israel did borrow a recognisable architecture. The text itself says the pattern came from God (Exod 25:9) and Hebrews calls it a copy of heavenly things (Heb 8:5)." },
  { k: "serious", q: "Isn’t the Kadesh war-camp parallel speculation?", refs: "Exod 26–27",
    not: "Not claimed: that the parallel is proven, or that Moses was copying a carving.",
    a: "The match in proportions and layout is a scholarly proposal based on measurements of the Ramesses II reliefs, and scholars weigh it differently. It is offered as background: after centuries in Egypt, the one picture of power every Israelite knew was the king’s tent in the middle of his army. The theology of the tabernacle does not depend on it." },
  { k: "serious", q: "Is reading Eden into the tabernacle over-reading?", refs: "Gen 2:15; Num 3:7–8",
    not: "Not claimed: that every detail of the tent is a coded reference to the garden.",
    a: "Single echoes could be coincidence. The case rests on several converging lines: the eastern entrance, the cherubim, the tree-shaped lamp, gold and onyx, and the rare pairing of “work and keep” used for both Adam and the Levites. Where the other reading has a point: some proposed links (the river, the precise placement of furniture) are weaker, and a careful reader should hold those loosely." },
  { k: "straw", q: "“God killed Nadab and Abihu over a technicality.”", refs: "Lev 10:1–3, 9",
    not: "Not claimed: that the text explains exactly what was wrong with their fire.",
    a: "Leviticus never says what made the fire unauthorized: the wrong coals, the wrong time or the wrong place. A rule soon after forbids priests to drink wine before entering, so some think they were drunk. The point the text makes is that the same fire that accepted the offering consumed the men: the problem God named at Sinai (“lest I consume you”) was real, and the tent’s layers existed to keep people alive. The text says only that Aaron held his peace." },
  { k: "serious", q: "Was the “tent of meeting” in Exodus 33 the tabernacle?", refs: "Exod 33:7–11; 40:2",
    not: "Not claimed: that the two tents are the same structure.",
    a: "Exodus 33 describes an ordinary tent Moses pitched far outside the camp before the tabernacle was built; Exodus 40 later uses the same name for the finished tabernacle at the centre. Readers differ on how the two relate. The contrast is the point: the place to meet God moved from the edge back to the centre." }
];
DATA.tn.verdict = "The tabernacle sits at the meeting point of ancient architecture and a unique message. It looks like a god’s house, but its God travels, sits enthroned over an empty space, feeds his priests, and works through layers of mercy so that people can live near him. The Eden links are strongest where several details converge; the ancient-world parallels are background, not proof. On any reading, the arc from “far off” at Sinai to “they will see his face” is the Bible’s own.";

DATA.tn.study = [
  { t: "From the outside to the inside", q: ["Why was Moses unable to enter the tent he had just built (Exod 40:34–35)? What question does that leave for Leviticus to answer (Lev 1:1)?", "Read Exod 20:18–21. Why did the people want a middleman? How is the tabernacle God’s answer to their fear?", "List the seven layers from the edge of the camp to the ark. Which layers are people, which are places, and which are acts (sacrifice, washing)?"] },
  { t: "Eden, the calf and the gold", q: ["Trace the gold from Egypt (Exod 12:35–36) to the calf (Exod 32:2–4) to the tabernacle (Exod 35:22). What does the same gold say about the human heart and about God?", "Moses refused the promised land without God’s presence (Exod 33:15). What would it look like to make the same choice today?", "Which of the Eden–tabernacle links do you find strongest, and which weakest? Why?"] },
  { t: "The dwelling fulfilled", q: ["John 1:14 says the Word “tabernacled” among us. What does that add to your picture of Jesus?", "Compare Exod 40:34–35 with Rev 21:3, 22 and 22:4. What has changed between the beginning and the end?", "How does Heb 10:19–22 invite believers to live in the light of the torn veil?"] }
];
DATA.tn.memory = [
  ["Exodus 25:8", "“And let them make me a sanctuary, that I may dwell in their midst.”"],
  ["Exodus 29:46", "“And they shall know that I am the LORD their God, who brought them out of the land of Egypt that I might dwell among them. I am the LORD their God.”"],
  ["John 1:14", "“And the Word became flesh and dwelt among us, and we have seen his glory, glory as of the only Son from the Father, full of grace and truth.”"],
  ["Revelation 21:3", "“Behold, the dwelling place of God is with man. He will dwell with them, and they will be his people, and God himself will be with them as their God.”"]
];

DATA.quiz.push(
  { q: "The Bible gives two chapters to creation. Roughly how many does Exodus give to the tabernacle?", a: ["Three", "Seven", "Thirteen", "Forty"], c: 2, x: "Exodus 25–31 give the instructions and Exodus 35–40 the building: thirteen chapters on a tent about 45 ft long." },
  { q: "What were the 100 bases of the tabernacle’s frames made from?", a: ["Gold from the calf", "Silver from a half-shekel paid by every counted man", "Bronze from the women’s mirrors", "Stone from Sinai"], c: 1, x: "Every man counted in the census gave half a shekel, rich and poor alike: 100 talents of silver cast into 100 bases (Exod 38:25–27). The house literally stood on something from every counted man." },
  { q: "In John 1:14, “the Word … dwelt among us”. What does the Greek verb literally picture?", a: ["Building a stone house", "Pitching a tent", "Sitting on a throne", "Walking in a garden"], c: 1, x: "The verb is built on skēnē, tent: the word the Greek Old Testament used for the tabernacle. The Word pitched his tent among us." }
);
DATA.web.edges.push(
  ["tabernacle", "jesus", "The Word pitched his tent among us (John 1:14)"],
  ["tabernacle", "newjer", "The tent of God is with man (Rev 21:3)"]
);
