const fs = require('fs');
const path = 'css/style.css';

try {
    const content = fs.readFileSync(path, 'utf8');
    const lines = content.split(/\r?\n/);
    
    // Line 46, col 3186
    const line46 = lines[45];
    const col46 = 3186;
    console.log('--- Line 46 Context ---');
    console.log(JSON.stringify(line46.substring(col46 - 50, col46 + 50)));
    
    // Line 85 - find 'mask' or 'line-clamp'
    const line85 = lines[84];
    console.log('--- Line 85 Search ---');
    if (line85) {
        const idxSub = line85.indexOf('line-clamp');
        if (idxSub !== -1) {
             console.log('Found line-clamp at:', idxSub);
             console.log(JSON.stringify(line85.substring(idxSub - 50, idxSub + 50)));
        }
        const idxMask = line85.indexOf('mask');
        if (idxMask !== -1) {
             console.log('Found mask at:', idxMask);
             console.log(JSON.stringify(line85.substring(idxMask - 50, idxMask + 50)));
        }
    }

} catch (e) {
    console.error(e);
}
