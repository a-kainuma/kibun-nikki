const fs = require('fs');
const path = require('path');

const base = __dirname;
const checks = [
  'dist/index.html',
  'node_modules/vite-plugin-pwa/package.json',
  'node_modules/vite/package.json',
  'package-lock.json',
];

const results = checks.map(f => {
  const full = path.join(base, f);
  return `${f}: ${fs.existsSync(full) ? 'EXISTS' : 'MISSING'}`;
});

fs.writeFileSync(path.join(base, 'check-result.txt'), results.join('\n') + '\n');
