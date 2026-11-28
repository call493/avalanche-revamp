import { useEffect, useRef } from "react";

type Dot = {
  x: number;
  y: number;
  tone: number;
  phase: number;
  offsetX: number;
  offsetY: number;
  velocityX: number;
  velocityY: number;
};

type Shock = { x: number; y: number; age: number };

const DOT_SPACING = 21;
const DOT_BUCKETS = 9;

export default function DotField() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!root || !canvas || !context) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery.matches;
    let width = 0;
    let height = 0;
    let color = "";
    let dots: Dot[] = [];
    let shocks: Shock[] = [];
    let onScreen = true;
    let animationFrame = 0;
    let lastFrame = 0;
    let elapsed = 0;
    let lastPointer: { x: number; y: number } | null = null;

    const draw = () => {
      context.clearRect(0, 0, width, height);
      const paths = Array.from({ length: DOT_BUCKETS }, () => new Path2D());

      for (const dot of dots) {
        const drift = reduceMotion ? 0 : Math.sin(elapsed * 1.15 + dot.phase) * 0.06;
        const tone = Math.max(0, Math.min(1, dot.tone + drift));
        const bucket = Math.max(1, Math.min(DOT_BUCKETS - 1, Math.round(tone * (DOT_BUCKETS - 1))));
        const radius = (DOT_SPACING * 0.4 * bucket) / (DOT_BUCKETS - 1);
        const path = paths[bucket];
        if (!path) continue;
        const x = dot.x + dot.offsetX;
        const y = dot.y + dot.offsetY;
        path.moveTo(x + radius, y);
        path.arc(x, y, radius, 0, Math.PI * 2);
      }

      context.fillStyle = color;
      for (let bucket = 1; bucket < DOT_BUCKETS; bucket += 1) {
        const path = paths[bucket];
        if (!path) continue;
        context.globalAlpha = 0.12 + (0.32 * bucket) / (DOT_BUCKETS - 1);
        context.fill(path);
      }
      context.globalAlpha = 1;
    };

    const resize = () => {
      const bounds = root.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      color = getComputedStyle(canvas).color;
      dots = [];

      for (let y = DOT_SPACING / 2; y < height + DOT_SPACING; y += DOT_SPACING) {
        for (let x = DOT_SPACING / 2; x < width + DOT_SPACING; x += DOT_SPACING) {
          const tone = Math.max(
            0,
            Math.min(
              1,
              0.5 +
                0.22 * Math.sin(x / 175 + y / 230 + 7) +
                0.2 * Math.cos(x / 270 - y / 145 + 2.8),
            ),
          );
          dots.push({
            x,
            y,
            tone,
            phase: Math.sin(x * 0.09 + y * 0.13) * Math.PI,
            offsetX: 0,
            offsetY: 0,
            velocityX: 0,
            velocityY: 0,
          });
        }
      }

      draw();
    };

    const start = () => {
      if (!animationFrame && onScreen && !reduceMotion && document.visibilityState === "visible") {
        animationFrame = window.requestAnimationFrame(frame);
      }
    };

    const frame = (now: number) => {
      animationFrame = 0;
      if (!onScreen || document.visibilityState !== "visible") return;
      const delta = lastFrame ? Math.min((now - lastFrame) / 1000, 0.04) : 0.016;
      lastFrame = now;
      elapsed += delta;

      for (const shock of shocks) shock.age += delta;
      shocks = shocks.filter((shock) => shock.age < 0.7);

      for (const dot of dots) {
        dot.velocityX += (-dot.offsetX * 34 - dot.velocityX * 8) * delta;
        dot.velocityY += (-dot.offsetY * 34 - dot.velocityY * 8) * delta;

        for (const shock of shocks) {
          const dx = dot.x - shock.x;
          const dy = dot.y - shock.y;
          const distance = Math.hypot(dx, dy);
          const radius = shock.age * 440;
          if (distance > 0 && Math.abs(distance - radius) < DOT_SPACING * 0.6) {
            const strength = 1 - shock.age / 0.7;
            dot.velocityX += (dx / distance) * 170 * strength;
            dot.velocityY += (dy / distance) * 170 * strength;
          }
        }

        dot.velocityX = Math.max(-480, Math.min(480, dot.velocityX));
        dot.velocityY = Math.max(-480, Math.min(480, dot.velocityY));
        dot.offsetX = Math.max(-18, Math.min(18, dot.offsetX + dot.velocityX * delta));
        dot.offsetY = Math.max(-18, Math.min(18, dot.offsetY + dot.velocityY * delta));
      }

      draw();
      start();
    };

    const handleMotionChange = () => {
      reduceMotion = motionQuery.matches;
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }
      if (!reduceMotion) {
        start();
        return;
      }

      lastPointer = null;
      shocks = [];
      for (const dot of dots) {
        dot.offsetX = 0;
        dot.offsetY = 0;
        dot.velocityX = 0;
        dot.velocityY = 0;
      }
      draw();
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (reduceMotion) return;
      const bounds = root.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      if (x < 0 || y < 0 || x > bounds.width || y > bounds.height) {
        lastPointer = null;
        return;
      }

      if (lastPointer) {
        const deltaX = Math.max(-64, Math.min(64, x - lastPointer.x));
        const deltaY = Math.max(-64, Math.min(64, y - lastPointer.y));
        for (const dot of dots) {
          const distance = Math.hypot(dot.x - x, dot.y - y);
          if (distance < 78) {
            const strength = (1 - distance / 78) ** 2;
            dot.velocityX += deltaX * strength * 1.7;
            dot.velocityY += deltaY * strength * 1.7;
          }
        }
        start();
      }
      lastPointer = { x, y };
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (reduceMotion || (event.target instanceof Element && event.target.closest("a, button")))
        return;
      const bounds = root.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      if (x < 0 || y < 0 || x > bounds.width || y > bounds.height) return;
      shocks.push({ x, y, age: 0 });
      if (shocks.length > 4) shocks.shift();
      start();
    };

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        start();
      } else if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(root);
    const intersectionObserver = new IntersectionObserver((entries) => {
      onScreen = entries[0]?.isIntersecting ?? true;
      if (onScreen) start();
      else if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }
    });
    intersectionObserver.observe(root);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("visibilitychange", handleVisibility);
    motionQuery.addEventListener("change", handleMotionChange);
    start();

    return () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("visibilitychange", handleVisibility);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <div className="av-dot-field" aria-hidden="true" ref={rootRef}>
      <canvas ref={canvasRef} />
    </div>
  );
}
