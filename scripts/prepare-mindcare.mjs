import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawnSync } from 'node:child_process';
import AdmZip from 'adm-zip';
const root = process.cwd();
const target = path.join(root, 'public', 'mindcare');
const force = process.argv.includes('--force');
if (fs.existsSync(path.join(target, 'index.html')) && !force) { console.log('MindCare already built into public/mindcare.'); process.exit(0) }
const url = 'https://github.com/zafardoingthings/Mindcare_AI/archive/refs/heads/master.zip';
console.log('Downloading original MindCare_AI source from your GitHub master branch...');
let response;
try { response = await fetch(url, { headers: { 'User-Agent': 'zafar-portfolio-builder' } }) } catch (err) { console.error('Could not download MindCare source. Check your internet connection.'); process.exit(1) }
if (!response.ok) throw Error(`GitHub returned HTTP ${response.status}. Ensure the repository is public.`);
const archive = new AdmZip(Buffer.from(await response.arrayBuffer()));
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'mindcare-'));
try {
  // Skip entries which do not lie under the expected GitHub archive root.
  for (const entry of archive.getEntries()) {
    const parts = entry.entryName.replaceAll('\\', '/').split('/').slice(1);
    if (!parts.length || parts.some(p => p === '..' || p === '')) continue;
    const rel = parts.join('/');
    const dest = path.resolve(temp, rel);
    if (!dest.startsWith(temp + path.sep)) throw Error('Invalid path in archive');
    if (entry.isDirectory) { fs.mkdirSync(dest, { recursive: true }); continue }
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, entry.getData());
  }
  const pkg = path.join(temp, 'package.json');
  if (!fs.existsSync(pkg)) throw Error('Did not find MindCare package.json in downloaded source');
  const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
  function run(args) { const r = spawnSync(npm, args, { cwd: temp, stdio: 'inherit', shell: process.platform === 'win32' }); if (r.status !== 0) throw Error('MindCare build failed. See error above.') }
  console.log('Installing MindCare dependencies...'); run(['install', '--include=dev', '--no-audit', '--no-fund']);
  console.log('Building MindCare at /mindcare/ ...'); run(['run', 'build', '--', '--base=/mindcare/']);
  const dist = path.join(temp, 'dist'); if (!fs.existsSync(path.join(dist, 'index.html'))) throw Error('MindCare build did not generate dist/index.html');
  fs.rmSync(target, { recursive: true, force: true }); fs.cpSync(dist, target, { recursive: true });
  console.log('MindCare embedded: /mindcare/index.html, served by the portfolio.');
} finally { fs.rmSync(temp, { recursive: true, force: true }) }
