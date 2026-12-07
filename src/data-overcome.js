/* Part XIII addition: freed from the fear of death (Heb 2:14–15) and the overcomers of Revelation (Rev 12:11) */
DATA.gv.ov = {};

/* 1 · The chain of bondage, broken step by step (Heb 2:14–15) */
DATA.gv.ov.chain = [
  { k: "bound", t: "The chain: fear of death", ref: "Heb 2:15; 1 Cor 15:56; Rom 5:12",
    d: "Hebrews describes the human race as people “who through fear of death were all their lifetime subject to bondage” (Heb 2:15). Follow the chain back. The devil’s grip was death, death’s sting was sin (“The sting of death is sin”, 1 Cor 15:56), and sin came in through one man, “and death through sin” (Rom 5:12). Fear of death kept people slaves all their lives: to self-preservation, to appeasing powers, to the accuser’s voice.",
    w: "douleia · slavery" },
  { k: "flesh", t: "He shared our flesh and blood", ref: "Heb 2:14a; 2:9; 10:5",
    d: "“Inasmuch then as the children have partaken of flesh and blood, He Himself likewise shared in the same” (Heb 2:14). The living God cannot die, so the Son took a body that could, “that He, by the grace of God, might taste death for everyone” (Heb 2:9). The incarnation is aimed at death.",
    w: "metechō · to share in" },
  { k: "sin", t: "Sin dealt with at the cross", ref: "Rom 6:10; 8:3; Heb 9:26",
    d: "“The death that He died, He died to sin once for all” (Rom 6:10). God “condemned sin in the flesh” (Rom 8:3); Christ appeared “to put away sin by the sacrifice of Himself” (Heb 9:26). With sin answered, death loses its sting and the accuser loses his case.",
    w: "ephapax · once for all" },
  { k: "death", t: "Death overthrown in the resurrection", ref: "Rom 6:9; Rev 1:18; 2 Tim 1:10",
    d: "“Christ, having been raised from the dead, dies no more. Death no longer has dominion over Him” (Rom 6:9). The risen Lord says, “I have the keys of Hades and of Death” (Rev 1:18). He “has abolished death and brought life and immortality to light through the gospel” (2 Tim 1:10).",
    w: "katargeō · to abolish" },
  { k: "devil", t: "The holder of death’s power made powerless", ref: "Heb 2:14b; Col 2:15; 1 John 3:8",
    d: "“That through death He might destroy him who had the power of death, that is, the devil” (Heb 2:14). The verb is katargeō: to render inoperative, to strip of power. The devil’s weapon was death, and in the death and resurrection of Jesus that weapon was taken out of his hand. “Having disarmed principalities and powers, He made a public spectacle of them” (Col 2:15).",
    w: "katargeō · to render powerless" },
  { k: "free", t: "The captives walk free", ref: "Heb 2:15; Rom 8:15; 2 Tim 1:7",
    d: "“…and release those who through fear of death were all their lifetime subject to bondage” (Heb 2:15). He did not come merely to soothe the fear while leaving death standing. He destroyed what the fear was about, and so set free a people no longer enslaved by death. “You did not receive the spirit of bondage again to fear” (Rom 8:15).",
    w: "apallassō · to release" }
];

/* 2 · First enemy, last enemy */
DATA.gv.ov.enemies = [
  { t: "The first enemy: sin", c: "var(--flame)", came: "Came in at the fall (Gen 3; Rom 5:12)", wage: "“The wages of sin is death” (Rom 6:23)", how: "Dealt with at the cross", proof: "“He died to sin once for all” (Rom 6:10)", now: "“Sin shall not have dominion over you” (Rom 6:14)" },
  { t: "The last enemy: death", c: "var(--babel)", came: "Came in through sin (Rom 5:12)", wage: "“The last enemy that will be destroyed is death” (1 Cor 15:26)", how: "Overthrown in the resurrection", proof: "“Death no longer has dominion over Him” (Rom 6:9)", now: "“Death is swallowed up in victory” (1 Cor 15:54)" }
];

