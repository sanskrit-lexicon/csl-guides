#!/usr/bin/env node
/**
 * Mechanically verifiable invariants promoted from CLAUDE.md.
 * Run via: npm run check:invariants
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const ROOT = path.resolve(import.meta.dirname, '..');
const require = createRequire(import.meta.url);
let failures = 0;

function fail(msg) {
  console.error(`FAIL: ${msg}`);
  failures++;
}

// 1. GUIDE_PAGES in DictionaryCatalog.js must match sidebars.js "Featured dictionaries"
{
  const catalogSrc = fs.readFileSync(
    path.join(ROOT, 'src/components/DictionaryCatalog.js'),
    'utf8',
  );
  const match = catalogSrc.match(/const GUIDE_PAGES\s*=\s*\{([\s\S]*?)\};/);
  if (!match) {
    fail('Could not locate GUIDE_PAGES in src/components/DictionaryCatalog.js');
  } else {
    const guideSlugs = new Set(
      [...match[1].matchAll(/:\s*'([^']+)'/g)].map((m) => m[1]),
    );
    const rawSidebars = require(path.join(ROOT, 'sidebars.js'));
    const sidebars = rawSidebars.default || rawSidebars;
    function findCategory(items, label) {
      for (const item of items || []) {
        if (item && typeof item === 'object') {
          if (item.label === label) return item;
          const nested = findCategory(item.items, label);
          if (nested) return nested;
        }
      }
      return null;
    }
    const featured = findCategory(
      Object.values(sidebars).flat(),
      'Featured dictionaries',
    );
    if (!featured || !Array.isArray(featured.items)) {
      fail('Could not locate "Featured dictionaries" in sidebars.js');
    } else {
      const sidebarSlugs = new Set(
        featured.items.map((id) => id.replace(/^dictionaries\//, '')),
      );
      const missingInSidebar = [...guideSlugs].filter(
        (s) => !sidebarSlugs.has(s),
      );
      const missingInCatalog = [...sidebarSlugs].filter(
        (s) => !guideSlugs.has(s),
      );
      if (missingInSidebar.length > 0) {
        fail(
          `GUIDE_PAGES has slugs missing from sidebars.js "Featured dictionaries": ${missingInSidebar.join(', ')}`,
        );
      }
      if (missingInCatalog.length > 0) {
        fail(
          `sidebars.js "Featured dictionaries" has slugs missing from GUIDE_PAGES: ${missingInCatalog.join(', ')}`,
        );
      }
    }
  }
}

// 2. docusaurus.config.js must enable showLastUpdateTime and onBrokenLinks: 'throw'
{
  const cfg = fs.readFileSync(path.join(ROOT, 'docusaurus.config.js'), 'utf8');
  if (!/showLastUpdateTime:\s*true/.test(cfg)) {
    fail("docusaurus.config.js must set showLastUpdateTime: true");
  }
  if (!/onBrokenLinks:\s*'throw'/.test(cfg)) {
    fail("docusaurus.config.js must set onBrokenLinks: 'throw'");
  }
}

// 3. DocItem/Content/index.js must format lastUpdatedAt in fixed en-US / UTC
{
  const content = fs.readFileSync(
    path.join(ROOT, 'src/theme/DocItem/Content/index.js'),
    'utf8',
  );
  if (!/'en-US'/.test(content) || !/timeZone:\s*'UTC'/.test(content)) {
    fail(
      "src/theme/DocItem/Content/index.js must format lastUpdatedAt with 'en-US' and timeZone: 'UTC'",
    );
  }
}

// 4. deploy.yml must checkout with fetch-depth: 0 for per-page git dates
{
  const deploy = fs.readFileSync(
    path.join(ROOT, '.github/workflows/deploy.yml'),
    'utf8',
  );
  if (!/fetch-depth:\s*0/.test(deploy)) {
    fail('.github/workflows/deploy.yml must use fetch-depth: 0');
  }
}

if (failures > 0) {
  process.exit(1);
}
console.log('OK: all CLAUDE.md invariants verified.');
