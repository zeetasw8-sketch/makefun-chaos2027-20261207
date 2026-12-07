// 2027 chaos forecast entry, concrete rent scene.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const line = 'In 2027 a landlord will accept rent in three currencies, two gift cards, and one screenshot proving the bank app is down again.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line + '\n');