/* 3 · katargeō — one verb for the whole chain */
DATA.gv.ov.katargeo = [
  { g: "sin", ref: "Rom 6:6", what: "The body of sin", q: "“Our old man was crucified with Him, that the body of sin might be done away with, that we should no longer be slaves of sin.”", d: "The same verb that will be used of death is used of sin’s hold on us. Its purpose clause is freedom: “that we should no longer be slaves”." },
  { g: "law", ref: "Rom 7:6", what: "The law’s hold", q: "“But now we have been delivered from the law, having died to what we were held by.”", d: "“The strength of sin is the law” (1 Cor 15:56). The link that gave sin its strength is itself made inoperative for those who died with Christ." },
  { g: "law", ref: "Eph 2:15", what: "The enmity", q: "“Having abolished in His flesh the enmity, that is, the law of commandments contained in ordinances.”", d: "What divided Jew and Gentile was abolished in his flesh, to make “one new man”." },
  { g: "devil", ref: "Heb 2:14", what: "The devil", q: "“That through death He might destroy him who had the power of death, that is, the devil.”", d: "Not annihilated on the spot, but rendered powerless: stripped of death, his one great weapon." },
  { g: "death", ref: "2 Tim 1:10", what: "Death", q: "“Our Savior Jesus Christ, who has abolished death and brought life and immortality to light through the gospel.”", d: "Paul speaks of death’s abolition as something already accomplished in Christ and announced in the gospel." },
  { g: "death", ref: "1 Cor 15:26", what: "The last enemy", q: "“The last enemy that will be destroyed is death.”", d: "The verb is present tense in Greek (katargeitai). Many translate it as a future because the context places death’s final defeat at the resurrection “at His coming” (15:23, 54). Either way, the death of death is under way in Christ and completed when the dead are raised." },
  { g: "devil", ref: "1 Cor 15:24", what: "Every rule and power", q: "“When He puts an end to all rule and all authority and power.”", d: "Every hostile power is brought to nothing by the reigning Christ before he hands the kingdom to the Father." },
  { g: "devil", ref: "2 Thess 2:8", what: "The lawless one", q: "“Whom the Lord will consume with the breath of His mouth and destroy with the brightness of His coming.”", d: "Even the final opponent is rendered powerless by the Lord’s appearing." }
];
DATA.gv.ov.kGroups = [["sin", "Sin", "var(--flame)"], ["law", "Law", "var(--muted)"], ["death", "Death", "var(--babel)"], ["devil", "The devil and the powers", "var(--accent)"]];

/* 4 · Revelation 12:11 — three strands of one victory */
DATA.gv.ov.strands = [
  { t: "By the blood of the Lamb", tag: "The ground of the victory", c: "var(--flame)", ref: "Rev 12:10–11; 1:5–6; 5:9–10",
    d: "The dragon is called “the accuser of our brethren, who accused them before our God day and night” (12:10). An accuser needs sin to make his case. The blood answers every charge: Christ “loved us and washed us from our sins in His own blood, and has made us kings and priests” (1:5–6). Sin, the sting of death, has been dealt with.",
    links: ["Rom 6:10", "Rom 8:33–34", "Heb 9:26", "1 John 1:7"] },
  { t: "By the word of their testimony", tag: "The confession of the victory", c: "var(--accent)", ref: "Rev 12:11, 17; 19:10; 2 Cor 4:13",
    d: "Their testimony (martyria) is the testimony of Jesus (12:17; 19:10): they say out loud what the Lamb has done. “I believed and therefore I spoke” (2 Cor 4:13). The accuser speaks day and night; the overcomers answer with what God has said about the blood.",
    links: ["Rom 10:9–10", "Rev 1:2, 9", "Rev 6:9", "Heb 4:14"] },
  { t: "They did not love their lives to the death", tag: "The evidence of the victory", c: "var(--babel)", ref: "Rev 12:11; 2:10; Heb 2:15",
    d: "This is Hebrews 2:15 fulfilled in a people. Death could no longer intimidate them, so the enemy had nothing left to hold over them. They did not avoid dying; they were free from fear of it. “Be faithful until death, and I will give you the crown of life” (2:10).",
    links: ["Matt 16:25", "Acts 20:24", "Phil 1:21", "Rev 20:6"] }
];

/* 5 · nikaō, "overcome", across the New Testament (28 uses) */
DATA.gv.ov.nikao = [["Revelation", 17], ["1 John", 6], ["Romans", 3], ["John", 1], ["Luke", 1]];

