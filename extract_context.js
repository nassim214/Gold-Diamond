const fs = require('fs');
const path = 'C:\\Users\\HP\\OneDrive\\Desktop\\FINA;282\\FINA;2\\css\\style.css';

try {
    const content = fs.readFileSync(path, 'utf8');
    const lines = content.split(/\r?\n/);

    function showLargeContext(lineNum, col, windowSize = 250) {
        const line = lines[lineNum - 1];
        if (!line) return;
        const start = Math.max(0, col - windowSize);
        const end = Math.min(line.length, col + windowSize);
        console.log(`\n=== Line ${lineNum}, Col ${col} (Window ${windowSize}) ===`);
        console.log(line.substring(start, end));
    }

    showLargeContext(46, 3186, 500);
    showLargeContext(85, 2881, 500);

} catch (err) {
    console.error(err);
}
