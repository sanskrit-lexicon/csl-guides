// @ts-check
// Docusaurus config for the Cologne Digital Sanskrit Dictionaries guides.
// Docs: https://docusaurus.io/docs/configuration

import {themes as prismThemes} from 'prism-react-renderer';
import remarkRstTable from './src/remark/rstTable.mjs';
import {SITE_URL, BASE_URL, TAGLINE, schemaOrgScript} from './src/schema-org.mjs';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Cologne Digital Sanskrit Dictionaries',
  tagline: TAGLINE,
  favicon: 'img/logo.svg',

  // Production URL and base path. Project site under the org:
  //   https://sanskrit-lexicon.github.io/csl-guides/
  url: SITE_URL,
  baseUrl: BASE_URL,

  // GitHub Pages deployment config.
  organizationName: 'sanskrit-lexicon',
  projectName: 'csl-guides',
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  // P0 schema.org entity spine — one connected @graph on EVERY page.
  // Canonical recipe: Uprava/SEO_STRUCTURED_DATA_PLAYBOOK.md §2, §5, §11.
  // Only verified identifiers: the GitHub org is already in the navbar; the
  // live CDSL site is the organization url. Never invent sameAs (§2.1).
  // SearchAction points at the real local-search route (?q=), not a guess.
  headTags: [
    {
      tagName: 'script',
      attributes: {type: 'application/ld+json'},
      innerHTML: schemaOrgScript(),
    },
  ],

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  themes: [
    '@docusaurus/theme-mermaid',
    [
      '@easyops-cn/docusaurus-search-local',
      /** @type {import('@easyops-cn/docusaurus-search-local').PluginOptions} */
      ({
        hashed: true,
        indexBlog: true,
        docsRouteBasePath: '/',
        blogRouteBasePath: 'news',
        highlightSearchTermsOnTargetPage: true,
        searchResultLimits: 8,
      }),
    ],
  ],
  // H3340 note: the search bar/page are EJECTED copies under src/theme/
  // (SearchBar, SearchPage) whose query call is wrapped with ortho-drift
  // normalization (src/ortho/normalizeQuery.mjs). Swizzling these "unsafe
  // internal" components was deliberate — see the handoff and the PR body.

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/', // serve docs at the site root
          sidebarPath: './sidebars.js',
          // H7886 (MG verdict Q6): internal working docs never build publicly.
          // Replaces the per-page `unlisted: true` belt of docs/internal/*.
          exclude: ['internal/**'],
          // Surface each page's git "last updated" date. Needs full git history at build
          // time (fetch-depth: 0 in deploy.yml) or every page shows the same commit date.
          // The date is moved to the top-right of the page by src/theme/DocItem/Content;
          // the default footer copy is hidden in custom.css.
          showLastUpdateTime: true,
          editUrl:
            'https://github.com/sanskrit-lexicon/csl-guides/tree/main/',
          // Renders a plain ```rst-table fenced code block (no ':::' directive wrapper)
          // into a real <table> with true rowSpan/colSpan — merged cells GFM pipe tables
          // can't express. Pure-JS parser, no Pandoc dependency at build time. Ported from
          // buhler-sanskrit-book/src/remark/rstTable.ts — see src/remark/rstTable.mjs.
          remarkPlugins: [remarkRstTable],
        },
        blog: {
          routeBasePath: 'news',
          blogTitle: 'News',
          blogDescription: 'Announcements and release notes for the Cologne Digital Sanskrit Dictionaries',
          showReadingTime: false,
          editUrl:
            'https://github.com/sanskrit-lexicon/csl-guides/tree/main/',
          remarkPlugins: [remarkRstTable],
        },
        theme: {
          customCss: ['./src/css/custom.css', './src/palette.css'],
        },
      }),
    ],
  ],

  plugins: [
    // H7886 — per-page OG social cards (build-time, 1200x630, Charis SIL).
    './plugins/og-cards',
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Default social-card image (og:image / twitter:image) for link unfurls.
      image: 'img/social-card.png',
      navbar: {
        title: 'Cologne Sanskrit Lexicon',
        logo: {
          alt: 'CDSL logo',
          src: 'img/logo.svg',
        },
        items: [
          {type: 'docSidebar', sidebarId: 'usersSidebar', position: 'left', label: 'Using the Site'},
          {type: 'docSidebar', sidebarId: 'dictionariesSidebar', position: 'left', label: 'Dictionaries'},
          {type: 'docSidebar', sidebarId: 'toolsSidebar', position: 'left', label: 'Tools'},
          {type: 'docSidebar', sidebarId: 'contributingSidebar', position: 'left', label: 'Contributing'},
          {type: 'docSidebar', sidebarId: 'developersSidebar', position: 'left', label: 'Developers'},
          {to: '/news', label: 'News', position: 'left'},
          {to: '/faq', label: 'FAQ', position: 'right'},
          {
            href: 'https://sanskrit-lexicon.uni-koeln.de',
            label: 'Live Site',
            position: 'right',
          },
          {
            href: 'https://github.com/sanskrit-lexicon',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Use',
            items: [
              {label: 'Using the Site', to: '/users/using-the-website'},
              {label: 'Dictionaries', to: '/dictionaries/overview'},
              {label: 'Encoding & Transliteration', to: '/users/encoding-transliteration'},
            ],
          },
          {
            title: 'Build',
            items: [
              {label: 'Contributing', to: '/contributing/corrections-workflow'},
              {label: 'Developer Guide', to: '/developers/architecture'},
              {label: 'Issue Taxonomy', to: '/contributing/issue-taxonomy'},
            ],
          },
          {
            title: 'More',
            items: [
              {label: 'Newsletter', to: '/users/newsletter'},
              {label: 'Live Site', href: 'https://sanskrit-lexicon.uni-koeln.de'},
              {label: 'GitHub Org', href: 'https://github.com/sanskrit-lexicon'},
              {label: 'CDSL Project', href: 'https://www.sanskrit-lexicon.uni-koeln.de'},
            ],
          },
        ],
        copyright: `Cologne Digital Sanskrit Dictionaries. Content under CC BY-SA 4.0 unless noted. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['bash', 'python', 'json'],
      },
    }),
};

export default config;
