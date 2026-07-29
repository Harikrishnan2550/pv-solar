'use client';

import React, { useEffect, useRef } from 'react';

export default function SolarWorkingEngineCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    let time = 0;
    const waveStreamCount = 18;

    interface Electron {
      progress: number;
      speed: number;
      segment: 'panelToInverter' | 'inverterToBattery';
    }

    const electrons: Electron[] = [];
    const electronCount = 28;

    const getSolarBounds = () => {
      const isMobile = width < 1024;
      
      // Right-side positioning so panel, inverter, and battery sit 100% visible
      const panelW = isMobile ? Math.min(315, width * 0.85) : Math.min(370, width * 0.25);
      const panelH = isMobile ? Math.min(140, height * 0.21) : Math.min(165, height * 0.23);
      
      const panelX = isMobile ? (width - panelW) / 2 : width * 0.63;
      const panelY = isMobile ? height * 0.54 : height * 0.46;

      const sunX = isMobile ? width * 0.50 : width * 0.82;
      const sunY = isMobile ? height * 0.34 : height * 0.25;

      return { panelX, panelY, panelW, panelH, sunX, sunY };
    };

    const initElectrons = () => {
      electrons.length = 0;
      for (let i = 0; i < electronCount; i++) {
        electrons.push({
          progress: Math.random(),
          speed: Math.random() * 0.004 + 0.002,
          segment: i % 2 === 0 ? 'panelToInverter' : 'inverterToBattery'
        });
      }
    };

    initElectrons();

    let batteryChargePercent = 75;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const { panelX, panelY, panelW, panelH, sunX, sunY } = getSolarBounds();
      time += 0.012;

      // ==========================================
      // 1. DRAW SUN WITH EXPANDING RADIATING ROUND HEAT RAYS
      // ==========================================
      const sunHalo = ctx.createRadialGradient(sunX, sunY, 15, sunX, sunY, 165);
      sunHalo.addColorStop(0, 'rgba(250, 204, 21, 0.8)');
      sunHalo.addColorStop(0.35, 'rgba(249, 115, 22, 0.45)');
      sunHalo.addColorStop(0.75, 'rgba(234, 88, 12, 0.2)');
      sunHalo.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = sunHalo;
      ctx.beginPath();
      ctx.arc(sunX, sunY, 165, 0, Math.PI * 2);
      ctx.fill();

      // Expanding Luminous Round Heat Rays / Aura Waves radiating outward from Sun
      for (let i = 0; i < 6; i++) {
        const ringRadius = ((time * 16 + i * 36) % 220) + 30;
        const opacity = Math.max(0, (1 - ringRadius / 250) * 0.65);

        ctx.strokeStyle = `rgba(251, 191, 36, ${opacity})`;
        ctx.lineWidth = 3;
        ctx.shadowColor = '#facc15';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(sunX, sunY, ringRadius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      const sunCore = ctx.createRadialGradient(sunX - 10, sunY - 10, 2, sunX, sunY, 50);
      sunCore.addColorStop(0, '#ffffff');
      sunCore.addColorStop(0.25, '#fef08a');
      sunCore.addColorStop(0.65, '#facc15');
      sunCore.addColorStop(1, '#f97316');
      ctx.fillStyle = sunCore;
      ctx.shadowColor = '#facc15';
      ctx.shadowBlur = 20;
      ctx.beginPath();
      ctx.arc(sunX, sunY, 50, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // ==========================================
      // 2. UNDULATING THERMAL HEAT WAVE STREAMS (EMITTING FROM RANDOM SURFACE AREAS OF THE SUN)
      // ==========================================
      const sunEmitterPoints = [
        { x: sunX - 24, y: sunY - 22 }, // Top-Left
        { x: sunX + 18, y: sunY - 26 }, // Top-Right
        { x: sunX - 2,  y: sunY - 18 }, // Upper-Center
        { x: sunX - 30, y: sunY - 4 },  // Far-Left
        { x: sunX + 28, y: sunY + 2 },  // Far-Right
        { x: sunX - 8,  y: sunY + 8 },  // Center-Inner
        { x: sunX - 20, y: sunY + 24 }, // Bottom-Left
        { x: sunX + 22, y: sunY + 22 }  // Bottom-Right
      ];

      const streamsPerEmitter = 2;
      const totalStreams = sunEmitterPoints.length * streamsPerEmitter;

      for (let eIdx = 0; eIdx < sunEmitterPoints.length; eIdx++) {
        const origin = sunEmitterPoints[eIdx];

        for (let sIdx = 0; sIdx < streamsPerEmitter; sIdx++) {
          const globalIdx = eIdx * streamsPerEmitter + sIdx;
          
          // Target point distributed along the top of the solar panel grid
          const targetFraction = globalIdx / (totalStreams - 1);
          const targetX = panelX + targetFraction * panelW;
          const targetY = panelY + Math.sin(globalIdx * 0.8 + time * 0.5) * 12;

          ctx.beginPath();
          const steps = 40;
          for (let s = 0; s <= steps; s++) {
            const t = s / steps;
            const px = origin.x + (targetX - origin.x) * t;
            const py = origin.y + (targetY - origin.y) * t;

            const perpX = -(targetY - origin.y);
            const perpY = targetX - origin.x;
            const len = Math.sqrt(perpX * perpX + perpY * perpY);
            const normX = perpX / len;
            const normY = perpY / len;

            const amplitude = Math.sin(t * Math.PI) * 10;
            const frequency = 10;
            const waveOffset = Math.sin(t * frequency - time * 1.2 + globalIdx * 0.5) * amplitude;

            const finalX = px + normX * waveOffset;
            const finalY = py + normY * waveOffset;

            if (s === 0) ctx.moveTo(finalX, finalY);
            else ctx.lineTo(finalX, finalY);
          }

          const waveGrad = ctx.createLinearGradient(origin.x, origin.y, targetX, targetY);
          waveGrad.addColorStop(0, 'rgba(254, 240, 138, 0.95)');
          waveGrad.addColorStop(0.5, 'rgba(249, 115, 22, 0.65)');
          waveGrad.addColorStop(1, 'rgba(56, 189, 248, 0.95)');

          ctx.strokeStyle = waveGrad;
          ctx.lineWidth = 2.6;
          ctx.shadowColor = '#facc15';
          ctx.shadowBlur = 10;
          ctx.stroke();
          ctx.shadowBlur = 0;

          // Animated energy photon spark traveling along each heat wave stream
          const sparkPhase = (time * 0.35 + globalIdx * 0.18) % 1;
          const sparkX = origin.x + (targetX - origin.x) * sparkPhase;
          const sparkY = origin.y + (targetY - origin.y) * sparkPhase;

          ctx.fillStyle = sparkPhase > 0.8 ? '#38bdf8' : '#ffffff';
          ctx.shadowColor = sparkPhase > 0.8 ? '#38bdf8' : '#fef08a';
          ctx.shadowBlur = 14;
          ctx.beginPath();
          ctx.arc(sparkX, sparkY, 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      // ==========================================
      // 3. DRAW SOLAR PANEL ARRAY GRID
      // ==========================================
      ctx.fillStyle = 'rgba(15, 23, 42, 0.95)';
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.5)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(panelX - 12, panelY - 12, panelW + 24, panelH + 24, 18);
      ctx.fill();
      ctx.stroke();

      const rows = 4;
      const cols = 7;
      const cellW = panelW / cols;
      const cellH = panelH / rows;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cx = panelX + c * cellW;
          const cy = panelY + r * cellH;

          const cellGrad = ctx.createLinearGradient(cx, cy, cx + cellW, cy + cellH);
          cellGrad.addColorStop(0, '#041d3a');
          cellGrad.addColorStop(0.5, '#022954');
          cellGrad.addColorStop(1, '#01162e');

          ctx.fillStyle = cellGrad;
          ctx.strokeStyle = 'rgba(51, 65, 85, 0.85)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.rect(cx + 2.5, cy + 2.5, cellW - 5, cellH - 5);
          ctx.fill();
          ctx.stroke();

          ctx.strokeStyle = 'rgba(148, 163, 184, 0.55)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(cx + 5, cy + cellH * 0.35);
          ctx.lineTo(cx + cellW - 5, cy + cellH * 0.35);
          ctx.moveTo(cx + 5, cy + cellH * 0.65);
          ctx.lineTo(cx + cellW - 5, cy + cellH * 0.65);
          ctx.stroke();
        }
      }

      // ==========================================
      // 4. BATTERY STORAGE UNIT + INVERTER (RESPONSIVE PROPORTIONS)
      // ==========================================
      const isMobile = width < 1024;
      const inverterW = isMobile ? 115 : 135;
      const inverterH = isMobile ? 38 : 46;
      const inverterX = panelX + panelW * (isMobile ? 0.20 : 0.26);
      const inverterY = panelY + panelH + (isMobile ? 70 : 85);

      const batteryW = isMobile ? 148 : 195;
      const batteryH = isMobile ? 74 : 88;
      const batteryX = panelX + panelW * (isMobile ? 0.80 : 0.74);
      const batteryY = panelY + panelH + (isMobile ? 78 : 95);

      // Wire Conduit 1: Panel -> Inverter Top
      const wire1StartX = panelX + panelW * (isMobile ? 0.20 : 0.26);
      const wire1StartY = panelY + panelH + 10;
      const wire1EndX = inverterX;
      const wire1EndY = inverterY - inverterH / 2;

      // Wire Conduit 2: Inverter Right -> Battery Left
      const wire2StartX = inverterX + inverterW / 2;
      const wire2StartY = inverterY;
      const wire2EndX = batteryX - batteryW / 2;
      const wire2EndY = batteryY;

      // Draw Wire Conduits
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.5)';
      ctx.lineWidth = isMobile ? 2.5 : 3.5;
      ctx.setLineDash([5, 5]);

      ctx.beginPath();
      ctx.moveTo(wire1StartX, wire1StartY);
      ctx.lineTo(wire1EndX, wire1EndY);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(wire2StartX, wire2StartY);
      ctx.lineTo(wire2EndX, wire2EndY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Electrons Flowing cleanly along conduits
      electrons.forEach((e) => {
        e.progress += e.speed;
        if (e.progress > 1) e.progress = 0;

        let ex = 0;
        let ey = 0;

        if (e.segment === 'panelToInverter') {
          ex = wire1StartX;
          ey = wire1StartY + e.progress * (wire1EndY - wire1StartY);
        } else {
          ex = wire2StartX + e.progress * (wire2EndX - wire2StartX);
          ey = wire2StartY + e.progress * (wire2EndY - wire2StartY);
        }

        ctx.fillStyle = '#38bdf8';
        ctx.shadowColor = '#38bdf8';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(ex, ey, isMobile ? 3.5 : 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // --- A. Draw Inverter Box ---
      ctx.fillStyle = '#0b0f19';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(inverterX - inverterW / 2, inverterY - inverterH / 2, inverterW, inverterH, isMobile ? 10 : 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#38bdf8';
      ctx.font = isMobile ? 'bold 9.5px system-ui' : 'bold 11px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText('DC ⚡ AC INVERTER', inverterX, inverterY + (isMobile ? 3 : 4));

      // --- B. Draw Solar Battery Storage Box ---
      ctx.fillStyle = '#0b0f19';
      ctx.strokeStyle = '#10b981'; // Emerald storage border
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(batteryX - batteryW / 2, batteryY - batteryH / 2, batteryW, batteryH, isMobile ? 12 : 14);
      ctx.fill();
      ctx.stroke();

      // Battery Anode Right Terminal Nub
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.roundRect(batteryX + batteryW / 2, batteryY - (isMobile ? 8 : 11), isMobile ? 6 : 8, isMobile ? 16 : 22, 2);
      ctx.fill();

      // Battery Charge Updates
      batteryChargePercent += 0.015;
      if (batteryChargePercent > 99) batteryChargePercent = 70;

      // Battery Title
      ctx.fillStyle = '#34d399';
      ctx.font = isMobile ? 'extrabold 9px system-ui' : 'extrabold 11px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText('SOLAR BATTERY STORAGE ⚡', batteryX, batteryY - (isMobile ? 17 : 22));

      // Battery Charge Text
      ctx.fillStyle = '#ffffff';
      ctx.font = isMobile ? '900 11.5px system-ui' : '900 14px system-ui';
      ctx.fillText(`${Math.round(batteryChargePercent)}% CHARGED`, batteryX, batteryY - (isMobile ? 1 : 3));

      // Battery Fill Bar Container
      const barTotalW = batteryW - (isMobile ? 24 : 32);
      const barH = isMobile ? 10 : 14;
      const barY = batteryY + (isMobile ? 14 : 18);
      const fillW = (barTotalW * Math.min(100, batteryChargePercent)) / 100;

      ctx.strokeStyle = 'rgba(52, 211, 153, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(batteryX - barTotalW / 2, barY - barH / 2, barTotalW, barH);

      // Energy Fill Gradient
      const batteryGrad = ctx.createLinearGradient(
        batteryX - barTotalW / 2,
        barY,
        batteryX - barTotalW / 2 + fillW,
        barY
      );
      batteryGrad.addColorStop(0, '#059669');
      batteryGrad.addColorStop(0.5, '#10b981');
      batteryGrad.addColorStop(1, '#34d399');

      ctx.fillStyle = batteryGrad;
      ctx.fillRect(batteryX - barTotalW / 2 + 1, barY - barH / 2 + 1, fillW - 2, barH - 2);

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}
