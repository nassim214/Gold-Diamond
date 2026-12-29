const fs = require('fs');

const files = [
    'C:\\Users\\HP\\OneDrive\\Desktop\\FINA;282\\FINA;2\\css\\style.css',
    'C:\\Users\\HP\\OneDrive\\Desktop\\FINA;282\\FINA;2\\css\\style_line79.css'
];

function fixAndReformat(css) {
    // 1. Initial Fixes before formatting
    css = css.replace(/\}icon\s+\.count/g, '}\n.icon .count');
    css = css.replace(/ icon \.count/g, ' .icon .count'); 
    
    // 2. Add standard properties for vendor prefixes (if missing)
    css = css.replace(/-webkit-mask:([^;{}]+)(?![^;{}]*;\s*mask:)/g, '-webkit-mask:$1; mask:$1');
    css = css.replace(/-webkit-line-clamp:([^;{}]+)(?![^;{}]*;\s*line-clamp:)/g, '-webkit-line-clamp:$1; line-clamp:$1');
    css = css.replace(/-webkit-background-clip:([^;{}]+)(?![^;{}]*;\s*background-clip:)/g, '-webkit-background-clip:$1; background-clip:$1');
    
    // 3. Remove empty rulesets
    css = css.replace(/[^{};]+\s*\{\s*\}/g, '');

    // 4. Formatting - Expand minified lines
    let result = '';
    let indent = 0;
    let inQuote = false;
    let quoteChar = '';

    for (let i = 0; i < css.length; i++) {
        const char = css[i];
        if ((char === '"' || char === "'") && (i === 0 || css[i-1] !== '\\')) {
            if (!inQuote) {
                inQuote = true;
                quoteChar = char;
            } else if (char === quoteChar) {
                inQuote = false;
            }
        }
        if (inQuote) {
            result += char;
            continue;
        }
        if (char === '{') {
            result += ' {\n' + '  '.repeat(++indent);
        } else if (char === '}') {
            indent = Math.max(0, indent - 1);
            result = result.trimEnd() + '\n' + '  '.repeat(indent) + '}\n' + '  '.repeat(indent);
        } else if (char === ';') {
            result += ';\n' + '  '.repeat(indent);
        } else if (char === '\n' || char === '\r') {
            // Skip
        } else {
            result += char;
        }
    }
    return result
        .replace(/\n\s+\n/g, '\n')
        .replace(/\n{3,}/g, '\n\n')
        .replace(/ {2,}/g, ' ')
        .replace(/\n /g, '\n')
        .trim();
}

files.forEach(f => {
    if (fs.existsSync(f)) {
        console.log(`Transforming ${f}...`);
        const content = fs.readFileSync(f, 'utf8');
        const fixed = fixAndReformat(content);
        fs.writeFileSync(f, fixed, 'utf8');
        console.log(`Done.`);
    }
});
