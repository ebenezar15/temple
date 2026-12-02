/* ================ Part XIII: escaping the grave ================ */
DATA.gv = {};

/* 1 · The three pillars */
DATA.gv.pillars = [
  { id: "sentence", ref: "Genesis 2:17; 3:19", t: "The sentence: death", q: "“In the day that you eat of it you shall surely die … for you are dust, and to dust you shall return.”", d: "The warning in Eden was death, not endless burning. The penalty is spelled out when it is passed: back to the dust you came from. Paul sums it up the same way: “the wages of sin is death” (Rom 6:23)." },
  { id: "swallowed", ref: "1 Corinthians 15:54–55; Isaiah 25:8; Hosea 13:14", t: "The victory: death swallowed up", q: "“When the perishable puts on the imperishable, and the mortal puts on immortality, then … ‘Death is swallowed up in victory. O death, where is your sting?’”", d: "The climax of the gospel is not a soul escaping flames but a body walking out of the grave. Paul quotes Isaiah and Hosea: God ransoms his people from the power of Sheol." },
  { id: "nomore", ref: "Revelation 21:4; 20:14", t: "The ending: death is no more", q: "“He will wipe away every tear from their eyes, and death shall be no more, neither shall there be mourning, nor crying, nor pain anymore.”", d: "The story ends with death itself and Hades thrown into the lake of fire. The enemy that entered in Genesis 2 is abolished in Revelation 21." }
];
DATA.gv.voices = [
  ["God", "Gen 2:17", "“You shall surely die.”"],
  ["The serpent", "Gen 3:4", "“You will not surely die.”"]
];
DATA.gv.notThis = { t: "Not mainly an escape from hellfire", ref: "John 3:16; Rom 6:23; 2 Tim 1:10", d: "The best-known verse in the Bible sets perishing against eternal life, not heaven against torment. Christ “abolished death and brought life and immortality to light through the gospel”: the rescue is from death into life." };

/* 2 · What is a human? */
DATA.gv.human = [
  { k: "dust", t: "Dust from the ground", w: "ʿāpār min-hāʾădāmâ", ref: "Gen 2:7a", d: "God forms the human from the dust of the ground: ʾādām from ʾădāmâ, earthling from earth." },
  { k: "breath", t: "The breath of life", w: "nišmat ḥayyîm", ref: "Gen 2:7b; Job 33:4", d: "God breathes into his nostrils. The breath is God’s gift, not a separate person hidden inside." },
  { k: "soul", t: "A living soul", w: "nep̄eš ḥayyâ", ref: "Gen 2:7c; 1:20, 24", d: "The result: “man became a living soul (nep̄eš).” He did not receive a soul; he became one. The same phrase is used of the animals in Genesis 1." },
  { k: "return", t: "Death reverses it", w: "rûaḥ · ʿāpār", ref: "Eccl 12:7; Ps 104:29; 146:4", d: "“The dust returns to the earth as it was, and the breath returns to God who gave it.” “His breath departs, he returns to the earth; on that very day his plans perish.”" },
  { k: "rise", t: "Resurrection rebuilds it", w: "anastasis · egeirō", ref: "Ezek 37:5–10; 1 Cor 15:52", d: "Ezekiel watches bones join, flesh cover them and breath enter: “they lived.” Hope is not a soul escaping the body but God breathing life into dust again." }
];

