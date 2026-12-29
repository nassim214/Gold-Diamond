const fs = require('fs');
const files = [
    'C:\\Users\\HP\\OneDrive\\Desktop\\FINA;282\\FINA;2\\css\\style.css',
    'C:\\Users\\HP\\OneDrive\\Desktop\\FINA;282\\FINA;2\\css\\style_line79.css'
];

files.forEach(path => {
    if (!fs.existsSync(path)) return;
    const content = fs.readFileSync(path, 'utf8');
    let balance = 0;
    for (let char of content) {
        if (char === '{') balance++;
        if (char === '}') balance--;
    }
    console.log(`${path}: balance is ${balance === 0 ? 'OK' : 'BROKEN (' + balance + ')'}`);
    
    // Check for empty rules
    const emptyRuleRegex = /[^{};]+\s*\{\s*\}/g;
    const matches = content.match(emptyRuleRegex);
    console.log(`${path}: empty rules found: ${matches ? matches.length : 0}`);
});
