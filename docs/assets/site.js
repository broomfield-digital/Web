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

const introCopy = document.querySelector(".intro-copy");
const introBrand = document.querySelector(".intro-brand");

if (introCopy && introBrand) {
  const syncIntroBrand = () => {
    const copyHeight = Math.round(introCopy.getBoundingClientRect().height);
    const parentWidth = Math.round(introCopy.parentElement.getBoundingClientRect().width);
    const maxFraction = parentWidth <= 704 ? 0.26 : 0.34;
    const size = Math.min(copyHeight, Math.round(parentWidth * maxFraction));
    if (size > 0) {
      introBrand.style.setProperty("--intro-brand-size", `${size}px`);
    }
  };

  syncIntroBrand();
  if ("ResizeObserver" in window) {
    new ResizeObserver(syncIntroBrand).observe(introCopy);
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncIntroBrand);
  }
}
