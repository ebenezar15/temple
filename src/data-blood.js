/* Part XII: Why the blood was shed — reversing death's dominion, restoring sons, raising kings and priests */
DATA.bl = {};

/* 1 · The thesis: three purposes */
DATA.bl.purposes = [
  { id: "death", t: "Reverse the dominion of death", c: "var(--flame)", ref: "Heb 2:14–15; Rom 5:17; 1 Cor 15:54–57", d: "“Through death he might destroy the one who has the power of death … and deliver all those who through fear of death were subject to lifelong slavery.” Death had reigned since Adam (Rom 5:14); the blood breaks its throne." },
  { id: "sons", t: "Restore our identity as sons", c: "var(--eden)", ref: "Gal 4:4–7; Eph 1:5–7; John 1:12", d: "“God sent forth his Son … to redeem those who were under the law, so that we might receive adoption as sons.” Redemption is the means; sonship is the goal. Adam was “the son of God” (Luke 3:38); the blood restores the family name." },
  { id: "reign", t: "Raise kings and priests who reign in life", c: "var(--accent)", ref: "Rev 1:5–6; 5:9–10; Rom 5:17", d: "“To him who loves us and has freed us from our sins by his blood and made us a kingdom, priests to his God.” “By your blood you ransomed people … and you have made them a kingdom and priests to our God, and they shall reign on the earth.”" }
];
DATA.bl.notThis = { t: "Not to rescue a powerless church from the earth", ref: "John 17:15; Matt 5:5; Rev 5:10; 21:2", d: "Jesus prayed, “I do not ask that you take them out of the world, but that you keep them from the evil one.” The meek inherit the earth, the ransomed reign on the earth, and the story ends with the holy city coming down to the earth, not the church being evacuated from it." };

