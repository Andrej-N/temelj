/* ===========================================================================
   gallery.js — "drag to scroll" za horizontalnu meni galeriju (desktop miš)
   Touch već radi nativno; tastatura radi preko tabindex + scroll.
   =========================================================================== */
import { $ } from "./utils.js";

export function initGallery() {
  const track = $("[data-menu-track]");
  if (!track) return;

  let isDown = false;
  let startX = 0;
  let startScroll = 0;
  let moved = false;

  track.addEventListener("mousedown", (e) => {
    isDown = true;
    moved = false;
    startX = e.pageX;
    startScroll = track.scrollLeft;
    track.classList.add("is-dragging");
  });

  window.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    const dx = e.pageX - startX;
    if (Math.abs(dx) > 4) moved = true;
    track.scrollLeft = startScroll - dx;
  });

  const release = () => {
    isDown = false;
    track.classList.remove("is-dragging");
  };
  window.addEventListener("mouseup", release);
  track.addEventListener("mouseleave", release);

  // Spreči slučajni klik na link nakon prevlačenja
  track.addEventListener(
    "click",
    (e) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true
  );

  // Tastatura: strelice levo/desno pomeraju galeriju
  track.addEventListener("keydown", (e) => {
    const step = track.clientWidth * 0.8;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      track.scrollBy({ left: step, behavior: "smooth" });
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      track.scrollBy({ left: -step, behavior: "smooth" });
    }
  });
}
