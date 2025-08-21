const readline = require('readline');
const fs = require('fs').promises;
const { program } = require('commander');
require('colors');

program.option('-f, --file [type]', "Fisier pentru salvarea jocului", 'results.txt');
program.parse(process.argv);

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

let count = 0; // nr incercari
const logFile = program.opts().file;

const numberToGuess = Math.floor(Math.random() * 10) + 1;

const isValid = value => {
    if (isNaN(value)) {
        console.log('Trebuie sa introduci un numar!'.red);
        return false;
    }

    if (value < 1 || value > 10) {
        console.log('Numarul trebuie sa fie cuprins intre 1 si 10.'.red);
        return false;
    }

    return true;
};

const log = async data => {
    try {
        await fs.appendFile(logFile, `${data}\n`);
        console.log(`Am salvat rezultatul in ${logFile}`.green);
    } catch (e) {
        console.log(`Nu am putut salva rezultatul in ${logFile}`.red);
    }
}

const game = () => {
    rl.question("Introdu un numar intre  1 si 10: ".yellow, value => {
        let a = +value;
        if (!isValid(a)) {
            game();
            return;
        }

        count += 1;
        if (a === numberToGuess) {
            console.log(`Felicitari! Ai ghicit in ${count} incercari`.green);
            log(`${new Date().toLocaleDateString()}: Ai ghicit in ${count} incercari`)
                .finally(() => rl.close());
            return;
        }

        console.log("Numar gresit. Mai incearca!".red);
        game();
    });

};

game();