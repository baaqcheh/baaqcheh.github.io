# باغچه · Baaqcheh

The home page of [baaqcheh](https://github.com/baaqcheh): free, open-source
tools for the Persian language. Served by GitHub Pages at
https://baaqcheh.github.io/.

- `index.html`, `en/index.html`: the home page, in Persian and English. Plain
  HTML and CSS, no scripts and no build step.
- `assets/`: the crayon garden drawings (SVG), the stylesheet and the fonts
  (Dastkhat and Vazirmatn, under the SIL Open Font License; see `licenses/`).
- `sarv/`: the built Sarv website. Don't edit it here: it is replaced on
  each deploy from https://github.com/baaqcheh/sarv
  (`npm run deploy:web -- baaqcheh/baaqcheh.github.io sarv`).

Keep this site free of third-party scripts: every page on baaqcheh.github.io
shares browser storage with Sarv, which keeps writing and keys there.
