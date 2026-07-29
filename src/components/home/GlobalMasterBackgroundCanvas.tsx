'use client';

import { useEffect, useRef } from 'react';

interface ParticleNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  pulse: number;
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

export default function GlobalMasterBackgroundCanvas() {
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
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Floating Particles
    const nodes: ParticleNode[] = [];
    const colors = ['#38bdf8', '#06b6d4', '#60a5fa', '#34d399'];
    const count = Math.min(45, Math.floor(window.innerWidth / 30));

    for (let i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1.2,
        pulse: Math.random() * Math.PI * 2,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    // Big Shooting Comets
    const comets: Comet[] = [];
    const cometCount = 3;

    const resetComet = (c: Comet) => {
      c.x = Math.random() * (window.innerWidth * 0.7) - 100;
      c.y = Math.random() * (window.innerHeight * 0.4) - 150;
      c.length = Math.random() * 180 + 130;
      c.speed = Math.random() * 2.5 + 2.5;
      c.headRadius = Math.random() * 3 + 2.5;
      c.angle = Math.PI / 4 + (Math.random() - 0.5) * 0.1;
      c.alpha = Math.random() * 0.18 + 0.22; // Halved brightness
    };

    for (let i = 0; i < cometCount; i++) {
      const c: Comet = { x: 0, y: 0, length: 0, speed: 0, headRadius: 0, angle: 0, alpha: 0 };
      resetComet(c);
      c.x += i * (window.innerWidth / 3);
      c.y += i * (window.innerHeight / 3);
      comets.push(c);
    }

    let wavePhase = 0;

    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // 1. Draw Big Shooting Comets
      comets.forEach((c) => {
        c.x += Math.cos(c.angle) * c.speed;
        c.y += Math.sin(c.angle) * c.speed;

        if (c.x > window.innerWidth + 200 || c.y > window.innerHeight + 200) {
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

      // 2. Draw Faint Energy Waves
      wavePhase += 0.006;
      ctx.lineWidth = 1;
      for (let w = 0; w < 2; w++) {
        ctx.beginPath();
        const yOffset = window.innerHeight * (0.35 + w * 0.3);
        ctx.strokeStyle = `rgba(56, 189, 248, ${0.04 + w * 0.02})`;

        for (let x = 0; x <= window.innerWidth; x += 20) {
          const y = yOffset + Math.sin(x * 0.003 + wavePhase + w * 2) * (25 + w * 10);
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      // 3. Update and draw nodes with connecting lines
      nodes.forEach((node, i) => {
        node.x += node.vx;
        node.y += node.vy;
        node.pulse += 0.02;

        if (node.x < 0 || node.x > window.innerWidth) node.vx *= -1;
        if (node.y < 0 || node.y > window.innerHeight) node.vy *= -1;

        const currentRadius = node.radius + Math.sin(node.pulse) * 0.4;

        ctx.fillStyle = node.color;
        ctx.shadowColor = node.color;
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(node.x, node.y, currentRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const dx = other.x - node.x;
          const dy = other.y - node.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            const alpha = (1 - dist / 120) * 0.12;
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }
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
      className="fixed inset-0 pointer-events-none z-0 opacity-40"
      style={{ background: 'transparent' }}
    />
  );
}
