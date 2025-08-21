const readline = require('readline');
const fs = require('fs').promises;
require('colors');

async function loadWords(filename) {
    try {
        const data = await fs.readFile(filename, 'utf-8');
        return data.split('\n').map(w => w.trim()).filter(w => w.length > 0);
    } catch (e) {
        console.log("Eroare la citirea fisierului:", e);
        return ["default"];
    }
}

async function startGame() {
    const words = await loadWords('words.txt');
    const word = words[Math.floor(Math.random() * words.length)];
    let hiddenWord = Array(word.length).fill("_");
    let attemptsLeft = 5;
    let guessedLetters = [];

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    const checkAttempts = (attemptsLeft, word) => {
        if (attemptsLeft < 1) {
            console.log(`Ai pierdut. Cuvantul era: ${word}`.red);
            rl.close();
            return;
        }

        return true;
    };

    const game = () => {
        if (!checkAttempts(attemptsLeft, word)) return;

        console.log("\nCuvantul: " + hiddenWord.join(""));
        console.log("Litere incercate: " + guessedLetters.join(","));
        console.log("Incercari ramase: " + attemptsLeft);


        rl.question("Introdu o litera: ", answer => {
            let letter = answer.toLowerCase();

            // if (!checkAttempts(attemptsLeft, word)) return;

            if (letter.length !== 1 || !/[a-z]/.test(letter)) {
                attemptsLeft--;
                console.log("Introdu o singura litera valida.".red);
                game();
                return;
            }

            if (guessedLetters.includes(letter)) {
                attemptsLeft--;
                console.log("Ai mai incercat aceasta litera deja!".yellow);
                game();
                return;
            }

            guessedLetters.push(letter);

            if (word.includes(letter)) {
                for (let i = 0; i < word.length; i++) {
                    if (word[i] === letter) {
                        hiddenWord[i] = letter;
                    }
                }
                console.log("Corect!".green)
            } else {
                attemptsLeft--;
                console.log("Gresit!".red);
            }

            if (!checkAttempts(attemptsLeft, word)) return;

            if (!hiddenWord.includes("_")) {
                console.log(`\n Felicitari! Ai ghicit cuvantul: ${word}`.green);
                rl.close();
                return;
            }



            game();
        })
    }

    console.log("===Spanzuratoarea===");
    game();
}

startGame();