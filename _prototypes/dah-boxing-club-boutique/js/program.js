const toggle = document.querySelector(".program-details-toggle");
const panel = document.querySelector("#program-details");

if (toggle && panel) {
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    toggle.textContent = open ? "Program details" : "Hide program details";
    panel.hidden = open;
  });
}
