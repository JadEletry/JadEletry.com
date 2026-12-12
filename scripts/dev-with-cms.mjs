/**
 * `npm run cms`: starts the site AND the local admin-panel helper together.
 * Then open http://localhost:4321/admin/ to edit content in a form.
 * Changes are saved straight into your /content files (nothing is published
 * until you commit and push).
 */
import { spawn } from 'node:child_process';

const run = (command) => spawn(command, { stdio: 'inherit', shell: true });

const children = [run('decap-server'), run('astro dev')];

console.log('\n  Admin panel: http://localhost:4321/admin/  (press Ctrl+C to stop)\n');

const stop = () => {
  for (const child of children) child.kill();
  process.exit(0);
};
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
for (const child of children) child.on('exit', (code) => code && stop());
