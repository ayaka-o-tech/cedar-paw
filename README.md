# Cedar & Paw: Japan localization sample (fictional brand)

An English landing page for a fictional US dog-treat brand, and the same page rebuilt for Japanese shoppers.
Everything here is a demo. The brand, copy and reviews are made up. The photos are free stock photos.

## Live demo
- Overview: https://ayaka-o-tech.github.io/cedar-paw/
- Before (English): https://ayaka-o-tech.github.io/cedar-paw/en/
- After (Japanese): https://ayaka-o-tech.github.io/cedar-paw/ja/

## Pages
- `index.html`: overview with a before/after preview, the list of what changed for Japan, the process and contact
- `en/index.html`: English original (before)
- `ja/index.html`: Japan version (after)

## Built with
- Plain HTML, SCSS (Dart Sass) and a little vanilla JavaScript. No framework.
- Mobile-first responsive layout (breakpoints at 760px and 1040px).
- Typography: Lora and DM Sans for English; Noto Serif JP and Noto Sans JP for Japanese, switched with `:lang(ja)`.
- Prices in yen, tax included (`3,132円（税込）`), formatted with `Intl.NumberFormat`.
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
- [ ] Check the page on a phone and in 2-3 browsers.

## Photo credits
All photos are from [Unsplash](https://unsplash.com/) under the [Unsplash License](https://unsplash.com/license) (free to use, including commercially). They are cropped and converted to WebP.
- `assets/hero-en.webp` (English page): photo by Faber Leonardo, https://unsplash.com/photos/murL1xzOwF0
- `assets/hero-ja.webp` (Japanese page): photo by Alvan Nee, https://unsplash.com/photos/gWNnnzho1ds
- Ingredient photos (cropped to 4:3):
  - `assets/ingredient-salmon.webp`: photo by engin akyurt (https://unsplash.com/@enginakyurt), https://images.unsplash.com/photo-1756361946762-37ee4040f03d
  - `assets/ingredient-sweet-potato.webp`: photo by Yen Vu - 烟雨 (https://unsplash.com/@yenvu2410), https://images.unsplash.com/photo-1744659749700-c4213f840355
  - `assets/ingredient-chickpea-flour.webp`: photo by Karina Syrotiuk (https://unsplash.com/@karinasyrotiuk), https://images.unsplash.com/photo-1772915516567-8305921090f1
  - `assets/ingredient-coconut-oil.webp`: photo by Tijana Drndarski (https://unsplash.com/@izgubljenausvemiru), https://images.unsplash.com/photo-1588413333412-82148535db53
  - `assets/ingredient-rosemary.webp`: photo by 360floralflaves (https://unsplash.com/@360floralflaves), https://images.unsplash.com/photo-1726994803809-0e065bd4b25b
- `assets/product-bag.webp` (buy box): photo by Vitalii Abakumov (https://unsplash.com/@scoutori), https://unsplash.com/photos/luNZR9Mcys4. The Cedar & Paw label was added to the blank bag.
- `assets/overview-desktop.webp` and `assets/overview-phone.webp`: screenshots of this project's own pages, which include the two hero photos above.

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
