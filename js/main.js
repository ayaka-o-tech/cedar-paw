// Subscribe-and-save toggle: updates the price when the buyer switches plan.
// Prices come from data attributes so each language page controls its own currency.
(() => {
  const box = document.querySelector("[data-buybox]");
  if (!box) return;

  const priceEl = box.querySelector("[data-price]");
  const { locale = "en-US", currency = "USD" } = box.dataset;
  const base = Number(box.dataset.base);
  const discount = Number(box.dataset.discount); // e.g. 0.1

  // Japanese pages show prices as 3,480円, not with a yen sign.
  // The "（税込）" label is static text in the HTML.
  const isYen = currency === "JPY";
  const formatter = isYen
    ? new Intl.NumberFormat(locale, { maximumFractionDigits: 0 })
    : new Intl.NumberFormat(locale, { style: "currency", currency });
  const format = (amount) => (isYen ? `${formatter.format(amount)}円` : formatter.format(amount));

  const update = () => {
    const plan = box.querySelector("input[name='plan']:checked")?.value;
    const amount = plan === "subscribe" ? base * (1 - discount) : base;
    priceEl.textContent = format(amount);
  };

  box.addEventListener("change", update);
  update();
})();

// Back-to-top button: shown once the hero has scrolled out of view.
(() => {
  const button = document.querySelector("[data-page-top]");
  const hero = document.querySelector(".hero");
  if (!button || !hero) return;

  new IntersectionObserver(([entry]) => {
    button.classList.toggle("page-top--visible", !entry.isIntersecting);
  }).observe(hero);
})();
