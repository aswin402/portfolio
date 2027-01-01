import * as THREE from "three";
import { CarouselCardSpec } from "@/data/portfolio";

/**
 * Generates clean Kurohi Japanese art-print poster textures for the 3D cylinder
 * carousel. Sized to 320x720 (crisp >1.5x density on screen while cutting CPU/GPU
 * RGBA texture memory by ~37%), releases temporary Image references after paint,
 * and caps anisotropy cleanly to minimize VRAM footprint.
 */
export function createCarouselCardTexture(
  card: CarouselCardSpec,
  maxAnisotropy = 4,
  themeDark = false
): THREE.CanvasTexture {
  const width = 320;
  const height = 720;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  const isDarkCard = themeDark
    ? true
    : card.bg.startsWith("#0") || card.bg.startsWith("#1");
  const bg = themeDark
    ? card.bg.startsWith("#f")
      ? "#191315"
      : "#110c0e"
    : isDarkCard
    ? "#140f11"
    : "#faf5f0";
  const fg = isDarkCard ? "#f0e9e9" : "#141011";
  const subFg = isDarkCard ? "rgba(240,233,233,0.64)" : "rgba(20,16,17,0.62)";
  const edgeCol = isDarkCard ? "rgba(240,233,233,0.12)" : "rgba(20,16,17,0.12)";

  const drawCard = (artImg?: HTMLImageElement) => {
    if (!ctx) return;

    // 1. Single calm solid Kurohi surface (Obsidian or Washi)
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // Subtle inset gallery border
    ctx.strokeStyle = edgeCol;
    ctx.lineWidth = 1.25;
    ctx.strokeRect(14, 14, width - 28, height - 28);

    // 2. Large unboxed transparent Japanese Neo-Traditional illustration
    const artSize = 266;
    const artX = (width - artSize) / 2;
    const artY = 102;

    if (artImg) {
      ctx.drawImage(artImg, artX, artY, artSize, artSize);
    } else {
      // Subtle Kurohi circular emblem skeleton placeholder while cutout image fetches
      const cx = width / 2;
      const cy = artY + artSize / 2;
      const r = artSize * 0.38;
      ctx.save();
      ctx.fillStyle = isDarkCard
        ? "rgba(255, 69, 51, 0.045)"
        : "rgba(20, 16, 17, 0.045)";
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = isDarkCard
        ? "rgba(240, 233, 233, 0.09)"
        : "rgba(20, 16, 17, 0.09)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }

    // 3. Restrained editorial title & concise plain subtitle
    ctx.fillStyle = fg;
    ctx.font = "800 24px Montserrat, sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(card.title, 28, height - 124);

    ctx.fillStyle = subFg;
    ctx.font = "500 13px Montserrat, sans-serif";
    ctx.fillText(card.subtitle, 28, height - 88);
  };

  drawCard();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(4, maxAnisotropy);
  texture.needsUpdate = true;

  if (card.image) {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      drawCard(img);
      texture.needsUpdate = true;
      // Release Image handlers & decoded buffer reference promptly after GPU upload
      img.onload = null;
      img.onerror = null;
      img.src = "";
    };
    img.onerror = () => {
      img.onload = null;
      img.onerror = null;
    };
    img.src = card.image;
  }

  return texture;
}
