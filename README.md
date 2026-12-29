# باغچه · Baaqcheh

The home page of [baaqcheh](https://github.com/baaqcheh): free, open-source
tools for the Persian language. Served by GitHub Pages at
https://baaqcheh.github.io/.

- `index.html`, `en/index.html`: the home page, in Persian and English.
  `credits.html`, `en/credits.html`: how baaqcheh is made, and credits.
  Plain HTML and CSS, no build step.
- `assets/garden.js`: draws the home page's garden live in one-bit halftone
  (swaying willow, cypresses, pomegranate tree, irises). Plain 2D canvas, no
  dependencies; if it can't run, the still pictures (`garden-day.png`,
  `garden-night.png` and their `-tall` phone versions) stay.
- `assets/`: the still pictures, the stylesheet and the fonts
  (Dastkhat and Parastoo, subset, under the SIL Open Font License; see `licenses/`).
- `sarv/`: the built Sarv website. Don't edit it here: it is replaced on
  each deploy from https://github.com/baaqcheh/sarv
  (`npm run deploy:web -- baaqcheh/baaqcheh.github.io sarv`).
- `kharchang/`, `en/kharchang.html`: Kharchang's page, in Persian and English.
  `pen.js` and `kharchanggpt.npz` are copies from the KharchangGPT write-up's
  demo; replace the two together, since the seeds in `pen.js` fit one model only.

Keep this site free of third-party scripts: every page on baaqcheh.github.io
shares browser storage with Sarv, which keeps writing and keys there.
