# Cedar & Paw: Japan localization sample (fictional brand)

An English landing page for a fictional US dog-treat brand, and the same page rebuilt for Japanese shoppers.
Everything here is a demo. The brand, copy and reviews are made up. The photos are free stock photos.

## Live demo
- Overview: https://ayaka-o-tech.github.io/cedar-paw/ (before/after preview, what changed for Japan, process and contact)
- Before, English original: https://ayaka-o-tech.github.io/cedar-paw/en/
- After, Japan version: https://ayaka-o-tech.github.io/cedar-paw/ja/

## Built with
- Plain HTML, SCSS (Dart Sass) and a little vanilla JavaScript. No framework.
- Mobile-first responsive layout: two columns from 760px, and the comparison table switches to cards below 560px.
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

## Photo credits
All photos are from [Unsplash](https://unsplash.com/) under the [Unsplash License](https://unsplash.com/license) (free to use, including commercially). They are cropped and converted to WebP.
- `assets/hero-en.webp` (English page): photo by Faber Leonardo, https://unsplash.com/photos/murL1xzOwF0
- `assets/hero-ja.webp` (Japanese page): photo by Alvan Nee, https://unsplash.com/photos/gWNnnzho1ds
- Ingredient photos:
  - `assets/ingredient-salmon.webp`: photo by engin akyurt (https://unsplash.com/@enginakyurt), https://images.unsplash.com/photo-1756361946762-37ee4040f03d
  - `assets/ingredient-sweet-potato.webp`: photo by Yen Vu - 烟雨 (https://unsplash.com/@yenvu2410), https://images.unsplash.com/photo-1744659749700-c4213f840355
  - `assets/ingredient-chickpea-flour.webp`: photo by Karina Syrotiuk (https://unsplash.com/@karinasyrotiuk), https://images.unsplash.com/photo-1772915516567-8305921090f1
  - `assets/ingredient-coconut-oil.webp`: photo by Tijana Drndarski (https://unsplash.com/@izgubljenausvemiru), https://images.unsplash.com/photo-1588413333412-82148535db53
  - `assets/ingredient-rosemary.webp`: photo by 360floralflaves (https://unsplash.com/@360floralflaves), https://images.unsplash.com/photo-1726994803809-0e065bd4b25b
- `assets/product-bag.webp` (buy box): photo by Vitalii Abakumov (https://unsplash.com/@scoutori), https://unsplash.com/photos/luNZR9Mcys4. The Cedar & Paw label was added to the blank bag.

## Contact
Want your site ready for Japan? Email ayaka.o.official@gmail.com or see https://github.com/ayaka-o-tech.
