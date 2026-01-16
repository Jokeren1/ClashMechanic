function getRandomSkill(skills)
{
    const randomGen = Math.floor(Math.random() * 6 ) + 1; // Random number between 1 and 6
    if (randomGen <= 3)
    {
        return skills[0] // First skill
    }
    else if (randomGen <= 5)
    {
        return skills[1] // Second skill
    }
    else
    {
        return skills[2] // Third skill
    }
}

function getRandomBossSkill(skills)
{
    const randomBossGen = Math.floor(Math.random() * skills.length); // Random number between 0 and length of skills - 1
    return skills[randomBossGen]; // Random skill from boss
}

export { getRandomSkill, getRandomBossSkill };