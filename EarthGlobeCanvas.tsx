import React, { useEffect, useRef } from 'react';

interface EarthGlobeCanvasProps {
  className?: string;
  interactive?: boolean;
}

export const EarthGlobeCanvas: React.FC<EarthGlobeCanvasProps> = ({ 
  className = '',
  interactive = true 
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    // Globe parameters
    const globeRadius = Math.min(width, height) * 0.38;
    let rotationAngle = 0;
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationSpeed = 0.003;
    let rotationSpeed = 0.003;

    // Generate 3D point cloud on sphere surface representing landmass & sentinel nodes
    const POINT_COUNT = 650;
    const points: Array<{ x: number; y: number; z: number; origX: number; origY: number; origZ: number; isHotspot: boolean; color: string }> = [];

    for (let i = 0; i < POINT_COUNT; i++) {
      // Fibonacci sphere distribution
      const phi = Math.acos(1 - 2 * (i + 0.5) / POINT_COUNT);
      const theta = Math.PI * (1 + Math.sqrt(5)) * (i + 0.5);

      const x = Math.sin(phi) * Math.cos(theta);
      const y = Math.cos(phi);
      const z = Math.sin(phi) * Math.sin(theta);

      const isHotspot = Math.random() < 0.09;
      const color = isHotspot 
        ? (Math.random() > 0.4 ? '#10b981' : '#06b6d4')
        : (Math.random() > 0.6 ? '#059669' : '#1e293b');

      points.push({
        x: x * globeRadius,
        y: y * globeRadius,
        z: z * globeRadius,
        origX: x * globeRadius,
        origY: y * globeRadius,
        origZ: z * globeRadius,
        isHotspot,
        color,
      });
    }

    // Satellites orbiting globe
    const satellites = [
      { radius: globeRadius * 1.35, angle: 0, speed: 0.009, tilt: 0.4, color: '#00ff87', label: 'SENTINEL-5P' },
      { radius: globeRadius * 1.55, angle: 2.1, speed: -0.007, tilt: -0.3, color: '#38bdf8', label: 'COPERNICUS-3A' },
      { radius: globeRadius * 1.25, angle: 4.2, speed: 0.012, tilt: 0.7, color: '#34d399', label: 'ECOGUARD-SAT-1' },
    ];

    const onMouseMove = (e: MouseEvent) => {
      if (!interactive) return;
      const rect = canvas.getBoundingClientRect();
      mouseX = (e.clientX - rect.left) / width - 0.5;
      mouseY = (e.clientY - rect.top) / height - 0.5;
      targetRotationSpeed = 0.003 + mouseX * 0.01;
    };

    window.addEventListener('mousemove', onMouseMove);

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;

      rotationSpeed += (targetRotationSpeed - rotationSpeed) * 0.05;
      rotationAngle += rotationSpeed;

      // 1. Atmosphere Radial Glow Behind Globe
      const glowGrad = ctx.createRadialGradient(cx, cy, globeRadius * 0.4, cx, cy, globeRadius * 1.4);
      glowGrad.addColorStop(0, 'rgba(16, 185, 129, 0.12)');
      glowGrad.addColorStop(0.5, 'rgba(6, 182, 212, 0.06)');
      glowGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, globeRadius * 1.5, 0, Math.PI * 2);
      ctx.fill();

      // 2. Globe Dark Core Sphere
      const globeSphereGrad = ctx.createRadialGradient(
        cx - globeRadius * 0.3,
        cy - globeRadius * 0.3,
        globeRadius * 0.1,
        cx,
        cy,
        globeRadius
      );
      globeSphereGrad.addColorStop(0, '#0c1524');
      globeSphereGrad.addColorStop(0.7, '#070b13');
      globeSphereGrad.addColorStop(1, '#04070c');
      ctx.fillStyle = globeSphereGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, globeRadius, 0, Math.PI * 2);
      ctx.fill();

      // Globe Rim Glow Border
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // 3. Render Latitude & Longitude Wireframe Rings
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.07)';
      ctx.lineWidth = 1;
      [-0.6, -0.3, 0, 0.3, 0.6].forEach((latOffset) => {
        const ringRadius = Math.sqrt(1 - latOffset * latOffset) * globeRadius;
        const ringY = cy + latOffset * globeRadius;
        ctx.beginPath();
        ctx.ellipse(cx, ringY, ringRadius, ringRadius * 0.3, 0, 0, Math.PI * 2);
        ctx.stroke();
      });

      // 4. Transform and project 3D points
      const cosA = Math.cos(rotationAngle);
      const sinA = Math.sin(rotationAngle);
      const tiltX = 0.22 + mouseY * 0.2;
      const cosT = Math.cos(tiltX);
      const sinT = Math.sin(tiltX);

      // Sort points by depth (Z-buffer)
      const projectedPoints = points.map((p) => {
        // Rotate around Y axis
        let x1 = p.origX * cosA - p.origZ * sinA;
        let z1 = p.origX * sinA + p.origZ * cosA;
        let y1 = p.origY;

        // Tilt around X axis
        let y2 = y1 * cosT - z1 * sinT;
        let z2 = y1 * sinT + z1 * cosT;
        let x2 = x1;

        return {
          x: cx + x2,
          y: cy + y2,
          z: z2,
          isHotspot: p.isHotspot,
          color: p.color,
        };
      });

      projectedPoints.sort((a, b) => a.z - b.z);

      // Draw surface points
      projectedPoints.forEach((p) => {
        if (p.z < -globeRadius * 0.1) {
          // Backside point - dim & small
          ctx.fillStyle = 'rgba(30, 41, 59, 0.35)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Frontside point
          const alpha = Math.min(1, Math.max(0.2, (p.z + globeRadius) / (2 * globeRadius)));
          const size = p.isHotspot ? 2.8 : 1.5;

          if (p.isHotspot) {
            // Glowing hotspot node with ping ripple
            ctx.fillStyle = p.color;
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 10;
            ctx.beginPath();
            ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0; // reset

            // Outer ping ring
            const pulse = (Math.sin(Date.now() * 0.005 + p.x) + 1) * 3;
            ctx.strokeStyle = p.color;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.arc(p.x, p.y, size + pulse, 0, Math.PI * 2);
            ctx.stroke();
          } else {
            ctx.fillStyle = `rgba(16, 185, 129, ${alpha * 0.7})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });

      // 5. Draw Orbiting Satellites
      satellites.forEach((sat) => {
        sat.angle += sat.speed;
        const satX = cx + Math.cos(sat.angle) * sat.radius;
        const satY = cy + Math.sin(sat.angle) * (sat.radius * 0.45) + Math.sin(sat.angle) * (sat.radius * sat.tilt);
        const satZ = Math.sin(sat.angle) * sat.radius;

        // Draw orbit ring trace
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(cx, cy, sat.radius, sat.radius * 0.4, sat.tilt, 0, Math.PI * 2);
        ctx.stroke();

        // Satellite icon & glow
        ctx.fillStyle = sat.color;
        ctx.shadowColor = sat.color;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(satX, satY, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        // Telemetry tag
        if (satZ > 0) {
          ctx.font = '9px "JetBrains Mono", monospace';
          ctx.fillStyle = 'rgba(203, 213, 225, 0.75)';
          ctx.fillText(sat.label, satX + 6, satY - 4);
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [interactive]);

  return (
    <div className={`relative w-full h-full flex items-center justify-center ${className}`}>
      <canvas ref={canvasRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
    </div>
  );
};
