function setDistOpen(card, open) {
  const header = card.querySelector(".dist-header");
  card.classList.toggle("is-open", open);
  header.setAttribute("aria-expanded", open ? "true" : "false");
}

document.querySelectorAll(".dist-card").forEach((card) => {
  const header = card.querySelector(".dist-header");
  header.addEventListener("click", () => {
    const wasOpen = card.classList.contains("is-open");
    document.querySelectorAll(".dist-card").forEach((c) => setDistOpen(c, false));
    if (!wasOpen) setDistOpen(card, true);
  });
});

document.querySelectorAll(".method-card").forEach((card) => {
  const header = card.querySelector(".method-header");
  header.addEventListener("click", (e) => {
    e.stopPropagation();
    card.classList.toggle("is-open");
  });
});

