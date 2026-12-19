const card = document.querySelector(".preview-card");
const shareBtn = document.querySelector(".share-btn");
const sharePopover = document.getElementById("share-popover");

if (card && shareBtn && sharePopover) {
  const setOpenState = (isOpen) => {
    shareBtn.setAttribute("aria-expanded", String(isOpen));
    sharePopover.hidden = !isOpen;
    card.classList.toggle("is-sharing", isOpen);
  };

  shareBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    const isCurrentlyOpen = shareBtn.getAttribute("aria-expanded") === "true";
    setOpenState(!isCurrentlyOpen);
  });

  document.addEventListener("click", (event) => {
    const isOpen = shareBtn.getAttribute("aria-expanded") === "true";
    if (!isOpen) return;

    if (!sharePopover.contains(event.target) && !shareBtn.contains(event.target)) {
      setOpenState(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && shareBtn.getAttribute("aria-expanded") === "true") {
      setOpenState(false);
      shareBtn.focus();
    }
  });
}
