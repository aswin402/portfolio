"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { CAROUSEL_CARDS, PROFILE } from "@/data/portfolio";
import { createCarouselCardTexture } from "@/lib/carousel-textures";

interface HeroCarousel3DProps {
  heroTextColor: string;
  heroTypingColor: string;
  themeDark: boolean;
  cursorEngaged: boolean;
  introReplayKey: number;
  paused: boolean;
  spinIntroStarted: boolean;
  textIntroStarted: boolean;
  titleWord: string;
  onSceneReady: () => void;
}

const CYLINDER_RADIUS = 7.2;
const FOV_DESKTOP = 34;
const FOV_MOBILE = 46;
const MOBILE_SCALE = 1.31;
const MOBILE_TITLE_OFFSET = 0.5;
const META_GAP = 0.16;
const MARQUEE_FACTOR = 750;

const FONT_CANDIDATES = [
  "400 210px Anton, 'Arial Black', Impact, sans-serif",
  "900 210px Montserrat, 'Arial Black', sans-serif",
];
const LETTER_SPACINGS = ["-0.04em", "-7px"];

function isMobileViewport() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(max-width: 760px)").matches
  );
}

function createRoundedRectShape(w: number, h: number, r: number) {
  const x = -w / 2;
  const y = -h / 2;
  const shape = new THREE.Shape();
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
}

// Reuse one tiny offscreen measurement context instead of creating a new canvas per measurement
let measureCtxCache: CanvasRenderingContext2D | null = null;
function measureTextWidth(text: string, font: string) {
  if (!measureCtxCache) {
    measureCtxCache = document.createElement("canvas").getContext("2d");
  }
  if (!measureCtxCache) return 0;
  measureCtxCache.font = font;
  return measureCtxCache.measureText(text).width;
}

function getTextTextureDpr() {
  if (typeof window === "undefined") return 1.5;
  return Math.min(window.devicePixelRatio || 1, 1.5);
}

function createTextCanvasTexture(
  text: string,
  opts: {
    font: string;
    height: number;
    padding: number;
    textColor: string;
    widthMultiplier?: number;
    letterSpacing?: string;
    anisotropy?: number;
  }
) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const dpr = getTextTextureDpr();
  ctx.font = opts.font;
  if (opts.letterSpacing && "letterSpacing" in ctx) {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
      opts.letterSpacing;
  }

  const metrics = ctx.measureText(text);
  const w = Math.ceil((metrics.width + opts.padding * 2) * (opts.widthMultiplier ?? 1));
  const h = opts.height;

  canvas.width = Math.max(2, Math.round(w * dpr));
  canvas.height = Math.max(2, Math.round(h * dpr));
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, h);
  ctx.font = opts.font;
  if (opts.letterSpacing && "letterSpacing" in ctx) {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
      opts.letterSpacing;
  }
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const centeredMetrics = ctx.measureText(text);
  const offset =
    ((centeredMetrics.actualBoundingBoxRight ?? 0) -
      (centeredMetrics.actualBoundingBoxLeft ?? 0)) /
    2;
  ctx.fillStyle = opts.textColor;
  ctx.fillText(text, w / 2 - offset, h / 2);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = opts.anisotropy ?? 4;
  tex.wrapS = THREE.RepeatWrapping;
  tex.repeat.x = -1;
  tex.offset.x = 1;
  return tex;
}

/**
 * Repaints typing characters in-place onto an existing CanvasTexture (or creates
 * one once), preventing 10–15 GPU texture allocations & disposals on every word cycle.
 */
