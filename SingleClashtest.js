const yiSkill =
{
    basePower: 4,
    powerPerHeads: 7,
    coinAmount: 1
};

const peccSkill =
{
    basePower: 1,
    powerPerHeads: 10,
    coinAmount: 1
};

function testClash(skill)
{
    let finalPower = skill.basePower;
    let headChance = 0.5; 

    for(let i = 0; i < skill.coinAmount; i++)
    {
        if(Math.random() < headChance)
        {
            finalPower += skill.powerPerHeads;
        }
    }
    return finalPower;
}

playerPower = testClash(yiSkill);
opponentPower = testClash(peccSkill);

if(playerPower > opponentPower)
{
    console.log("Player wins the clash!");
}
else if(playerPower < opponentPower)
{
    console.log("Opponent wins the clash!");
}