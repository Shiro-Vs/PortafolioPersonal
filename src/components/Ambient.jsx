import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import styles from './Ambient.module.css';

const STAR_COLORS = [
  [241, 245, 249], // blanco frío
  [148, 163, 184], // slate
  [96, 165, 250],  // azul zafiro suave
];

function createStars(width, height, count) {
  return Array.from({ length: count }, () => {
    const depth = 0.3 + Math.random() * 0.7;
    const colorIdx = Math.random() < 0.65 ? 0 : Math.random() < 0.65 ? 1 : 2;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.55 + depth * 1.15,
      depth,
      baseAlpha: 0.16 + depth * 0.38,
      phase: Math.random() * Math.PI * 2,
      speed: 0.4 + Math.random() * 1.1,
      driftX: (Math.random() - 0.5) * 3.5 * depth,
      driftY: (Math.random() - 0.5) * 2.5 * depth,
      color: STAR_COLORS[colorIdx],
    };
  });
}

function spawnShootingStar(width, height) {
  const fromLeft = Math.random() < 0.5;
  const angle = fromLeft ? 0.45 + Math.random() * 0.25 : Math.PI - (0.45 + Math.random() * 0.25);
  const speed = 520 + Math.random() * 240;
  return {
    x: fromLeft ? width * (0.08 + Math.random() * 0.45) : width * (0.47 + Math.random() * 0.45),
    y: height * (0.04 + Math.random() * 0.32),
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    length: 70 + Math.random() * 55,
    life: 0,
    maxLife: 0.75 + Math.random() * 0.35,
  };
}

export default function Ambient() {
  const canvasRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars = [];

    function resize() {
      // Se mide el canvas (100lvh en CSS) y no window.innerHeight: en móvil la
      // barra de direcciones cambia innerHeight al hacer scroll, y regenerar
      // las estrellas en cada cambio hacía que el fondo pareciera recargarse.
      const nextWidth = canvas.clientWidth;
      const nextHeight = canvas.clientHeight;
      if (stars.length && nextWidth === width && nextHeight === height) return;

      const widthChanged = nextWidth !== width;
      width = nextWidth;
      height = nextHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Si solo cambió el alto se conservan las estrellas que ya están en pantalla.
      if (stars.length && !widthChanged) return;
      const count = width < 768 ? 38 : 78;
      stars = createStars(width, height, count);
    }

    resize();

    function drawStatic() {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        const [r, g, b] = s.color;
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${s.baseAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (reduced) {
      drawStatic();
      const onResizeStatic = () => {
        resize();
        drawStatic();
      };
      window.addEventListener('resize', onResizeStatic);
      return () => window.removeEventListener('resize', onResizeStatic);
    }

    let rafId = 0;
    let lastTime = performance.now();
    let pointerTargetX = 0;
    let pointerTargetY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let shootingStar = null;
    let nextShootAt = performance.now() + 4000 + Math.random() * 4000;

    const finePointer = window.matchMedia('(pointer: fine)').matches;

    function onPointerMove(e) {
      pointerTargetX = (e.clientX / width - 0.5) * 2;
      pointerTargetY = (e.clientY / height - 0.5) * 2;
    }

    function onVisibilityChange() {
      if (document.visibilityState === 'visible') {
        lastTime = performance.now();
      }
    }

    function frame(now) {
      rafId = requestAnimationFrame(frame);
      if (document.visibilityState === 'hidden') return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const t = now * 0.001;

      pointerX += (pointerTargetX - pointerX) * 0.04;
      pointerY += (pointerTargetY - pointerY) * 0.04;
      const scrollOffset = window.scrollY * 0.06;

      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        s.x = (s.x + s.driftX * dt + width) % width;
        s.y = (s.y + s.driftY * dt + height) % height;

        const px = (s.x - pointerX * 16 * s.depth + width) % width;
        const py = (s.y - pointerY * 12 * s.depth - scrollOffset * s.depth + height * 10) % height;

        const twinkle = 0.65 + 0.35 * Math.sin(t * s.speed + s.phase);
        const alpha = s.baseAlpha * twinkle;
        const [r, g, b] = s.color;

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!shootingStar && now >= nextShootAt) {
        shootingStar = spawnShootingStar(width, height);
      }

      if (shootingStar) {
        shootingStar.life += dt;
        shootingStar.x += shootingStar.vx * dt;
        shootingStar.y += shootingStar.vy * dt;

        const progress = shootingStar.life / shootingStar.maxLife;
        if (progress >= 1) {
          shootingStar = null;
          nextShootAt = now + 5500 + Math.random() * 4500;
        } else {
          const opacity = Math.sin(progress * Math.PI) * 0.55;
          const speedMag = Math.hypot(shootingStar.vx, shootingStar.vy);
          const tailX = shootingStar.x - (shootingStar.vx / speedMag) * shootingStar.length;
          const tailY = shootingStar.y - (shootingStar.vy / speedMag) * shootingStar.length;

          const grad = ctx.createLinearGradient(shootingStar.x, shootingStar.y, tailX, tailY);
          grad.addColorStop(0, `rgba(226, 232, 240, ${opacity.toFixed(3)})`);
          grad.addColorStop(0.4, `rgba(96, 165, 250, ${(opacity * 0.45).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(96, 165, 250, 0)');

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.25;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(shootingStar.x, shootingStar.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();
        }
      }
    }

    rafId = requestAnimationFrame(frame);
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibilityChange);
    if (finePointer) window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (finePointer) window.removeEventListener('pointermove', onPointerMove);
    };
  }, [reduced]);

  return (
    <div className={styles.ambient} aria-hidden="true">
      <div className={styles.nebulaTop} />
      <div className={styles.nebulaBottom} />
      <canvas ref={canvasRef} className={styles.canvas} />
    </div>
  );
}
