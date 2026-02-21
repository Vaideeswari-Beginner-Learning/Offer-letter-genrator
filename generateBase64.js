import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const logoPath = path.join(__dirname, 'public', 'logo.png');
const outputPath = path.join(__dirname, 'src', 'utils', 'logoData.js');

try {
    console.log(`Looking for logo at: ${logoPath}`);
    if (!fs.existsSync(logoPath)) {
        console.error(`Error: Logo file not found at ${logoPath}`);
        // List directory content to debug
        console.log('Contents of public dir:', fs.readdirSync(path.join(__dirname, 'public')));
        process.exit(1);
    }

    console.log('Found logo file. Reading...');
    const bitmap = fs.readFileSync(logoPath);
    console.log(`Read ${bitmap.length} bytes.`);
    const base64 = Buffer.from(bitmap).toString('base64');
    console.log(`Converted to base64 string (length: ${base64.length})`);
    // Handle potentially large string in JS file
    const content = `// Auto-generated Base64 Logo Data
export const logoBase64 = "data:image/png;base64,${base64}";
`;

    fs.writeFileSync(outputPath, content);
    console.log(`Successfully created ${outputPath}`);
} catch (e) {
    console.error('Error generating base64 logo:', e);
    process.exit(1);
}
