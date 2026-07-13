import { useEffect, useRef } from 'react';

// Provence palette (matches Hero.css's static gradient): dark olive/wine base,
// gold (#F0C98B) and terracotta/wine (#7A2B27) accents instead of the original blue/purple.
const BASE = { r: 0.14, g: 0.13, b: 0.09 };
const GOLD = { r: 0.94, g: 0.79, b: 0.55 };
const WINE = { r: 0.48, g: 0.17, b: 0.15 };

// The wave is slow-moving ambient motion, so 30fps is visually indistinguishable
// from 60/120fps here but roughly halves (or quarters, on high-refresh screens)
// the per-pixel compute cost driving FPS drops.
const TARGET_FPS = 30;
const FRAME_INTERVAL = 1000 / TARGET_FPS;

export default function HeroWaveCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    let width, height, imageData, data;
    let rafId;
    const SCALE = 2;

    const resizeCanvas = () => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
      width = Math.max(1, Math.floor(canvas.width / SCALE));
      height = Math.max(1, Math.floor(canvas.height / SCALE));
      imageData = ctx.createImageData(width, height);
      data = imageData.data;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const startTime = Date.now();

    const SIN_TABLE = new Float32Array(1024);
    const COS_TABLE = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) {
      const angle = (i / 1024) * Math.PI * 2;
      SIN_TABLE[i] = Math.sin(angle);
      COS_TABLE[i] = Math.cos(angle);
    }

    const fastSin = (x) => {
      const index = Math.floor(((x % (Math.PI * 2)) / (Math.PI * 2)) * 1024) & 1023;
      return SIN_TABLE[index];
    };

    const fastCos = (x) => {
      const index = Math.floor(((x % (Math.PI * 2)) / (Math.PI * 2)) * 1024) & 1023;
      return COS_TABLE[index];
    };

    const drawFrame = (time) => {
      for (let y = 0; y < height; y++) {
        const u_y = (2 * y - height) / height;
        const rowOffset = y * width * 4;

        for (let x = 0; x < width; x++) {
          const u_x = (2 * x - width) / height;

          let a = 0;
          let d = 0;

          for (let i = 0; i < 4; i++) {
            a += fastCos(i - d + time * 0.5 - a * u_x);
            d += fastSin(i * u_y + a);
          }

          const wave = (fastSin(a) + fastCos(d)) * 0.5;
          const intensity = 0.35 + 0.45 * wave;
          const baseVal = 0.12 + 0.16 * fastCos(u_x + u_y + time * 0.3);
          const goldAccent = 0.3 * fastSin(a * 1.5 + time * 0.2);
          const wineAccent = 0.22 * fastCos(d * 2 + time * 0.1);

          const r = Math.max(0, Math.min(1, BASE.r * baseVal * 6 + GOLD.r * goldAccent + WINE.r * wineAccent)) * intensity;
          const g = Math.max(0, Math.min(1, BASE.g * baseVal * 6 + GOLD.g * goldAccent + WINE.g * wineAccent)) * intensity;
          const b = Math.max(0, Math.min(1, BASE.b * baseVal * 6 + GOLD.b * goldAccent + WINE.b * wineAccent)) * intensity;

          const index = rowOffset + x * 4;
          data[index] = r * 255;
          data[index + 1] = g * 255;
          data[index + 2] = b * 255;
          data[index + 3] = 255;
        }
      }

      ctx.putImageData(imageData, 0, 0);
      if (SCALE > 1) {
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(canvas, 0, 0, width, height, 0, 0, canvas.width, canvas.height);
      }
    };

    // Only spend CPU on the (expensive) pixel computation while the canvas is
    // actually visible on screen and the tab is in the foreground.
    let isIntersecting = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isIntersecting = entry.isIntersecting;
      },
      { threshold: 0 },
    );
    observer.observe(canvas);

    let lastFrameTime = 0;

    const render = (now) => {
      rafId = requestAnimationFrame(render);

      if (!isIntersecting || document.hidden) return;
      if (now - lastFrameTime < FRAME_INTERVAL) return;
      lastFrameTime = now;

      drawFrame((Date.now() - startTime) * 0.001);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-wave-canvas" aria-hidden="true" />;
}
