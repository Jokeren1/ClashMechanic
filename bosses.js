// Papa Bongy (hp: 706)
const skill1 = {name: "Kgh!", basePower: 5, powerPerHeads: 3, coinAmount: 2};
const skill2 = {name: "Khk", basePower: 5, powerPerHeads: 2, coinAmount: 4};
const skill3 = {name: "Keghgh!", basePower: 8, powerPerHeads: 6, coinAmount: 1};

// Brazen Bull - Tearful (hp: 788)
const skill4 = {name: "Ram", basePower: 4, powerPerHeads: 5, coinAmount: 2};
const skill5 = {name: "Pin Down", basePower: 4, powerPerHeads: 10, coinAmount: 1};
const skill6 = {name: "Charge In", basePower: 5, powerPerHeads: 4, coinAmount: 3};
const skill7 = {name: "Overflowing Sorrow", basePower: 7, powerPerHeads: 4, coinAmount: 1};
const skill8 = {name: "Heated Cries", basePower: 8, powerPerHeads: 10, coinAmount: 1};
const skill9 = {name: "Heated Screams", basePower: 4, powerPerHeads: 8, coinAmount: 2};

// Ricardo (hp: 845)
const skill10 = {name: "Punching", basePower: 3, powerPerHeads: 2, coinAmount: 3};
const skill11 = {name: "Kicking", basePower: 3, powerPerHeads: 3, coinAmount: 3};
const skill12 = {name: "Watch Your Back!", basePower: 10, powerPerHeads: 6, coinAmount: 2};
const skill13 = {name: "Assemble", basePower: 6, powerPerHeads: 8, coinAmount: 1};
const skill14 = {name: "MY HAIR COUPOOOOOOOOOOONS!!!", basePower: 20, powerPerHeads: 8, coinAmount: 1};

// Jia Qiu (hp: 1000)
const skill15 = {name: "Question (問)", basePower: 4, powerPerHeads: 7, coinAmount: 1};
const skill16 = {name: "Answer (答)", basePower: 3, powerPerHeads: 8, coinAmount: 1};
const skill17 = {name: "Act Not With Impropriety (非禮勿動)", basePower: 5, powerPerHeads: 4, coinAmount: 2};
const skill18 = {name: "Thunderstrike", basePower: 4, powerPerHeads: 8, coinAmount: 1};
const skill19 = {name: "Cut them Down, Mao", basePower: 4, powerPerHeads: 6, coinAmount: 2};
const skill20 = {name: "I Must Push You Further", basePower: 5, powerPerHeads: 5, coinAmount: 4};

const bosses = [
{
    id: "Papa Bongy", // 0 
    sanity: 0,
    health: 706,
    skills: [skill1, skill2, skill3]
},
{
    id: "Brazen Bull - Tearful", // 1
    sanity: 0,
    health: 788,
    skills: [skill4, skill5, skill6, skill7, skill8, skill9]
},
{
    id: "Ricardo", // 2
    sanity: 0,
    health: 845,
    skills: [skill10, skill11, skill12, skill13, skill14]
},
{
    id: "Jia Qiu", // 3
    sanity: 0,
    health: 1000,
    skills: [skill15, skill16, skill17, skill18, skill19, skill20]
},
];

export { bosses };