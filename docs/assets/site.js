const dropdowns = document.querySelectorAll(".dropdown");

document.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  const activeDropdown = event.target.closest(".dropdown");

  if (link && activeDropdown) {
    // Let the browser initiate link navigation before collapsing <details>.
    window.setTimeout(() => {
      activeDropdown.open = false;
    }, 0);
    return;
  }

  for (const dropdown of dropdowns) {
    if (dropdown !== activeDropdown) dropdown.open = false;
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
