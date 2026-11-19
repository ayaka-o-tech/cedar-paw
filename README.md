# Cedar & Paw: Japan localization sample (fictional brand)

An English landing page for a fictional US dog-treat brand, and the same page rebuilt for Japanese shoppers.
Everything here is a demo. The brand, copy and reviews are made up. Photos are placeholders.

## Live demo
- Overview: https://ayaka-o-tech.github.io/cedar-paw/
- Before (English): https://ayaka-o-tech.github.io/cedar-paw/en/
- After (Japanese): https://ayaka-o-tech.github.io/cedar-paw/ja/

## Pages
- `index.html`: before/after overview and the list of what changed for Japan
- `en/index.html`: English original (before)
- `ja/index.html`: Japan version (after)

## Built with
- Plain HTML, SCSS (Dart Sass) and a little vanilla JavaScript. No framework.
- Mobile-first responsive layout (breakpoints at 760px and 1040px).
- Japanese typography: Japanese fonts and line height switched with `html[lang="ja"]`.
- Prices in yen, tax included (`3,132円(税込)`), formatted with `Intl.NumberFormat`.
- `hreflang` links between the English and Japanese pages.
- Accessibility: screen readers hear price updates (`aria-live`), and motion stops when the OS asks for reduced motion.

## Build the CSS
```
npm install
npm run build     # scss/main.scss -> css/main.css
npm run watch     # rebuild on save
```
`css/main.css` is committed, so the pages also work without building.

## Publish with GitHub Pages
1. Push this folder to a GitHub repository.
2. Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. The site appears at https://ayaka-o-tech.github.io/cedar-paw/.

## To do before publishing
- [ ] Add real photos to the placeholder tiles (`.ph`). Use images you may use commercially. Record the source and licence below.
- [ ] Check the page on a phone and in 2-3 browsers.

## Photo credits
(none yet)

## Ideas used from public landing-page analyses
Structure ideas only (no copy, images or design were taken):
- Short hero promise with a real animal photo
- Problem framing first, then ingredients shown clearly
- Comparison table
- Purchase box that shows subscription terms before signup, with a one-time option
- Feeding guide by dog size
- Shipping, returns and FAQ block

## Contact
Want your site ready for Japan? Email ayaka.o.official@gmail.com or see https://github.com/ayaka-o-tech.
