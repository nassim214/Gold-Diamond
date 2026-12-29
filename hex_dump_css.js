const fs = require('fs');
const path = 'C:\\Users\\HP\\OneDrive\\Desktop\\FINA;282\\FINA;2\\css\\style.css';

try {
    const buffer = fs.readFileSync(path);
    const content = buffer.toString('utf8');
    const lines = content.split(/\r?\n/);

    function hexDump(lineNum, col, range = 20) {
        const line = lines[lineNum - 1];
        if (!line) return;
        
        // Find absolute index in buffer
        let absIdx = 0;
        for (let i = 0; i < lineNum - 1; i++) {
            absIdx += lines[i].length + 1; // Assuming \n for now
        }
        absIdx += col - 1;

        console.log(`\n--- Hex dump for Line ${lineNum}, Col ${col} ---`);
        const start = Math.max(0, absIdx - range);
        const end = Math.min(buffer.length, absIdx + range);
        
        let hex = '';
        let chars = '';
        for (let i = start; i < end; i++) {
            const b = buffer[i];
            hex += b.toString(16).padStart(2, '0') + ' ';
            chars += (b >= 32 && b <= 126) ? String.fromCharCode(b) : '.';
            if (i === absIdx - 1) {
                hex = hex.trim() + '* ';
                chars = chars.trim() + '* ';
            }
        }
        console.log('Hex:  ' + hex);
        console.log('Char: ' + chars);
    }

    hexDump(46, 3186);
    hexDump(240, 6);
    hexDump(85, 2881);

} catch (err) {
    console.error(err);
}
