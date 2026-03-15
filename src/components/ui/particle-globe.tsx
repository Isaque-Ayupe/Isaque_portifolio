"use client";
import React, { useEffect, useRef } from "react";

export const ParticleGlobe = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: any[] = [];
    const numParticles = 1200;
    const baseRadius = Math.min(width, height) * 0.45;

    for (let i = 0; i < numParticles; i++) {
      // Distribuição uniforme sobre a superfície da esfera
      const phi = Math.acos(-1 + (2 * i) / numParticles);
      const theta = Math.sqrt(numParticles * Math.PI) * phi;
      
      // Variação de raio para criar volume (um anel grosso)
      const r = baseRadius * (0.8 + Math.random() * 0.4);
      
      particles.push({
        x: r * Math.cos(theta) * Math.sin(phi),
        y: r * Math.sin(theta) * Math.sin(phi),
        z: r * Math.cos(phi),
        originalX: r * Math.cos(theta) * Math.sin(phi),
        originalY: r * Math.sin(theta) * Math.sin(phi),
        originalZ: r * Math.cos(phi),
        size: Math.random() * 1.5 + 0.5, // espessura da partícula
      });
    }

    let rotX = 0;
    let rotY = 0;
    let targetRotX = 0;
    let targetRotY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / width - 0.5) * 2;
      const y = (e.clientY / height - 0.5) * 2;
      targetRotY = x * 0.4;
      targetRotX = -y * 0.4;
    };

    window.addEventListener("mousemove", handleMouseMove);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    let time = 0;
    let animationFrame: number;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Interpolação super suave para a interação com o mouse (fluidez)
      rotX += (targetRotX - rotX) * 0.05;
      rotY += (targetRotY - rotY) * 0.05;

      time += 0.003;
      const baseRotY = time;
      
      const cx = width / 2;
      const cy = height / 2;
      const fov = 800;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // 1) Rotação automática baseada no tempo
        let x1 = p.originalX * Math.cos(baseRotY) - p.originalZ * Math.sin(baseRotY);
        let z1 = p.originalX * Math.sin(baseRotY) + p.originalZ * Math.cos(baseRotY);
        let y1 = p.originalY;

        // 2) Rotação com base no mouse (X e Y)
        let y2 = y1 * Math.cos(rotX) - z1 * Math.sin(rotX);
        let z2 = y1 * Math.sin(rotX) + z1 * Math.cos(rotX);

        let x3 = x1 * Math.cos(rotY) + z2 * Math.sin(rotY);
        let z3 = -x1 * Math.sin(rotY) + z2 * Math.cos(rotY);

        // 3) Inclinação global para um aspecto de galáxia
        const tilt = 0.3;
        let y4 = y2 * Math.cos(tilt) - z3 * Math.sin(tilt);
        let z4 = y2 * Math.sin(tilt) + z3 * Math.cos(tilt);

        // Projeção em tela
        const scale = fov / (fov + z4);
        const px = cx + x3 * scale;
        const py = cy + y4 * scale;

        // Calcula posição "passada" para traçar uma linha (Dashes/Rastros)
        const trailTime = time - 0.04;
        let tx1 = p.originalX * Math.cos(trailTime) - p.originalZ * Math.sin(trailTime);
        let tz1 = p.originalX * Math.sin(trailTime) + p.originalZ * Math.cos(trailTime);
        let ty1 = p.originalY;

        let ty2 = ty1 * Math.cos(rotX) - tz1 * Math.sin(rotX);
        let tz2 = ty1 * Math.sin(rotX) + tz1 * Math.cos(rotX);

        let tx3 = tx1 * Math.cos(rotY) + tz2 * Math.sin(rotY);
        let tz3 = -tx1 * Math.sin(rotY) + tz2 * Math.cos(rotY);

        let ty4 = ty2 * Math.cos(tilt) - tz3 * Math.sin(tilt);
        let tz4 = ty2 * Math.sin(tilt) + tz3 * Math.cos(tilt);

        const tScale = fov / (fov + tz4);
        const tpx = cx + tx3 * tScale;
        const tpy = cy + ty4 * tScale;

        // Efeito de Profundidade: desaparece no fundo e brilha na frente
        const zRatio = (z4 + baseRadius) / (baseRadius * 2); 
        // alpha: mais próximo do 0 é mais opaco
        let alpha = 1 - Math.max(0, Math.min(1, zRatio));
        alpha = Math.pow(alpha, 1.5); // Curva para transição suave
        alpha = Math.max(0, alpha * 0.8);

        // Renderiza
        if (alpha > 0.01) {
          ctx.beginPath();
          ctx.moveTo(tpx, tpy);
          ctx.lineTo(px, py);
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
          ctx.lineWidth = p.size * scale;
          ctx.lineCap = "round";
          ctx.stroke();
        }
      }

      animationFrame = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-0 pointer-events-none w-full h-full"
    />
  );
};
