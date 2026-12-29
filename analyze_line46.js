const fs = require('fs');
const path = 'css/style.css';

try {
    const content = fs.readFileSync(path, 'utf8');
    const lines = content.split(/\r?\n/);
    
    const line46 = lines[45];
    if (line46.includes('@media')) {
        console.log('Line 46 contains @media');
        console.log('Count of @media:', (line46.match(/@media/g) || []).length);
        console.log('Count of {:', (line46.match(/\{/g) || []).length);
        console.log('Count of }:', (line46.match(/\}/g) || []).length);
    } else {
        console.log('Line 46 does NOT contain @media');
        console.log('Count of {:', (line46.match(/\{/g) || []).length);
        console.log('Count of }:', (line46.match(/\}/g) || []).length);
    }
    
    // Check if the double brace is there
    const idx = line46.indexOf('} } header');
    if (idx !== -1) {
        console.log('Found "} } header" at', idx);
    }

} catch (e) {
    console.error(e);
}
