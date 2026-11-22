const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");

toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(open));
});

nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }
});

document.querySelectorAll("[data-days]").forEach((button) => {
  button.addEventListener("click", () => {
    const days = document.querySelector("#days");
    days.value = button.dataset.days;
    document.querySelector("#order").scrollIntoView({ behavior: "smooth" });
    days.focus();
  });
});

document.querySelector("#order-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const lines = [
    "您好，我想了解優咪月子餐。",
    `名字：${data.get("name")}`,
    `预产期 / 小产日期：${data.get("due")}`,
    `生产方式：${data.get("birth")}`,
    `配套：${data.get("days")}`,
    data.get("note") ? `备注：${data.get("note")}` : "",
  ].filter(Boolean);
  const url = `https://wa.me/60122735563?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(url, "_blank", "noopener");
});

const dishGrid = document.querySelector("#dish-grid");
const moreDishes = document.querySelector("#dishes-more");
const dishes = [...document.querySelectorAll(".dish")];
const lightbox = document.querySelector("#lightbox");
const lightboxImg = lightbox.querySelector("img");
let dishIndex = 0;

moreDishes.addEventListener("click", () => {
  dishGrid.classList.add("is-open");
  moreDishes.hidden = true;
});

function showDish(index) {
  dishIndex = (index + dishes.length) % dishes.length;
  const source = dishes[dishIndex].querySelector("img");
  lightboxImg.src = source.src;
  lightboxImg.alt = source.alt;
  lightbox.hidden = false;
  document.body.classList.add("lightbox-open");
}

function closeDish() {
  lightbox.hidden = true;
  lightboxImg.removeAttribute("src");
  document.body.classList.remove("lightbox-open");
}

dishes.forEach((dish, index) => {
  dish.addEventListener("click", () => showDish(index));
});

lightbox.querySelector(".lightbox-prev").addEventListener("click", () => showDish(dishIndex - 1));
lightbox.querySelector(".lightbox-next").addEventListener("click", () => showDish(dishIndex + 1));
lightbox.querySelector("[data-close]").addEventListener("click", closeDish);

document.addEventListener("keydown", (event) => {
  if (lightbox.hidden) return;
  if (event.key === "Escape") closeDish();
  if (event.key === "ArrowRight") showDish(dishIndex + 1);
  if (event.key === "ArrowLeft") showDish(dishIndex - 1);
});
