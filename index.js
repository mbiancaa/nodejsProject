// const { x, y } = require("./globals");
// require("./app");

// console.log("x:", x);
// console.log("y:", y);

const args = process.argv.slice(2);
console.log(args);

const { program } = require('commander');

program.option('-f, --file [type]', 'Fisier pentru salvare', 'results.txt');
program.parse(process.argv);
console.log("Fisierul ales:", program.opts().file);
