const fs = require('fs');
const path = 'C:\\Users\\HP\\OneDrive\\Desktop\\FINA;282\\FINA;2\\css\\style.css';

try {
    const content = fs.readFileSync(path, 'utf8');
    const lines = content.split(/\r?\n/);

    function showContext(lineNum, col, windowSize = 100) {
        const line = lines[lineNum - 1];
        if (!line) {
            console.log(`Line ${lineNum} not found`);
            return;
        }
        const start = Math.max(0, col - windowSize);
        const end = Math.min(line.length, col + windowSize);
        console.log(`--- Line ${lineNum}, Col ${col} ---`);
        console.log(line.substring(start, end));
        console.log(' '.repeat(col - start - 1) + '^');
    }

    showContext(46, 3186);
    showContext(240, 6);
    showContext(85, 2881);

    // Check for @media in line 46
    const line46 = lines[45];
    const mediaIndices = [];
    let pos = line46.indexOf('@media');
    while (pos !== -1) {
        mediaIndices.push(pos);
        pos = line46.indexOf('@media', pos + 1);
    }
    console.log('\n@media found in line 46 at indices:', mediaIndices);

} catch (err) {
    console.error(err);
}
