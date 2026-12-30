import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 1_048_576;
const JPEG_MAGIC = Buffer.from([0xff, 0xd8, 0xff]);

const entryPath = fileURLToPath(new URL('./entry.jpg', import.meta.url));
const outputDir = '/output';
const outputPath = path.join(outputDir, 'entry.png');

const image = fs.readFileSync(entryPath);

if (image.length > MAX_BYTES) {
  throw new Error(`entry.jpg is ${image.length} bytes; limit is ${MAX_BYTES}`);
}

if (image.length < JPEG_MAGIC.length || !image.subarray(0, JPEG_MAGIC.length).equals(JPEG_MAGIC)) {
  throw new Error('entry.jpg is missing JPEG magic bytes 0xFF 0xD8 0xFF');
}

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputPath, image);