/* 2 · The scarlet thread: blood through the whole Bible. Purposes: death, sons, reign, forgive, access, covenant */
DATA.bl.thread = [
  { b: "Gen 3:21", t: "Garments of skin", p: ["forgive", "sons"], d: "The first death in Scripture covers the shame of God’s children: provision, not abandonment." },
  { b: "Gen 4:10", t: "Abel’s blood cries out", p: ["death"], d: "Death reigns from the first family. Hebrews contrasts it: Jesus’ blood “speaks a better word than the blood of Abel” (Heb 12:24)." },
  { b: "Gen 9:4–6", t: "Life is in the blood", p: ["death"], d: "After the flood God guards human life as his image: blood belongs to him." },
  { b: "Gen 22:13", t: "The ram in Isaac’s place", p: ["sons", "death"], d: "A substitute dies so the son lives, and the promise of a seed that will “possess the gate of his enemies” stands (22:17)." },
  { b: "Exod 4:22–23", t: "“Israel is my firstborn son”", p: ["sons"], d: "“Let my son go that he may serve me.” The Exodus begins as a rescue of a son, for service." },
  { b: "Exod 12:13", t: "The Passover blood", p: ["death", "sons"], d: "“When I see the blood, I will pass over you.” Death passes over the firstborn son; the slaves walk out free." },
  { b: "Exod 19:4–6", t: "A kingdom of priests", p: ["reign"], d: "Redeemed by blood, brought out of Egypt, not to escape the earth but to be “a kingdom of priests and a holy nation” in it." },
  { b: "Exod 24:8", t: "The blood of the covenant", p: ["covenant"], d: "Moses throws blood on the people: they are bound to God as his family-nation. Jesus echoes it: “This is my blood of the covenant” (Matt 26:28)." },
  { b: "Exod 29:20", t: "Blood on ear, thumb and toe", p: ["reign", "access"], d: "Priests consecrated by blood: what they hear, do and walk is set apart for God’s service." },
  { b: "Lev 16", t: "The Day of Atonement", p: ["forgive", "access"], d: "Blood on the mercy seat once a year: sins covered, access through the veil, for one man only." },
  { b: "Lev 17:11", t: "The life is in the blood", p: ["forgive", "death"], d: "“I have given it for you on the altar to make atonement for your souls.” Blood is life given for life." },
  { b: "Josh 2:18", t: "Rahab’s scarlet cord", p: ["death"], d: "A Gentile household saved from death by a scarlet sign, then grafted into Israel’s inheritance." },
  { b: "Ps 110:1–4", t: "King and priest forever", p: ["reign"], d: "The coming one rules from God’s right hand and is “a priest forever after the order of Melchizedek”." },
  { b: "Isa 53:10–12", t: "The suffering servant", p: ["forgive", "reign"], d: "He makes his life an offering for guilt, then “he shall see his offspring … I will divide him a portion with the many”." },
  { b: "Zech 9:11", t: "Prisoners set free", p: ["covenant", "death"], d: "“Because of the blood of my covenant with you, I will set your prisoners free from the waterless pit.”" },
  { b: "Matt 26:28", t: "“My blood of the covenant”", p: ["covenant", "forgive"], d: "“Poured out for many for the forgiveness of sins.” Forgiveness is the doorway the rest flows through." },
  { b: "John 6:53–57", t: "Drink his blood, have life", p: ["death", "sons"], d: "“Whoever feeds on my flesh and drinks my blood has eternal life, and I will raise him up.” Shared life, family life." },
  { b: "Acts 20:28", t: "The church bought with his blood", p: ["sons", "covenant"], d: "God “obtained [the church] with his own blood”: a people of great price, not a remnant of little worth." },
  { b: "Rom 3:24–25", t: "A mercy seat by his blood", p: ["forgive"], d: "Christ put forward as hilastērion, the mercy seat, received by faith." },
  { b: "Rom 5:9, 17", t: "Justified, then reigning", p: ["forgive", "reign", "death"], d: "Justified by his blood, saved from wrath, and “those who receive the abundance of grace … reign in life”." },
  { b: "Eph 1:5–7", t: "Adopted and redeemed", p: ["sons", "forgive"], d: "Predestined “for adoption as sons through Jesus Christ … in him we have redemption through his blood”." },
  { b: "Eph 2:13", t: "Brought near", p: ["access"], d: "“You who once were far off have been brought near by the blood of Christ.”" },
  { b: "Col 1:13–14, 20", t: "Transferred, reconciled", p: ["reign", "forgive"], d: "Delivered from the domain of darkness into the kingdom of his Son; peace made “by the blood of his cross” for all things in heaven and on earth." },
  { b: "Heb 2:14–15", t: "Death’s power destroyed", p: ["death"], d: "He shared our flesh and blood to destroy the one who has the power of death." },
  { b: "Heb 9:12–14", t: "Purified to serve", p: ["access", "reign"], d: "His blood purifies our conscience “to serve the living God”: cleansing for priestly service, not idle waiting." },
  { b: "Heb 10:19–22", t: "Confidence to enter", p: ["access"], d: "“We have confidence to enter the holy places by the blood of Jesus.”" },
  { b: "Heb 12:24", t: "A better word than Abel’s", p: ["death", "covenant"], d: "Abel’s blood cried for justice; Jesus’ blood speaks pardon, life and a new covenant." },
  { b: "1 Pet 1:18–19; 2:9", t: "Ransomed into a royal priesthood", p: ["reign", "sons"], d: "Ransomed “with the precious blood of Christ” to be “a royal priesthood … that you may proclaim”." },
  { b: "1 John 1:7", t: "Cleansed in fellowship", p: ["forgive", "sons"], d: "Walking in the light, we have fellowship, and his blood cleanses us from all sin." },
  { b: "Rev 1:5–6", t: "Freed and made a kingdom", p: ["reign", "forgive"], d: "“Freed us from our sins by his blood and made us a kingdom, priests to his God.”" },
  { b: "Rev 5:9–10", t: "They shall reign on the earth", p: ["reign", "sons"], d: "Ransomed from every tribe and tongue, made a kingdom and priests, “and they shall reign on the earth”." },
  { b: "Rev 12:11", t: "They conquered by the blood", p: ["death", "reign"], d: "“They have conquered him by the blood of the Lamb and by the word of their testimony.”" }
];
DATA.bl.purposeKeys = [
  ["death", "Death’s dominion reversed", "var(--flame)"],
  ["sons", "Sonship restored", "var(--eden)"],
  ["reign", "Kings and priests raised", "var(--accent)"],
  ["forgive", "Forgiveness and cleansing", "var(--babel)"],
  ["access", "Access to God’s presence", "#7a5ea8"],
  ["covenant", "Covenant and belonging", "#3a8a8a"]
];

