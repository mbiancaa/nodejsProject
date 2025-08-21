const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

rl.question("Cum te cheama?", answer => {
    console.log("Salutare,", answer, "!");
    rl.close();
})