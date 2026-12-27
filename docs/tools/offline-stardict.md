---
id: offline-stardict
title: Offline Access & StarDict
description: "Use the CDSL dictionaries offline: per-dictionary download links (PDF scans, XML in SLP1) and StarDict packages for desktop and Android readers."
sidebar_label: Offline & StarDict
---
_Created: 13-06-2026 · Last updated: 27-12-2026_

# Offline Access & StarDict

You can use the CDSL dictionaries **without an internet connection** — either
by downloading the source files per dictionary, or through ready-made
StarDict packages.

## Downloads per dictionary (the D link)

Every front-page row has a **D** (download) link with files for offline use —
the digitized **XML (in SLP1 encoding)** and, for scanned dictionaries, the
**PDF scan**. That is the canonical source data; see
Downloads & Data for what each format is good
for.

## StarDict packages

The dictionaries are also packaged as **StarDict** files, usable in any
StarDict-compatible reader on desktop or mobile. The packaging pipeline
(converts the Cologne XMLs into Babylon/StarDict format) is maintained in
[`cologne-stardict`](https://github.com/sanskrit-lexicon/cologne-stardict).

## Windows, macOS and Linux

With a StarDict reader you can search **several dictionaries at once** on a computer. No phone is needed.

1. Install a reader, for example [GoldenDict-ng](https://xiaoyifang.github.io/goldendict-ng/install/).
2. Make an empty folder for the dictionaries.
3. Download the `.tar.gz` files you want. These lists contain the download addresses:

   | List | Cologne dictionaries in it, for example |
   |---|---|
   | [Sanskrit to English](https://github.com/indic-dict/stardict-sanskrit/blob/gh-pages/sa-head/en-entries/tars/tars.MD) | Monier-Williams, Apte, Macdonell, Wilson, Yates |
   | [Sanskrit to German](https://github.com/indic-dict/stardict-sanskrit/blob/gh-pages/sa-head/german-entries/tars/tars.MD) | both Petersburg dictionaries, Schmidt, Cappeller, Grassmann |
   | [Sanskrit to French](https://github.com/indic-dict/stardict-sanskrit/blob/gh-pages/sa-head/french-entries/tars/tars.MD) | Burnouf, Stchoupak |
   | [Sanskrit to Sanskrit](https://github.com/indic-dict/stardict-sanskrit/blob/gh-pages/sa-head/sa-entries/tars/tars.MD) | Śabdakalpadruma, Vācaspatyam |
   | [English to Sanskrit](https://github.com/indic-dict/stardict-sanskrit/blob/gh-pages/en-head/tars/tars.MD) | Apte, Borooah, Monier-Williams |

4. Unpack every archive into its own folder inside the folder from step 2. Each one contains the
   files `.ifo`, `.idx`, `.dict.dz` and `.syn`, which belong together.
5. In GoldenDict, open *Edit → Dictionaries → Sources → Files*, add the folder from step 2, select
   *Recursive*, and rescan.

The lists also contain dictionaries that do not come from Cologne. The date in a file name says when
that file was made. The `.ifo` file inside names the source.

## Android

All dictionaries are available offline on Android via the
**[Sanskrit Dictionary Updater](https://play.google.com/store/apps/details?id=sanskritcode.sanskritdictionaryupdater&hl=en)**
app (it downloads the CDSL dictionaries into a StarDict viewer). It presumes a StarDict
viewer is installed — the front page suggests searching for **EBdic**, **ColorDict**,
**GoldenDict**, or **StarDict**.

_Dr. Mārcis Gasūns_
