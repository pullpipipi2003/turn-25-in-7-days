import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(
  `${out}/entry.txt`,
  'Mon 8am buy $14 squeegee, $6 scrubber, $5 soap+bucket; pitch shops 20-min washes at $25 cash ($0 fee; if 0/12 buy, do 1-story homes, $25/6 panes), 6 Mon-Tue=$150; Wed buy $15 8ft pole+$5 cloths, wash 12 full fronts Wed-Sun at $50=$730 cash.'
);
