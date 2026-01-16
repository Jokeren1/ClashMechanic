function finalPowerCheck(skill, sanity, coinsAvailable)
{
    let finalPower = skill.basePower;
    const factor = 0.01; // Each point of sanity changes head chance by 1%

    // Clamp sanity first
    const clampedSanity = Math.max(-45, Math.min(45, sanity));

    // Calculate head chance based on sanity, then clamp to 5%-95%
    let headChance = 0.5 + (clampedSanity * factor);
    headChance = Math.max(0.05, Math.min(0.95, headChance));

    // Apply coin flips
    for(let i = 0; i < coinsAvailable; i++)
    {
        if(Math.random() < headChance)
        {
            finalPower += skill.powerPerHeads;
        }
    }
    return finalPower;
}

export { finalPowerCheck };
