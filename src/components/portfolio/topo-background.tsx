"use client";

import { useEffect, useRef } from "react";

export function TopoCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    let mouse = { x: width / 2, y: height / 2, targetX: width / 2, targetY: height / 2 };
    let time = 0;
    let animationFrameId: number;

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);

    const linesCount = 12;
    const pointsPerLine = 150;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      ctx.strokeStyle = "rgba(128, 128, 128, 0.15)";
      ctx.lineWidth = 1;

      for (let i = 0; i < linesCount; i++) {
        ctx.beginPath();
        const yOffsetBase = (height / linesCount) * i * 1.5 - height * 0.25;

        for (let j = 0; j <= pointsPerLine; j++) {
          let x = (width / pointsPerLine) * j;
          const noiseX = x * 0.0015;
          const noiseY = i * 0.3;
          const wave1 = Math.sin(noiseX + time * 0.4 + noiseY) * 150;
          const wave2 = Math.cos(noiseX * 2 - time * 0.2) * 80;
          const wave3 = Math.sin(noiseX * 0.5 + time * 0.1 + noiseY * 2) * 200;
          let y = yOffsetBase + wave1 + wave2 + wave3;

          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 350;

          if (dist < maxDist) {
            const force = Math.pow((maxDist - dist) / maxDist, 2);
            y += (dy / dist) * force * 80;
            x += (dx / dist) * force * 30;
          }

          j === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      time += 0.005;
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none mix-blend-difference" />;
}
