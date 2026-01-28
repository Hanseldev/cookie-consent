const popup = document.querySelector(".js-popup");
const close = document.querySelector(".js-close");
const accept = document.querySelector(".js-accept");

close.addEventListener("click", () => {
  popup.classList.add("hidden");
});

accept.addEventListener("click", () => {
  localStorage.setItem("cookieStatus", "accepted");
  popup.classList.add("hidden");
});

document.addEventListener("DOMContentLoaded", () => {
  let cookie = localStorage.getItem("cookieStatus");
  if (!cookie) {
    popup.classList.remove("hidden");
  }
});
