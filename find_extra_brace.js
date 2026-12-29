const fs = require('fs');
const path = 'C:\\Users\\HP\\OneDrive\\Desktop\\FINA;282\\FINA;2\\css\\style_line79.css';
const content = fs.readFileSync(path, 'utf8');

let balance = 0;
const lines = content.split('\n');
for (let l = 0; l < lines.length; l++) {
    const line = lines[l];
    for (let c = 0; c < line.length; c++) {
        if (line[c] === '{') balance++;
        if (line[c] === '}') balance--;
        if (balance < 0) {
            console.log(`Extra closing brace found at Line ${l + 1}, Col ${c + 1}`);
            console.log(`Context: ${line.substring(Math.max(0, c - 20), c + 20)}`);
            process.exit(0);
        }
    }
}
if (balance > 0) {
    console.log(`Unclosed braces at end of file: ${balance}`);
} else if (balance === 0) {
    console.log('Balance is OK');
}
