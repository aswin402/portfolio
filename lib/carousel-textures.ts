import * as THREE from "three";
import { CarouselCardSpec } from "@/data/portfolio";

/**
 * Generates high-DPI vertical poster/UI card textures for the 3D cylinder ring.
 * Each card carries rich generative graphics, crisp editorial typography, and
 * authentic product artwork that starts muted/monochrome and saturates to full
 * color when hovered in the Three.js scene.
 */
export function createCarouselCardTexture(
  card: CarouselCardSpec,
  maxAnisotropy = 8
): THREE.CanvasTexture {
  const width = 402;
  const height = 906;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Background plate
    ctx.fillStyle = card.bg;
    ctx.fillRect(0, 0, width, height);

    // Subtle technical grid
    ctx.strokeStyle =
      card.fg === "#ffffff"
        ? "rgba(255,255,255,0.06)"
        : "rgba(0,0,0,0.06)";
    ctx.lineWidth = 1;
    for (let x = 28; x < width; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 28; y < height; y += 48) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Inner calibration hairline border
    ctx.strokeStyle =
      card.fg === "#ffffff"
        ? "rgba(255,255,255,0.16)"
        : "rgba(0,0,0,0.14)";
    ctx.lineWidth = 2;
    ctx.strokeRect(20, 20, width - 40, height - 40);

    // Top metadata header
    ctx.fillStyle = card.accent;
    ctx.font = "700 18px Montserrat, sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(`UNIT // ${card.index}`, 38, 42);

    ctx.fillStyle =
      card.fg === "#ffffff"
        ? "rgba(255,255,255,0.65)"
        : "rgba(0,0,0,0.55)";
    ctx.font = "600 15px Montserrat, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(card.category, width - 38, 44);

    // Center signature generative graphic per card pattern
    drawCardGraphic(ctx, card, width, height);

    // Bottom title & subtitle block
    ctx.strokeStyle =
      card.fg === "#ffffff"
        ? "rgba(255,255,255,0.18)"
        : "rgba(0,0,0,0.14)";
    ctx.beginPath();
    ctx.moveTo(38, height - 156);
    ctx.lineTo(width - 38, height - 156);
    ctx.stroke();

    ctx.fillStyle = card.fg;
    ctx.font = "900 34px Montserrat, Arial Black, sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(card.title, 38, height - 134);

    ctx.fillStyle =
      card.fg === "#ffffff"
        ? "rgba(255,255,255,0.72)"
        : "rgba(0,0,0,0.62)";
    ctx.font = "500 18px Montserrat, sans-serif";
    ctx.fillText(card.subtitle, 38, height - 84);

    // Accent corner square indicator
    ctx.fillStyle = card.accent;
    ctx.fillRect(width - 54, height - 56, 16, 16);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

function drawCardGraphic(
  ctx: CanvasRenderingContext2D,
  card: CarouselCardSpec,
  w: number,
  h: number
) {
  const cx = w / 2;
  const cy = h * 0.45;
  ctx.save();

  switch (card.pattern) {
    case "biometric": {
      // Concentric glowing pulse rings + ECG waveform
      for (let i = 4; i >= 1; i--) {
        ctx.beginPath();
        ctx.arc(cx, cy - 30, i * 38, 0, Math.PI * 2);
        ctx.strokeStyle = card.accent;
        ctx.globalAlpha = 0.14 + (5 - i) * 0.14;
        ctx.lineWidth = i === 1 ? 4 : 2;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.moveTo(46, cy + 120);
      const pts = [0, 0, -14, 18, -86, 62, -22, 8, 0, 0];
      pts.forEach((dy, idx) => {
        ctx.lineTo(46 + ((w - 92) / (pts.length - 1)) * idx, cy + 120 + dy);
      });
      ctx.strokeStyle = card.accent;
      ctx.lineWidth = 4;
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "800 50px Montserrat, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("SECU", cx, cy - 56);
      ctx.font = "600 14px Montserrat, sans-serif";
      ctx.fillStyle = "rgba(255,255,255,0.68)";
      ctx.fillText("OFFLINE DEVICE LOCATOR", cx, cy + 4);
      break;
    }

    case "dietitian": {
      // Full-stack CRUD ring + stacked API operation cards
      ctx.lineWidth = 18;
      const arcs = [
        { start: 0, end: Math.PI * 0.72, color: "#000000" },
        { start: Math.PI * 0.76, end: Math.PI * 1.24, color: "#525252" },
        { start: Math.PI * 1.28, end: Math.PI * 1.96, color: "#a3a3a3" },
      ];
      arcs.forEach((a) => {
        ctx.beginPath();
        ctx.arc(cx, cy - 70, 88, a.start, a.end);
        ctx.strokeStyle = a.color;
        ctx.lineCap = "round";
        ctx.stroke();
      });

      ctx.fillStyle = card.fg;
      ctx.font = "800 32px Montserrat, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("CRUD", cx, cy - 86);

      // Stacked pill cards below
      [0, 1, 2].forEach((row) => {
        const y = cy + 68 + row * 62;
        ctx.fillStyle = "#ffffff";
        roundRect(ctx, 48, y, w - 96, 48, 24);
        ctx.fill();
        ctx.strokeStyle = "rgba(0,0,0,0.18)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = "#000000";
        ctx.beginPath();
        ctx.arc(76, y + 24, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#0a0a0a";
        ctx.font = "600 15px Montserrat, sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(
          ["GET /ART · BROWSE", "POST /ART · CREATE", "PRISMA + POSTGRES ✓"][row],
          100,
          y + 17
        );
      });
      break;
    }

    case "hud": {
      // Crosshair targeting reticle + wireframe cube projection
      ctx.strokeStyle = card.accent;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, 128, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([8, 8]);
      ctx.beginPath();
      ctx.arc(cx, cy, 92, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Reticle cross lines
      ctx.beginPath();
      ctx.moveTo(cx - 155, cy);
      ctx.lineTo(cx + 155, cy);
      ctx.moveTo(cx, cy - 155);
      ctx.lineTo(cx, cy + 155);
      ctx.strokeStyle = "rgba(255,255,255,0.28)";
      ctx.stroke();

      // Isometric wireframe diamond
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 72);
      ctx.lineTo(cx + 68, cy);
      ctx.lineTo(cx, cy + 72);
      ctx.lineTo(cx - 68, cy);
      ctx.closePath();
      ctx.stroke();

      ctx.fillStyle = card.accent;
      ctx.font = "700 16px monospace";
      ctx.textAlign = "center";
      ctx.fillText("ANDROID + WEB · DART", cx, cy + 180);
      break;
    }

    case "shader": {
      // Metallic monochrome radial sphere gradient
      const grad = ctx.createRadialGradient(
        cx - 42,
        cy - 48,
        14,
        cx,
        cy,
        134
      );
      grad.addColorStop(0, "#ffffff");
      grad.addColorStop(0.28, "#a3a3a3");
      grad.addColorStop(0.72, "#262626");
      grad.addColorStop(1, "rgba(18,18,18,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, 134, 0, Math.PI * 2);
      ctx.fill();

      // Orbit rings
      ctx.strokeStyle = "rgba(255,255,255,0.45)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 152, 46, -0.32, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(cx, cy, 152, 46, 0.42, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }

    case "squircle": {
      // Nested schema contours
      for (let i = 0; i < 6; i++) {
        const size = 250 - i * 34;
        ctx.strokeStyle = i % 2 === 0 ? "#000000" : "rgba(0,0,0,0.32)";
        ctx.lineWidth = i === 0 ? 3.5 : 1.8;
        roundRect(ctx, cx - size / 2, cy - size / 2, size, size, size * 0.28);
        ctx.stroke();
      }
      ctx.fillStyle = "#000";
      ctx.font = "900 44px Montserrat, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("SQL", cx, cy - 22);
      break;
    }

    case "swarm": {
      // Connected full-stack architecture graph
      const nodes = [
        { x: cx, y: cy - 110, r: 26, label: "API" },
        { x: cx - 105, y: cy + 10, r: 22, label: "NEXT" },
        { x: cx, y: cy + 36, r: 22, label: "HONO" },
        { x: cx + 105, y: cy + 10, r: 20, label: "BUN" },
        { x: cx - 58, y: cy + 140, r: 18, label: "PG" },
        { x: cx + 58, y: cy + 140, r: 18, label: "UI" },
      ];
      ctx.strokeStyle = card.accent;
      ctx.lineWidth = 2;
      [
        [0, 1],
        [0, 2],
        [0, 3],
        [1, 4],
        [2, 4],
        [2, 5],
        [3, 5],
      ].forEach(([a, b]) => {
        ctx.beginPath();
        ctx.moveTo(nodes[a].x, nodes[a].y);
        ctx.lineTo(nodes[b].x, nodes[b].y);
        ctx.stroke();
      });
      nodes.forEach((n, idx) => {
        ctx.fillStyle = idx === 0 ? card.accent : "#ffffff";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = card.accent;
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.fillStyle = idx === 0 ? "#ffffff" : card.fg;
        ctx.font = "700 12px monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(n.label, n.x, n.y);
      });
      break;
    }

    case "ascii": {
      const chars = "@#%*+=-:. ";
      ctx.font = "700 18px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let row = 0; row < 16; row++) {
        for (let col = 0; col < 14; col++) {
          const dx = col - 6.5;
          const dy = row - 7.5;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const idx = Math.min(
            chars.length - 1,
            Math.floor(Math.abs(Math.sin(dist * 0.65)) * chars.length)
          );
          ctx.fillStyle = dist < 4.5 ? card.accent : card.fg;
          ctx.globalAlpha = dist < 7 ? 0.9 : 0.3;
          ctx.fillText(chars[idx], 58 + col * 22, cy - 165 + row * 22);
        }
      }
      ctx.globalAlpha = 1;
      break;
    }

    case "edge":
    case "stack":
    case "tokens":
    case "spatial":
    case "metrics":
    case "type":
    default: {
      // Bold Swiss editorial poster geometry
      ctx.fillStyle = card.accent;
      ctx.fillRect(42, cy - 140, w - 84, 10);

      ctx.fillStyle = card.fg;
      ctx.font = "900 112px Impact, Arial Black, sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText(card.index, 40, cy - 110);

      // Metric bars
      [0.86, 0.64, 0.95, 0.52].forEach((ratio, i) => {
        const y = cy + 44 + i * 36;
        ctx.fillStyle =
          card.fg === "#ffffff"
            ? "rgba(255,255,255,0.14)"
            : "rgba(0,0,0,0.1)";
        roundRect(ctx, 42, y, w - 84, 14, 7);
        ctx.fill();
        ctx.fillStyle = i % 2 === 0 ? card.accent : card.fg;
        roundRect(ctx, 42, y, (w - 84) * ratio, 14, 7);
        ctx.fill();
      });
      break;
    }
  }

  ctx.restore();
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}
