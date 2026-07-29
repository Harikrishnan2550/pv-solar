'use client';

import React, { useEffect, useRef } from 'react';

export default function GlobalSolarBackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Particle class
    interface Particle {
      x: number;
      y: number;
      radius: number;
      baseRadius: number;
      color: string;
      vx: number;
      vy: number;
      alpha: number;
      pulseSpeed: number;
    }

    const particles: Particle[] = [];
    const particleCount = Math.min(80, Math.floor((width * height) / 18000));
    const colors = [
      'rgba(2, 132, 199, ',   // Sky Blue
      'rgba(56, 189, 248, ',  // Light Cyan
      'rgba(37, 99, 235, ',   // Electric Blue
      'rgba(14, 165, 233, ',  // Azure
      'rgba(96, 165, 250, '   // Bright Sapphire
    ];

    for (let i = 0; i < particleCount; i++) {
      const radius = Math.random() * 2.5 + 1;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: radius,
        baseRadius: radius,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        alpha: Math.random() * 0.6 + 0.2,
        pulseSpeed: Math.random() * 0.02 + 0.005,
      });
    }

    // Track mouse & scroll positions
    let mouseX = width / 2;
    let mouseY = height / 2;
    let scrollY = window.scrollY;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    // Render animation loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Draw glowing ambient sun flare in top right
      const sunX = width * 0.85;
      const sunY = height * 0.2 - (scrollY * 0.15); // Subtle parallax
      const sunGradient = ctx.createRadialGradient(sunX, sunY, 20, sunX, sunY, width * 0.5);
      sunGradient.addColorStop(0, 'rgba(56, 189, 248, 0.15)');
      sunGradient.addColorStop(0.4, 'rgba(2, 132, 199, 0.05)');
      sunGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

      ctx.fillStyle = sunGradient;
      ctx.fillRect(0, 0, width, height);

      // 2. Secondary ambient orb in bottom left
      const orbX = width * 0.15;
      const orbY = height * 0.8 - (scrollY * 0.1);
      const orbGradient = ctx.createRadialGradient(orbX, orbY, 20, orbX, orbY, width * 0.4);
      orbGradient.addColorStop(0, 'rgba(37, 99, 235, 0.08)');
      orbGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

      ctx.fillStyle = orbGradient;
      ctx.fillRect(0, 0, width, height);

      // 3. Update & Draw Particles with Mouse & Scroll Reactivity
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy - (scrollY * 0.0005); // Move upwards as user scrolls down

        // Wrap around screen boundaries
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Mouse proximity glow boost
        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          p.radius = p.baseRadius + (1 - dist / 150) * 2.5;
        } else {
          p.radius = p.baseRadius;
        }

        // Pulse opacity
        p.alpha += Math.sin(Date.now() * p.pulseSpeed) * 0.003;
        const currentAlpha = Math.max(0.15, Math.min(0.75, p.alpha));

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${currentAlpha})`;
        ctx.fill();
      });

      // 4. Draw Connecting Solar Energy Lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(2, 132, 199, ${0.18 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: 'transparent' }}
    />
  );
}
