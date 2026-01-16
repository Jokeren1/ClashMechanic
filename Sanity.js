function sanityGain(clashCount, sanity) 
{
    const baseGain = 10; // base gain per clash
    let totalGain = baseGain * (1 + clashCount * 0.25); // extra gain based on clash count

    let newSanity = sanity + totalGain;

    // Clamp sanity to max +45
    if (newSanity > 45) newSanity = 45;

    return newSanity;
}

function sanityLost(sanity) 
{
    const lostAmount = 5; // fixed sanity lost per clash

    let newSanity = sanity - lostAmount;

    // Clamp sanity to min -45
    if (newSanity < -45) newSanity = -45;

    return newSanity;
}

export { sanityGain, sanityLost };