/* 3 · The thread from Genesis to Revelation */
DATA.gv.purposeKeys = [
  ["sentence", "Death as the penalty", "var(--flame)"],
  ["sleep", "Death as sleep and silence", "#7a7a86"],
  ["rescue", "Rescue from the grave", "var(--babel)"],
  ["life", "Life and immortality as a gift", "var(--eden)"],
  ["rising", "Resurrection of the body", "var(--accent)"],
  ["enemy", "Death the enemy destroyed", "#7a5ea8"]
];
DATA.gv.thread = [
  { b: "Gen 2:17", t: "“You shall surely die”", p: ["sentence"], d: "The one warning attached to the one tree: death." },
  { b: "Gen 3:19", t: "“To dust you shall return”", p: ["sentence"], d: "The sentence is spelled out: the return of the earthling to the earth." },
  { b: "Gen 3:22–24", t: "The tree of life guarded", p: ["life"], d: "Humans are barred from the tree “lest he … eat, and live forever”. Unending life is not built in; it comes from God’s tree." },
  { b: "Gen 5:5", t: "“And he died”", p: ["sentence"], d: "The genealogy tolls like a bell: “and he died … and he died.” Death reigns from Adam (Rom 5:14)." },
  { b: "Deut 30:19", t: "Life and death set before you", p: ["life", "sentence"], d: "“I have set before you life and death … therefore choose life.” The choice is life or death, not two kinds of everlasting life." },
  { b: "1 Sam 2:6", t: "He brings down to Sheol and raises up", p: ["rescue", "rising"], d: "Hannah’s song: “The Lord kills and brings to life; he brings down to Sheol and raises up.”" },
  { b: "Job 14:12–14", t: "“Till the heavens are no more”", p: ["sleep", "rising"], d: "“Man lies down and does not rise … nor be roused out of his sleep … If a man dies, shall he live again? … I would wait till my renewal should come.”" },
  { b: "Job 19:25–26", t: "“In my flesh I shall see God”", p: ["rising"], d: "Job’s hope is a Redeemer standing on the earth at the last, and seeing God in the flesh." },
  { b: "Ps 6:5", t: "No remembrance in death", p: ["sleep"], d: "“In death there is no remembrance of you; in Sheol who will give you praise?”" },
  { b: "Ps 16:10", t: "Not abandoned to Sheol", p: ["rescue"], d: "“You will not abandon my soul to Sheol, or let your holy one see corruption.” Peter applies it to Jesus’ resurrection (Acts 2:27–31)." },
  { b: "Ps 49:14–15", t: "God will ransom my soul", p: ["rescue"], d: "“Like sheep they are appointed for Sheol … But God will ransom my soul from the power of Sheol.”" },
  { b: "Ps 146:4", t: "His plans perish", p: ["sleep"], d: "“When his breath departs, he returns to the earth; on that very day his plans perish.”" },
  { b: "Eccl 9:5, 10", t: "The dead know nothing", p: ["sleep"], d: "“The dead know nothing … there is no work or thought or knowledge or wisdom in Sheol, to which you are going.”" },
  { b: "Isa 25:8", t: "He will swallow up death forever", p: ["enemy"], d: "On the mountain feast for all peoples, God “will swallow up death forever” and wipe away tears: the verse Paul and John both quote." },
  { b: "Isa 26:19", t: "Awake and sing, you who dwell in the dust", p: ["rising", "sleep"], d: "“Your dead shall live; their bodies shall rise … the earth will give birth to the dead.”" },
  { b: "Ezek 18:4", t: "The soul who sins shall die", p: ["sentence"], d: "The nep̄eš is not deathless: “the soul who sins shall die.”" },
  { b: "Ezek 37:5–10", t: "The valley of dry bones", p: ["rising"], d: "Bones, sinews, flesh, then breath: “they lived, and stood on their feet, an exceedingly great army.”" },
  { b: "Dan 12:2", t: "Those who sleep in the dust shall awake", p: ["sleep", "rising"], d: "“Many of those who sleep in the dust of the earth shall awake, some to everlasting life, and some to shame and everlasting contempt.”" },
  { b: "Hos 13:14", t: "“O death, where are your plagues?”", p: ["rescue", "enemy"], d: "“Shall I ransom them from the power of Sheol? Shall I redeem them from death? O death, where are your plagues? O Sheol, where is your sting?”" },
  { b: "Mal 4:1–3", t: "Ashes under your feet", p: ["sentence"], d: "The arrogant are burned “root and branch” and become “ashes under the soles of your feet”." },
  { b: "Matt 10:28", t: "Destroy both soul and body", p: ["sentence"], d: "“Fear him who can destroy both soul and body in Gehenna.” Humans can kill the body; only God can destroy the whole person." },
  { b: "John 3:16", t: "Not perish, but have eternal life", p: ["life", "sentence"], d: "The alternatives are perishing (apollymi) and eternal life." },
  { b: "John 5:28–29", t: "All in the tombs will hear his voice", p: ["rising"], d: "The dead are “in the tombs” until they hear his voice and come out: a resurrection of life and a resurrection of judgment." },
  { b: "John 11:11–25", t: "“Lazarus has fallen asleep”", p: ["sleep", "rising"], d: "Jesus calls death sleep, then answers it with resurrection: “I am the resurrection and the life.”" },
  { b: "Acts 2:24–31", t: "Death could not hold him", p: ["rescue", "rising"], d: "“God raised him up, loosing the pangs of death.” Peter reads Psalm 16: Jesus was not abandoned to Hades, the grave." },
  { b: "Rom 2:7", t: "Seek for immortality", p: ["life"], d: "God gives eternal life to those who “seek for glory and honour and immortality”. You do not seek what you already have." },
  { b: "Rom 6:23", t: "The wages of sin is death", p: ["sentence", "life"], d: "“The wages of sin is death, but the free gift of God is eternal life in Christ Jesus our Lord.”" },
  { b: "1 Cor 15:20–26", t: "The last enemy is death", p: ["enemy", "rising"], d: "Christ is the firstfruits of those who have fallen asleep; he reigns “until he has put all his enemies under his feet. The last enemy to be destroyed is death.”" },
  { b: "1 Cor 15:51–55", t: "Death is swallowed up in victory", p: ["enemy", "rising", "life"], d: "At the last trumpet the mortal “puts on immortality”. Immortality is something put on at the resurrection." },
  { b: "1 Thess 4:13–16", t: "Those who have fallen asleep", p: ["sleep", "rising"], d: "Paul comforts the grieving not with “they are already in heaven” but with “the dead in Christ will rise first”." },
  { b: "1 Tim 6:16", t: "Who alone has immortality", p: ["life"], d: "God “alone has immortality” (athanasia). Humans receive it as a gift." },
  { b: "2 Tim 1:10", t: "Christ abolished death", p: ["enemy", "life"], d: "Christ “abolished death and brought life and immortality to light through the gospel”: this is what the gospel brings." },
  { b: "Heb 2:14–15", t: "Freed from the fear of death", p: ["enemy", "rescue"], d: "Through death he destroyed the one who has the power of death and delivered those enslaved by the fear of death." },
  { b: "Rev 1:18", t: "The keys of Death and Hades", p: ["rescue", "enemy"], d: "“I died, and behold I am alive forevermore, and I have the keys of Death and Hades.”" },
  { b: "Rev 20:13–14", t: "Death and Hades thrown into the lake", p: ["enemy"], d: "Death and Hades give up their dead, then are themselves thrown into the lake of fire: “This is the second death.”" },
  { b: "Rev 21:4", t: "Death shall be no more", p: ["enemy", "life"], d: "The last word on death: “death shall be no more.”" }
];

