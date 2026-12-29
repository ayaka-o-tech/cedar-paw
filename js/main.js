// Buy box: updates the total, the free-shipping note and the cart message.
// Prices come from data attributes so each language page controls its own currency.
// All wording stays in the HTML; the script only fills in numbers and shows or hides text.
(() => {
  const box = document.querySelector("[data-buybox]");
  if (!box) return;

  const find = (name) => box.querySelector(`[data-${name}]`);
  const { locale, currency } = box.dataset;
  const freeShippingFrom = Number(box.dataset.freeShipping);

  // Japanese pages show prices as 3,480円, not with a yen sign.
  const isYen = currency === "JPY";
  const formatter = isYen
    ? new Intl.NumberFormat(locale, { maximumFractionDigits: 0 })
    : new Intl.NumberFormat(locale, { style: "currency", currency });
  const format = (amount) => (isYen ? `${formatter.format(amount)}円` : formatter.format(amount));

  const getQuantity = () => Number(find("quantity").value);

  const update = () => {
    const plan = box.querySelector("input[name='plan']:checked");
    const total = Number(plan.dataset.unitPrice) * getQuantity();
    const isFree = total >= freeShippingFrom;
    find("price").textContent = format(total);
    find("shipping-amount").textContent = format(freeShippingFrom - total);
    find("shipping-remaining").hidden = isFree;
    find("shipping-free").hidden = !isFree;
  };

  let cartCount = 0;
  find("add-to-cart").addEventListener("click", () => {
    cartCount += getQuantity();
    find("cart-count").textContent = cartCount;
    find("cart-message").hidden = false;
  });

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
