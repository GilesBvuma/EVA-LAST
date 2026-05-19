/**
 * Compress deck-animation frames:
 * 1. Convert PNG → WebP (quality 75, ~70% smaller)
 * 2. Skip every other frame (240 → 120)
 * 3. Output to public/deck-animation-webp/
 */

import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const INPUT_DIR  = 'public/deck-animation';
const OUTPUT_DIR = 'public/deck-animation-webp';
const SKIP       = 2;  // take every 2nd frame
const QUALITY    = 70; // WebP quality (60-80 is ideal)

// Create output dir
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// Get all frames sorted
const files = fs.readdirSync(INPUT_DIR)
  .filter(f => f.endsWith('.jpg') || f.endsWith('.png'))
  .sort();

console.log(`Found ${files.length} PNG frames`);
console.log(`Keeping every ${SKIP}th frame → ~${Math.ceil(files.length / SKIP)} frames`);
console.log(`Converting to WebP (quality ${QUALITY})...\n`);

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
    .webp({ quality: QUALITY })
    .toFile(outputPath);

  const compressedSize = fs.statSync(outputPath).size;
  totalCompressed += compressedSize;

  const savings = ((1 - compressedSize / originalSize) * 100).toFixed(0);
  process.stdout.write(`  ${files[i]} → ${outputName}  (${savings}% smaller)\r`);

  outputIndex++;
}

const totalFrames = outputIndex - 1;
const totalSavingsPct = ((1 - totalCompressed / totalOriginal) * 100).toFixed(1);

console.log(`\n\n✅ Done!`);
console.log(`   Frames: ${files.length} → ${totalFrames}`);
console.log(`   Size:   ${(totalOriginal / 1024 / 1024).toFixed(1)}MB → ${(totalCompressed / 1024 / 1024).toFixed(1)}MB (${totalSavingsPct}% smaller)`);
console.log(`   Output: ${OUTPUT_DIR}/`);
console.log(`\n   Update TOTAL_FRAMES in HeroCanvas.tsx to ${totalFrames}`);
