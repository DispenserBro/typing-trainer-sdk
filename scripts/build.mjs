import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const localTsc = join(root, 'node_modules', 'typescript', 'bin', 'tsc');

if (!existsSync(localTsc)) {
  console.error('TypeScript compiler not found. Run npm install in the SDK repository first.');
  process.exit(1);
}

const result = spawnSync(process.execPath, [localTsc, '-p', 'tsconfig.json'], {
  cwd: root,
  stdio: 'inherit',
});

process.exit(result.status ?? 1);
