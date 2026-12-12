#!/usr/bin/env node
// @ts-check
// CI gate: every built page must carry one well-formed P0 schema.org spine.
// Recipe: Uprava/SEO_STRUCTURED_DATA_PLAYBOOK.md §2 (spine), §6 (structural first).
//
// The GOLDEN below is DELIBERATELY duplicated from src/schema-org.mjs: changing
// the spine must require a conscious edit here (own-data canary, H7903 pattern).
// --selftest injects regressions and asserts the gate REFUSES each one.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const SITE = 'https://sanskrit-lexicon.github.io/csl-guides/';
const ORG_ID = `${SITE}#org`;

const GOLDEN = [
  {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'Cologne Digital Sanskrit Dictionaries',
    url: 'https://www.sanskrit-lexicon.uni-koeln.de/',
    logo: {'@type': 'ImageObject', url: `${SITE}img/logo-mark.png`},
    sameAs: ['https://github.com/sanskrit-lexicon'],
  },
  {
    '@type': 'WebSite',
    '@id': `${SITE}#website`,
    url: SITE,
    name: 'Cologne Digital Sanskrit Dictionaries — Guides',
    description: 'User, contributor, and developer guides for sanskrit-lexicon.uni-koeln.de',
    inLanguage: 'en',
    publisher: {'@id': ORG_ID},
    potentialAction: {
      '@type': 'SearchAction',
      target: {'@type': 'EntryPoint', urlTemplate: `${SITE}search?q={search_term_string}`},
    },
  },
];

// Static meta-refresh redirects are copied verbatim from static/ and never pass
// through Docusaurus' config headTags — the same class H7903 hit for
// og:description. They carry a canonical to the real page and no indexable
// content, so a SECOND Organization/WebSite graph there would be wrong, not
// merely absent. Any other page missing the spine still fails the gate.
const STATIC_REDIRECTS = new Set(['newsletter/2026/index.html']);

// Mirrors validator.schema.org's UNKNOWN_FIELD error class: Intangible types
// (DefinedTerm) must not carry CreativeWork fields like publisher/inLanguage.
const ALLOWED = {
  Organization: ['@type', '@id', 'name', 'url', 'logo', 'sameAs'],
  WebSite: ['@type', '@id', 'url', 'name', 'description', 'inLanguage', 'publisher', 'potentialAction'],
  ImageObject: ['@type', 'url'],
  SearchAction: ['@type', 'target'],
  EntryPoint: ['@type', 'urlTemplate'],
};

function canon(x) {
  if (Array.isArray(x)) return x.map(canon);
  if (x && typeof x === 'object') {
    const o = {};
    for (const k of Object.keys(x).sort()) o[k] = canon(x[k]);
    return o;
  }
  return x;
}

function ldBlocks(html) {
  const re = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  const out = [];
  let m;
  while ((m = re.exec(html)) !== null) {
    try {
      out.push({ok: true, data: JSON.parse(m[1])});
    } catch (e) {
      out.push({ok: false, error: `malformed JSON-LD: ${e.message}`});
    }
  }
  return out;
}

function graphNodes(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.['@graph'])) return data['@graph'];
  return [data];
}

function validateHtml(html, {allowMissingSpine = false} = {}) {
  const problems = [];
  const blocks = ldBlocks(html);
  for (const b of blocks) if (!b.ok) problems.push(b.error);

  const spines = blocks.filter(
    (b) => b.ok && graphNodes(b.data).some((n) => n?.['@id'] === ORG_ID),
  );
  if (spines.length !== 1) {
    if (!(allowMissingSpine && spines.length === 0)) {
      problems.push(`expected exactly 1 P0 spine block, found ${spines.length}`);
    }
    return problems;
  }

  const nodes = graphNodes(spines[0].data);
  const ids = new Set(nodes.map((n) => n?.['@id']).filter(Boolean));

  const walk = (v) => {
    if (Array.isArray(v)) {
      v.forEach(walk);
      return;
    }
    if (v && typeof v === 'object') {
      const keys = Object.keys(v);
      if (keys.length === 1 && keys[0] === '@id' && !ids.has(v['@id'])) {
        problems.push(`dangling @id reference: ${v['@id']}`);
      }
      for (const k of keys) walk(v[k]);
    }
  };
  walk(nodes);

  for (const n of nodes) {
    const t = n?.['@type'];
    const allowed = ALLOWED[t];
    if (!allowed) {
      problems.push(`unexpected node type: ${t}`);
      continue;
    }
    for (const k of Object.keys(n)) {
      if (!allowed.includes(k)) problems.push(`UNKNOWN_FIELD ${k} on ${t}`);
    }
  }

  if (JSON.stringify(canon(nodes)) !== JSON.stringify(canon(GOLDEN))) {
    problems.push('P0 graph differs from frozen golden (update this gate deliberately)');
  }
  return problems;
}

