const fs = require('fs');
const path = 'C:\\Users\\HP\\OneDrive\\Desktop\\FINA;282\\FINA;2\\css\\style.css';

try {
    const content = fs.readFileSync(path, 'utf8');
    const lines = content.split(/\r?\n/);

    console.log('--- Scanning for issues ---');

    let state = []; // Stack for braces
    let lastOpenLine = 0;
    let lastOpenCol = 0;

    for (let l = 0; l < lines.length; l++) {
        const line = lines[l];
        for (let c = 0; c < line.length; c++) {
            const char = line[c];
            if (char === '{') {
                state.push({ line: l + 1, col: c + 1 });
            } else if (char === '}') {
                if (state.length === 0) {
                    console.log(`Extra closing brace at Line ${l + 1}, Col ${c + 1}`);
                } else {
                    state.pop();
                }
            }
        }
    }
    if (state.length > 0) {
        console.log('Unclosed braces:');
        state.forEach(s => console.log(`  Started at Line ${s.line}, Col ${s.col}`));
    } else {
        console.log('Global brace balance is OK.');
    }

    // Check specific line content
    const checkLine = (num, col) => {
        const line = lines[num - 1];
        if (!line) return;
        console.log(`\nContext for L${num}, C${col}:`);
        console.log(line.substring(col - 20, col + 20));
        // Check brace state at this point
        let localState = 0;
        let cumulativeChars = 0;
        for (let l = 0; l < num; l++) {
            const curLine = lines[l];
            const maxC = (l === num - 1) ? col : curLine.length;
            for (let c = 0; c < maxC; c++) {
                if (curLine[c] === '{') localState++;
                if (curLine[c] === '}') localState--;
            }
        }
        console.log(`Brace depth at this point: ${localState}`);
    };

    checkLine(46, 3186);
    checkLine(240, 6);

    // Look for empty rules
    console.log('\n--- Empty Rules Search ---');
    const emptyRuleRegex = /[^{};]+\s*\{\s*\}/g;
    for (let l = 0; l < lines.length; l++) {
        let match;
        while ((match = emptyRuleRegex.exec(lines[l])) !== null) {
            console.log(`Empty rule at Line ${l + 1}, Col ${match.index + 1}: ${match[0]}`);
        }
    }

} catch (err) {
    console.error(err);
}
