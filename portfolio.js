const screenshotLink = document.querySelector("[data-image-preview]");
const screenshotDialog = document.querySelector("#image-dialog");

if (screenshotLink && screenshotDialog?.showModal) {
  screenshotLink.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    screenshotDialog.showModal();
  });
}

for (const slot of document.querySelectorAll("[data-media]")) {
  const source = window.portfolioMedia?.[slot.dataset.media];
  if (!source) continue;

  const placeholder = slot.querySelector(".media-placeholder");
  const title = placeholder.querySelector("strong").textContent;
  const description = slot.querySelector("figcaption").textContent;
  const isVideo = slot.dataset.kind === "video";
  const media = document.createElement(isVideo ? "video" : "img");
  media.className = "slot-content";

  if (isVideo) {
    media.controls = true;
    media.preload = "metadata";
    media.playsInline = true;
    media.setAttribute("aria-label", title);

    const disclosure = slot.closest("details");
    disclosure?.addEventListener("toggle", () => {
      if (!disclosure.open) media.pause();
    });
  } else {
    media.alt = description;
    media.loading = "lazy";
  }

  media.addEventListener("error", () => {
    media.remove();
    placeholder.hidden = false;
  }, { once: true });

  placeholder.after(media);
  placeholder.hidden = true;
  media.src = source;
}
