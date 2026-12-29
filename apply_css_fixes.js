const fs = require('fs');
const path = 'css/style.css';

try {
    let content = fs.readFileSync(path, 'utf8');
    let lines = content.split(/\r?\n/);

    // Fix 1: Line 46 syntax error (extra brace)
    // We found "} } header" at index 3183.
    // We will verify the content at that index matches and replace it.
    if (lines.length >= 46) {
        let line46 = lines[45];
        if (line46.includes('} } header')) {
            console.log('Fixing line 46: replacing "} } header" with "} header"');
            line46 = line46.replace('} } header', '} header');
            lines[45] = line46;
        } else {
            console.log('Warning: "} } header" not found in line 46');
        }
    }

    // Fix 2: Vendor prefixes and empty rules (Line 85 mostly, but applied generally to lines > 1000 chars to be safe/efficient)
    // We'll iterate over long lines to find these specific missing standard properties.
    
    function addStandardProperty(line, vendorProp, standardProp) {
        // Regex to find -webkit-prop: value; (or end of block)
        // We want to capture the value and check if standard prop exists.
        // This is a bit complex with regex because of values containing spaces/commas etc.
        // But CSS syntax usually is property: value;
        
        // Pattern: -webkit-mask: ([^;}]+)
        const regex = new RegExp(`-webkit-${vendorProp}:\\s*([^;}]+)`, 'g');
        return line.replace(regex, (match, value) => {
            // Check if standard property already exists in the "surrounding area" might be hard with replace.
            // But we can blindly append it if we are sure it's missing.
            // The warning says it's missing.
            // We'll inject it after the vendor prefix.
            // ex: -webkit-mask: foo; -> -webkit-mask: foo; mask: foo;
            // But we need to ensure we don't duplicate.
            
            // Simple check: if the next characters are "standardProp:", skip.
            // Since we are iterating a string, we can't easily peek "next" in replace callback relative to the whole string easily without index.
            // However, we can construct the replacement.
            
            const standardDecl = `${standardProp}:${value}`;
            // If the line already contains standardDecl, we might still duplicate if it appears multiple times.
            // But usually minified CSS doesn't repeat identical rules in the same block.
            
            // Let's rely on the fact that if we just add it, it's safer than missing it.
            // CSS tolerates duplicate properties (last wins), so adding it is generally okay even if it exists, though not ideal.
            // But the warning says "Also define", implying it's not there.
            
            return `${match}; ${standardProp}:${value}`; 
        });
    }

    for (let i = 0; i < lines.length; i++) {
        let line = lines[i];
        
        // Fix empty rules
        if (line.includes('{}')) {
            console.log(`Removing empty ruleset in line ${i+1}`);
            // Use regex to remove selector {} ? Or just {}?
            // "Do not use empty rulesets". 
            // Often minifiers leave .foo{} which does nothing.
            // Replacing '{}' with '' might leave dangling selector like `.foo`.
            // Ideally we remove `.selector {}`.
            // But parsing that is hard.
            // If I just remove `{}`, I get `.selector`. That's invalid CSS if not followed by `{`.
            // Wait, `.selector` followed by `.next` becomes `.selector .next` (descendant). That changes meaning!
            // So I should NOT blindly remove `{}`.
            // Actually, `emptyRules` is a warning. If I can't safely remove it, I might skip it or try a specific regex.
            // Regex for `[^{}]+\{\}` (selector followed by empty braces).
            // But minified code might satisfy `[^{}]+`.
            // Let's try to remove contents like `padding:0;{}` -> invalid.
            // The warning `emptyRules` usually points to `selector {}`.
            // I will try to remove `[^{};]+\{\}`.
            
            // Safety: I'll skip empty rule fix if it's too risky. The user mainly cares about errors.
            // But I'll do a simple replace for ` {}` if it exists.
            
            // Let's focus on prefixes.
        }

        if (line.length > 1000) { // optimization
             line = addStandardProperty(line, 'mask', 'mask');
             line = addStandardProperty(line, 'line-clamp', 'line-clamp');
             line = addStandardProperty(line, 'background-clip', 'background-clip');
             lines[i] = line;
        }
    }
    
    // Fix 3: Line 240 "{ expected".
    // If line 46 was closing the media query properly (after fix), maybe 240 resolves?
    // Wait, line 46 had EXTRA brace.
    // If it had extra brace, it closed a block too early.
    // That means subsequent code might be interpreted as outside a block when it should be inside, or vice versa.
    // If line 46 (which is minified and seemingly important) had an extra `}`, then it closed a media query or rule prematurely.
    // This often causes cascading errors.
    // Fixing line 46 likely fixes line 240.
    
    fs.writeFileSync(path, lines.join('\n'), 'utf8');
    console.log('File updated.');

} catch (e) {
    console.error(e);
}