/* 4 · The words behind “hell” */
DATA.gv.words = [
  { id: "sheol", w: "Sheol", lang: "Hebrew · 65 times", n: 65, c: "#7a7a86", t: "The grave, the realm of the dead", ref: "Gen 37:35; Job 14:13; Ps 89:48; Eccl 9:10", d: "Everyone goes to Sheol, righteous and wicked: Jacob expects to go down to Sheol mourning for Joseph, and Job asks God to hide him there. It is silent and dark, a place of no work or knowledge. The King James Version rendered it “hell” 31 times, “grave” 31 times and “pit” 3 times, so English readers met “hell” where Hebrew readers saw the grave." },
  { id: "hades", w: "Hades", lang: "Greek · 10 times", n: 10, c: "var(--babel)", t: "The Greek word for Sheol", ref: "Acts 2:27, 31; Rev 1:18; 20:13–14", d: "The Greek Old Testament translated Sheol as Hades, and the New Testament uses it the same way. Peter says Jesus was not abandoned to Hades: he did not stay in the grave. At the end Hades gives up its dead and is itself destroyed." },
  { id: "gehenna", w: "Gehenna", lang: "Greek from Hebrew · 12 times", n: 12, c: "var(--flame)", t: "The Valley of Hinnom", ref: "Jer 7:31–33; 19:6–11; Isa 66:24; Matt 10:28", d: "A real valley south-west of Jerusalem where children were burned to Molech. Jeremiah renamed it “the Valley of Slaughter”, where the corpses of the judged would lie unburied. Jesus used it (11 of its 12 uses; once in James) for final destruction: “destroy both soul and body in Gehenna”. The popular idea that it was a burning rubbish dump first appears around AD 1200 with Rabbi David Kimhi; there is no ancient evidence for it." },
  { id: "tartarus", w: "Tartarus", lang: "Greek verb · once", n: 1, c: "#7a5ea8", t: "A holding place for rebel angels", ref: "2 Pet 2:4; Jude 6", d: "Used once, of angels who sinned, “kept in chains of gloomy darkness until the judgment”. It is about angels awaiting judgment, not human souls being punished." },
  { id: "lake", w: "Lake of fire", lang: "Revelation · 5 times", n: 5, c: "var(--accent)", t: "“This is the second death”", ref: "Rev 19:20; 20:10, 14–15; 21:8", d: "Revelation defines its own symbol twice: “the lake of fire … is the second death.” Death and Hades are thrown into it, which can only mean their end." }
];
DATA.gv.sheolKJV = [["hell", 31, "var(--flame)"], ["grave", 31, "#7a7a86"], ["pit", 3, "var(--babel)"]];
DATA.gv.whoSays = [
  ["Jesus (Gospels)", 11, 0, "Gehenna 11 times, always to Jewish hearers steeped in Jeremiah and Isaiah"],
  ["James", 1, 0, "The tongue “set on fire by Gehenna” (3:6)"],
  ["Paul’s 13 letters", 0, 1, "Never uses Gehenna (Hades only as a later reading of 1 Cor 15:55); speaks of death, perishing and destruction"],
  ["John’s Gospel and letters", 0, 1, "Never uses Gehenna; contrasts perishing and eternal life"],
  ["Acts", 0, 1, "Hades only in a quotation of Psalm 16, meaning the grave Jesus left"]
];

/* 5 · What the apostles preached */
DATA.gv.sermons = [
  { ref: "Acts 2:14–40", who: "Peter at Pentecost", res: true, judg: false, hell: false, n: "“God raised him up, loosing the pangs of death.”" },
  { ref: "Acts 3:12–26", who: "Peter at the temple", res: true, judg: false, hell: false, n: "“You killed the Author of life, whom God raised from the dead.”" },
  { ref: "Acts 4:8–12", who: "Peter before the council", res: true, judg: false, hell: false, n: "They were annoyed because the apostles were “proclaiming in Jesus the resurrection from the dead” (4:2)." },
  { ref: "Acts 10:34–43", who: "Peter to Cornelius", res: true, judg: true, hell: false, n: "God raised him; he is “judge of the living and the dead”." },
  { ref: "Acts 13:16–41", who: "Paul at Pisidian Antioch", res: true, judg: false, hell: false, n: "“He whom God raised up did not see corruption.”" },
  { ref: "Acts 17:22–31", who: "Paul in Athens", res: true, judg: true, hell: false, n: "God will judge the world by the man he raised from the dead." },
  { ref: "Acts 24:10–21, 25", who: "Paul before Felix", res: true, judg: true, hell: false, n: "“There will be a resurrection of both the just and the unjust.”" },
  { ref: "Acts 26:2–23", who: "Paul before Agrippa", res: true, judg: false, hell: false, n: "“Why is it thought incredible by any of you that God raises the dead?”" }
];

/* 6 · “Eternal” describes results */
DATA.gv.aionios = [
  { t: "Eternal redemption", ref: "Heb 9:12", act: "Christ entered once for all", d: "He does not keep redeeming forever; he redeemed once, and the redemption lasts forever." },
  { t: "Eternal judgment", ref: "Heb 6:2", act: "A judgment given at the end", d: "The judging does not go on forever; its verdict does." },
  { t: "Eternal salvation", ref: "Heb 5:9", act: "Saved by a finished work", d: "The saving act is complete; its result is everlasting." },
  { t: "Eternal fire", ref: "Jude 7", act: "Sodom burned in a day", d: "Sodom is not burning now. Peter says God reduced the cities “to ashes” as an example (2 Pet 2:6)." },
  { t: "Eternal destruction", ref: "2 Thess 1:9", act: "Destroyed at his coming", d: "A destruction that is never reversed." },
  { t: "Eternal punishment", ref: "Matt 25:46", act: "Judged at his throne", d: "The question is not how long but what the punishment is. Scripture’s answer: death, the second death, everlasting in effect (Rom 6:23; Rev 20:14)." }
];

