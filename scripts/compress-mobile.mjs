/**
 * Generate mobile-optimized frames:
 * Skip every 4th original frame → 60 WebP frames
 * Also resize to max 960px wide (phones don't need 1920px)
 */
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const INPUT_DIR  = 'public/deck-animation';
const OUTPUT_DIR = 'public/deck-animation-mobile';
const SKIP       = 4;   // every 4th from original 240 = 60 frames
const QUALITY    = 65;  // slightly more aggressive for mobile
const MAX_WIDTH  = 960; // no phone needs more than this

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const files = fs.readdirSync(INPUT_DIR)
  .filter(f => f.endsWith('.jpg') || f.endsWith('.png'))
  .sort();

console.log(`Found ${files.length} source frames`);
console.log(`Keeping every ${SKIP}th frame → ~${Math.ceil(files.length / SKIP)} frames`);
console.log(`Resizing to max ${MAX_WIDTH}px wide, WebP quality ${QUALITY}\n`);

let outputIndex = 1;
let totalOriginal = 0;
let totalCompressed = 0;

for (let i = 0; i < files.length; i += SKIP) {
  const inputPath  = path.join(INPUT_DIR, files[i]);
  const outputName = `frame-${String(outputIndex).padStart(3, '0')}.webp`;
  const outputPath = path.join(OUTPUT_DIR, outputName);

  const originalSize = fs.statSync(inputPath).size;
  totalOriginal += originalSize;

  await sharp(inputPath)
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: QUALITY })
    .toFile(outputPath);

  const compressedSize = fs.statSync(outputPath).size;
  totalCompressed += compressedSize;

  process.stdout.write(`  ${outputName} done\r`);
  outputIndex++;
}

const totalFrames = outputIndex - 1;
const totalSavingsPct = ((1 - totalCompressed / totalOriginal) * 100).toFixed(1);

console.log(`\n\n✅ Mobile frames done!`);
console.log(`   Frames: ${files.length} → ${totalFrames}`);
console.log(`   Size:   ${(totalOriginal / 1024 / 1024).toFixed(1)}MB → ${(totalCompressed / 1024 / 1024).toFixed(1)}MB (${totalSavingsPct}% smaller)`);
console.log(`   Output: ${OUTPUT_DIR}/`);