/* 6 · The promises "to him who overcomes" */
DATA.gv.ov.promises = [
  { ref: "Rev 2:7", ch: "Ephesus", k: "life", t: "Eat from the tree of life", d: "The tree barred in Genesis 3:22–24 is opened again. The first promise to the overcomer reverses the first sentence of death." },
  { ref: "Rev 2:11", ch: "Smyrna", k: "life", t: "Not hurt by the second death", d: "Said to a church about to suffer, “Be faithful until death” (2:10). Over such people “the second death has no power” (20:6)." },
  { ref: "Rev 2:17", ch: "Pergamos", k: "son", t: "Hidden manna, a white stone, a new name", d: "Hidden food from God’s presence and a new identity known to God." },
  { ref: "Rev 2:26–27", ch: "Thyatira", k: "reign", t: "Power over the nations", d: "Psalm 2’s authority shared with the overcomers: “as I also have received from My Father”." },
  { ref: "Rev 3:5", ch: "Sardis", k: "life", t: "White garments, a name never blotted from the Book of Life", d: "The register of the living is secure." },
  { ref: "Rev 3:12", ch: "Philadelphia", k: "temple", t: "A pillar in the temple of My God", d: "Permanent standing in God’s house, bearing his name and the name of the New Jerusalem." },
  { ref: "Rev 3:21", ch: "Laodicea", k: "reign", t: "Sit with Me on My throne", d: "“As I also overcame and sat down with My Father on His throne.” His victory becomes theirs." },
  { ref: "Rev 21:7", ch: "The new creation", k: "son", t: "Inherit all things; I will be his God and he shall be My son", d: "The story ends where it began: sons in a world where “there shall be no more death” (21:4)." }
];
DATA.gv.ov.pKeys = [["life", "Life out of death", "var(--eden)"], ["reign", "Reigning", "var(--accent)"], ["temple", "Priestly access", "var(--flame)"], ["son", "Sonship and identity", "var(--babel)"]];

/* 7 · Two scripts for the church — illustrative. Values = the enemy's apparent power over God's people (0–100). */
DATA.gv.ov.scriptA = [
  ["Now", "A struggling church", 30, "In this script the church holds on while darkness steadily increases."],
  ["Later", "Rising apostasy", 50, "Bad news is expected and even welcomed as a sign of the end."],
  ["Later still", "The enemy’s rule spreads", 70, "The enemy’s power is assumed to keep growing on the earth."],
  ["The end", "The peak of darkness", 88, "The church is pictured as outmatched."],
  ["Rescue", "The church evacuated", 95, "The hope is removal from the earth rather than victory on it."]
];
DATA.gv.ov.scriptB = [
  ["Rev 1:18", "The keys taken", 55, "“I was dead, and behold, I am alive forevermore… and I have the keys of Hades and of Death.” The book opens with death’s keys in Jesus’ hand."],
  ["Rev 5:5", "The Lamb has overcome", 46, "“The Lion of the tribe of Judah… has prevailed (enikēsen).” The Lamb who was slain is the one who conquers."],
  ["Rev 12:9–10", "The accuser cast down", 34, "“The great dragon was cast out… the accuser of our brethren… has been cast down.” The fall happens in connection with the Lamb’s victory."],
  ["Rev 12:11", "They overcame him", 26, "“They overcame him by the blood of the Lamb and by the word of their testimony, and they did not love their lives to the death.”"],
  ["Rev 13:7", "War against the saints", 38, "Honesty: the beast is “granted to make war with the saints and to overcome them”. He conquers by killing. Revelation does not promise the church an easy road."],
  ["Rev 15:2", "Victory over the beast", 22, "Those the beast killed are seen standing on the sea of glass: “those who have the victory over the beast”. The beast’s ‘victory’ turns out to be theirs."],
  ["Rev 17:14", "The Lamb with his people", 15, "“The Lamb will overcome them… and those who are with Him are called, chosen, and faithful.”"],
  ["Rev 20:2–6", "The dragon bound; they reign", 8, "The dragon is bound and the faithful “lived and reigned with Christ”. “Over such the second death has no power.”"],
  ["Rev 20:10–14", "Devil, death and Hades thrown down", 2, "“Death and Hades were cast into the lake of fire. This is the second death.” The last enemy is destroyed."],
  ["Rev 21:4", "Death no more", 0, "“There shall be no more death, nor sorrow, nor crying.”"]
];

/* Comparison rows */
DATA.gv.ov.compare = [
  ["What Jesus did about death", "Gave believers a way to escape it when they die", "Destroyed the one who held death’s power (Heb 2:14)"],
  ["What it does to fear", "Comforts the fear with a promise of evacuation", "Removes the cause of the fear and releases its slaves (Heb 2:15)"],
  ["Sin and death in the believer", "Expected to rule until the end", "No dominion: sin (Rom 6:14), death (Rom 6:9; 5:17)"],
  ["The enemy’s power", "Rising until the church is removed", "Cast down, overcome and finally destroyed (Rev 12:9–11; 20:10)"],
  ["The church in Revelation", "Mostly absent, watching from elsewhere", "Overcomers on the earth, by the blood, the word and fearless love (Rev 12:11)"],
  ["What the book is about", "A timetable of disasters", "The Lamb’s victory over sin and death made visible in a people"]
];