/* 7 · The texts examined */
DATA.gv.cats = [["all", "All texts"], ["fire", "Fire and Gehenna"], ["forever", "“Eternal” and “forever”"], ["dead", "The dead and the soul"], ["picture", "Parables and visions"]];
DATA.gv.texts = [
  { id: "mt2546", cat: "forever", ref: "Matthew 25:46", q: "“These will go away into eternal punishment, but the righteous into eternal life.”",
    pop: "The lost are punished consciously forever, just as the saved live forever.",
    w: [["kolasis", "punishment; originally pruning or cutting off"], ["aiōnios", "of the age to come; everlasting"]],
    orig: "Both outcomes are everlasting; the verse does not say what the punishment consists of. Scripture elsewhere names it: “the wages of sin is death” (Rom 6:23), “destroy both soul and body” (Matt 10:28), “the second death” (Rev 20:14). An everlasting punishment can be an everlasting loss of life, just as “eternal redemption” is a redemption done once with eternal effect (Heb 9:12).",
    strong: "The parallel between “eternal punishment” and “eternal life” is the tradition’s most quoted argument; the reply is that both are everlasting, but one is life and the other its permanent loss." },
  { id: "mk948", cat: "fire", ref: "Mark 9:43–48", q: "“… to go to Gehenna, to the unquenchable fire, ‘where their worm does not die and the fire is not quenched.’”",
    pop: "Hell is a place of fire that burns people forever, and their bodies never stop being eaten.",
    w: [["asbestos", "unquenchable: cannot be put out"], ["skōlēx", "worm, maggot"]],
    orig: "Jesus quotes the last verse of Isaiah (66:24): the righteous “go out and look on the dead bodies (corpses) of the men who rebelled”. The worm and fire are consuming corpses, not tormenting the living. “Unquenchable” fire is fire no one can stop until it has done its work: Jerusalem’s gates were to burn with unquenchable fire (Jer 17:27), and they are not burning today.",
    strong: "The imagery is horrifying and meant to be; the point is that the judgment is total and cannot be resisted." },
  { id: "mt1028", cat: "fire", ref: "Matthew 10:28", q: "“Do not fear those who kill the body but cannot kill the soul. Rather fear him who can destroy both soul and body in Gehenna.”",
    pop: "The soul is immortal; hell is where it suffers forever.",
    w: [["psychē", "soul, life, the person"], ["apollymi", "destroy, perish, kill"]],
    orig: "Jesus says the opposite of an indestructible soul: God can destroy it. People can take this life, but they cannot take away the life God will give in the resurrection. God alone can end the whole person. The same verb, apollymi, is the “perish” of John 3:16.",
    strong: "Some read “destroy” as “ruin”; but in Matthew the word is used of killing (2:13; 12:14; 27:20)." },
  { id: "lk16", cat: "picture", ref: "Luke 16:19–31", q: "The rich man in Hades: “I am in anguish in this flame.”",
    pop: "Jesus describes what happens the moment people die: conscious torment in hell or bliss in heaven.",
    w: [["hadēs", "the grave, the realm of the dead"], ["parabolē", "parable (the setting in Luke 15–16)"]],
    orig: "This is the fifth story in a row (Luke 15–16) told to Pharisees “who were lovers of money” (16:14). It borrows a well-known Jewish tale and its imagery (Abraham’s bosom, a great chasm) to land one point: “If they do not hear Moses and the Prophets, neither will they be convinced if someone should rise from the dead” (16:31). Its details are not literal geography: souls with tongues and fingers, conversations across the gulf, and all before the resurrection and judgment.",
    strong: "Jesus used the imagery without correcting it; even so, a parable teaches its point, not a map of the afterlife." },
  { id: "rv1411", cat: "forever", ref: "Revelation 14:10–11", q: "“The smoke of their torment goes up forever and ever, and they have no rest, day or night.”",
    pop: "The lost are tormented consciously, forever.",
    w: [["kapnos", "smoke"], ["eis aiōnas aiōnōn", "to the ages of ages"]],
    orig: "John is quoting Isaiah’s judgment on Edom: “Night and day it shall not be quenched; its smoke shall go up forever” (Isa 34:10). Edom is not still burning; the rising smoke is the lasting sign of a judgment completed, like the smoke over Sodom (Gen 19:28) and over Babylon (Rev 19:3). The warning is aimed at those who worship the beast.",
    strong: "This is the tradition’s strongest text: “no rest day or night” sounds like continuing experience. Read through Isaiah 34 it describes ceaseless judgment until nothing remains." },
  { id: "rv2010", cat: "forever", ref: "Revelation 20:10, 14–15", q: "“They will be tormented day and night forever … This is the second death, the lake of fire.”",
    pop: "Every lost person will be tormented forever in the lake of fire.",
    w: [["basanizō", "torment"], ["ho thanatos ho deuteros", "the second death"]],
    orig: "Verse 10 names the devil, the beast and the false prophet; the beast and false prophet are symbols of empires and their propaganda. When people are thrown in (20:15) John has just defined the lake: “This is the second death” (20:14; 21:8). Death and Hades go in too, and they cannot be tormented; they are ended. The lake’s meaning for humans is death, final and permanent.",
    strong: "Torment language is explicit for the devil and his agents; the text itself calls the outcome for people “the second death”." },
  { id: "jude7", cat: "forever", ref: "Jude 7", q: "Sodom and Gomorrah “serve as an example by undergoing a punishment of eternal fire.”",
    pop: "Eternal fire means burning that never ends.",
    w: [["pyr aiōnion", "eternal fire"], ["deigma", "example, sample"]],
    orig: "Jude’s own example defines the term: Sodom is not burning today. Peter describes the same event: God condemned the cities “to extinction, reducing them to ashes … an example of what is going to happen to the ungodly” (2 Pet 2:6). Eternal fire is fire from God whose result is permanent.",
    strong: "Some argue Jude means Sodom’s people still suffer; Jude’s point is the visible, lasting example." },
  { id: "2th19", cat: "forever", ref: "2 Thessalonians 1:9", q: "“They will suffer the punishment of eternal destruction, away from the presence of the Lord.”",
    pop: "The lost exist forever, separated from God.",
    w: [["olethros", "destruction, ruin, death"], ["apo prosōpou", "from the face of"]],
    orig: "The punishment is destruction. “From the presence of the Lord and from the glory of his might” quotes Isaiah 2:10, 19, 21, where people flee “from before the terror of the Lord”: the destruction comes from his face at his appearing. It is everlasting because it is never reversed.",
    strong: "“Away from the presence” can be read as separation; but the phrase in Isaiah describes the source of the judgment." },
  { id: "dn122", cat: "dead", ref: "Daniel 12:2", q: "“Some to everlasting life, and some to shame and everlasting contempt.”",
    pop: "Some live forever in bliss and others forever in conscious shame.",
    w: [["dērāʾôn", "contempt, abhorrence"], ["yāšēn", "sleep"]],
    orig: "First notice the frame: the dead “sleep in the dust of the earth” until they awake. The word for contempt, dērāʾôn, occurs only once more, in Isaiah 66:24, where the corpses of the rebels are “an abhorrence to all flesh”. The contempt is felt by those who look on; it is a lasting disgrace, not necessarily lasting consciousness.",
    strong: "Some awake to shame; the judgment is real and conscious at least for a time." },
  { id: "mt1342", cat: "fire", ref: "Matthew 13:40–42", q: "“Throw them into the fiery furnace. In that place there will be weeping and gnashing of teeth.”",
    pop: "Weeping and gnashing of teeth proves endless conscious suffering.",
    w: [["kaminos", "furnace, kiln"], ["brygmos", "gnashing (in rage)"]],
    orig: "In the parable the weeds are gathered and “burned with fire” (13:40): they are consumed. Gnashing of teeth in Scripture is rage at the righteous (Ps 37:12; Acts 7:54); Psalm 112:10 shows its end: “The wicked man sees it and is angry; he gnashes his teeth and melts away; the desire of the wicked will perish.”",
    strong: "Judgment will include real anguish; the question is whether it lasts forever, and the imagery says the weeds are burned up." },
  { id: "mt2541", cat: "fire", ref: "Matthew 25:41; 18:8", q: "“Depart from me, you cursed, into the eternal fire prepared for the devil and his angels.”",
    pop: "God made hell to torment human souls forever.",
    w: [["hētoimasmenon", "prepared"], ["pyr aiōnion", "eternal fire"]],
    orig: "The fire was “prepared for the devil and his angels”, not for humanity. It is “eternal” as Sodom’s fire was eternal (Jude 7): God’s fire of the age to come, final in its result. Those who share the devil’s rebellion share his end.",
    strong: "The verse does show that humans can share the devil’s judgment." },
  { id: "is3314", cat: "fire", ref: "Isaiah 33:14", q: "“Who among us can dwell with the consuming fire? Who among us can dwell with everlasting burnings?”",
    pop: "Proof that hell is everlasting burning.",
    w: [["ʾēš ʾôkēlâ", "consuming fire"], ["môqdê ʿôlām", "everlasting burnings"]],
    orig: "Read the answer in the next verse: “He who walks righteously and speaks uprightly … he will dwell on the heights” (33:15–16). The everlasting burning is God himself, “a consuming fire” (Heb 12:29; Deut 4:24). The question is who can live in God’s holy presence, not where the lost are sent.",
    strong: "Little: the context settles it." },
  { id: "lk2343", cat: "dead", ref: "Luke 23:43", q: "“Truly, I say to you, today you will be with me in paradise.”",
    pop: "At death the soul goes straight to heaven.",
    w: [["sēmeron", "today"], ["paradeisos", "garden, paradise"]],
    orig: "Greek manuscripts had no punctuation, so the comma is a translator’s choice. Jesus himself did not go to heaven that day: he lay in the tomb and three days later said, “I have not yet ascended to the Father” (John 20:17). The thief asked to be remembered “when you come into your kingdom”, and Jesus promised him a place in the restored garden.",
    strong: "Honestly: Luke never elsewhere attaches “today” to “I say to you”, so most scholars keep the comma before “today”. Even then, “paradise” is the garden of God, and the full hope is the kingdom the thief asked for." },
  { id: "2co58", cat: "dead", ref: "2 Corinthians 5:1–8", q: "“We would rather be away from the body and at home with the Lord.”",
    pop: "When you die your soul leaves your body and goes to be with Jesus; that is the goal.",
    w: [["gymnos", "naked, unclothed"], ["ependyomai", "to be further clothed"]],
    orig: "Paul’s goal is the resurrection body: “we groan, longing to put on our heavenly dwelling … not that we would be unclothed, but that we would be further clothed, so that what is mortal may be swallowed up by life” (5:2–4). He has just said “he who raised the Lord Jesus will raise us also” (4:14). For someone asleep in death, the next moment they know is the Lord’s presence at the resurrection.",
    strong: "Paul does prefer to be “at home with the Lord”; readers differ on whether he expects a conscious interval, but his stated hope is to be clothed, not unclothed." },
  { id: "ph123", cat: "dead", ref: "Philippians 1:21–23", q: "“My desire is to depart and be with Christ, for that is far better.”",
    pop: "Paul expected to go to heaven at death.",
    w: [["analyō", "to depart, break camp, return"]],
    orig: "In the same letter Paul says what he is reaching for: “that by any means possible I may attain the resurrection from the dead” (3:11), and “we await a Saviour … who will transform our lowly body” (3:20–21). Death is “far better” than suffering because, for the sleeper, the next waking is with Christ.",
    strong: "Paul expects to be with Christ; how he experiences the interval is debated." },
  { id: "rv69", cat: "picture", ref: "Revelation 6:9–10", q: "“I saw under the altar the souls of those who had been slain … They cried out.”",
    pop: "Souls of the dead are conscious in heaven now.",
    w: [["psychē", "soul, life"], ["thysiastērion", "altar"]],
    orig: "This is a vision full of symbols (lambs with seven horns, horses of colours). Under the altar is where the blood of sacrifices was poured (Lev 4:7): their life-blood has been poured out as an offering. Their cry echoes Abel, whose blood “is crying to me from the ground” (Gen 4:10). They are told to “rest a little longer”.",
    strong: "The vision does show the martyrs held safe by God; it is not a literal description of the dead’s present state." },
  { id: "1pt319", cat: "picture", ref: "1 Peter 3:18–20", q: "Christ “went and proclaimed to the spirits in prison, because they formerly did not obey … in the days of Noah.”",
    pop: "Christ visited a hell of departed human souls.",
    w: [["pneumata", "spirits (usually angels or spirits, not human dead)"], ["phylakē", "prison"]],
    orig: "Peter is thinking of the disobedient spirits of Noah’s day, the angels “kept in chains” (2 Pet 2:4; Jude 6). Christ’s victory was proclaimed to them. The passage is about Christ’s triumph over the powers (3:22), not a chamber of human souls.",
    strong: "This is one of the hardest texts in the New Testament; several readings exist, none of which require immortal human souls." },
  { id: "mt173", cat: "picture", ref: "Matthew 17:1–9", q: "Moses and Elijah appeared, talking with Jesus.",
    pop: "Proof that the dead are alive in heaven.",
    w: [["horama", "vision"]],
    orig: "Jesus calls it a “vision” (horama, 17:9). It previews “the Son of Man coming in his kingdom” (16:28): Elijah was taken up without dying, and Moses’ body was the subject of a dispute (Jude 9). It shows the glory of the kingdom to come.",
    strong: "It shows that Moses and Elijah are in God’s keeping; it is a revelation of the kingdom, not a report on all the dead." },
  { id: "ec127", cat: "dead", ref: "Ecclesiastes 12:7", q: "“The dust returns to the earth as it was, and the spirit returns to God who gave it.”",
    pop: "At death the immortal soul goes back to God.",
    w: [["rûaḥ", "breath, wind, spirit"]],
    orig: "This is Genesis 2:7 run backwards: dust to dust, breath back to the God who gave it. The same writer says humans and animals “all have the same breath” and “all go to one place” (3:19–20). The breath is God’s life-power, not a conscious person; Psalm 104:29 uses it of animals: “when you take away their breath, they die and return to their dust.”",
    strong: "Little, read in Ecclesiastes’ own terms." },
  { id: "lk2038", cat: "dead", ref: "Luke 20:37–38", q: "“He is not God of the dead, but of the living, for all live to him.”",
    pop: "The dead are alive in heaven now.",
    w: [["anastasis", "resurrection"]],
    orig: "Jesus is answering people who deny the resurrection, and he says so: “that the dead are raised, even Moses showed” (20:37). Because God will raise them, he still calls himself their God: they “live to him”, from the standpoint of his promise.",
    strong: "Some see a present life with God implied; Jesus’ own stated conclusion is the resurrection." }
];

