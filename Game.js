import { bosses } from './bosses.js';
import { characters } from './Sinners.js';
import { getRandomSkill, getRandomBossSkill } from './skillGeneration.js';
import { finalPowerCheck } from './Clash.js';
import { sanityGain, sanityLost } from './Sanity.js';
import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Helper function to ask a question and return a promise
function askQuestion(question) 
{
    return new Promise(resolve => rl.question(question, resolve));
}

// Display character menu
function displayCharacters() 
{
    console.log("Select your Sinner:");
    characters.forEach((char, i) => {
        console.log(`${i + 1}. ${char.id} (HP: ${char.health})`);
    });
}

// Display boss menu
function displayBosses() 
{
    console.log("Select the Boss to fight against:");
    bosses.forEach((boss, i) => {
        console.log(`${i + 1}. ${boss.id} (HP: ${boss.health})`);
    });
}

// Main game loop
async function gameLoop() 
{
    while (true) 
    {
        // -------- Character selection --------
        displayCharacters();
        const charChoice = Number(await askQuestion("\nEnter the number of your choice: ")) - 1;
        const selectedCharacter = characters[charChoice];
        console.log(`You selected: ${selectedCharacter.id}\n`);

        // -------- Boss selection --------
        displayBosses();
        const bossChoice = Number(await askQuestion("\nEnter the number of your choice: ")) - 1;
        const selectedBoss = bosses[bossChoice];
        console.log(`You selected to fight against: ${selectedBoss.id}\n`);

        // -------- Combat loop --------
        while (selectedCharacter.health > 0 && selectedBoss.health > 0) 
        {
            // Generate skills
            const playerSkill1 = getRandomSkill(selectedCharacter.skills);
            const playerSkill2 = getRandomSkill(selectedCharacter.skills);
            const bossSkill = getRandomBossSkill(selectedBoss.skills);

            console.log("\nYour choosable skills:");
            console.log(`1. ${playerSkill1.name} | BP: ${playerSkill1.basePower}, +${playerSkill1.powerPerHeads}, Coins: ${playerSkill1.coinAmount}`);
            console.log(`2. ${playerSkill2.name} | BP: ${playerSkill2.basePower}, +${playerSkill2.powerPerHeads}, Coins: ${playerSkill2.coinAmount}`);
            console.log("\nBoss's skill:");
            console.log(`${bossSkill.name} | BP: ${bossSkill.basePower}, +${bossSkill.powerPerHeads}, Coins: ${bossSkill.coinAmount}`);
            
            // Player chooses skill
            const skillAnswer = Number(await askQuestion("\nSelect a skill to use (1 or 2): "));
            const selectedPlayerSkill = skillAnswer === 1 ? playerSkill1 : playerSkill2;

            // Initialize coins for this clash only
            let playerCoins = selectedPlayerSkill.coinAmount;
            let bossCoins = bossSkill.coinAmount;
            let clashCount = 0;

            console.log("\nClash begins!");
            while (playerCoins > 0 && bossCoins > 0) 
            {
                clashCount++;
                const playerPower = finalPowerCheck(selectedPlayerSkill, selectedCharacter.sanity, playerCoins);
                const bossPower = finalPowerCheck(bossSkill, 0, bossCoins);

                console.log(`Clash ${clashCount}: Player ${playerPower} vs Boss ${bossPower}`);

                if (playerPower > bossPower) 
                {
                    bossCoins--;
                    console.log("Boss loses a coin. Boss's Coins left:", bossCoins);
                } 
                else if (bossPower > playerPower) 
                {
                    playerCoins--;
                    console.log("You lose a coin. Your Coins left:", playerCoins);
                } 
                else 
                {
                    console.log("Tie! No coins lost.");
                }
            }

            // Clash resolution
            if (playerCoins === 0 && bossCoins === 0) 
            {
                console.log("Clash ended in a tie!");
            } 
            else if (playerCoins === 0)
            {
                console.log("You lost the clash!");
                selectedCharacter.sanity = sanityLost(selectedCharacter.sanity);
                selectedCharacter.health -= finalPowerCheck(bossSkill, 0, bossSkill.coinAmount);
            } 
            else 
            {
                console.log("You won the clash!");
                selectedCharacter.sanity = sanityGain(clashCount, selectedCharacter.sanity);
                selectedBoss.health -= finalPowerCheck(selectedPlayerSkill, selectedCharacter.sanity, selectedPlayerSkill.coinAmount);
            }

            console.log(`Player HP: ${selectedCharacter.health}, Sanity: ${selectedCharacter.sanity}`);
            console.log(`Boss HP: ${selectedBoss.health}`);
        }

        // -------- Fight ended menu --------
        console.log("\n--- Fight ended! ---");
        console.log(selectedCharacter.health <= 0 ? "You lost!" : "You won!");

        console.log("\n1. Retry the same fight");
        console.log("2. Change characters/boss");
        console.log("3. Quit game");
        const menuChoice = Number(await askQuestion("\nEnter your choice: "));

        if (menuChoice === 1) 
        {
            // Reset HP and sanity for a retry
            selectedCharacter.health = characters[charChoice].health;
            selectedCharacter.sanity = 0;
            selectedBoss.health = bosses[bossChoice].health;
            continue; // restart same fight
        } 
        else if (menuChoice === 2) 
        {
            continue; // go back to character/boss selection
        } 
        else 
        {
            console.log("Thanks for playing!");
            rl.close();
            break;
        }
    }
}

// Start the game
gameLoop();
