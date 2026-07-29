'use client';

import { useEffect, useRef } from 'react';

interface ParticleSpark {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  alpha: number;
  maxAlpha: number;
  color: string;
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

export default function WhyChooseUsBackgroundCanvas() {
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

    // Floating Sparks
    const sparks: ParticleSpark[] = [];
    const colors = ['#38bdf8', '#06b6d4', '#60a5fa', '#0284c7'];
    const sparkCount = Math.min(30, Math.floor(width / 40));

    for (let i = 0; i < sparkCount; i++) {
      sparks.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2.5 + 1,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -Math.random() * 0.4 - 0.15,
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

    let wavePhase = 0;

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

      // 2. Draw Subtle Energy Wave Sine Waves
      wavePhase += 0.008;
      ctx.lineWidth = 1.2;
      
      for (let w = 0; w < 3; w++) {
        ctx.beginPath();
        const yOffset = height * (0.3 + w * 0.25);
        ctx.strokeStyle = `rgba(56, 189, 248, ${0.05 + w * 0.03})`;

        for (let x = 0; x <= width; x += 15) {
          const y = yOffset + Math.sin(x * 0.004 + wavePhase + w * 1.5) * (30 + w * 15);
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      // 3. Draw Floating Solar Energy Sparks
      sparks.forEach((s) => {
        s.x += s.vx;
        s.y += s.vy;

        if (s.y < -10) {
          s.y = height + 10;
          s.x = Math.random() * width;
        }
        if (s.x < 0) s.x = width;
        if (s.x > width) s.x = 0;

        ctx.fillStyle = s.color;
        ctx.shadowColor = s.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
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
      className="absolute inset-0 pointer-events-none z-0 opacity-40"
      style={{ background: 'transparent' }}
    />
  );
}