function htmlFiles(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, {withFileTypes: true})) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...htmlFiles(p));
    else if (e.isFile() && e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

function main() {
  const arg = process.argv.find((a) => a.startsWith('--build='));
  const buildDir = arg ? arg.slice('--build='.length) : 'build';
  if (!fs.existsSync(buildDir)) {
    console.error(`check-schema-org: build dir not found: ${buildDir} (run npm run build first)`);
    process.exit(1);
  }
  const files = htmlFiles(buildDir);
  if (!files.length) {
    console.error('check-schema-org: no built .html pages found');
    process.exit(1);
  }
  let bad = 0;
  let skipped = 0;
  for (const f of files) {
    const rel = path.relative(buildDir, f).replace(/\\/g, '/');
    const allowMissingSpine = STATIC_REDIRECTS.has(rel);
    if (allowMissingSpine) skipped += 1;
    const problems = validateHtml(fs.readFileSync(f, 'utf8'), {allowMissingSpine});
    if (problems.length) {
      bad += 1;
      if (bad <= 5) console.error(`${rel}: ${problems.join('; ')}`);
    }
  }
  console.log(
    `check-schema-org: ${files.length} pages checked, ${bad} with problems, ` +
      `${skipped} static redirect(s) allowlisted`,
  );
  process.exit(bad ? 1 : 0);
}

function selftest() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'schema-org-selftest-'));
  const good = `<html><head><script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': GOLDEN,
  })}</script></head><body></body></html>`;
  const run = (html, rel = 'index.html') => {
    fs.rmSync(tmp, {recursive: true, force: true});
    fs.mkdirSync(tmp, {recursive: true});
    const p = path.join(tmp, rel);
    fs.mkdirSync(path.dirname(p), {recursive: true});
    fs.writeFileSync(p, html);
    return spawnSync(process.execPath, [__filename, `--build=${tmp}`], {encoding: 'utf8'}).status;
  };
  const cases = [
    ['positive control', good, 0, 'index.html'],
    ['missing spine', '<html><head></head><body></body></html>', 1, 'index.html'],
    ['malformed JSON-LD', good.replace('"@context":"https://schema.org"', '"@context":"https://schema.org",'), 1, 'index.html'],
    ['unknown field on Organization', good.replace('"@type":"Organization"', '"@type":"Organization","bogusField":1'), 1, 'index.html'],
    ['dangling @id', good.replace(`"publisher":{"@id":"${ORG_ID}"}`, `"publisher":{"@id":"${SITE}#missing"}`), 1, 'index.html'],
    ['wrong SearchAction target', good.replace('search?q={search_term_string}', 'find?q={search_term_string}'), 1, 'index.html'],
    ['static redirect allowlisted', '<html><head></head><body>moved</body></html>', 0, 'newsletter/2026/index.html'],
  ];
  let failed = 0;
  for (const [name, html, expected, rel] of cases) {
    const status = run(html, rel);
    const ok = status === expected;
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${name} (exit ${status}, expected ${expected})`);
    if (!ok) failed += 1;
  }
  fs.rmSync(tmp, {recursive: true, force: true});
  console.log(`selftest: ${cases.length - failed}/${cases.length} controls fired correctly`);
  process.exit(failed ? 1 : 0);
}

if (process.argv.includes('--selftest')) selftest();
else main();
