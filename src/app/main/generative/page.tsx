"use client";

import { useEffect, useRef, useState } from "react";

export default function GenerativeStudio() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const [activeLayer, setActiveLayer] = useState(0);

  // Math-Driven Procedural Particle Field Matrix
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const particles: Array<{
      x: number;
      y: number;
      baseX: number;
      baseY: number;
      speed: number;
      angle: number;
    }> = [];
    const density = 50;

    for (let i = 0; i < density; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      particles.push({
        x,
        y,
        baseX: x,
        baseY: y,
        speed: 1 + Math.random() * 1.5,
        angle: Math.random() * Math.PI * 2,
      });
    }

    const resize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", resize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = "rgba(0, 255, 136, 0.1)";
      ctx.lineWidth = 1;

      // Smooth cursor interpolation in a ref so animation does not trigger React re-renders.
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.1;
      mouse.y += (mouse.targetY - mouse.y) * 0.1;

      particles.forEach((p, idx) => {
        p.angle += 0.008;
        const currentX = p.baseX + Math.cos(p.angle) * 20;
        const currentY = p.baseY + Math.sin(p.angle) * 20;

        const dx = mouse.x - currentX;
        const dy = mouse.y - currentY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist > 0.0001 && dist < 120) {
          const force = (120 - dist) / 120;
          p.x -= (dx / dist) * force * 6;
          p.y -= (dy / dist) * force * 6;
        } else {
          p.x += (currentX - p.x) * 0.05;
          p.y += (currentY - p.y) * 0.05;
        }

        ctx.fillStyle = idx === 0 ? "#00ff88" : "rgba(255, 255, 255, 0.2)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, idx === 0 ? 3 : 1, 0, Math.PI * 2);
        ctx.fill();

        particles.forEach((p2) => {
          const dx2 = p.x - p2.x;
          const dy2 = p.y - p2.y;
          const d2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
          if (d2 < 70) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        });
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nextX = e.clientX - rect.left;
    const nextY = e.clientY - rect.top;
    mouseRef.current.targetX = nextX;
    mouseRef.current.targetY = nextY;
  };

  return (
    <main
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative bg-[#030303] text-[#f4f4f5] overflow-x-hidden font-mono selection:bg-[#00ff88] selection:text-black"
    >
      {/* Interactive Physics Canvas Mask Layer */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-60"
      />

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden border-b border-[#18181b]">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="https://muffinman.io/blog/neon-generative-art-piece-made-using-2d-vector-field/example.png"
            alt="Neon Generative Visual Array"
            className="w-full h-full object-cover mix-blend-screen scale-105"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#030303] z-10" />

        <div className="relative z-20 text-center px-6 max-w-5xl">
          <span className="text-xs uppercase tracking-[0.4em] text-[#00ff88] block mb-6">
            // METAMATHEMATIC_MEDIA_LABS //
          </span>
          <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85] text-white mb-8">
            Algorithmic <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff88] via-white to-[#27272a]">
              Phenomena
            </span>
          </h1>
          <p className="text-xs max-w-sm mx-auto text-[#a1a1aa] leading-relaxed tracking-wide font-light">
            Synthesizing mathematical formulas into raw structural graphics
            pipelines. We engineer dynamic parametric installations worldwide.
          </p>
        </div>
      </section>

      {/* Tabular Interaction Showcase Section */}
      <section className="py-36 max-w-7xl mx-auto px-6 relative z-20">
        <div className="flex justify-between items-baseline border-b border-[#18181b] pb-6 mb-16">
          <h3 className="text-3xl uppercase font-bold text-white tracking-tight">
            Active Computational Fields
          </h3>
          <span className="text-xs text-[#00ff88]">// RENDER_NODE_ALPHA</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-3">
            {[
              { title: "Vector Field Lattice", framework: "Compute Shader v4" },
              { title: "Attractor Point Array", framework: "Chaos Equations" },
              {
                title: "Fluid Viscosity Grid",
                framework: "Navier-Stokes Array",
              },
            ].map((node, idx) => (
              <div
                key={idx}
                onClick={() => setActiveLayer(idx)}
                className={`p-6 border cursor-pointer transition-all duration-300 ${activeLayer === idx ? "border-[#00ff88] bg-[#09090b]" : "border-[#18181b] hover:border-[#27272a]"}`}
              >
                <div className="flex justify-between items-center mb-1">
                  <h4 className="text-xs font-bold text-white uppercase">
                    {node.title}
                  </h4>
                  <span className="text-[10px] text-[#71717a]">0{idx + 1}</span>
                </div>
                <div className="text-[10px] text-[#00ff88]">
                  {node.framework}
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Dynamic Core Viewport */}
          <div className="lg:col-span-8 h-[50vh] bg-[#09090b] border border-[#18181b] rounded relative overflow-hidden group">
            <img
              src="https://muffinman.io/blog/neon-generative-art-piece-made-using-2d-vector-field/example.png"
              alt="Generative Pipeline Viewport"
              className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute bottom-4 left-4 text-[10px] text-[#71717a] bg-[#030303] border border-[#18181b] px-3 py-1 rounded">
              MATRIX_VIEWPORT // NODE_0{activeLayer + 1}
            </div>
          </div>
        </div>
      </section>

      {/* Integration Packages */}
      <section className="py-32 bg-[#09090b] border-t border-b border-[#18181b]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              pkg: "Parametric Architecture Core",
              fee: "$12,000",
              access: "Procedural Ledger",
            },
            {
              pkg: "Physical Projection Matrix",
              fee: "$45,000",
              access: "Hardware Coupled",
            },
            {
              pkg: "Bespoke Telemetry Corridor",
              fee: "Custom",
              access: "Real-time Live",
            },
          ].map((tier, idx) => (
            <div
              key={idx}
              className="bg-[#030303] border border-[#18181b] p-8 flex flex-col justify-between group hover:border-[#00ff88]/40 transition-colors"
            >
              <div>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs text-white font-bold uppercase">
                    {tier.pkg}
                  </span>
                  <span className="text-[9px] text-[#00ff88] bg-[#09090b] px-2 py-0.5 rounded border border-[#18181b]">
                    {tier.access}
                  </span>
                </div>
              </div>
              <div>
                <div className="text-xl font-bold border-t border-[#18181b] pt-4 mb-6 text-white">
                  {tier.fee}
                </div>
                <button className="w-full py-3 bg-[#09090b] hover:bg-[#00ff88] border border-[#18181b] hover:border-[#00ff88] text-[10px] font-bold uppercase tracking-widest text-[#00ff88] hover:text-black transition-all">
                  Initialize Pipeline Allocation
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
