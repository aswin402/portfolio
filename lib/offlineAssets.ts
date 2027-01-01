"use client";

export const OFFLINE_GAME_SPRITES = {
  craneUp: "/kurohi/game/crane-up.webp",
  craneDown: "/kurohi/game/crane-down.webp",
  pillarCap: "/kurohi/game/pillar-cap.webp",
  pillarShaft: "/kurohi/game/pillar-shaft.webp",
  skyDark: "/kurohi/game/sky-dark.webp",
  skyLight: "/kurohi/game/sky-light.webp",
} as const;

export type GameSpriteKey = keyof typeof OFFLINE_GAME_SPRITES;

const EXTRA_OFFLINE_URLS = [
  "/kurohi/error-404.webp",
  "/kurohi/aswin-logo-dark.webp",
  "/kurohi/aswin-logo-light.webp",
] as const;

const blobUrlMap = new Map<string, string>();
const decodedImages = new Map<string, HTMLImageElement>();
let warmPromise: Promise<void> | null = null;

async function fetchToBlobUrl(url: string): Promise<string> {
  const existing = blobUrlMap.get(url);
  if (existing) return existing;
  try {
    const res = await fetch(url, { cache: "force-cache" });
    if (!res.ok) return url;
    const blob = await res.blob();
    const objUrl = URL.createObjectURL(blob);
    blobUrlMap.set(url, objUrl);
    return objUrl;
  } catch {
    return url;
  }
}

function decodeImage(key: string, src: string): HTMLImageElement {
  const img = new Image();
  img.decoding = "async";
  img.src = src;
  decodedImages.set(key, img);
  return img;
}

/**
 * Fetches and pins the compact compressed WebP assets (~250 KB total) as in-memory
 * `blob:` URLs while online so disconnecting network still renders 100% crisp art
 * offline — WITHOUT eagerly decoding ~15 MB of uncompressed RGBA bitmaps into RAM
 * until the user actually enters the offline / 404 Flappy Crane game.
 */
export function warmOfflineAssets(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (warmPromise) return warmPromise;

  const allUrls: string[] = [
    ...Object.values(OFFLINE_GAME_SPRITES),
    ...EXTRA_OFFLINE_URLS,
  ];

  warmPromise = Promise.all(allUrls.map((url) => fetchToBlobUrl(url))).then(
    () => undefined
  );

  return warmPromise;
}

export function getOfflineAssetUrl(url: string): string {
  return blobUrlMap.get(url) ?? url;
}

export function getDecodedGameSprite(key: GameSpriteKey): HTMLImageElement | null {
  const url = OFFLINE_GAME_SPRITES[key];
  const cached = decodedImages.get(url);
  if (cached) {
    return cached.complete && cached.naturalWidth > 0 ? cached : null;
  }
  if (typeof window === "undefined") return null;
  decodeImage(url, getOfflineAssetUrl(url));
  return null;
}
