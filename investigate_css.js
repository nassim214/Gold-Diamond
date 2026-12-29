const fs = require('fs');
const path = 'C:\\Users\\HP\\OneDrive\\Desktop\\FINA;282\\FINA;2\\css\\style.css';

try {
    const content = fs.readFileSync(path, 'utf8');
    const lines = content.split(/\r?\n/);

    function showContext(lineNum, col) {
        const line = lines[lineNum - 1];
        if (!line) {
            console.log(`Line ${lineNum} not found`);
            return;
        }
        const start = Math.max(0, col - 30);
        const end = Math.min(line.length, col + 30);
        console.log(`Line ${lineNum}, Col ${col}: ...${line.substring(start, col)}[${line[col-1]}]${line.substring(col, end)}...`);
    }

    console.log('--- Error at Line 46, Col 3186 ---');
    showContext(46, 3186);

    console.log('\n--- Error at Line 240, Col 6 ---');
    showContext(240, 6);

    console.log('\n--- Sample Warning at Line 85, Col 2881 ---');
    showContext(85, 2881);

    console.log('\n--- Brace Balance Check ---');
    let openBraces = 0;
    for (let i = 0; i < content.length; i++) {
        if (content[i] === '{') openBraces++;
        if (content[i] === '}') openBraces--;
    }
    console.log('Final open braces count:', openBraces);

} catch (err) {
    console.error(err);
}
