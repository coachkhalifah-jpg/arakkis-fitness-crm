const ART_W = 819;
const ART_H = 1024;
/** Left red bar in the original text-free poster, measured in source pixels. */
const BAR_TOP = 455.5;
const BAR_BOTTOM = 510.5;
const BAR_LEFT = 25;
const BAR_CY = (BAR_TOP + BAR_BOTTOM) / 2;

function portraitViewport() {
  return window.innerWidth / window.innerHeight <= 4 / 5;
}

function glyphBox(el: HTMLElement) {
  const range = document.createRange();
  range.selectNodeContents(el);
  const rect = range.getBoundingClientRect();
  range.detach();
  return rect;
}

function imageScale(img: HTMLElement) {
  const transform = getComputedStyle(img).transform;
  if (!transform || transform === "none") return 1;
  return new DOMMatrix(transform).a;
}

function introOffsetY(el: HTMLElement) {
  const transform = getComputedStyle(el).transform;
  if (!transform || transform === "none") return 0;
  return new DOMMatrix(transform).f;
}

function clearAlignStyles(img: HTMLImageElement) {
  img.style.objectPosition = "";
  img.style.height = "";
  img.style.width = "";
  img.style.maxWidth = "";
  img.style.left = "";
  img.style.right = "";
}

function coverMetrics(img: HTMLImageElement) {
  const box = img.getBoundingClientRect();
  const scale = Math.max(box.width / ART_W, box.height / ART_H);
  const paintedW = ART_W * scale;
  const paintedH = ART_H * scale;
  return {
    box,
    scale,
    paintedW,
    paintedH,
    overflowX: paintedW - box.width,
    overflowY: paintedH - box.height,
  };
}

/**
 * Shift the settled Center DC poster so the left red bar sits under the
 * Bismillah. Layout size is used, so the scroll zoom does not throw the crop off.
 */
export function alignCenterDcHero(root: HTMLElement) {
  const page = root.closest(".club-page--accent-yellow");
  const img = root.querySelector<HTMLImageElement>(".hero-art img");
  const bismillah = root.querySelector<HTMLElement>(".hero-bismillah");
  if (!page || !img || !bismillah) return;
  if (!img.complete || img.naturalWidth === 0) return;
  if (Math.abs(imageScale(img) - 1) > 0.02) return;
  // The intro drops the Bismillah a few pixels before it settles. Measuring
  // that temporary position would leave the bar low after the glyph rises.
  if (Math.abs(introOffsetY(bismillah)) > 0.5) return;

  clearAlignStyles(img);

  const glyph = glyphBox(bismillah);
  if (glyph.width < 8 || glyph.height < 8) return;
  const targetY = glyph.top + glyph.height / 2;

  if (portraitViewport()) {
    img.style.top = "auto";
    img.style.bottom = "0";
  } else {
    img.style.top = "";
    img.style.bottom = "";
  }

  // When the cover crop already fills the height, grow the plate only as far
  // as needed to raise the bar. The extra is cropped from the top, so the
  // photograph is not enlarged more than the placement requires.
  let metrics = coverMetrics(img);
  if (portraitViewport() && metrics.overflowY <= 1) {
    const barY = metrics.box.top + BAR_CY * metrics.scale;
    if (barY - targetY > 1) {
      let low = 100;
      let high = 140;
      for (let i = 0; i < 12; i += 1) {
        const mid = (low + high) / 2;
        img.style.height = `${mid}%`;
        const next = coverMetrics(img);
        const nextBarY = next.box.top + BAR_CY * next.scale - next.overflowY;
        if (nextBarY > targetY) low = mid;
        else high = mid;
      }
      img.style.height = `${((low + high) / 2).toFixed(2)}%`;
    }
    metrics = coverMetrics(img);
  }

  let posX = 0.5;
  let posY = 0.59;
  if (metrics.overflowY > 1) {
    const cropY = metrics.box.top + BAR_CY * metrics.scale - targetY;
    posY = Math.min(1, Math.max(0, cropY / metrics.overflowY));
  }
  if (metrics.overflowX > 1) {
    const desiredBarLeft = glyph.left - 8;
    const cropX = metrics.box.left + BAR_LEFT * metrics.scale - desiredBarLeft;
    posX = Math.min(1, Math.max(0, cropX / metrics.overflowX));
  }
  img.style.objectPosition = `${(posX * 100).toFixed(2)}% ${(posY * 100).toFixed(2)}%`;
}
