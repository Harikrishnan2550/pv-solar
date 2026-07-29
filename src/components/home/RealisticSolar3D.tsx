'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Sun, Zap, Activity, Rotate3d } from 'lucide-react';

export default function RealisticSolar3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [telemetry, setTelemetry] = useState({
    watts: 450,
    irradiance: 980,
    efficiency: 99.4,
    temp: 34
  });

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Scene & Camera setup
    const scene = new THREE.Scene();
    
    const width = container.clientWidth || 500;
    const height = container.clientHeight || 450;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 3, 7);
    camera.lookAt(0, 0, 0);

    // 2. Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // 3. Vibrant Yellow/Orange Sun Light Setup
    const ambientLight = new THREE.AmbientLight(0x0f172a, 1.4);
    scene.add(ambientLight);

    // Vibrant Yellow/Orange Sunlight Source
    const sunLight = new THREE.DirectionalLight(0xf97316, 4.2); // Warm Solar Orange Light
    sunLight.position.set(5, 8, 5);
    sunLight.castShadow = true;
    scene.add(sunLight);

    // Rim Fill Light
    const rimLight = new THREE.DirectionalLight(0x0284c7, 2.0);
    rimLight.position.set(-5, 4, -3);
    scene.add(rimLight);

    // 4. Realistic 3D Solar Panel Group Construction
    const panelGroup = new THREE.Group();

    const frameWidth = 4.2;
    const frameHeight = 2.4;
    const frameDepth = 0.15;

    const frameGeo = new THREE.BoxGeometry(frameWidth, frameHeight, frameDepth);
    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.9,
      roughness: 0.2,
    });
    const frameMesh = new THREE.Mesh(frameGeo, frameMat);
    frameMesh.castShadow = true;
    frameMesh.receiveShadow = true;
    panelGroup.add(frameMesh);

    // Solar Glass Layer
    const glassGeo = new THREE.PlaneGeometry(frameWidth - 0.15, frameHeight - 0.15);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x022c43,
      emissive: 0x011627,
      metalness: 0.5,
      roughness: 0.1,
      transmission: 0.4,
      transparent: true,
      opacity: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      reflectivity: 0.9,
    });
    const glassMesh = new THREE.Mesh(glassGeo, glassMat);
    glassMesh.position.z = frameDepth / 2 + 0.01;
    panelGroup.add(glassMesh);

    // 6x10 Cells & Silver Busbars
    const gridGroup = new THREE.Group();
    const rows = 5;
    const cols = 9;
    const cellWidth = (frameWidth - 0.3) / cols;
    const cellHeight = (frameHeight - 0.3) / rows;

    const cellGeo = new THREE.PlaneGeometry(cellWidth - 0.04, cellHeight - 0.04);
    const cellMat = new THREE.MeshStandardMaterial({
      color: 0x051e3e,
      roughness: 0.3,
      metalness: 0.8,
    });

    const busbarGeo = new THREE.PlaneGeometry(cellWidth - 0.04, 0.012);
    const busbarMat = new THREE.MeshBasicMaterial({ color: 0x94a3b8 });

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cell = new THREE.Mesh(cellGeo, cellMat);
        const posX = -((cols * cellWidth) / 2) + c * cellWidth + cellWidth / 2;
        const posY = -((rows * cellHeight) / 2) + r * cellHeight + cellHeight / 2;
        cell.position.set(posX, posY, frameDepth / 2 + 0.015);

        const b1 = new THREE.Mesh(busbarGeo, busbarMat);
        b1.position.set(0, cellHeight * 0.2, 0.001);
        cell.add(b1);

        const b2 = new THREE.Mesh(busbarGeo, busbarMat);
        b2.position.set(0, -cellHeight * 0.2, 0.001);
        cell.add(b2);

        gridGroup.add(cell);
      }
    }
    panelGroup.add(gridGroup);

    // Inverter Unit
    const inverterGeo = new THREE.BoxGeometry(1.2, 0.8, 0.25);
    const inverterMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.7,
      roughness: 0.4
    });
    const inverterMesh = new THREE.Mesh(inverterGeo, inverterMat);
    inverterMesh.position.set(0, 0, -(frameDepth / 2 + 0.13));
    panelGroup.add(inverterMesh);

    // Initial Tilt
    panelGroup.rotation.x = -Math.PI / 5;
    panelGroup.rotation.y = Math.PI / 12;
    scene.add(panelGroup);

    // 5. Glowing 3D Yellow/Orange Sun Orb
    const sunGeo = new THREE.SphereGeometry(0.75, 32, 32);
    const sunMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 }); // Vivid Yellow
    const sunMesh = new THREE.Mesh(sunGeo, sunMat);
    sunMesh.position.set(4, 5, 2);
    scene.add(sunMesh);

    // Orange Sun Halo Corona
    const haloGeo = new THREE.SphereGeometry(1.3, 32, 32);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xf97316, // Solar Orange Glow
      transparent: true,
      opacity: 0.5,
      side: THREE.BackSide
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    sunMesh.add(haloMesh);

    // Yellow/Orange Photon Particle Stream
    const particleCount = 80;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSpeeds: number[] = [];

    const sunPos = sunMesh.position;

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = sunPos.x + (Math.random() - 0.5) * 1.5;
      particlePositions[i * 3 + 1] = sunPos.y + (Math.random() - 0.5) * 1.5;
      particlePositions[i * 3 + 2] = sunPos.z + (Math.random() - 0.5) * 1.5;
      particleSpeeds.push(Math.random() * 0.04 + 0.02);
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    const particleMat = new THREE.PointsMaterial({
      color: 0xf97316,
      size: 0.09,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending
    });

    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // Interactive Drag Controls
    let targetRotationY = Math.PI / 12;
    let targetRotationX = -Math.PI / 5;
    let isDragging = false;
    let previousMouseX = 0;
    let previousMouseY = 0;

    const handleMouseDown = (e: MouseEvent) => {
      isDragging = true;
      previousMouseX = e.clientX;
      previousMouseY = e.clientY;
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) {
        const rect = container.getBoundingClientRect();
        const mouseNormX = (e.clientX - rect.left) / width - 0.5;
        const mouseNormY = (e.clientY - rect.top) / height - 0.5;
        targetRotationY = Math.PI / 12 + mouseNormX * 0.4;
        targetRotationX = -Math.PI / 5 + mouseNormY * 0.3;
      } else {
        const deltaX = e.clientX - previousMouseX;
        const deltaY = e.clientY - previousMouseY;
        targetRotationY += deltaX * 0.01;
        targetRotationX += deltaY * 0.01;
        previousMouseX = e.clientX;
        previousMouseY = e.clientY;
      }
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    container.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    // Render Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      panelGroup.rotation.y += (targetRotationY - panelGroup.rotation.y) * 0.05;
      panelGroup.rotation.x += (targetRotationX - panelGroup.rotation.x) * 0.05;

      sunMesh.position.x = 4 + Math.sin(elapsedTime * 0.5) * 0.8;
      sunMesh.position.y = 5 + Math.cos(elapsedTime * 0.3) * 0.4;
      sunLight.position.copy(sunMesh.position);

      const positions = particleGeo.attributes.position.array as Float32Array;

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        const dx = 0 - positions[i3];
        const dy = 0 - positions[i3 + 1];
        const dz = 0 - positions[i3 + 2];

        positions[i3] += dx * particleSpeeds[i];
        positions[i3 + 1] += dy * particleSpeeds[i];
        positions[i3 + 2] += dz * particleSpeeds[i];

        if (Math.abs(positions[i3]) < 0.3 && Math.abs(positions[i3 + 1]) < 0.3) {
          const originCluster = i % 6;
          const offsets = [
            { x: -0.6, y: 0.1 },
            { x: -0.35, y: -0.3 },
            { x: -0.1, y: -0.5 },
            { x: 0.1, y: -0.5 },
            { x: 0.35, y: -0.3 },
            { x: 0.6, y: 0.1 }
          ];
          const off = offsets[originCluster];

          positions[i3] = sunMesh.position.x + off.x + (Math.random() - 0.5) * 0.2;
          positions[i3 + 1] = sunMesh.position.y + off.y + (Math.random() - 0.5) * 0.2;
          positions[i3 + 2] = sunMesh.position.z + (Math.random() - 0.5) * 0.2;
        }
      }

      particleGeo.attributes.position.needsUpdate = true;

      if (Math.random() < 0.05) {
        setTelemetry({
          watts: Math.round(445 + Math.random() * 10),
          irradiance: Math.round(970 + Math.random() * 25),
          efficiency: Number((99.2 + Math.random() * 0.5).toFixed(1)),
          temp: Math.round(33 + Math.random() * 3)
        });
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      container.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-[450px] lg:h-[500px] flex flex-col justify-between">
      
      {/* 3D WebGL Canvas Mount Container */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Top Borderless Instruction Pill */}
      <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-orange-500/30 text-xs font-bold text-orange-600 flex items-center gap-2 shadow-md pointer-events-none">
        <Rotate3d className="h-3.5 w-3.5 text-orange-500 animate-spin" style={{ animationDuration: '10s' }} />
        <span>3D Solar Model — Drag to Rotate</span>
      </div>

      {/* Real-time Telemetry Pills Overlay */}
      <div className="absolute bottom-2 left-0 right-0 pointer-events-none">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
          <div className="bg-white/90 backdrop-blur-md p-2.5 rounded-2xl border border-slate-200 shadow-md">
            <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-bold">Output</span>
            <span className="text-sm font-extrabold text-sky-600 flex items-center justify-center gap-1">
              <Zap className="h-3.5 w-3.5" /> {telemetry.watts} W
            </span>
          </div>
          <div className="bg-white/90 backdrop-blur-md p-2.5 rounded-2xl border border-slate-200 shadow-md">
            <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-bold">Irradiance</span>
            <span className="text-sm font-extrabold text-orange-600 flex items-center justify-center gap-1">
              <Sun className="h-3.5 w-3.5 text-orange-500" /> {telemetry.irradiance} W/m²
            </span>
          </div>
          <div className="bg-white/90 backdrop-blur-md p-2.5 rounded-2xl border border-slate-200 shadow-md">
            <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-bold">Efficiency</span>
            <span className="text-sm font-extrabold text-emerald-600 flex items-center justify-center gap-1">
              <Activity className="h-3.5 w-3.5" /> {telemetry.efficiency}%
            </span>
          </div>
          <div className="bg-white/90 backdrop-blur-md p-2.5 rounded-2xl border border-slate-200 shadow-md">
            <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-bold">Temp</span>
            <span className="text-sm font-extrabold text-slate-800">
              {telemetry.temp}°C
            </span>
          </div>
        </div>
      </div>

    </div>
  );
}