/* Objections, study, memory, quiz, glossary */
DATA.gv.objections.push(
  { k: "serious", q: "“1 Corinthians 15:26 says death ‘will be’ destroyed. So it isn’t defeated yet.”", refs: "1 Cor 15:26, 54; 2 Tim 1:10; Heb 2:14",
    not: "Christians still die, and the resurrection of the dead is still ahead.",
    a: "Both are true. Christ has already abolished death in himself and taken its power from the devil (2 Tim 1:10; Heb 2:14). Its final removal comes when the dead are raised (1 Cor 15:54). Between those two moments, God’s people live free from death’s threat: death is still an event but no longer a master." },
  { k: "serious", q: "“The overcomers of Revelation 12:11 died. How is that victory over death?”", refs: "Rev 12:11; 2:10–11; 15:2; 20:4–6",
    not: "No one is saying faithful people never die or suffer.",
    a: "That is exactly the point. The enemy’s last weapon is the threat of death; people who “did not love their lives to the death” have taken that weapon from him. Revelation then shows them standing with “victory over the beast” and reigning with Christ, untouched by the second death (15:2; 20:4–6)." },
  { k: "straw", q: "“Revelation is just a timetable of coming disasters.”", refs: "Rev 1:1, 18; 5:5; 12:11; 21:7",
    not: "Revelation does contain judgments and real suffering.",
    a: "It calls itself “the Revelation of Jesus Christ” (1:1). Its verb is ‘overcome’, used 17 times, more than the rest of the New Testament combined, and every letter ends with a promise “to him who overcomes”." }
);
DATA.gv.study.push(
  { t: "Freed from the fear of death", q: ["Read Hebrews 2:14–15. What is the stated purpose of the incarnation, and what is the stated result in us?", "Where does fear of death still shape your choices? What would change if death truly had no dominion over you (Rom 6:9–14)?", "Read Revelation 12:11. Which of the three strands is weakest in your life or church?"] }
);
DATA.gv.memory.push(
  ["Hebrews 2:14–15", "“…that through death He might destroy him who had the power of death, that is, the devil, and release those who through fear of death were all their lifetime subject to bondage.”"],
  ["Revelation 12:11", "“And they overcame him by the blood of the Lamb and by the word of their testimony, and they did not love their lives to the death.”"]
);
DATA.quiz.push(
  { q: "According to Hebrews 2:15, what kept people in lifelong bondage?", a: ["Lack of religious effort", "Fear of death", "The law of Moses", "Ignorance of prophecy"], c: 1, x: "“…release those who through fear of death were all their lifetime subject to bondage.” Jesus destroyed the one who had the power of death in order to release them." },
  { q: "Revelation 12:11 names three ways the saints overcame the accuser. Which is NOT one of them?", a: ["The blood of the Lamb", "The word of their testimony", "Being removed from the earth", "Not loving their lives to the death"], c: 2, x: "They overcame on the earth, by the blood, by their testimony, and by a love for God stronger than fear of death." }
);
DATA.gv.glossary.push(
  { w: "katargeō", t: "To render powerless, abolish", d: "Used of sin’s body (Rom 6:6), the devil (Heb 2:14) and death (2 Tim 1:10; 1 Cor 15:26)." },
  { w: "nikaō", t: "To overcome, conquer", d: "28 times in the New Testament, 17 of them in Revelation (Rev 12:11; 21:7)." },
  { w: "phobos thanatou", t: "Fear of death", d: "The fear that kept humanity in lifelong slavery (Heb 2:15)." }
);
DATA.web.edges.push(["grave", "warfare", "They overcame him by the blood of the Lamb (Rev 12:11)"]);

/* Romans 6: partakers of his death — the flow from union to overcoming */
DATA.gv.ov.union = [
  { ref: "Rom 6:3", t: "Baptized into his death", d: "“As many of us as were baptized into Christ Jesus were baptized into His death.” His death is not only for us; we were joined to it.", side: "death" },
  { ref: "Rom 6:6", t: "Our old man crucified", d: "“Our old man was crucified with Him, that the body of sin might be done away with (katargeō).”", side: "death" },
  { ref: "Rom 6:10–11", t: "He died to sin once for all", d: "“The death that He died, He died to sin once for all … Likewise you also, reckon yourselves to be dead indeed to sin, but alive to God.”", side: "death" },
  { ref: "Rom 6:14", t: "Sin has no dominion", d: "“For sin shall not have dominion over you, for you are not under law but under grace.” The sting is drawn.", side: "turn" },
  { ref: "Rom 6:9", t: "Death has no dominion", d: "“Death no longer has dominion over Him.” Joined to the risen one, death has no master’s claim on us either.", side: "life" },
  { ref: "Rom 5:17", t: "Reign in life", d: "“Those who receive abundance of grace and of the gift of righteousness will reign in life through the One, Jesus Christ.”", side: "life" },
  { ref: "Rev 12:11", t: "They did not love their lives to the death", d: "The fruit: a people whom the threat of death cannot govern. They overcome by the blood, their testimony, and a love stronger than death.", side: "life" }
];
