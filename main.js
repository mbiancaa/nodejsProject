const fs = require('fs').promises;

async function main() {
    try {
        await fs.writeFile("test.txt", "Salut! Acesta este fisierul test.txt");
        console.log("Fisierul a fost creat iar textul a fost scris")

        const content = await fs.readFile("test.txt");
        console.log("Continut: ", content.toString());

        await fs.appendFile("test.txt", "\Linie noua de text.");
        console.log("Textul s-a adaugat");

        const content2 = await fs.readFile("test.txt");
        console.log("Continut: ", content2.toString());

        const files = await fs.readdir(__dirname);
        console.log("Fisiere in acest directory:", files);

    } catch (err) {
        console.error("Eroare la scriere", err);
    }
}

main();