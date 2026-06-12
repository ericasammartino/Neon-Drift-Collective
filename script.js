const menuButton = document.querySelector(".menu-button");
const siteMenu = document.querySelector(".site-menu");
const signupForm = document.querySelector(".signup-form");
const formMessage = document.querySelector(".form-message");

if (menuButton && siteMenu) {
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
}

if (signupForm && formMessage) {
  signupForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(signupForm);
    const email = String(formData.get("email") || "").trim();

    if (!email) {
      formMessage.textContent = "Enter an email to join the drift.";
      return;
    }

    signupForm.reset();
    formMessage.textContent = "Thanks - you are on the list.";
  });
}
