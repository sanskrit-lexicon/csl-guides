---
id: used-by
title: Who uses Cologne data
description: "Websites and programs that are built on data from the Cologne Digital Sanskrit Dictionaries, each with the place where they say so."
sidebar_label: Who uses the data
---

# Who uses Cologne data

_Created: 27-12-2026 · Last updated: 27-12-2026_

This page lists websites and programs that reuse the Cologne Digital Sanskrit Dictionaries (CDSL).
A project is listed only if it says so itself, in its text or in its code. The last column links to
that place. All entries were checked on 27-12-2026.

## Websites

| Project | What it takes from Cologne | Where it says so |
|---|---|---|
| [Ambuda](https://ambuda.org/) | "Most of our dictionary data", including MW, AP90, SHS, SKD and VCP | [about page](https://github.com/ambuda-org/ambuda/blob/main/ambuda/templates/about/code-and-data.html), [import scripts](https://github.com/ambuda-org/ambuda/tree/main/ambuda/seed/dictionaries) |
| [Michaël Meyer's Sanskrit dictionaries](https://michaelmeyer.fr/sanskrit) | Most of its dictionaries | Credits on the start page |
| [Nachtragswörterbuch des Sanskrit](https://nws.uzi.uni-halle.de/?lang=en) (Halle) | PW and SCH, shown next to its own addenda. The project corrects its copy separately | [description](https://nws.uzi.uni-halle.de/description?lang=en) |
| [VedaWeb](https://vedaweb.uni-koeln.de/) (Cologne) | Links from the Rigveda text to the dictionaries, through the C-SALT interface | [project page](https://github.com/VedaWebProject/vedaweb-project-page/blob/main/index.md) |
| [Wisdom Library](https://www.wisdomlib.org/definition/agni) | Definitions from PUI, BHS, SHS and others | "Source" line under each definition |

## Programs and offline dictionaries

| Project | What it takes from Cologne | Where it says so |
|---|---|---|
| [Digital Pāḷi Dictionary](https://github.com/digitalpalidictionary/dpd-db) | Cites AP90, BHS and MW through CDSL | [bibliography](https://github.com/digitalpalidictionary/dpd-db/blob/main/docs/bibliography.md) |
| [indic-dict / stardict-sanskrit](https://github.com/indic-dict/stardict-sanskrit) | StarDict versions, made with [cologne-stardict](https://github.com/sanskrit-lexicon/cologne-stardict) | [README](https://github.com/indic-dict/stardict-sanskrit/blob/master/README.md) |
| [desktop-dict](https://github.com/snskrt/desktop-dict) | MW and AP90 for the desktop | [README](https://github.com/snskrt/desktop-dict/blob/master/README.md) |
| [PyCDSL](https://github.com/hrishikeshrt/PyCDSL) | Downloads the dictionaries and searches them from Python or the command line | [README](https://github.com/hrishikeshrt/PyCDSL#readme) |

## Add a project

You need a GitHub account, not access to the Cologne server.

1. Open [this page's source file](https://github.com/sanskrit-lexicon/csl-guides/blob/main/docs/about/used-by.md) and select the pencil icon.
2. Add a row, with a link to the place where the project names Cologne as its source.
3. Propose the change. The site updates itself after the change is merged.

If you reuse the data yourself, see [Publications](https://sanskrit-lexicon.github.io/csl-guides/about/publications) for how to credit it.

_Dr. Mārcis Gasūns_