/* 3 · Exodus pattern and new exodus */
DATA.bl.exodus = [
  { old: ["Slaves in Egypt", "Exod 1:13–14"], neu: ["Slaves to sin and the fear of death", "Rom 6:17; Heb 2:15"] },
  { old: ["“Israel is my firstborn son”", "Exod 4:22"], neu: ["“You are no longer a slave, but a son”", "Gal 4:7"] },
  { old: ["The Passover lamb’s blood", "Exod 12:13"], neu: ["“Christ, our Passover lamb, has been sacrificed”", "1 Cor 5:7"] },
  { old: ["Through the sea: Pharaoh’s power broken", "Exod 14:30–31"], neu: ["Through death and resurrection: the devil’s power broken", "Col 2:15; Heb 2:14"] },
  { old: ["At Sinai: “a kingdom of priests”", "Exod 19:6"], neu: ["“A kingdom, priests to his God”", "Rev 1:6; 1 Pet 2:9"] },
  { old: ["Into the land to take dominion", "Josh 1:2–3"], neu: ["“They shall reign on the earth”; heirs of the world", "Rev 5:10; Rom 4:13"] }
];

/* 4 · Romans 5: two reigns */
DATA.bl.reigns = [
  { side: "adam", t: "Death reigned", ref: "Rom 5:14, 17", d: "“Death reigned from Adam to Moses … because of one man’s trespass, death reigned through that one man.”" },
  { side: "adam", t: "Sin reigned in death", ref: "Rom 5:21", d: "Sin ruled like a tyrant, and its realm was death." },
  { side: "adam", t: "Condemnation for all", ref: "Rom 5:18", d: "One trespass led to condemnation for all." },
  { side: "christ", t: "Grace reigns through righteousness", ref: "Rom 5:21", d: "“Grace also might reign through righteousness leading to eternal life through Jesus Christ our Lord.”" },
  { side: "christ", t: "Believers reign in life", ref: "Rom 5:17", d: "“Much more will those who receive the abundance of grace and the free gift of righteousness reign in life through the one man Jesus Christ.” Not death reigning over us: us reigning in life." },
  { side: "christ", t: "Justification and life for all", ref: "Rom 5:18", d: "One act of righteousness leads to justification and life." }
];
DATA.bl.muchMore = [
  ["5:9", "Much more … saved by him from the wrath"],
  ["5:10", "Much more … saved by his life"],
  ["5:15", "Much more have the grace of God and the free gift abounded"],
  ["5:17", "Much more will those who receive … reign in life"],
  ["5:20", "Grace abounded all the more (hyperperisseuō)"]
];

/* 5 · Consecration: ear, thumb, toe */
DATA.bl.consecrate = [
  { id: "ear", t: "The right ear", ref: "Exod 29:20; Isa 50:4–5", d: "A blood-washed ear: hearing the Father. Sons are led by the Spirit (Rom 8:14)." },
  { id: "thumb", t: "The right thumb", ref: "Exod 29:20; Col 3:17", d: "Blood on the hand: everything you do and build is priestly service." },
  { id: "toe", t: "The right big toe", ref: "Exod 29:20; Eph 2:10", d: "Blood on the foot: where you walk becomes holy ground for God’s purposes." },
  { id: "oil", t: "Then the anointing oil", ref: "Exod 29:21; 1 John 2:20, 27", d: "After the blood, the oil: cleansing then empowering. The blood qualifies; the Spirit equips." }
];