function paintTypingTextTexture(
  existingTex: THREE.Texture | null,
  word: string,
  count: number,
  opts: {
    font: string;
    padding: number;
    textureHeight: number;
    accentColor: string;
    restColor: string;
    letterSpacing: string;
  }
): THREE.CanvasTexture | null {
  const existingCanvas =
    existingTex instanceof THREE.CanvasTexture &&
    existingTex.image instanceof HTMLCanvasElement
      ? existingTex.image
      : null;
  const canvas = existingCanvas ?? document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const dpr = getTextTextureDpr();
  ctx.font = opts.font;
  if (opts.letterSpacing && "letterSpacing" in ctx) {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
      opts.letterSpacing;
  }

  const fullW = ctx.measureText(word).width;
  const w = Math.ceil(fullW + opts.padding * 2);
  const h = opts.textureHeight;
  const targetW = Math.max(2, Math.round(w * dpr));
  const targetH = Math.max(2, Math.round(h * dpr));

  const resized = canvas.width !== targetW || canvas.height !== targetH;
  if (resized) {
    canvas.width = targetW;
    canvas.height = targetH;
  }

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  ctx.font = opts.font;
  if (opts.letterSpacing && "letterSpacing" in ctx) {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
      opts.letterSpacing;
  }
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";

  const clamped = Math.max(0, Math.min(count, word.length));
  const m = ctx.measureText(word);
  const half =
    ((m.actualBoundingBoxRight ?? fullW) - (m.actualBoundingBoxLeft ?? 0)) / 2;
  let x = w / 2 - half;
  const y = h / 2;

  ctx.lineJoin = "round";
  ctx.lineWidth = 5;
  const hasDistinctAccent = opts.accentColor !== opts.restColor;

  for (let i = 0; i < clamped; i++) {
    const ch = word[i];
    if (hasDistinctAccent && i === clamped - 1) {
      ctx.strokeStyle = opts.accentColor;
      ctx.strokeText(ch, x, y);
    } else {
      ctx.fillStyle = opts.restColor;
      ctx.fillText(ch, x, y);
    }
    x += ctx.measureText(ch).width;
  }

  if (existingTex instanceof THREE.CanvasTexture && existingCanvas && !resized) {
    existingTex.needsUpdate = true;
    return existingTex;
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.wrapS = THREE.RepeatWrapping;
  tex.repeat.x = -1;
  tex.offset.x = 1;
  tex.needsUpdate = true;
  return tex;
}

function easeOutExpo(t: number) {
  return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function disposeMesh(mesh: THREE.Mesh) {
  mesh.geometry.dispose();
  const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
  mats.forEach((mat) => {
    if ("map" in mat && mat.map) {
      (mat.map as THREE.Texture).dispose();
    }
    mat.dispose();
  });
}

export function HeroCarousel3D({
  heroTextColor,
  heroTypingColor,
  themeDark,
  cursorEngaged,
  introReplayKey,
  paused,
  spinIntroStarted,
  textIntroStarted,
  titleWord,
  onSceneReady,
}: HeroCarousel3DProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const ringAngleRef = useRef(0);
  const completedIntroSpinRef = useRef(false);

  const pausedRef = useRef(paused);
  const cursorEngagedRef = useRef(cursorEngaged);
  const spinStartedRef = useRef(spinIntroStarted);
  const textStartedRef = useRef(textIntroStarted);
  const titleWordRef = useRef(titleWord);
  const onSceneReadyRef = useRef(onSceneReady);

  const updateWordFnRef = useRef<((word: string) => void) | null>(null);
  const startTextFnRef = useRef<(() => void) | null>(null);
  const replayFnRef = useRef<(() => void) | null>(null);
  const wakeFnRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    pausedRef.current = paused;
    if (!paused) wakeFnRef.current?.();
  }, [paused]);
  useEffect(() => { cursorEngagedRef.current = cursorEngaged; }, [cursorEngaged]);
  useEffect(() => { spinStartedRef.current = spinIntroStarted; }, [spinIntroStarted]);
  useEffect(() => { onSceneReadyRef.current = onSceneReady; }, [onSceneReady]);

  useEffect(() => {
    textStartedRef.current = textIntroStarted;
    if (textIntroStarted) {
      startTextFnRef.current?.();
    } else {
      updateWordFnRef.current?.(titleWordRef.current);
    }
  }, [textIntroStarted]);

  useEffect(() => {
    titleWordRef.current = titleWord;
    updateWordFnRef.current?.(titleWord);
  }, [titleWord]);

  useEffect(() => {
    if (introReplayKey > 0) {
      replayFnRef.current?.();
    }
  }, [introReplayKey]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    // Create a fresh <canvas> per mount so unmount can forceContextLoss() and immediately reclaim GPU VRAM
    const canvas = document.createElement("canvas");
    canvas.className = "carousel-canvas";
    canvas.setAttribute(
      "aria-label",
      "Interactive 3D rotating project carousel — drag cards to spin"
    );
    host.appendChild(canvas);

    let fontIndex = 0;
    const titleConfig = {
      font: FONT_CANDIDATES[0],
      stripHeight: 1.0,
      textureHeight: 260,
      texturePadding: 15,
      gapWidth: 3,
      referenceThetaLength: 0.92,
      y: 2.08,
    };
    const metaConfig = {
      font: "600 52px Montserrat, Arial, sans-serif",
      stripHeight: 0.24,
      textureHeight: 88,
      texturePadding: 10,
      textureWidthMultiplier: 1.45,
      thetaLength: 0.5,
      y: -1.9,
    };

    const isMobile = isMobileViewport();
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      canvas,
      powerPreference: "high-performance",
    });
    renderer.setClearColor(0xffffff, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

    const heroEl = host.closest<HTMLElement>(".work-hero");
    const stageEl = host.parentElement;
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(FOV_DESKTOP, 1, 0.1, 100);
    camera.position.set(0, 0, 0);
    camera.lookAt(0, 0, 1);

    const rig = new THREE.Group();
    rig.position.y = isMobile ? 0.16 : 0.28;
    scene.add(rig);

    const ringGroup = new THREE.Group();
    rig.add(ringGroup);

    const textRoot = new THREE.Group();
    rig.add(textRoot);

    const titleGroup = new THREE.Group();
    const metaGroup = new THREE.Group();
    textRoot.add(titleGroup, metaGroup);

    if (isMobile) {
      metaGroup.visible = false;
      ringGroup.scale.setScalar(1.16);
      ringGroup.position.y = -1.1;
      titleGroup.scale.setScalar(1.22);
      titleGroup.position.y = 1.42;
      titleGroup.position.x = 0.06;
    }

    // Metallic coin-glint hover uniform for metadata strips
    const metaTimeUniform = { value: 0 };
    const META_HOVER_SCALE = 0.055;
    let hoveredMetaMesh: THREE.Object3D | null = null;

    const attachMetaGlintShader = (group: THREE.Object3D) => {
      group.traverse((obj) => {
        if (!(obj instanceof THREE.Mesh)) return;
        const hoverUniform = { value: 0 };
        obj.userData.metaHoverUniform = hoverUniform;
        obj.userData.metaHoverAmount = 0;
        obj.geometry.computeBoundingBox();
        const pivot = new THREE.Vector3();
        obj.geometry.boundingBox?.getCenter(pivot);
        obj.userData.metaPivot = pivot;
        obj.userData.metaBasePos = obj.position.clone();

        const mat = obj.material as THREE.MeshBasicMaterial;
        mat.onBeforeCompile = (shader) => {
          shader.uniforms.uMetaHover = hoverUniform;
          shader.uniforms.uMetaTime = metaTimeUniform;
          shader.fragmentShader = `uniform float uMetaHover;\nuniform float uMetaTime;\n${shader.fragmentShader}`.replace(
            "#include <dithering_fragment>",
            `#include <dithering_fragment>
            {
              float _phase = fract(uMetaTime * 0.675);
              float _c = _phase * 3.4 - 0.35;
              float _d = vMapUv.x - _c;
              float _wide = exp(-_d * _d / 0.15);
              float _core = exp(-_d * _d / 0.006);
              float _band = clamp(_wide * 0.65 + _core, 0.0, 1.0);
              gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.0), uMetaHover * _band * 0.9);
            }`
          );
        };
        mat.customProgramCacheKey = () => "meta-shimmer";
        mat.needsUpdate = true;
      });
    };

    // Scene readiness flags
    let disposed = false;
    let fontsReady = false;
    let characterReady = false;
    let readyNotified = false;
    const maybeNotifyReady = () => {
      if (disposed || !fontsReady || !characterReady || readyNotified) return;
      readyNotified = true;
      onSceneReadyRef.current();
    };

    // Rounded card geometry for 3D cylinder ring
    const cardW = 1.34;
    const cardH = 3.02;
    const cardGeo = new THREE.ShapeGeometry(createRoundedRectShape(cardW, cardH, 0.14));
    const uvAttr = cardGeo.attributes.uv;
    for (let i = 0; i < uvAttr.count; i++) {
      uvAttr.setXY(i, (uvAttr.getX(i) + cardW / 2) / cardW, (uvAttr.getY(i) + cardH / 2) / cardH);
    }
    uvAttr.needsUpdate = true;

    const borderPad = 0.012;
    const baseOpacity = themeDark ? 0.86 : 0.78;
    const hoverOpacity = 1;
    const hoverScale = 1.045;
    const cardScale = isMobile ? 1.45 * MOBILE_SCALE : 1;
    const outlineW = cardW + borderPad * 2;
    const outlineH = cardH + borderPad * 2;
    const outlineR = 0.14 + borderPad;
    const outlineIdleColor = new THREE.Color(themeDark ? 0x3a2a2f : 0xc9b8bb);
    const outlineHoverColor = new THREE.Color(themeDark ? 0xff4533 : 0xc4160c);

    // Build ONE shared outline geometry (zero per-frame ShapeGeometry allocations on hover)
    const createOutlineGeo = (thickness: number) => {
      const outer = createRoundedRectShape(
        outlineW + thickness * 2,
        outlineH + thickness * 2,
        outlineR + thickness
      );
      outer.holes.push(createRoundedRectShape(outlineW, outlineH, outlineR));
      return new THREE.ShapeGeometry(outer);
    };
    const sharedOutlineGeo = createOutlineGeo(0.022);

    const maxAnisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());

    // =========================================================================
    // VIRTUAL 3D PROJECTION ANCHOR FOR CRISP VECTOR SVG CHARACTER
    // Aligns both IntroLoader (viewport coords) and HeroCharacterSVG (stage coords)
    // pixel-for-pixel inside the center of the rotating 3D carousel ring!
    // =========================================================================
    const charH = isMobile ? 4.35 : 3.92;
    const charW = charH * (420 / 1000); // Exact match to SVG viewBox="0 0 420 1000"
    const preloadChar = new Image();
    const markCharLoaded = () => {
      characterReady = true;
      preloadChar.onload = null;
      preloadChar.onerror = null;
      maybeNotifyReady();
    };
    preloadChar.onload = markCharLoaded;
    preloadChar.onerror = markCharLoaded;
    preloadChar.src = "/characters/seq/aswin-000.webp";

    const charAnchor = new THREE.Group();
    charAnchor.position.set(
      0,
      isMobile ? -1.30 - charH / 2 : -0.44 - charH / 2,
      5.02
    );
    rig.add(charAnchor);

    const charCorners = [
      new THREE.Vector3(-charW / 2, 0, 0),
      new THREE.Vector3(charW / 2, 0, 0),
      new THREE.Vector3(charW / 2, charH, 0),
      new THREE.Vector3(-charW / 2, charH, 0),
    ];
    const projVec = new THREE.Vector3();
    let lastRevealKey = "";

    const syncIntroRevealRect = (force = false) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      charAnchor.updateMatrixWorld(true);
      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;
      for (let i = 0; i < charCorners.length; i++) {
        projVec.copy(charCorners[i]);
        charAnchor.localToWorld(projVec);
        projVec.project(camera);
        const px = rect.left + (projVec.x * 0.5 + 0.5) * rect.width;
        const py = rect.top + (-projVec.y * 0.5 + 0.5) * rect.height;
        if (px < minX) minX = px;
        if (px > maxX) maxX = px;
        if (py < minY) minY = py;
        if (py > maxY) maxY = py;
      }
      const width = maxX - minX;
      const height = maxY - minY;
      const revealKey = `${minX.toFixed(1)}|${minY.toFixed(1)}|${width.toFixed(1)}|${height.toFixed(1)}`;
      if (!force && revealKey === lastRevealKey) return;
      lastRevealKey = revealKey;

      const rootStyle = document.documentElement.style;
      rootStyle.setProperty("--intro-reveal-left", `${minX.toFixed(1)}px`);
      rootStyle.setProperty("--intro-reveal-top", `${minY.toFixed(1)}px`);
      rootStyle.setProperty("--intro-reveal-width", `${width.toFixed(1)}px`);
      rootStyle.setProperty("--intro-reveal-height", `${height.toFixed(1)}px`);

      if (stageEl) {
        const stageRect = stageEl.getBoundingClientRect();
        stageEl.style.setProperty("--hero-char-left", `${(minX - stageRect.left).toFixed(1)}px`);
        stageEl.style.setProperty("--hero-char-top", `${(minY - stageRect.top).toFixed(1)}px`);
        stageEl.style.setProperty("--hero-char-width", `${width.toFixed(1)}px`);
        stageEl.style.setProperty("--hero-char-height", `${height.toFixed(1)}px`);
      }
    };

    // Build 26 cards (desktop) or 16 cards (mobile) around full 360° cylinder — sharing 1 cardGeo & 1 sharedOutlineGeo
    const ringSpecs = isMobile
      ? [...CAROUSEL_CARDS, ...CAROUSEL_CARDS.slice(0, 3)]
      : [...CAROUSEL_CARDS, ...CAROUSEL_CARDS];
    const angleStep = (Math.PI * 2) / ringSpecs.length;
    const cardTextures = CAROUSEL_CARDS.map((spec) =>
      createCarouselCardTexture(spec, maxAnisotropy, themeDark)
    );
    const cardMeshes: THREE.Mesh[] = [];

    ringSpecs.forEach((spec, idx) => {
      const texture = cardTextures[idx % cardTextures.length];
      const satUniform = { value: 0.58 };
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        map: texture,
        opacity: 0,
        side: THREE.DoubleSide,
        transparent: true,
        toneMapped: false,
      });
      mat.onBeforeCompile = (shader) => {
        shader.uniforms.uSaturation = satUniform;
        shader.fragmentShader = `uniform float uSaturation;\n${shader.fragmentShader}`.replace(
          "#include <dithering_fragment>",
          `#include <dithering_fragment>
          float _luma = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722));
          gl_FragColor.rgb = mix(vec3(_luma), gl_FragColor.rgb, uSaturation);`
        );
      };
      mat.customProgramCacheKey = () => "card-saturation";

      const mesh = new THREE.Mesh(cardGeo, mat);
      const outlineMat = new THREE.MeshBasicMaterial({
        color: outlineIdleColor.clone(),
        depthWrite: false,
        opacity: 0,
        transparent: true,
        toneMapped: false,
      });
      const outlineMesh = new THREE.Mesh(sharedOutlineGeo, outlineMat);
      outlineMesh.position.z = 0.006;
      outlineMesh.renderOrder = 2;
      outlineMesh.userData.colorMix = 0;

      mesh.userData.saturation = satUniform;
      mesh.userData.outline = outlineMesh;
      mesh.add(outlineMesh);
      mesh.scale.setScalar(cardScale);

      const angle = idx * angleStep;
      mesh.position.set(
        Math.sin(angle) * CYLINDER_RADIUS,
        0,
        Math.cos(angle) * CYLINDER_RADIUS
      );
      mesh.rotation.y = angle + Math.PI;
      cardMeshes.push(mesh);
      ringGroup.add(mesh);
    });

    // Curved 3D text strip builder
    const createCurvedTextMesh = (
      text: string,
      opts: {
        font: string;
        stripHeight: number;
        textureHeight: number;
        texturePadding: number;
        thetaStart: number;
        thetaLength: number;
        textColor: string;
        textureWidthMultiplier?: number;
        maskTexture?: boolean;
        letterSpacing?: string;
        y: number;
      }
    ) => {
      const tex = createTextCanvasTexture(text, {
        font: opts.font,
        height: opts.textureHeight,
        padding: opts.texturePadding,
        textColor: opts.textColor,
        widthMultiplier: opts.textureWidthMultiplier,
        letterSpacing: opts.letterSpacing,
      });
      if (!tex) return null;
      if (opts.maskTexture) {
        tex.wrapS = THREE.ClampToEdgeWrapping;
        tex.wrapT = THREE.ClampToEdgeWrapping;
        tex.needsUpdate = true;
      }
      const geo = new THREE.CylinderGeometry(
        CYLINDER_RADIUS - 0.08,
        CYLINDER_RADIUS - 0.08,
        opts.stripHeight,
        96,
        1,
        true,
        opts.thetaStart,
        opts.thetaLength
      );
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        side: THREE.DoubleSide,
        transparent: true,
        alphaTest: 0,
        depthTest: true,
        depthWrite: false,
        toneMapped: false,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.y = opts.y;
      mesh.renderOrder = 10;
      return mesh;
    };

    const computeWordArcs = (word: string) => {
      const upper = word.toUpperCase();
      const staticWord = PROFILE.heroStaticWord;
      const refW =
        measureTextWidth("FULLSTACK", titleConfig.font) +
        titleConfig.gapWidth +
        measureTextWidth(staticWord, titleConfig.font);
      const scale =
        (titleConfig.referenceThetaLength * (isMobile ? MOBILE_SCALE : 1)) /
        Math.max(1, refW);
      const wordTheta = Math.max(0.08, measureTextWidth(upper, titleConfig.font) * scale);
      const staticTheta = Math.max(
        0.08,
        measureTextWidth(staticWord, titleConfig.font) * scale
      );
      const gapTheta = titleConfig.gapWidth * scale;
      return {
        staticWord,
        staticCenter: -(wordTheta + gapTheta) / 2,
        staticTheta,
        word: upper,
        wordCenter: (staticTheta + gapTheta) / 2,
        wordTheta,
      };
    };

    const buildTitleStrip = (text: string, thetaLength: number, color: string) => {
      // Keep mobile text canvas crisp without blowing up to a 26MB 5200x1290 canvas
      const mult = isMobile ? 1.25 : 1;
      const scaledFont = titleConfig.font.replace(
        /(\d+(?:\.\d+)?)px/,
        (_, px) => `${Math.round(Number(px) * mult)}px`
      );
      return createCurvedTextMesh(text, {
        font: scaledFont,
        stripHeight: titleConfig.stripHeight * (isMobile ? MOBILE_SCALE : 1),
        textureHeight: Math.round(titleConfig.textureHeight * mult),
        texturePadding: Math.round(titleConfig.texturePadding * mult),
        thetaLength,
        thetaStart: -thetaLength / 2,
        textColor: color,
        letterSpacing: LETTER_SPACINGS[fontIndex] ?? "",
        y: titleConfig.y,
      });
    };

    const buildMetaPair = (preShift: boolean) => {
      const group = new THREE.Group();
      const leftWidthRef = Math.max(1, measureTextWidth(PROFILE.metaLeft, metaConfig.font));
      const baseScale =
        metaConfig.thetaLength / metaConfig.textureWidthMultiplier / leftWidthRef;

      [
        { text: PROFILE.metaLeft, dir: 1, startOffset: 0 },
        { text: PROFILE.metaRight, dir: -1, startOffset: 2 },
      ].forEach(({ text, dir, startOffset }) => {
        const arcW = measureTextWidth(text, metaConfig.font) * baseScale;
        const center = dir * (META_GAP + arcW / 2);
        const mesh = createCurvedTextMesh(text, {
          ...metaConfig,
          textColor: heroTextColor,
          maskTexture: true,
          textureWidthMultiplier: metaConfig.thetaLength / Math.max(0.01, arcW),
          thetaStart: center - metaConfig.thetaLength / 2,
        });
        if (mesh) {
          const mat = mesh.material as THREE.MeshBasicMaterial;
          if (preShift && mat.map) mat.map.offset.x = startOffset;
          mesh.userData.metaTextureStart = startOffset;
          mesh.userData.metaTextureEnd = 1;
          mesh.userData.metaText = text;
          group.add(mesh);
        }
      });
      return group;
    };

    interface FadeAnim {
      mesh: THREE.Mesh;
      startTime: number;
      duration: number;
      fromY: number;
      toY: number;
      fromScale: number;
      toScale: number;
      fromOpacity: number;
      toOpacity: number;
      removeOnComplete: boolean;
    }
    interface RotAnim {
      mesh: THREE.Mesh;
      startTime: number;
      duration: number;
      fromY: number;
      toY: number;
    }
    interface MetaAnim {
      mesh: THREE.Mesh;
      texture: THREE.Texture;
      startTime: number;
      duration: number;
      fromOffsetX: number;
      toOffsetX: number;
    }
    interface TypeAnim {
      mesh: THREE.Mesh;
      word: string;
      mode: "type" | "erase";
      startTime: number;
      charInterval: number;
      lastCount: number;
      cooldownAt: number | null;
      removeOnComplete: boolean;
    }

    const fadeAnims: FadeAnim[] = [];
    const rotAnims: RotAnim[] = [];
    const metaAnims: MetaAnim[] = [];
    const typeAnims: TypeAnim[] = [];

    let dynamicWordMesh: THREE.Mesh | null = null;
    let staticWordMesh: THREE.Mesh | null = null;
    let introPlayed = false;
    let primed = false;
    let metaAnimated = textStartedRef.current;

    const clearGroup = (g: THREE.Group) => {
      [...g.children].forEach((child) => {
        g.remove(child);
        child.traverse((o) => {
          if (o instanceof THREE.Mesh) disposeMesh(o);
        });
      });
    };

    // r187 THREE.Timer (replaces deprecated THREE.Clock; auto-pauses cleanly on hidden tab)
    const timer = new THREE.Timer();
    timer.connect(document);
    let elapsedTime = 0;
    const getElapsedSeconds = () => elapsedTime;
    let spinStartTime: number | null = completedIntroSpinRef.current ? -10 : null;
    let ringAngle = ringAngleRef.current;
    let cardFade = textStartedRef.current ? 1 : 0;
    let cursorWeight = 0;

    let dragPointerId: number | null = null;
    let dragBaseAngle = 0;
    let dragLastTime = 0;
    let dragVelocity = 0;
    let spinMomentum = 0;
    let lockedCursorX = 0;
    let lockedCursorY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let pointerInside = false;
    let hoveredCard: THREE.Object3D | null = null;
    let inViewport = true;
    let pendingWord: string | null = null;
    let marqueeTrack: HTMLElement | null = null;
    let marqueeHalfW = 0;

    const flushQueuedTypeAnims = () => {
      // Dispose any superseded typing/erasing meshes so typeAnims never accumulates
      for (let i = typeAnims.length - 1; i >= 0; i--) {
        const anim = typeAnims[i];
        if (anim.removeOnComplete && anim.mesh !== dynamicWordMesh) {
          titleGroup.remove(anim.mesh);
          disposeMesh(anim.mesh);
          typeAnims.splice(i, 1);
        }
      }
    };

    const primeTextMeshes = () => {
      if (!fontsReady || disposed || staticWordMesh || dynamicWordMesh) return;
      const arcs = computeWordArcs(titleWordRef.current);
      const staticY = isMobile ? titleConfig.y - MOBILE_TITLE_OFFSET : titleConfig.y;
      const wordY = isMobile ? titleConfig.y + MOBILE_TITLE_OFFSET : titleConfig.y;

      staticWordMesh = buildTitleStrip(arcs.staticWord, arcs.staticTheta, heroTextColor);
      if (staticWordMesh) {
        staticWordMesh.rotation.y = isMobile ? 0 : arcs.staticCenter;
        staticWordMesh.position.y = staticY;
        (staticWordMesh.material as THREE.MeshBasicMaterial).opacity = 0;
        titleGroup.add(staticWordMesh);
      }

      dynamicWordMesh = buildTitleStrip(arcs.word, arcs.wordTheta, heroTextColor);
      if (dynamicWordMesh) {
        dynamicWordMesh.userData.word = arcs.word;
        dynamicWordMesh.rotation.y = isMobile ? 0 : arcs.wordCenter;
        dynamicWordMesh.position.y = wordY;
        (dynamicWordMesh.material as THREE.MeshBasicMaterial).opacity = 0;
        titleGroup.add(dynamicWordMesh);
      }
      primed = true;
    };

    const setTitleWord = (word: string) => {
      if (!fontsReady || !textStartedRef.current || disposed) return;
      // CRITICAL MEMORY LEAK GUARD: never spawn new GPU textures/meshes while off-screen or hidden
      if ((!inViewport || document.hidden || pausedRef.current) && dynamicWordMesh) {
        pendingWord = word;
        return;
      }
      pendingWord = null;
      flushQueuedTypeAnims();

      const now = getElapsedSeconds();
      const arcs = computeWordArcs(word);
      const isFirst = !introPlayed && !dynamicWordMesh;
      const staticY = isMobile ? titleConfig.y - MOBILE_TITLE_OFFSET : titleConfig.y;
      const wordY = isMobile ? titleConfig.y + MOBILE_TITLE_OFFSET : titleConfig.y;
      const targetStaticRot = isMobile ? 0 : arcs.staticCenter;
      const targetWordRot = isMobile ? 0 : arcs.wordCenter;

      if (staticWordMesh) {
        rotAnims.length = 0;
        rotAnims.push({
          mesh: staticWordMesh,
          startTime: now,
          duration: 0.58,
          fromY: staticWordMesh.rotation.y,
          toY: targetStaticRot,
        });
      } else {
        staticWordMesh = buildTitleStrip(arcs.staticWord, arcs.staticTheta, heroTextColor);
        if (staticWordMesh) {
          staticWordMesh.rotation.y = targetStaticRot;
          if (isFirst) {
            staticWordMesh.position.y = staticY - 0.28;
            staticWordMesh.scale.setScalar(0.965);
            (staticWordMesh.material as THREE.MeshBasicMaterial).opacity = 0;
            fadeAnims.push({
              mesh: staticWordMesh,
              startTime: now,
              duration: 0.72,
              fromY: staticY - 0.28,
              toY: staticY,
              fromScale: 0.965,
              toScale: 1,
              fromOpacity: 0,
              toOpacity: 1,
              removeOnComplete: false,
            });
          } else {
            staticWordMesh.position.y = staticY;
          }
          titleGroup.add(staticWordMesh);
        }
      }

      const prevWordMesh = dynamicWordMesh;
      const eraseStep = 0.032;
      const typeStep = 0.058;
      const prevText: string = prevWordMesh?.userData.word ?? "";
      const eraseTotal = prevText.length * eraseStep;

      if (prevWordMesh) {
        typeAnims.push({
          mesh: prevWordMesh,
          word: prevText,
          mode: "erase",
          startTime: now,
          charInterval: eraseStep,
          lastCount: prevText.length,
          cooldownAt: null,
          removeOnComplete: true,
        });
      }

      const nextMesh = buildTitleStrip(
        arcs.word,
        arcs.wordTheta,
        isFirst ? heroTextColor : heroTypingColor
      );
      if (nextMesh) {
        nextMesh.userData.word = arcs.word;
        nextMesh.rotation.y = targetWordRot;
        nextMesh.position.y = isFirst ? wordY - 0.28 : wordY;
        nextMesh.scale.setScalar(isFirst ? 0.965 : 1);
        (nextMesh.material as THREE.MeshBasicMaterial).opacity = isFirst ? 0 : 1;
        titleGroup.add(nextMesh);
        dynamicWordMesh = nextMesh;

        if (isFirst) {
          fadeAnims.push({
            mesh: nextMesh,
            startTime: now,
            duration: 0.72,
            fromY: wordY - 0.28,
            toY: wordY,
            fromScale: 0.965,
            toScale: 1,
            fromOpacity: 0,
            toOpacity: 1,
            removeOnComplete: false,
          });
          introPlayed = true;
          triggerMetaEntrance(now);
        } else {
          const mat = nextMesh.material as THREE.MeshBasicMaterial;
          const emptyTex = paintTypingTextTexture(mat.map, arcs.word, 0, {
            font: titleConfig.font,
            padding: titleConfig.texturePadding,
            textureHeight: titleConfig.textureHeight,
            accentColor: heroTypingColor,
            restColor: heroTextColor,
            letterSpacing: LETTER_SPACINGS[fontIndex] ?? "",
          });
          if (emptyTex && emptyTex !== mat.map) {
            mat.map?.dispose();
            mat.map = emptyTex;
            mat.needsUpdate = true;
          }
          typeAnims.push({
            mesh: nextMesh,
            word: arcs.word,
            mode: "type",
            startTime: now + eraseTotal + 0.05,
            charInterval: typeStep,
            lastCount: 0,
            cooldownAt: null,
            removeOnComplete: false,
          });
        }
      }
    };

    const triggerMetaEntrance = (now: number) => {
      if (metaAnimated || metaGroup.children.length === 0) return;
      metaAnimated = true;
      metaGroup.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          const mat = obj.material as THREE.MeshBasicMaterial;
          if (mat.map) {
            metaAnims.push({
              mesh: obj,
              texture: mat.map,
              startTime: now,
              duration: 0.72,
              fromOffsetX: obj.userData.metaTextureStart ?? mat.map.offset.x,
              toOffsetX: obj.userData.metaTextureEnd ?? 1,
            });
            mat.opacity = 0;
          }
        }
      });
    };

    const startTextEntrance = () => {
      if (disposed) return;
      if (!primed || introPlayed || (!staticWordMesh && !dynamicWordMesh)) {
        setTitleWord(titleWordRef.current);
        return;
      }
      const now = getElapsedSeconds();
      const staticY = isMobile ? titleConfig.y - MOBILE_TITLE_OFFSET : titleConfig.y;
      const wordY = isMobile ? titleConfig.y + MOBILE_TITLE_OFFSET : titleConfig.y;

      if (staticWordMesh) {
        fadeAnims.push({
          mesh: staticWordMesh,
          startTime: now,
          duration: 0.72,
          fromY: staticY - 0.28,
          toY: staticY,
          fromScale: 0.965,
          toScale: 1,
          fromOpacity: 0,
          toOpacity: 1,
          removeOnComplete: false,
        });
      }
      if (dynamicWordMesh) {
        fadeAnims.push({
          mesh: dynamicWordMesh,
          startTime: now,
          duration: 0.72,
          fromY: wordY - 0.28,
          toY: wordY,
          fromScale: 0.965,
          toScale: 1,
          fromOpacity: 0,
          toOpacity: 1,
          removeOnComplete: false,
        });
      }
      introPlayed = true;
      primed = false;
      triggerMetaEntrance(now);
    };

    const replayIntro = () => {
      if (!fontsReady || !textStartedRef.current || disposed) return;
      fadeAnims.length = 0;
      rotAnims.length = 0;
      metaAnims.length = 0;
      typeAnims.length = 0;
      clearGroup(titleGroup);
      clearGroup(metaGroup);
      dynamicWordMesh = null;
      staticWordMesh = null;
      introPlayed = false;
      metaAnimated = false;
      spinStartTime = null;
      cardFade = 0;
      const pair = buildMetaPair(true);
      attachMetaGlintShader(pair);
      metaGroup.add(pair);
      setTitleWord(titleWordRef.current);
    };

    updateWordFnRef.current = setTitleWord;
    startTextFnRef.current = startTextEntrance;
    replayFnRef.current = replayIntro;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "y" || e.metaKey || e.ctrlKey || e.altKey) return;
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || /^(input|textarea|select)$/i.test(el.tagName))) {
        return;
      }
      fontIndex = (fontIndex + 1) % FONT_CANDIDATES.length;
      titleConfig.font = FONT_CANDIDATES[fontIndex];
      replayIntro();
    };
    window.addEventListener("keydown", onKeyDown);

    const initFonts = () => {
      if (disposed || fontsReady) return;
      fontsReady = true;
      clearGroup(metaGroup);
      const pair = buildMetaPair(!textStartedRef.current);
      attachMetaGlintShader(pair);
      metaGroup.add(pair);
      if (textStartedRef.current) {
        setTitleWord(titleWordRef.current);
      } else {
        primeTextMeshes();
      }
      maybeNotifyReady();
    };

    const fontFallbackTimer = window.setTimeout(initFonts, 1000);
    if ("fonts" in document) {
      document.fonts.ready.then(initFonts).catch(initFonts);
    } else {
      initFonts();
    }

    const resize = () => {
      const parent = stageEl ?? host;
      const rect = parent.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const style = getComputedStyle(parent);
      const topExtra = parseFloat(style.getPropertyValue("--scene-top-extra")) || 0;
      const bottomExtra =
        parseFloat(style.getPropertyValue("--scene-bottom-extra")) || 0;
      const fullH = rect.height + bottomExtra;
      const viewH = Math.max(1, rect.height - topExtra);

      // Cap WebGL backbuffer to <= 2.0M pixels & 1.5 DPR so Retina/4K never balloons GPU VRAM
      const budgetDpr = Math.sqrt(2_000_000 / Math.max(1, rect.width * fullH));
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, 1.5, Math.max(1, budgetDpr))
      );
      renderer.setSize(rect.width, fullH, false);
      camera.fov = rect.width < 600 ? FOV_MOBILE : FOV_DESKTOP;
      camera.aspect = rect.width / viewH;
      if (topExtra > 0) {
        camera.setViewOffset(rect.width, viewH, 0, -topExtra, rect.width, fullH);
      } else {
        camera.clearViewOffset();
      }
      camera.updateProjectionMatrix();
      syncIntroRevealRect(true);
    };

    // Raycasting: check 3D character FIRST, then 3D cards, then metadata banners
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const MAX_MOMENTUM = 6.5;

    const setRay = (cx: number, cy: number) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return false;
      pointerNdc.set(
        ((cx - rect.left) / rect.width) * 2 - 1,
        -(((cy - rect.top) / rect.height) * 2 - 1)
      );
      raycaster.setFromCamera(pointerNdc, camera);
      return true;
    };

    const hitCard = (cx: number, cy: number) => {
      if (!setRay(cx, cy)) return null;
      ringGroup.updateMatrixWorld(true);
      return raycaster.intersectObjects(cardMeshes, false)[0]?.object ?? null;
    };

    const hitMeta = (cx: number, cy: number) => {
      if (!metaGroup.children.length || !setRay(cx, cy)) return null;
      rig.updateMatrixWorld(true);
      return raycaster.intersectObject(metaGroup, true)[0]?.object ?? null;
    };

    const pointerAngle = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      const x =
        ((e.clientX - rect.left) / rect.width - 0.5) *
        2 *
        Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) *
        camera.aspect;
      return Math.atan2(x, 1);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (
        isMobile ||
        e.pointerType === "touch" ||
        !textStartedRef.current ||
        dragPointerId !== null
      ) {
        return;
      }
      const a = pointerAngle(e);
      if (a === null || !hitCard(e.clientX, e.clientY)) return;
      dragPointerId = e.pointerId;
      dragBaseAngle = a + ringAngle;
      dragLastTime = performance.now();
      dragVelocity = 0;
      spinMomentum = 0;
      hoveredCard = null;
      hoveredMetaMesh = null;
      canvas.setPointerCapture(e.pointerId);
      canvas.classList.add("carousel-canvas--dragging");
      e.preventDefault();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerId !== dragPointerId) {
        pointerX = e.clientX;
        pointerY = e.clientY;
        pointerInside = true;
        return;
      }

      const now = performance.now();
      const dt = Math.max(16, now - dragLastTime);
      const a = pointerAngle(e);
      if (a === null) return;
      const nextAngle = dragBaseAngle - a;
      dragVelocity = ((nextAngle - ringAngle) / dt) * 1000;
      ringAngle = nextAngle;
      dragLastTime = now;
      e.preventDefault();
    };

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerId !== dragPointerId) return;
      spinMomentum = THREE.MathUtils.clamp(dragVelocity, -MAX_MOMENTUM, MAX_MOMENTUM);
      dragPointerId = null;
      dragVelocity = 0;
      canvas.classList.remove("carousel-canvas--dragging");
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    };

    const onPointerLeave = () => {
      pointerInside = false;
      if (dragPointerId === null) {
        hoveredCard = null;
        hoveredMetaMesh = null;
        canvas.classList.remove("carousel-canvas--hovering");
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (isMobile || !textStartedRef.current || dragPointerId !== null) return;
      const rect = canvas.getBoundingClientRect();
      const relY = e.clientY - rect.top;
      if (relY < rect.height * 0.34 || relY > rect.height * 0.84) return;
      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);
      const isHorizontalIntent = absX > 2 && absX > absY * 1.5;
      const isShiftScroll = e.shiftKey && absY > 0.1;
      if (!isHorizontalIntent && !isShiftScroll) return;
      const delta = isHorizontalIntent ? e.deltaX : e.deltaY;
      const scale =
        e.deltaMode === WheelEvent.DOM_DELTA_LINE
          ? 18
          : e.deltaMode === WheelEvent.DOM_DELTA_PAGE
          ? window.innerWidth
          : 1;
      const radDelta = delta * scale * 0.00075;
      ringAngle += radDelta * 0.35;
      spinMomentum = THREE.MathUtils.clamp(
        spinMomentum + radDelta * 7,
        -MAX_MOMENTUM,
        MAX_MOMENTUM
      );
      e.preventDefault();
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    canvas.addEventListener("pointerleave", onPointerLeave);
    if (!isMobile) {
      canvas.addEventListener("wheel", onWheel, { passive: false });
    }

    // Main Render Loop (sleeps completely at 0 rAF/sec when off-screen, hidden, or paused)
    const pivotVec = new THREE.Vector3();
    let rafId = 0;

    const startLoop = () => {
      if (disposed || rafId || !inViewport || document.hidden || pausedRef.current) return;
      timer.update();
      if (pendingWord && dynamicWordMesh && pendingWord.toUpperCase() !== dynamicWordMesh.userData.word) {
        const queued = pendingWord;
        pendingWord = null;
        setTitleWord(queued);
      }
      rafId = requestAnimationFrame(animate);
    };
    wakeFnRef.current = startLoop;

    const animate = () => {
      rafId = 0;
      if (disposed || !inViewport || document.hidden || pausedRef.current) {
        return;
      }

      timer.update();
      const dt = Math.min(Math.max(timer.getDelta(), 0), 0.05);

      elapsedTime += dt;
      const now = elapsedTime;

      if (spinStartedRef.current && spinStartTime === null) {
        spinStartTime = now;
      }

      const cruiseSpeed = 0.095;
      const introBurstSpeed = isMobile ? 2.5 : 4.1;
      const decelProgress =
        spinStartTime === null ? 0 : Math.min(1, (now - spinStartTime) / 3.6);
      if (decelProgress >= 1) {
        completedIntroSpinRef.current = true;
      }
      const decelEased = 1 - Math.pow(1 - decelProgress, 2);
      const angularSpeed =
        spinStartedRef.current && !completedIntroSpinRef.current
          ? THREE.MathUtils.lerp(introBurstSpeed, cruiseSpeed, decelEased)
          : cruiseSpeed;

      // Read inline CSS vars directly (zero forced getComputedStyle per frame)
      const rawCx = parseFloat(heroEl?.style.getPropertyValue("--hero-cursor-x") || "0") || 0;
      const rawCy = parseFloat(heroEl?.style.getPropertyValue("--hero-cursor-y") || "0") || 0;

      if (dragPointerId === null) {
        lockedCursorX = rawCx;
        lockedCursorY = rawCy;
        ringAngle += (angularSpeed + spinMomentum) * dt;
        spinMomentum *= Math.exp(-1.45 * dt);
        if (Math.abs(spinMomentum) < 0.01) spinMomentum = 0;
      }

      const targetW = cursorEngagedRef.current ? 1 : 0;
      cursorWeight += (targetW - cursorWeight) * 0.022;
      rig.rotation.x = THREE.MathUtils.lerp(
        rig.rotation.x,
        lockedCursorY * -0.075 * cursorWeight,
        0.08
      );
      rig.rotation.y = THREE.MathUtils.lerp(
        rig.rotation.y,
        lockedCursorX * 0.14 * cursorWeight,
        0.08
      );
      rig.rotation.z = THREE.MathUtils.lerp(rig.rotation.z, 0, 0.08);

      // Orbit rig around virtual center character pivot & project screen-space rect for SVG overlay
      const anchorY = isMobile ? -1.40 - charH / 2 : -0.44 - charH / 2;
      const anchorZ = 5.02;
      pivotVec.set(0, anchorY, anchorZ).applyEuler(rig.rotation);
      rig.position.set(-pivotVec.x, 0.28 + anchorY - pivotVec.y, anchorZ - pivotVec.z);

      charAnchor.quaternion.copy(rig.quaternion).invert();
      syncIntroRevealRect();

      ringGroup.rotation.y = ringAngle;
      ringAngleRef.current = ringAngle;

      // Sync mobile marquee with 3D rotation (mobile only — desktop hides marquee)
      if (isMobile) {
        if (!marqueeTrack || !marqueeTrack.isConnected) {
          marqueeTrack = document.querySelector<HTMLElement>(".hero-marquee__track");
          marqueeHalfW = 0;
        }
        if (marqueeTrack) {
          if (marqueeHalfW <= 0) marqueeHalfW = marqueeTrack.scrollWidth / 2;
          if (marqueeHalfW > 0) {
            const raw = (ringAngle * MARQUEE_FACTOR) % marqueeHalfW;
            const pos = raw < 0 ? raw + marqueeHalfW : raw;
            marqueeTrack.style.transform = `translate3d(${-pos}px, 0, 0)`;
          }
        }
      }

      textRoot.visible = textStartedRef.current;

      // Fade/Rise Animations
      for (let i = fadeAnims.length - 1; i >= 0; i--) {
        const a = fadeAnims[i];
        if (now < a.startTime) continue;
        const t = Math.min(1, (now - a.startTime) / a.duration);
        const e = easeOutExpo(t);
        a.mesh.position.y = THREE.MathUtils.lerp(a.fromY, a.toY, e);
        a.mesh.scale.setScalar(THREE.MathUtils.lerp(a.fromScale, a.toScale, e));
        (a.mesh.material as THREE.MeshBasicMaterial).opacity = THREE.MathUtils.lerp(
          a.fromOpacity,
          a.toOpacity,
          e
        );
        if (t === 1) {
          fadeAnims.splice(i, 1);
          if (a.removeOnComplete) {
            titleGroup.remove(a.mesh);
            disposeMesh(a.mesh);
          }
        }
      }

      // Erase / Type Character Animations
      for (let i = typeAnims.length - 1; i >= 0; i--) {
        const a = typeAnims[i];
        if (now < a.startTime) continue;
        const step = Math.floor((now - a.startTime) / a.charInterval);
        const len = a.word.length;
        const typeOpts = {
          font: titleConfig.font,
          padding: titleConfig.texturePadding,
          textureHeight: titleConfig.textureHeight,
          accentColor: heroTypingColor,
          restColor: heroTextColor,
          letterSpacing: LETTER_SPACINGS[fontIndex] ?? "",
        };

        if (a.mode === "type") {
          const nextCount = Math.min(len, step + 1);
          if (nextCount !== a.lastCount) {
            a.lastCount = nextCount;
            const mat = a.mesh.material as THREE.MeshBasicMaterial;
            const tex = paintTypingTextTexture(mat.map, a.word, nextCount, typeOpts);
            if (tex && tex !== mat.map) {
              mat.map?.dispose();
              mat.map = tex;
              mat.needsUpdate = true;
            }
          }
          if (nextCount >= len) {
            if (a.cooldownAt === null) {
              a.cooldownAt = now + 0.14;
            } else if (now >= a.cooldownAt) {
              const mat = a.mesh.material as THREE.MeshBasicMaterial;
              const finalTex = paintTypingTextTexture(mat.map, a.word, len, {
                ...typeOpts,
                accentColor: heroTextColor,
              });
              if (finalTex && finalTex !== mat.map) {
                mat.map?.dispose();
                mat.map = finalTex;
                mat.needsUpdate = true;
              }
              typeAnims.splice(i, 1);
            }
          }
        } else {
          const nextCount = Math.max(0, len - step);
          if (nextCount !== a.lastCount) {
            a.lastCount = nextCount;
            if (nextCount <= 0) {
              if (a.removeOnComplete) {
                titleGroup.remove(a.mesh);
                disposeMesh(a.mesh);
              }
              typeAnims.splice(i, 1);
            } else {
              const mat = a.mesh.material as THREE.MeshBasicMaterial;
              const tex = paintTypingTextTexture(mat.map, a.word, nextCount, typeOpts);
              if (tex && tex !== mat.map) {
                mat.map?.dispose();
                mat.map = tex;
                mat.needsUpdate = true;
              }
            }
          }
        }
      }

      // Static word arc re-centering
      for (let i = rotAnims.length - 1; i >= 0; i--) {
        const a = rotAnims[i];
        const t = Math.min(1, (now - a.startTime) / a.duration);
        const e = 1 - Math.pow(1 - t, 3);
        a.mesh.rotation.y = THREE.MathUtils.lerp(a.fromY, a.toY, e);
        if (t === 1) rotAnims.splice(i, 1);
      }

      // Meta banner slide-in animations
      for (let i = metaAnims.length - 1; i >= 0; i--) {
        const a = metaAnims[i];
        const t = Math.min(1, Math.max(0, (now - a.startTime) / a.duration));
        const e = easeOutExpo(t);
        a.texture.offset.x = THREE.MathUtils.lerp(a.fromOffsetX, a.toOffsetX, e);
        (a.mesh.material as THREE.MeshBasicMaterial).opacity = Math.min(1, t / 0.35);
        if (t === 1) metaAnims.splice(i, 1);
      }

      // Hover hit-testing (cards -> meta strips)
      cardFade += ((textStartedRef.current ? 1 : 0) - cardFade) * 0.12;
      if (dragPointerId === null && pointerInside && textStartedRef.current) {
        const cardHit = hitCard(pointerX, pointerY);
        hoveredCard = cardHit;
        canvas.classList.toggle("carousel-canvas--hovering", cardHit !== null);
        hoveredMetaMesh = cardHit ? null : hitMeta(pointerX, pointerY);
      }

      for (const mesh of cardMeshes) {
        const isHover = mesh === hoveredCard ? 1 : 0;
        const sat = mesh.userData.saturation as { value: number };
        const targetSat = isHover ? 1.12 : 0.58;
        sat.value += (targetSat - sat.value) * 0.16;

        const mat = mesh.material as THREE.MeshBasicMaterial;
        mat.opacity +=
          (THREE.MathUtils.lerp(baseOpacity, hoverOpacity, isHover) * cardFade -
            mat.opacity) *
          0.16;

        const targetS = cardScale * THREE.MathUtils.lerp(1, hoverScale, isHover);
        mesh.scale.setScalar(mesh.scale.x + (targetS - mesh.scale.x) * 0.08);

        const outline = mesh.userData.outline as THREE.Mesh;
        const oMat = outline.material as THREE.MeshBasicMaterial;
        oMat.opacity +=
          (THREE.MathUtils.lerp(0.42, 0.9, isHover) * cardFade - oMat.opacity) * 0.16;
        const mix = outline.userData.colorMix + (isHover - outline.userData.colorMix) * 0.16;
        outline.userData.colorMix = mix;
        oMat.color.lerpColors(outlineIdleColor, outlineHoverColor, mix);
        // Scale shared outline cleanly on hover instead of recreating ShapeGeometry every frame
        outline.scale.set(1 + mix * 0.022, 1 + mix * 0.01, 1);
      }

      // Metallic shimmer glint on hovered metadata strip
      metaTimeUniform.value += dt;
      metaGroup.traverse((obj) => {
        if (!(obj instanceof THREE.Mesh) || !obj.userData.metaHoverUniform) return;
        const target = obj === hoveredMetaMesh ? 1 : 0;
        const nextAmt =
          obj.userData.metaHoverAmount + (target - obj.userData.metaHoverAmount) * 0.12;
        obj.userData.metaHoverAmount = nextAmt;
        obj.userData.metaHoverUniform.value = nextAmt;
        const s = 1 + nextAmt * META_HOVER_SCALE;
        const pivot = obj.userData.metaPivot as THREE.Vector3;
        const basePos = obj.userData.metaBasePos as THREE.Vector3;
        obj.scale.setScalar(s);
        obj.position.set(
          basePos.x + (1 - s) * pivot.x,
          basePos.y + (1 - s) * pivot.y,
          basePos.z + (1 - s) * pivot.z
        );
      });

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    resize();
    const io = new IntersectionObserver(
      ([entry]) => {
        inViewport = Boolean(entry?.isIntersecting);
        if (inViewport) {
          startLoop();
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: "120px 0px" }
    );
    io.observe(host);

    const onVisibility = () => {
      if (document.hidden) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    startLoop();

    const ro = new ResizeObserver(resize);
    if (stageEl) ro.observe(stageEl);
    window.addEventListener("resize", resize);

    return () => {
      disposed = true;
      wakeFnRef.current = null;
      updateWordFnRef.current = null;
      startTextFnRef.current = null;
      replayFnRef.current = null;
      preloadChar.onload = null;
      preloadChar.onerror = null;
      window.clearTimeout(fontFallbackTimer);
      cancelAnimationFrame(rafId);
      timer.dispose();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", resize);
      window.removeEventListener("keydown", onKeyDown);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("wheel", onWheel);
      clearGroup(titleGroup);
      clearGroup(metaGroup);
      cardMeshes.forEach((m) => {
        const outline = m.userData.outline as THREE.Mesh;
        (outline?.material as THREE.Material)?.dispose();
        (m.material as THREE.Material).dispose();
      });
      cardTextures.forEach((t) => t.dispose());
      sharedOutlineGeo.dispose();
      cardGeo.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.width = 0;
      canvas.height = 0;
      canvas.remove();
    };
  }, [heroTextColor, heroTypingColor, themeDark]);

  return <div ref={hostRef} className="carousel-canvas-host" />;
}
