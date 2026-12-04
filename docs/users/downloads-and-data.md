---
id: downloads-and-data
title: Downloads & Data
description: "How to download CDSL dictionaries and how to cite them, with each dictionary's license terms stated in its own csl-orig header file."
sidebar_label: Downloads & Data
---
_Created: 13-06-2026 · Last updated: 04-12-2026_

# Downloads & Data

Every dictionary is downloadable. CDSL is open data, but the license is **per
dictionary**: each dictionary's terms are stated in its own header file,
`csl-orig/v02/<code>/<code>header.xml` (for example
[`v02/mw/mwheader.xml`](https://github.com/sanskrit-lexicon/csl-orig/blob/main/v02/mw/mwheader.xml)
for Monier-Williams), and they vary from dictionary to dictionary (and may change),
so check that file before reuse. See
Abbreviations & Citations for the official
citation and acknowledgment wording.

## What you can download

| Format | Contents | Typical use |
|---|---|---|
| **XML (SLP1)** | The full structured dictionary, headwords in SLP1, marked-up entry bodies | Programmatic use, building apps, re-display |
| **PDF** | A typeset/printable rendering of the digital text | Reading, printing, citation |
| **Scanned editions (jpg/pdf)** | The original printed pages | Verifying the digital text against print |
| **StarDict packages** | Offline dictionary files | Use in StarDict-compatible apps / Android |

The **D** link on each front-page row goes to that dictionary's downloads; **S** goes to
its scans.

## XML structure (quick orientation)

Downloaded XML follows the Cologne markup conventions. Headwords carry a `key`/`key1`
encoding, and entry bodies use tags such as `<ls>` (literary source), `<lex>`
(lexical category), and `<ab>` (abbreviation). The full schema and worked examples are
in Data Formats.

## Bulk / programmatic access

- The canonical source text and generated XML live in the per-dictionary repositories
  under the [`sanskrit-lexicon`](https://github.com/sanskrit-lexicon) GitHub org — e.g.
  Monier-Williams is [`MWS`](https://github.com/sanskrit-lexicon/MWS), Apte 1890 is
  [`AP90`](https://github.com/sanskrit-lexicon/AP90).
- A RESTful **web API** (native + a C-SALT-compatible "Salt API") serves lookups and
  search — see API.
- The per-dictionary **download page** is `/scans/{CODE}Scan/2020/web/webtc/download.html`
  (the **D** link on the front page).

## Licensing & citation

When you reuse CDSL data, cite both the **original print dictionary** and the **Cologne
Digital Sanskrit Dictionaries** digitization. See
Abbreviations & Citations for the
recommended citation form.

_Dr. Mārcis Gasūns_
