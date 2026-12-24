# RA5.info.in Portal

Independent educational research portal on India's NDPS Act, 1985.
Not legal advice. Not a government website. No personal data collected.
No information on growing, processing, extracting or using drugs.

## Run locally
```
cd D:\research\portal
python -m http.server 8765
```
Open http://localhost:8765

Static site — can also be hosted on any static host. Language choice is
stored only in the visitor's browser (localStorage key `ra5_lang`).

## Structure
- 13 HTML pages: index, ndps-act, narcotic-drugs, plant-checker,
  cannabis, state-rules, penalties, licences, help, faq, quiz,
  references, about
- `lang/en.js hi.js mr.js te.js ta.js` — 252 keys each, no machine
  translation at page load; only the chosen file (+ English fallback) loads
- `data/plants.json` (24 plants incl. varieties/relatives, real iNaturalist photos credited per card; unlisted status stays "Not verified"), `data/states.json` (21 states/UTs, all
  "Not verified" until a gazette/excise source is linked)
- `assets/css/style.css`, `assets/js/i18n.js common.js plants.js
  states.js quiz.js`

## Before launch — checklist (from the brief)
1. Add self-hosted Noto Sans woff2 subsets to `assets/fonts/`
   (Devanagari, Telugu, Tamil). CSS already has local() + unicode-range
   rules; pages work without them using system fonts.
2. Open every official link and replace homepage domain links with deep
   links (India Code Act page; CBN quantity notification PDF
   `https://cbn.gov.in/pdf/qtynotif.pdf`; MANAS portal).
3. Verify state hemp/bhang rows one by one against state gazettes/
   excise notifications in `data/states.json` — never fill from memory.
4. Re-check penalty tiers against the current Act text on India Code.
5. Get the "no cookie banner needed for localStorage language choice"
   point checked by your own legal reviewer.
6. Add verified plant photos with source credits (plant checker currently
   uses labelled illustration placeholders — no external images).

## Key verified facts used
- MANAS 1933 (launched 18 July 2024); counselling → 14446
- Ganja small ≤1 kg / commercial >20 kg; Charas ≤100 g / >1 kg;
  Opium ≤25 g / >2.5 kg (S.O. 1055(E), 19-07-2001, CBN)
- Ganja = flowering/fruiting tops, Sec. 2(iii)(b); leaves/seeds without
  tops are outside that definition but may be under state excise law
- Sec. 64A immunity: voluntary completed treatment at govt/recognised
  institution for Sec. 27 / small-quantity addicts
- Opium poppy cultivation: only CBN-licensed notified tracts, Sec. 18(c)

## Updates
- Dec 2026: real plant photos (iNaturalist, credited) replaced placeholder icons; 14 varieties/relatives added (24 plants total).
- The repeated Disclaimer box was removed from every page at the researcher's request; the top identification strip remains.