/* 6 · Where does the story end? */
DATA.bl.direction = [
  { t: "The meek inherit the earth", ref: "Matt 5:5; Ps 37:9, 11, 22, 29, 34", d: "Psalm 37 says five times that the righteous “shall inherit the land”. Jesus widens it to the earth." },
  { t: "Heirs of the world", ref: "Rom 4:13", d: "The promise to Abraham and his offspring was “that he would be heir of the world”." },
  { t: "Creation set free, not scrapped", ref: "Rom 8:19–23", d: "Creation will be “set free from its bondage to corruption” with the children of God." },
  { t: "They shall reign on the earth", ref: "Rev 5:10", d: "The song of the Lamb’s blood ends on the earth, not away from it." },
  { t: "Heaven comes down", ref: "Rev 21:1–3, 10", d: "The holy city comes “down out of heaven from God”; “the dwelling place of God is with man”." },
  { t: "They will reign forever", ref: "Rev 22:5", d: "The final words about God’s servants: “they will reign forever and ever”." }
];

/* 7 · Two gospels compared */
DATA.bl.compare = [
  ["The problem", "My personal guilt before a holy God.", "Guilt, and also death’s reign, a lost identity as sons, captivity to dark powers and a groaning creation (Rom 5–8)."],
  ["What the blood does", "Pays my penalty so I can be forgiven.", "Forgives and cleanses, and also breaks death’s power, ransoms a people, consecrates priests, seals a covenant and opens the holiest (Heb 2; 9–10; Rev 5)."],
  ["The goal", "Go to heaven when I die.", "Resurrection, sons revealed, heaven and earth united, reigning on the earth (Rom 8; Eph 1:10; Rev 5:10; 21)."],
  ["The church", "A lifeboat rescuing survivors from a sinking world.", "A royal priesthood and outpost of the coming kingdom, which the gates of hell cannot withstand (Matt 16:18; 1 Pet 2:9)."],
  ["The earth", "A doomed place we are waiting to leave.", "The inheritance, to be liberated and renewed (Rom 8:21; Matt 5:5; 2 Pet 3:13)."],
  ["Present life", "Hold on until rescue.", "Reign in life by grace, in suffering and service (Rom 5:17; Rev 1:9)."],
  ["Identity", "A forgiven sinner.", "A son and heir, a new creation, a king and priest (Gal 4:7; 2 Cor 5:17; Rev 1:6)."],
  ["Mission", "Save souls out of the world.", "Make disciples of nations; seek the kingdom on earth as in heaven (Matt 28:19; 6:10)."]
];
DATA.bl.coverage = [
  ["Forgiveness of sins", 1, 1],
  ["Personal faith and new birth", 1, 1],
  ["Victory over death and the devil", .4, 1],
  ["Adoption and sonship", .3, 1],
  ["Royal priesthood now", .2, 1],
  ["Resurrection of the body", .5, 1],
  ["Renewal of creation", .1, 1],
  ["Reigning on the earth", .1, 1]
];

/* 8 · How the gospel was narrowed: a history */
DATA.bl.history = [
  { era: "c. AD 180", t: "Victory and recapitulation", who: "Irenaeus, Against Heresies", d: "Christ re-runs Adam’s story and wins: he “recapitulated” humanity, defeating the enemy who had held us captive. Salvation restores us to the image and likeness of God." },
  { era: "4th century", t: "Death defeated", who: "Athanasius, On the Incarnation; the Easter hymn of the Eastern churches", d: "The Word took a body to undo death’s corruption from within. The Easter hymn sings: “Christ is risen from the dead, trampling down death by death, and upon those in the tombs bestowing life.”" },
  { era: "1098", t: "Debt and satisfaction", who: "Anselm, Why God Became Man", d: "A powerful focus on the honour owed to God and Christ’s satisfaction for sin. True and rich, but the story now centres on a legal account between God and the individual." },
  { era: "16th century", t: "Justification recovered", who: "The Reformation", d: "Grace and faith recovered from a system of merit: a great gain. Yet in popular teaching the gospel increasingly meant how an individual is declared right with God." },
  { era: "18th century", t: "Personal conversion", who: "The evangelical revivals", d: "New birth, assurance and personal faith brought revival and mission across the world. The emphasis rested on the individual heart." },
  { era: "1870s onward", t: "The lifeboat", who: "D. L. Moody (c. 1877)", d: "“I look upon this world as a wrecked vessel. God has given me a lifeboat and said to me, ‘Moody, save all you can.’” Expectation of a declining world and a church to be rescued out of it spreads widely." },
  { era: "20th century", t: "The four-step gospel", who: "Popular tracts and appeals", d: "The gospel is compressed into steps for an individual: God’s love, my sin, Christ’s death, my decision, heaven when I die. Each step is true; the kingdom, the resurrection of the body, sonship and new creation largely disappear from the summary." },
  { era: "1998–2011", t: "Evangelicals sound the alarm", who: "Dallas Willard, The Divine Conspiracy (1998); N. T. Wright, Surprised by Hope (2008); Scot McKnight, The King Jesus Gospel (2011)", d: "Evangelical scholars themselves critique “gospels of sin management” (Willard), a gospel reduced to personal salvation rather than the story of Israel fulfilled in King Jesus (McKnight), and hope aimed at leaving earth rather than resurrection and new creation (Wright)." }
];
DATA.bl.right = [
  ["Forgiveness is foundational", "Matt 26:28; Eph 1:7", "Without the cross’s pardon, nothing else follows. Evangelical preaching rightly guards this."],
  ["Faith must be personal", "John 3:3–7; Rom 10:9–10", "Each person must be born again and believe. Revival movements called millions to real faith."],
  ["Scripture and mission", "2 Tim 3:16; Matt 28:19", "A high view of the Bible and a passion for missions carried the gospel worldwide."]
];

