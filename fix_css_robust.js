const fs = require('fs');

function fixContent(css) {
    // Remove BOM and normalize spaces/newlines
    css = css.replace(/^\ufeff/, '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    
    // Systematic expansion for minified sections
    css = css.replace(/\{/g, ' {\n');
    css = css.replace(/\}/g, '\n}\n');
    css = css.replace(/;/g, ';\n');
    
    // Fix 'icon .count' -> '.icon .count'
    css = css.replace(/\}[\s]*icon[\s]+\.count/g, '}\n.icon .count');
    
    // Vendor prefixes - ensure standard properties are added
    css = css.replace(/-webkit-mask:([^;{}]+)(?![^;{}]*;\s*mask:)/g, '-webkit-mask:$1; mask:$1');
    css = css.replace(/-webkit-line-clamp:([^;{}]+)(?![^;{}]*;\s*line-clamp:)/g, '-webkit-line-clamp:$1; line-clamp:$1');
    css = css.replace(/-webkit-background-clip:([^;{}]+)(?![^;{}]*;\s*background-clip:)/g, '-webkit-background-clip:$1; background-clip:$1');
    
    // Indentation and cleanup
    let lines = css.split('\n');
    let indent = 0;
    let result = [];
    for (let line of lines) {
        let trimmed = line.trim();
        if (!trimmed) continue;
        
        // Check for empty rulesets and remove them
        if (trimmed.includes('{') && trimmed.endsWith('}')) {
             if (trimmed.replace(/\{.*\}/, '').trim() !== '') {
                 // It might be a rule with content or empty
                 if (trimmed.includes('{}')) continue; 
             }
        }

        if (trimmed.startsWith('}')) indent--;
        result.push('  '.repeat(Math.max(0, indent)) + trimmed);
        if (trimmed.endsWith('{')) indent++;
    }
    
    return result.join('\n');
}

const files = [
    'C:\\Users\\HP\\OneDrive\\Desktop\\FINA;282\\FINA;2\\css\\style.css',
    'C:\\Users\\HP\\OneDrive\\Desktop\\FINA;282\\FINA;2\\css\\style_line79.css'
];

files.forEach(path => {
    if (!fs.existsSync(path)) return;
    const buffer = fs.readFileSync(path);
    let content = '';
    
    // Detect UTF-16LE by null bytes
    if (buffer.includes(0)) {
        console.log(`${path} detected as UTF-16, converting...`);
        content = buffer.toString('utf16le');
    } else {
        content = buffer.toString('utf8');
    }
    
    // Manual fix for leading extra brace in style_line79.css
    if (path.endsWith('style_line79.css')) {
        content = content.trim().replace(/^\}/, '').trim();
    }
    
    const fixed = fixContent(content);
    fs.writeFileSync(path, fixed, 'utf8');
    console.log(`Saved ${path} successfully.`);
});
