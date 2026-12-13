'use strict';
const { copyFileSync, mkdirSync, rmSync, statSync } = require('node:fs');
const { resolve, join } = require('node:path');
const root = resolve(__dirname, '..');
const dist = join(root, 'dist');
const files = ['index.html', 'styles.css', 'app.js', 'LICENSE'];
for (const file of files) {
  if (!statSync(join(root, file)).isFile()) throw new Error(`Not a file: ${file}`);
}
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
for (const file of files) copyFileSync(join(root, file), join(dist, file));
console.log(`Built ${files.length} files in dist/`);
