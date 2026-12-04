const dropdowns = document.querySelectorAll(".dropdown");

document.addEventListener("click", (event) => {
  const keepOpen = event.target.closest("a") ? null : event.target.closest(".dropdown");
  for (const dropdown of dropdowns) {
    if (dropdown !== keepOpen) dropdown.open = false;
  }
});

document.addEventListener("focusin", (event) => {
  for (const dropdown of dropdowns) {
    if (!dropdown.contains(event.target)) dropdown.open = false;
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  const dropdown = document.querySelector(".dropdown[open]");
  if (!dropdown) return;

  dropdown.open = false;
  dropdown.querySelector("summary").focus();
});
