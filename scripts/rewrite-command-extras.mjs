/**
 * Rebuilds src/data/commandExtras.js from lesson.reference[] across all tracks.
 *   node scripts/rewrite-command-extras.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { RAW_LESSONS } from '../src/data/curriculum.js';
import { TRACKS } from '../src/data/tracksCatalog.js';
import { BANNED_REFERENCE_PHRASES } from '../src/utils/pedagogy-shared.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const outPath = path.join(root, 'src/data/commandExtras.js');

function isBannedText(text) {
  if (!text) return false;
  return BANNED_REFERENCE_PHRASES.some((p) => text.includes(p));
}

function normalizeRefName(name, example) {
  const raw = (name || '').trim();
  if (!/^[\w$.-]+=/.test(raw) && !raw.includes('=')) {
    return raw.replace(/;+$/, '').trim();
  }
  const segments = (example || '')
    .split(/[;&|]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  for (const seg of segments) {
    const tok = seg.split(/\s+/)[0]?.replace(/^["']|["']$/g, '');
    if (tok && !/^[\w$]+=/.test(tok)) return tok;
  }
  if (/^\s*export\s/i.test(example || '')) return 'export';
  if (segments.length > 1) return segments[segments.length - 1].split(/\s+/)[0];
  return 'export';
}

function synthesizeFlags(lesson, entry) {
  const parts = (lesson.breakdown || []).map((b) => b.part).filter(Boolean);
  if (parts.length) {
    const en = `Pieces: ${parts.slice(0, 5).join(', ')}.`;
    return { en, es: `Piezas: ${parts.slice(0, 5).join(', ')}.` };
  }
  const flags = entry.flags;
  if (flags?.en && !isBannedText(flags.en)) return { en: flags.en, es: flags.es || flags.en };
  return { en: '—', es: '—' };
}

function synthesizePurpose(lesson, entry) {
  const p = entry.purpose;
  if (p?.en && !isBannedText(p.en)) return { en: p.en.trim(), es: (p.es || p.en).trim() };
  return {
    en: (lesson.what?.en || '').trim(),
    es: (lesson.what?.es || lesson.what?.en || '').trim(),
  };
}

function synthesizeSyntax(entry, name) {
  const s = entry.syntax;
  if (s?.en && !isBannedText(s.en) && !s.en.includes(name + ' —')) {
    return { en: s.en.trim(), es: (s.es || s.en).trim() };
  }
  return {
    en: `${name} …`,
    es: `${name} …`,
  };
}

function inferPlatforms(lesson) {
  if (lesson.platforms && Object.keys(lesson.platforms).length) {
    return lesson.platforms;
  }
  return {
    windows: { en: 'Windows Terminal or PowerShell', es: 'Windows Terminal o PowerShell' },
    linux: { en: 'Linux terminal or WSL', es: 'Terminal Linux o WSL' },
    termux: { en: 'Termux on Android', es: 'Termux en Android' },
  };
}

/** @type {Record<string, object>} */
const extras = {};

for (const lesson of RAW_LESSONS) {
  if (!lesson?.reference?.length) continue;
  for (const entry of lesson.reference) {
    if (!entry?.name?.trim()) continue;
    const name = normalizeRefName(entry.name, entry.example || lesson.example);
    if (!name) continue;

    const row = {
      track: lesson.track,
      lessonId: lesson.id,
      example: (entry.example || lesson.example || name).trim(),
      purpose: synthesizePurpose(lesson, entry),
      syntax: synthesizeSyntax(entry, name),
      flags: synthesizeFlags(lesson, entry),
      platforms: inferPlatforms(lesson),
    };

    const existing = extras[name];
    if (!existing) {
      extras[name] = row;
      continue;
    }
    const preferNew =
      (!existing.lessonId && row.lessonId) ||
      (existing.lessonId && row.lessonId && row.purpose.en.length > existing.purpose.en.length);
    if (preferNew) extras[name] = row;
  }
}

function lessonForCommand(cmd, trackId) {
  const norm = (s) => String(s || '').trim().toLowerCase();
  const c = norm(cmd);
  const onTrack = RAW_LESSONS.filter((l) => l.track === trackId);
  return (
    onTrack.find((l) => norm(l.example) === c || norm(l.example).startsWith(`${c} `)) ||
    onTrack.find((l) => l.practice?.accept?.some((a) => norm(typeof a === 'string' ? a : a.cmd).startsWith(c))) ||
    RAW_LESSONS.find((l) => norm(l.example).startsWith(c)) ||
  null
  );
}

for (const track of TRACKS) {
  for (const cmd of track.commands || []) {
    const name = cmd.split(/\s+/)[0];
    if (!name || extras[name]) continue;
    const lesson = lessonForCommand(cmd, track.id);
    const base = lesson || { track: track.id, what: track.desc, platforms: null };
    extras[name] = {
      track: track.id,
      lessonId: lesson?.id,
      example: lesson?.example || cmd,
      purpose: {
        en: (lesson?.what?.en || track.desc?.en || cmd).trim(),
        es: (lesson?.what?.es || track.desc?.es || cmd).trim(),
      },
      syntax: { en: `${name} …`, es: `${name} …` },
      flags: lesson ? synthesizeFlags(lesson, { flags: {} }) : { en: '—', es: '—' },
      platforms: lesson ? inferPlatforms(lesson) : inferPlatforms({ platforms: {} }),
    };
  }
}

const sortedKeys = Object.keys(extras).sort((a, b) => a.localeCompare(b));
const lines = sortedKeys.map((name) => {
  const e = extras[name];
  return `  ${JSON.stringify(name)}: ${JSON.stringify(e, null, 2).split('\n').join('\n  ')},`;
});

const body = `/**
 * Command Reference extras — generated by scripts/rewrite-command-extras.mjs
 * @type {Record<string, { purpose: { en: string, es: string }, syntax: { en: string, es: string }, flags: { en: string, es: string }, example: string, lessonId?: string, track: number, platforms?: object }>}
 */
export const COMMAND_EXTRAS = {
${lines.join('\n')}
};
`;

fs.writeFileSync(outPath, body);
console.log(`Wrote ${sortedKeys.length} COMMAND_EXTRAS keys → ${outPath}`);