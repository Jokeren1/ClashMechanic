// The Index Proselyte: Faust skills (hp: 218)
const skill1 = {name: "Unerringly, As the Precript Demands", basePower: 3, powerPerHeads: 4, coinAmount: 2};
const skill2 = {name: "Undertake the Prescript, Again Undertake", basePower: 4, powerPerHeads: 4, coinAmount: 3};
const skill3 = {name: "As the Prescript Demands, You will be Eliminated", basePower: 5, powerPerHeads: 4, coinAmount: 3};

// The Index Proxy - Effloresced E.G.O:: Procuration Don Quixote skills (hp: 219)
const skill4 = {name: "Let These Hands be the Proxy with Which…", basePower: 4, powerPerHeads: 4, coinAmount: 2};
const skill5 = {name: "Procuration: Engrave", basePower: 5, powerPerHeads: 4, coinAmount: 3};
const skill6 = {name: "Procuration: Annihilate", basePower: 5, powerPerHeads: 3, coinAmount: 4};

// The Thumb East Capo IIII Meursault skills (hp: 251)
const skill7 = {name: "Double Slash - Blast [爆]", basePower: 4, powerPerHeads: 4, coinAmount: 2};
const skill8 = {name: "Triple Slash - Blast [爆]", basePower: 4, powerPerHeads: 4, coinAmount: 3};
const skill9 = {name: "Savage Tigerslayer's Perfected Flurry of Blades [超絕猛虎殺擊亂斬]", basePower: 3, powerPerHeads: 3, coinAmount: 5};

// Heishou Pack - Wu Branch Adept Yi Sang skills (hp: 271)
const skill10 = {name: "Cut Down and Trample", basePower: 3, powerPerHeads: 4, coinAmount: 2};
const skill11 = {name: "Crescent Blade Strike [月刀擊]", basePower: 4, powerPerHeads: 5, coinAmount: 2};
const skill12 = {name: "Obsidian Stormrider's Crescent Decapitator [黑風馬脚月斬]", basePower: 5, powerPerHeads: 3, coinAmount: 4};

const characters = [
{
    id: "The Index Proselyte: Faust", // 0
    sanity: 0,
    health: 218,
    skills: [skill1, skill2, skill3]
},
{
    id: "The Index Proxy - Effloresced E.G.O:: Procuration Don Quixote", // 1
    sanity: 0,
    health: 219,
    skills: [skill4, skill5, skill6]
},
{
    id: "The Thumb East Capo IIII Meursault", // 2
    sanity: 0,
    health: 251,
    skills: [skill7, skill8, skill9]
},
{
    id: "Heishou Pack - Wu Branch Adept Yi Sang", // 3
    sanity: 0,
    health: 271,
    skills: [skill10, skill11, skill12]
}
];

export { characters };