/* 8 · Death’s career across the story (illustrative) */
DATA.gv.arc = [
  ["Gen 2:17", "Threatened", 5, "Death is named as the penalty."],
  ["Gen 3; Rom 5:12", "Enters", 55, "Through one man sin entered, and death through sin."],
  ["Rom 5:14", "Reigns", 95, "Death reigned from Adam to Moses and beyond."],
  ["Heb 2:15", "Enslaves", 100, "Humanity held in lifelong slavery by the fear of death."],
  ["Acts 2:24", "Cannot hold Jesus", 60, "God raised him, “because it was not possible for him to be held by it”."],
  ["2 Tim 1:10", "Abolished in principle", 40, "Christ abolished death and brought life and immortality to light."],
  ["Rev 1:18", "Keys taken", 30, "Christ holds the keys of Death and Hades."],
  ["1 Cor 15:52–54", "Swallowed up", 8, "The dead are raised imperishable; death is swallowed up in victory."],
  ["Rev 20:14", "Thrown in the lake", 2, "Death and Hades are thrown into the lake of fire."],
  ["Rev 21:4", "No more", 0, "Death shall be no more."]
];

/* 9 · Two pictures of what happens */
DATA.gv.popular = ["You die", "Your soul leaves the body", "Instantly in heaven or hell", "Body stays dead (an afterthought)", "Forever: bliss or torment"];
DATA.gv.biblical = ["You die (return to dust)", "Sleep in the dust", "The trumpet: bodies raised", "Judgment by Christ", "Eternal life, or the second death", "Death itself destroyed"];

