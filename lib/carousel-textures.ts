import * as THREE from "three";
import { CarouselCardSpec } from "@/data/portfolio";

/**
 * Generates clean Kurohi Japanese art-print poster textures for the 3D cylinder
 * carousel. Unboxed transparent illustrations float directly on solid Obsidian
 * or Washi surfaces with restrained editorial typography — zero nested boxes,
 * fake unit codes, or decorative dots.
 */
export function createCarouselCardTexture(
  card: CarouselCardSpec,
  maxAnisotropy = 8,
  themeDark = false
): THREE.CanvasTexture {
  const width = 402;
  const height = 906;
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
    ctx.lineWidth = 1.5;
    ctx.strokeRect(18, 18, width - 36, height - 36);

    // 2. Large unboxed transparent Japanese Neo-Traditional illustration
    const artSize = 334;
    const artX = (width - artSize) / 2;
    const artY = 128;

    if (artImg) {
      ctx.drawImage(artImg, artX, artY, artSize, artSize);
    }

    // 3. Restrained editorial title & concise plain subtitle
    ctx.fillStyle = fg;
    ctx.font = "800 30px Montserrat, sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(card.title, 36, height - 156);

    ctx.fillStyle = subFg;
    ctx.font = "500 16px Montserrat, sans-serif";
    ctx.fillText(card.subtitle, 36, height - 110);
  };

  drawCard();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;

  if (card.image) {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      drawCard(img);
      texture.needsUpdate = true;
    };
    img.src = card.image;
  }

  return texture;
}
