import { readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const topic = process.argv[2] ?? '1-arrays-hashing';
const root = join(dirname(fileURLToPath(import.meta.url)), '..', topic);

const folders = readdirSync(root).filter((name) => {
  const path = join(root, name);
  return statSync(path).isDirectory() && statSync(join(path, 'tests.js')).isFile();
});

let failed = 0;

for (const folder of folders) {
  console.log(`\n--- ${folder} ---`);
  const result = spawnSync('node', ['tests.js'], {
    cwd: join(root, folder),
    stdio: 'inherit',
    shell: true,
  });
  if (result.status !== 0) failed++;
}

console.log(`\n${folders.length - failed}/${folders.length} passed`);
process.exit(failed > 0 ? 1 : 0);
