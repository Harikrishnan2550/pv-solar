'use client';

import { useEffect, useRef } from 'react';

interface OrbitParticle {
  angle: number;
  radius: number;
  speed: number;
  size: number;
  color: string;
  alpha: number;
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

export default function AboutBackgroundCanvas() {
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

    const particles: OrbitParticle[] = [];
    const colors = ['#38bdf8', '#06b6d4', '#60a5fa', '#34d399'];
    const count = 35;

    for (let i = 0; i < count; i++) {
      particles.push({
        angle: Math.random() * Math.PI * 2,
        radius: Math.random() * 250 + 100,
        speed: (Math.random() - 0.5) * 0.008 + 0.003,
        size: Math.random() * 2.2 + 1.2,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.5 + 0.2,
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

      const centerX = width / 2;
      const centerY = height / 3;

      // Draw faint background orbit rings
      [150, 250, 350].forEach((r) => {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.06)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Draw orbiting particles
      particles.forEach((p) => {
        p.angle += p.speed;
        const x = centerX + Math.cos(p.angle) * p.radius;
        const y = centerY + Math.sin(p.angle) * (p.radius * 0.6);

        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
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
