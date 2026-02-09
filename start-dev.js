const { spawn } = require('child_process');

const child = spawn('npx', ['vite', '--host'], {
  cwd: 'C:/Users/AtsushiKainuma/mood-journal-tmp',
  stdio: 'inherit',
  shell: true,
  detached: true,
});

child.unref();
console.log('Vite dev server started (PID: ' + child.pid + ')');
