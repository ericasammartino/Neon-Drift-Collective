const menuButton = document.querySelector(".menu-button");
const siteMenu = document.querySelector(".site-menu");
const signupForm = document.querySelector(".signup-form");
const formMessage = document.querySelector(".form-message");

menuButton.addEventListener("click", () => {
  const isOpen = siteMenu.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

siteMenu.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    siteMenu.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(signupForm);
  const email = String(data.get("email") || "").trim();

  if (!email) {
    formMessage.textContent = "Enter an email to join the drift.";
    return;
  }

  signupForm.reset();
  formMessage.textContent = "Thanks - you are on the list.";
});
