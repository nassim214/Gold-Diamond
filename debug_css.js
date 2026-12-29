const fs = require('fs');
const path = 'css/style.css';

try {
    const content = fs.readFileSync(path, 'utf8');
    const lines = content.split(/\r?\n/);
    
    console.log('Total lines:', lines.length);

    const checkLine = (num) => {
        const idx = num - 1;
        if (lines[idx] !== undefined) {
             console.log(`Line ${num} length: ${lines[idx].length}`);
             if (lines[idx].length > 100) {
                 console.log(`Line ${num} starts with: ${lines[idx].substring(0, 50)}...`);
             } else {
                 console.log(`Line ${num} content: ${lines[idx]}`);
             }
        } else {
            console.log(`Line ${num} does not exist`);
        }
    }

    checkLine(46);
    checkLine(85);
    checkLine(240);

} catch (e) {
    console.error(e);
}