/* 10 · Comparison */
DATA.gv.compare = [
  ["The problem", "Your soul will burn forever in hell", "The sentence of death: back to dust (Gen 2:17; 3:19; Rom 6:23)"],
  ["What a human is", "An immortal soul living in a body", "A living soul: dust animated by God’s breath (Gen 2:7)"],
  ["What death is", "The doorway to the afterlife", "The last enemy; a sleep until the resurrection (1 Cor 15:26; John 11:11)"],
  ["Immortality", "Everyone already has it", "God alone has it; we seek it and put it on (1 Tim 6:16; Rom 2:7; 1 Cor 15:53)"],
  ["Salvation", "Escape from hellfire", "Rescue from the grave: life instead of perishing (John 3:16; Hos 13:14)"],
  ["The hope", "Going to heaven when you die", "The resurrection of the body (1 Thess 4:16; 1 Cor 15:52)"],
  ["The end of the wicked", "Endless conscious torment", "The second death: destruction of soul and body (Matt 10:28; Rev 20:14)"],
  ["The ending", "Heaven and hell side by side forever", "Death destroyed: no more death (Rev 21:4)"],
  ["The motive", "Fear of punishment", "Freedom from the fear of death (Heb 2:15)"]
];
DATA.gv.coverage = [
  ["Avoiding hell", 1, .25],
  ["Going to heaven at death", .95, .3],
  ["Death as the enemy", .3, 1],
  ["Resurrection of the body", .35, 1],
  ["Immortality as God’s gift", .1, .9],
  ["Death abolished", .2, 1]
];

