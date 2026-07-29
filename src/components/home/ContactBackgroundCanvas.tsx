'use client';

import { useEffect, useRef } from 'react';

interface SignalBeam {
  x: number;
  y: number;
  length: number;
  speed: number;
  alpha: number;
  angle: number;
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

export default function ContactBackgroundCanvas() {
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

    const beams: SignalBeam[] = [];
    const beamCount = Math.min(25, Math.floor(width / 45));

    for (let i = 0; i < beamCount; i++) {
      beams.push({
        x: Math.random() * width,
        y: Math.random() * height,
        length: Math.random() * 80 + 40,
        speed: Math.random() * 0.8 + 0.3,
        alpha: Math.random() * 0.4 + 0.2,
        angle: Math.PI / 4,
      });
    }

    // Big Comets Array
    const comets: Comet[] = [];
    const cometCount = 3;

    const resetComet = (c: Comet) => {
      c.x = Math.random() * (width * 0.7) - 100;
      c.y = Math.random() * (height * 0.4) - 150;
      c.length = Math.random() * 190 + 140;
      c.speed = Math.random() * 2.5 + 3.0;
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

      beams.forEach((b) => {
        b.x += Math.cos(b.angle) * b.speed;
        b.y += Math.sin(b.angle) * b.speed;

        if (b.x > width + 50 || b.y > height + 50) {
          b.x = Math.random() * width - 100;
          b.y = -50;
        }

        const grad = ctx.createLinearGradient(
          b.x,
          b.y,
          b.x + Math.cos(b.angle) * b.length,
          b.y + Math.sin(b.angle) * b.length
        );
        grad.addColorStop(0, 'rgba(56, 189, 248, 0)');
        grad.addColorStop(0.5, `rgba(56, 189, 248, ${b.alpha})`);
        grad.addColorStop(1, 'rgba(6, 182, 212, 0)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(b.x, b.y);
        ctx.lineTo(
          b.x + Math.cos(b.angle) * b.length,
          b.y + Math.sin(b.angle) * b.length
        );
        ctx.stroke();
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
