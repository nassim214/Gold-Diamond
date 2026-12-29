const fs = require('fs');
const path = require('path');

// Base directory
const baseDir = __dirname;

// Files to process (excluding products.html, index.html, and product-details.html which are already done)
const htmlFiles = [
    "About Us.html",
    "admin.html",
    "checkout.html",
    "confirmation.html",
    "contact.html",
    "faqs.html",
    "login.html",
    "register.html",
    "returns.html",
    "shipping.html",
    "track-order.html"
];

// ScrollReveal code to add
const scrollrevealCode = `
    <!-- ScrollReveal Animation Library -->
    <script src="https://unpkg.com/scrollreveal@4.0.9/dist/scrollreveal.min.js"></script>
    <script src="js/scrollreveal-init.js"></script>

</body>`;

let successCount = 0;
let alreadyAddedCount = 0;
let errorCount = 0;

htmlFiles.forEach(filename => {
    const filepath = path.join(baseDir, filename);

    if (!fs.existsSync(filepath)) {
        console.log(`⚠ File not found: ${filename}`);
        errorCount++;
        return;
    }

    try {
        // Read the file
        let content = fs.readFileSync(filepath, 'utf8');

        // Check if ScrollReveal is already added
        if (content.toLowerCase().includes('scrollreveal')) {
            console.log(`ℹ ScrollReveal already added to: ${filename}`);
            alreadyAddedCount++;
            return;
        }

        // Replace </body> with ScrollReveal code
        if (content.includes('</body>')) {
            content = content.replace('</body>', scrollrevealCode);

            // Write back to file
            fs.writeFileSync(filepath, content, 'utf8');

            console.log(`✓ Added ScrollReveal to: ${filename}`);
            successCount++;
        } else {
            console.log(`⚠ No </body> tag found in: ${filename}`);
            errorCount++;
        }
    } catch (error) {
        console.log(`✗ Error processing ${filename}: ${error.message}`);
        errorCount++;
    }
});

console.log('\n' + '='.repeat(50));
console.log('✅ ScrollReveal setup complete!');
console.log(`📊 Summary:`);
console.log(`   - Successfully modified: ${successCount} files`);
console.log(`   - Already had ScrollReveal: ${alreadyAddedCount} files`);
console.log(`   - Errors/Skipped: ${errorCount} files`);
console.log('='.repeat(50));
