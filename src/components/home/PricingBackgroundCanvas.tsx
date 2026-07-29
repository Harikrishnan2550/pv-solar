'use client';

import { useEffect, useRef } from 'react';

interface ParticleNode {
  x: number;
  y: number;
  size: number;
  vy: number;
  vx: number;
  alpha: number;
  maxAlpha: number;
  color: string;
}

interface PulseRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  speed: number;
}

interface Comet {
  x: number;
  y: number;
  length: number;
  speed: number;
  headRadius: number;
  angle: number;
  alpha: number;
}

export default function PricingBackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.parentElement.clientWidth;
      height = canvas.parentElement.clientHeight;
      canvas.width = width * window.devicePixelRatio;
      canvas.height = height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Floating ROI Energy Nodes
    const particles: ParticleNode[] = [];
    const colors = ['#38bdf8', '#06b6d4', '#34d399', '#60a5fa'];
    const particleCount = Math.min(32, Math.floor(width / 35));

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2.2 + 1,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -Math.random() * 0.4 - 0.2,
        alpha: Math.random() * 0.5 + 0.2,
        maxAlpha: Math.random() * 0.4 + 0.4,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    // Big Comets Array
    const comets: Comet[] = [];
    const cometCount = 3;

    const resetComet = (c: Comet) => {
      c.x = Math.random() * (width * 0.7) - 100;
      c.y = Math.random() * (height * 0.4) - 150;
      c.length = Math.random() * 180 + 130;
      c.speed = Math.random() * 2.5 + 2.8;
      c.headRadius = Math.random() * 3 + 2.5;
      c.angle = Math.PI / 4 + (Math.random() - 0.5) * 0.1;
      c.alpha = Math.random() * 0.2 + 0.25; // Halved brightness
    };

    for (let i = 0; i < cometCount; i++) {
      const c: Comet = { x: 0, y: 0, length: 0, speed: 0, headRadius: 0, angle: 0, alpha: 0 };
      resetComet(c);
      c.x += i * (width / 3);
      c.y += i * (height / 3);
      comets.push(c);
    }

    // Expanding Energy Pulse Rings
    const rings: PulseRing[] = [];
    const spawnRing = () => {
      if (rings.length > 5) return;
      rings.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 5,
        maxRadius: Math.random() * 120 + 80,
        alpha: 0.35,
        speed: Math.random() * 0.6 + 0.4,
      });
    };

    const ringInterval = setInterval(spawnRing, 1800);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Draw Big Shooting Comets (Half Brightness)
      comets.forEach((c) => {
        c.x += Math.cos(c.angle) * c.speed;
        c.y += Math.sin(c.angle) * c.speed;

        if (c.x > width + 200 || c.y > height + 200) {
          resetComet(c);
        }

        const tailX = c.x - Math.cos(c.angle) * c.length;
        const tailY = c.y - Math.sin(c.angle) * c.length;

        const tailGrad = ctx.createLinearGradient(c.x, c.y, tailX, tailY);
        tailGrad.addColorStop(0, `rgba(255, 255, 255, ${c.alpha})`);
        tailGrad.addColorStop(0.2, `rgba(56, 189, 248, ${c.alpha * 0.6})`);
        tailGrad.addColorStop(0.6, `rgba(2, 132, 199, ${c.alpha * 0.2})`);
        tailGrad.addColorStop(1, 'rgba(2, 132, 199, 0)');

        ctx.strokeStyle = tailGrad;
        ctx.lineWidth = c.headRadius * 1.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(c.x, c.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 255, 255, ${c.alpha * 1.2})`;
        ctx.shadowColor = '#38bdf8';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.headRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // 2. Draw Expanding Pulse Rings
      for (let r = rings.length - 1; r >= 0; r--) {
        const ring = rings[r];
        ring.radius += ring.speed;
        ring.alpha = (1 - ring.radius / ring.maxRadius) * 0.35;

        if (ring.radius >= ring.maxRadius || ring.alpha <= 0) {
          rings.splice(r, 1);
          continue;
        }

        ctx.strokeStyle = `rgba(56, 189, 248, ${ring.alpha})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 3. Draw Floating Energy Nodes
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearInterval(ringInterval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0 opacity-35"
      style={{ background: 'transparent' }}
    />
  );
}