/* 11 · How the change happened */
DATA.gv.history = [
  { era: "c. 380 BC", t: "The immortal soul", who: "Plato, Phaedo", d: "Socrates dies calmly because the soul is immortal and death frees it from the prison of the body. This idea, not the Old Testament, is the root of the deathless soul." },
  { era: "2nd–1st c. BC", t: "Greek ideas enter Judaism", who: "Wisdom of Solomon; 4 Maccabees", d: "Some Greek-speaking Jewish writings begin to speak of immortal souls, alongside the older Hebrew hope of resurrection (Dan 12:2)." },
  { era: "c. AD 180", t: "Immortality as a gift", who: "Theophilus of Antioch; Irenaeus", d: "Theophilus writes that humans were made neither mortal nor immortal by nature, but capable of either. Irenaeus says life is not ours by nature but given by God." },
  { era: "c. 210", t: "Plato baptised", who: "Tertullian, On the Resurrection of the Flesh", d: "Tertullian appeals to “the opinion of a Plato, when he declares ‘Every soul is immortal’”. If every soul lasts forever, the lost must suffer forever." },
  { era: "c. 426", t: "Unending torment fixed", who: "Augustine, City of God, book 21", d: "Augustine defends unending bodily torment at length. His authority shapes Western teaching for a thousand years." },
  { era: "c. 1320", t: "Hell mapped", who: "Dante, Inferno", d: "Nine circles of punishment become the picture of hell in the Western imagination." },
  { era: "1513", t: "Declared dogma", who: "Fifth Lateran Council", d: "The council declares the soul immortal and condemns those who deny it." },
  { era: "1531", t: "A Reformer objects", who: "William Tyndale, Answer to Sir Thomas More", d: "“In putting departed souls in heaven, hell, and purgatory, you destroy the arguments wherewith Christ and Paul prove the resurrection.”" },
  { era: "1741", t: "Preaching fear", who: "Jonathan Edwards, Sinners in the Hands of an Angry God", d: "Revival preaching pictures sinners dangling over the flames. Escape from hell becomes the gospel’s main appeal." },
  { era: "1982–2000", t: "Evangelicals reconsider", who: "Edward Fudge (1982); John Stott (1988); Evangelical Alliance report (2000)", d: "Fudge’s The Fire That Consumes and Stott’s Essentials argue that the lost are finally destroyed. The Evangelical Alliance’s The Nature of Hell recognises this as a significant minority evangelical view." }
];
DATA.gv.right = [
  ["Judgment is real", "Heb 9:27; Rom 2:5–8", "Scripture warns seriously of a coming judgment, and evangelical preaching takes that seriously."],
  ["The stakes are eternal", "Matt 25:46; John 3:36", "The outcome is final and permanent: everlasting life or its everlasting loss."],
  ["Only Christ saves", "Acts 4:12; John 14:6", "Rescue from death comes through Jesus alone, as evangelicals have always insisted."]
];