/* 9 · Objections */
DATA.bl.objections = [
  { k: "serious", q: "“The main point of the cross is the forgiveness of sins.”", refs: "Matt 26:28; Col 1:13–14; Rev 1:5–6",
    not: "No one is minimising forgiveness: it is the doorway.",
    a: "Forgiveness is foundational, and Scripture keeps going. Colossians joins it to a transfer of kingdoms; Revelation joins “freed us from our sins by his blood” to “made us a kingdom, priests”. Forgiveness is the beginning of the blood’s work, not its whole purpose." },
  { k: "serious", q: "“Our citizenship is in heaven, so this world is not our home.”", refs: "Phil 3:20–21; 1:27",
    not: "Believers do belong to heaven first.",
    a: "Philippi was a Roman colony: its citizens did not expect to retire to Rome but to bring Rome’s life to Philippi, and to welcome the emperor arriving there. Paul says we await a Saviour from heaven who will transform our bodies. Heavenly citizenship is a commission to live heaven’s life on earth." },
  { k: "serious", q: "“The earth will be burned up, so why care about it?”", refs: "2 Pet 3:10–13; Rom 8:21; Rev 21:5",
    not: "No one denies a coming judgment by fire.",
    a: "Several of the earliest manuscripts of 2 Peter 3:10 read that the earth and its works “will be exposed” (as modern translations note): a refining fire, like the flood Peter compares it to, which cleansed the world without annihilating it. Peter then looks for “new heavens and a new earth in which righteousness dwells”. God says, “I am making all things new”, not “I am making all new things”." },
  { k: "straw", q: "“Reigning in life is just the prosperity gospel.”", refs: "Rom 5:17; Rev 1:9; 2 Tim 2:12",
    not: "This confuses reigning with getting rich.",
    a: "In Romans 5 the rivals are sin and death, not poverty. John was a “partner in the tribulation and the kingdom and the patient endurance”: reigning includes suffering faithfully. “If we endure, we will also reign with him.”" },
  { k: "serious", q: "“Jesus said his kingdom is not of this world.”", refs: "John 18:36; Matt 6:10; Rev 11:15",
    not: "No one is saying the kingdom comes by political force.",
    a: "Jesus says his kingdom is not ek (from) this world: its source and methods are heavenly, which is why his servants do not fight. But it is for this world: “Your kingdom come … on earth.” “The kingdom of the world has become the kingdom of our Lord and of his Christ.”" },
  { k: "straw", q: "“The church will be weak to the end and must simply be rescued.”", refs: "Matt 16:18; John 17:15; Eph 3:10",
    not: "This assumes the church’s destiny is retreat.",
    a: "Jesus said the gates of hell will not prevail against his church: gates are defensive, so the church is on the move. He prayed not that we be taken out of the world but kept from evil in it. The church displays God’s wisdom to the powers now." },
  { k: "serious", q: "“Reigning is only for the future.”", refs: "Rev 1:6; Eph 2:6; Rom 5:17; Rev 22:5",
    not: "The fullness of reigning certainly awaits the resurrection.",
    a: "Revelation 1:6 says Christ has made us a kingdom and priests, already. Ephesians says we have been seated with him. Romans 5:17 says reign “in life”. Already real, not yet complete: the future perfects what the blood has already begun." }
];
DATA.bl.study = [
  { t: "The blood’s purpose", q: ["Read Revelation 1:5–6 and 5:9–10. List everything the blood does in these verses.", "Which of the three purposes (death reversed, sons restored, kings and priests raised) have you heard least about? Why?"] },
  { t: "Two gospels", q: ["In the comparison table, which row most changes how you live this week?", "Retell the gospel in two minutes so it includes the problem of death, sonship and reigning, as well as forgiveness."] }
];
DATA.bl.memory = [
  ["Romans 5:17", "“Much more will those who receive the abundance of grace and the free gift of righteousness reign in life through the one man Jesus Christ.”"],
  ["Revelation 5:9–10", "“By your blood you ransomed people for God from every tribe and language and people and nation, and you have made them a kingdom and priests to our God, and they shall reign on the earth.”"],
  ["Hebrews 2:14–15", "“That through death he might destroy the one who has the power of death, that is, the devil, and deliver all those who through fear of death were subject to lifelong slavery.”"],
  ["Galatians 4:4–5", "“God sent forth his Son … to redeem those who were under the law, so that we might receive adoption as sons.”"]
];
DATA.quiz.push(
  { q: "According to Revelation 5:10, where will those ransomed by the Lamb’s blood reign?", a: ["In heaven only", "On the earth", "Nowhere; they only worship", "In the sky"], c: 1, x: "“You have made them a kingdom and priests to our God, and they shall reign on the earth.”" },
  { q: "Romans 5:17 says those who receive grace will…", a: ["Wait for rescue", "Reign in life", "Escape the world", "Never suffer"], c: 1, x: "“Much more will those who receive … reign in life through the one man Jesus Christ.”" },
  { q: "In John 17:15 Jesus prays that the Father would…", a: ["Take them out of the world", "Keep them from the evil one", "Make them rulers of Rome", "Shorten their days"], c: 1, x: "“I do not ask that you take them out of the world, but that you keep them from the evil one.”" }
);
DATA.web.nodes.push({ id: "blood", n: "The purpose of the blood", g: 4, d: "Jesus’ blood reverses death’s dominion, restores sons and raises kings and priests who reign in life (Rom 5:17; Rev 5:9–10)." });
DATA.web.edges.push(
  ["blood", "kingpriest", "Made a kingdom and priests by his blood (Rev 1:6)"],
  ["blood", "sons", "Redeemed to receive adoption as sons (Gal 4:5)"],
  ["blood", "warfare", "Death’s power destroyed (Heb 2:14)"],
  ["blood", "tabernacle", "Blood on the mercy seat; confidence to enter (Heb 10:19)"],
  ["blood", "jesus", "This is my blood of the covenant (Matt 26:28)"]
);
DATA.bl.glossary = [
  { w: "lytron / lytroō", t: "Ransom, redeem", d: "The price that frees a slave or captive (Mark 10:45; 1 Pet 1:18)." },
  { w: "huiothesia", t: "Adoption, son-placing", d: "Placement as a son with full rights of an heir (Gal 4:5; Eph 1:5)." },
  { w: "basileuō", t: "To reign", d: "Used of death and sin reigning, and of believers reigning in life (Rom 5:14, 17, 21)." },
  { w: "dam", t: "Blood", d: "Hebrew for blood: “the life of the flesh is in the blood” (Lev 17:11)." },
  { w: "pesaḥ", t: "Passover", d: "From “to pass over”: death passed over the houses marked with blood (Exod 12:13)." }
];
if (DATA.sn && DATA.sn.hub) DATA.sn.hub.push({ n: "XII", t: "Why the Blood Was Shed", f: "blood.html", c: "flame", d: "The blood reverses death’s dominion, restores sons and raises kings and priests: the engine of heaven and earth’s union (Col 1:20)." });
