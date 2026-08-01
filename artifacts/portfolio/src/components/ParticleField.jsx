import { useEffect, useRef } from 'react';

const PALETTE = [
  { h: 265, s: 91, l: 65 }, // primary violet
  { h: 187, s: 100, l: 55 }, // secondary cyan
  { h: 322, s: 90, l: 62 }, // accent pink
];

const MAX_PARTICLES = 110;
const LINK_DISTANCE = 170;
const CURSOR_LINK_DISTANCE = 240;

function createParticle(width, height) {
  const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3,
    r: Math.random() * 1.8 + 1,
    color,
  };
}

const ParticleField = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let frameId = 0;
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = Math.min(MAX_PARTICLES, Math.max(24, Math.floor((width * height) / 18000)));
      particles = Array.from({ length: targetCount }, () => createParticle(width, height));
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const handleMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      if (!reduceMotion) {
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }
      }

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];

        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINK_DISTANCE) {
            const alpha = (1 - dist / LINK_DISTANCE) * 0.3;
            ctx.strokeStyle = `hsla(${a.color.h}, ${a.color.s}%, ${a.color.l}%, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        const dxm = a.x - mouse.x;
        const dym = a.y - mouse.y;
        const distm = Math.sqrt(dxm * dxm + dym * dym);
        if (distm < CURSOR_LINK_DISTANCE) {
          const alpha = (1 - distm / CURSOR_LINK_DISTANCE) * 0.6;
          ctx.strokeStyle = `hsla(${a.color.h}, ${a.color.s}%, ${a.color.l}%, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        ctx.shadowBlur = 8;
        ctx.shadowColor = `hsla(${a.color.h}, ${a.color.s}%, ${a.color.l}%, 0.9)`;
        ctx.fillStyle = `hsla(${a.color.h}, ${a.color.s}%, ${a.color.l}%, 0.9)`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      if (!reduceMotion) {
        frameId = requestAnimationFrame(draw);
      }
    };

    resize();
    draw();

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[-1] pointer-events-none opacity-70"
    />
  );
};

export default ParticleField;