/* 12 · Objections */
DATA.gv.objections = [
  { k: "serious", q: "“If there is no everlasting torment, what did Jesus save us from?”", refs: "John 3:16; Rom 6:23; Heb 2:14–15",
    not: "No one is saying there is nothing to be saved from.",
    a: "He saved us from death: from perishing forever and from the one who held the power of death. Scripture names the alternative to eternal life as perishing, destruction and the second death. Losing everlasting life with God is an infinite loss." },
  { k: "serious", q: "“Doesn’t this make sin less serious?”", refs: "Rom 6:23; Luke 12:47–48; Heb 10:31",
    not: "No one is denying a fearful judgment.",
    a: "The penalty Scripture names is death, the very thing Christ had to die to undo. Jesus also teaches degrees of punishment (“a severe beating … a light beating”) before the end. A just penalty is measured by God’s word, not by how frightening we can make it." },
  { k: "serious", q: "“Revelation 14:11 and 20:10 say ‘forever and ever’.”", refs: "Isa 34:9–10; Rev 19:3; 20:14",
    not: "These are real texts and deserve careful reading.",
    a: "Revelation 14:11 quotes Isaiah 34, where Edom’s smoke rises forever, though Edom is not burning. Revelation 20:10 names the devil and two symbolic beasts; for humans the text calls the lake “the second death”. Honest readers on both sides count these as the hardest texts." },
  { k: "straw", q: "“Jesus talked about hell more than about heaven.”", refs: "Matt 4:17; Luke 4:43",
    not: "This is a popular statistic that does not hold up.",
    a: "Gehenna appears 11 times on Jesus’ lips. The kingdom of God or of heaven appears over 100 times in the Gospels. His central message was the kingdom." },
  { k: "serious", q: "“Weeping and gnashing of teeth proves conscious suffering.”", refs: "Ps 37:12, 20; 112:10; Matt 13:40",
    not: "Judgment will involve real anguish.",
    a: "Gnashing of teeth is rage at God’s people. Psalm 112:10 shows where it ends: the wicked “gnashes his teeth and melts away”. The parable says the weeds are burned up." },
  { k: "serious", q: "“The dead are with Christ now, not asleep.”", refs: "Phil 1:23; 2 Cor 5:8; 1 Thess 4:13–16",
    not: "Believers who die are safe in Christ; nothing can separate them from his love (Rom 8:38).",
    a: "Scripture’s own word for the dead in Christ is “asleep”, and its comfort is that they will rise. Whatever one concludes about the interval, the New Testament hope is not the soul’s departure but the body’s resurrection." },
  { k: "straw", q: "“This is a fringe teaching outside historic Christianity.”", refs: "1 Tim 6:16; 2 Tim 1:10",
    not: "This assumes only one view has ever been held.",
    a: "Theophilus and Irenaeus spoke of immortality as a gift; Tyndale opposed the doctrine of departed souls; John Stott and many evangelical scholars have argued that the lost are finally destroyed, and the Evangelical Alliance recognised it as a significant evangelical view." }
];
DATA.gv.study = [
  { t: "Dust, breath and life", q: ["Read Genesis 2:7 and Ecclesiastes 12:7 side by side. What does each say a human is?", "Romans 2:7 says people seek immortality. Why would anyone seek what they already have?"] },
  { t: "Death the enemy", q: ["Trace death from Genesis 2:17 to Revelation 21:4. Where is it defeated, and when is it finally destroyed?", "How would your funeral sermon change if resurrection, not departure, were the main hope?"] },
  { t: "Reading hard texts", q: ["Choose one text from the examiner. What does the Old Testament passage it quotes add?", "Which texts still feel strongest for everlasting torment, and why?"] }
];
DATA.gv.memory = [
  ["1 Corinthians 15:54–55", "“Death is swallowed up in victory. O death, where is your victory? O death, where is your sting?”"],
  ["Revelation 21:4", "“He will wipe away every tear from their eyes, and death shall be no more.”"],
  ["2 Timothy 1:10", "“Our Saviour Christ Jesus … abolished death and brought life and immortality to light through the gospel.”"],
  ["Romans 6:23", "“The wages of sin is death, but the free gift of God is eternal life in Christ Jesus our Lord.”"]
];
DATA.quiz.push(
  { q: "The Hebrew word Sheol most basically means…", a: ["A place of fire", "The grave, the realm of the dead", "Heaven", "Purgatory"], c: 1, x: "Everyone, righteous and wicked, goes to Sheol (Gen 37:35; Eccl 9:10). The King James Version rendered it “grave” 31 times and “hell” 31 times." },
  { q: "According to 1 Timothy 6:16, who alone has immortality?", a: ["Every human soul", "God", "The angels", "The saints in heaven"], c: 1, x: "God “alone has immortality”. Believers “put on immortality” at the resurrection (1 Cor 15:53)." },
  { q: "In Genesis 2:7 the man…", a: ["Received an immortal soul", "Became a living soul", "Was a spirit in a body", "Was made from light"], c: 1, x: "“The Lord God formed the man of dust … breathed into his nostrils the breath of life, and the man became a living soul (nep̄eš).”" }
);
DATA.web.nodes.push({ id: "grave", n: "Escaping the grave", g: 4, d: "The gospel rescues from death, the last enemy, into resurrection life: death is swallowed up (Gen 2:17; 1 Cor 15:54; Rev 21:4)." });
DATA.web.edges.push(
  ["grave", "eden", "“You shall surely die” (Gen 2:17)"],
  ["grave", "serpent", "The first lie: “You will not surely die” (Gen 3:4)"],
  ["grave", "blood", "Through death he destroyed the power of death (Heb 2:14)"],
  ["grave", "jesus", "“I am the resurrection and the life” (John 11:25)"],
  ["grave", "newjer", "Death shall be no more (Rev 21:4)"]
);
DATA.gv.glossary = [
  { w: "šeʾôl (Sheol)", t: "The grave", d: "The realm of the dead where all go; silent and dark (Eccl 9:10)." },
  { w: "nep̄eš", t: "Soul, living being", d: "The whole living person or creature; “man became a living soul” (Gen 2:7)." },
  { w: "rûaḥ / nešāmâ", t: "Breath, spirit", d: "God’s life-breath in every creature (Ps 104:29; Eccl 12:7)." },
  { w: "hadēs", t: "Hades", d: "The Greek equivalent of Sheol: the grave (Acts 2:27)." },
  { w: "geenna", t: "Gehenna", d: "The Valley of Hinnom, Jeremiah’s Valley of Slaughter; image of final destruction (Matt 10:28)." },
  { w: "athanasia", t: "Immortality, deathlessness", d: "Used three times: God alone has it (1 Tim 6:16); we put it on (1 Cor 15:53–54)." },
  { w: "aiōnios", t: "Eternal, of the age to come", d: "Often describes a result that lasts forever: eternal redemption, eternal judgment (Heb 9:12; 6:2)." },
  { w: "apollymi", t: "Destroy, perish", d: "The “perish” of John 3:16 and the “destroy” of Matthew 10:28." }
];
if (DATA.sn && DATA.sn.hub) DATA.sn.hub.push({ n: "XIII", t: "Escaping the Grave", f: "grave.html", c: "eden", d: "The gospel rescues from death into resurrection: the last enemy destroyed so heaven and earth can share one life (1 Cor 15:26)." });
