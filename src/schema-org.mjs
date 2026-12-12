// @ts-check
// Single source of truth for the site's schema.org P0 entity spine.
// Imported by docusaurus.config.js (headTags); the CI gate in
// scripts/check-schema-org.mjs holds a deliberately duplicated frozen golden.
// Recipe: Uprava/SEO_STRUCTURED_DATA_PLAYBOOK.md §2 (spine), §5 (<script>-safe JSON).

export const SITE_URL = 'https://sanskrit-lexicon.github.io';
export const BASE_URL = '/csl-guides/';
export const SITE = `${SITE_URL}${BASE_URL}`;
export const TAGLINE =
  'User, contributor, and developer guides for sanskrit-lexicon.uni-koeln.de';

export const ORG_ID = `${SITE}#org`;
export const WEBSITE_ID = `${SITE}#website`;
export const SEARCH_TARGET = `${SITE}search?q={search_term_string}`;

/** The @graph payload. Static by design: no runtime data, no invented fields. */
export function schemaOrgGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: 'Cologne Digital Sanskrit Dictionaries',
        url: 'https://www.sanskrit-lexicon.uni-koeln.de/',
        logo: {
          '@type': 'ImageObject',
          url: `${SITE}img/logo-mark.png`,
        },
        sameAs: ['https://github.com/sanskrit-lexicon'],
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: SITE,
        name: 'Cologne Digital Sanskrit Dictionaries — Guides',
        description: TAGLINE,
        inLanguage: 'en',
        publisher: {'@id': ORG_ID},
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: SEARCH_TARGET,
          },
        },
      },
    ],
  };
}

/** JSON-LD payload safe inside <script> (escape `<`, playbook §5). */
export function schemaOrgScript() {
  return JSON.stringify(schemaOrgGraph()).replace(/</g, '\\u003c');
}
