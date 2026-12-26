/**
 * Windows-only: verify release EXEs expose an embedded icon (PE / shell32 check).
 * Invoked from build-windows.yml on windows-latest.
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

if (process.platform !== 'win32') {
  console.log('verify-windows-icon: skipped (not Windows)');
  process.exit(0);
}

const root = process.cwd();
const unpacked = path.join(root, 'release', 'win-unpacked', 'Terminal Forge.exe');
const releaseDir = path.join(root, 'release');
const exes = [];
if (fs.existsSync(unpacked)) exes.push(unpacked);
if (fs.existsSync(releaseDir)) {
  for (const name of fs.readdirSync(releaseDir)) {
    if (name.toLowerCase().endsWith('.exe') && !name.toLowerCase().includes('elevate')) {
      exes.push(path.join(releaseDir, name));
    }
  }
}
if (!exes.length) {
  console.error('verify-windows-icon: no EXE artifacts found');
  process.exit(1);
}

const ps = `
$ErrorActionPreference = 'Stop'
$exes = @(${exes.map((e) => `'${e.replace(/'/g, "''")}'`).join(', ')})
Add-Type @"
using System;
using System.Runtime.InteropServices;
public static class TfIconProbe {
  [DllImport("shell32.dll", CharSet=CharSet.Unicode)]
  public static extern int ExtractIconEx(string file, int index, out IntPtr large, out IntPtr small, int count);
}
"@
foreach ($p in $exes) {
  if (-not (Test-Path $p)) { throw "missing $p" }
  $large = [IntPtr]::Zero
  $small = [IntPtr]::Zero
  $n = [TfIconProbe]::ExtractIconEx($p, 0, [ref]$large, [ref]$small, 1)
  if ($n -le 0) { throw "no embedded icon: $p" }
  Write-Host "icon ok: $p (extracted $n)"
}
`;

const r = spawnSync('powershell.exe', ['-NoProfile', '-Command', ps], { encoding: 'utf8' });
if (r.stdout) process.stdout.write(r.stdout);
if (r.stderr) process.stderr.write(r.stderr);
if (r.status !== 0) process.exit(r.status || 1);
console.log('verify-windows-icon: OK');