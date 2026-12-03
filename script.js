const toggle = document.querySelector(".dropdown-toggle");
const menu = document.querySelector("#mission-menu");

function openMenu() {
  menu.classList.add("is-open");
  toggle.setAttribute("aria-expanded", "true");
}

function closeMenu() {
  menu.classList.remove("is-open");
  toggle.setAttribute("aria-expanded", "false");
}

// Click the button: open if closed, close if open
toggle.addEventListener("click", function () {
  const isOpen = toggle.getAttribute("aria-expanded") === "true";
  if (isOpen) {
    closeMenu();
  } else {
    openMenu();
  }
});

// Press Escape: close the menu and return focus to the button
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeMenu();
    toggle.focus();
  }
});

// Click anywhere else on the page: close the menu
document.addEventListener("click", function (event) {
  if (!toggle.parentElement.contains(event.target)) {
    closeMenu();
  }
});