"use client";

import { useEffect, useRef, useState } from "react";

export default function GenerativeStudio() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const [mouseUI, setMouseUI] = useState({ x: 0, y: 0 });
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
    const density = 60;

    for (let i = 0; i < density; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      particles.push({
        x,
        y,
        baseX: x,
        baseY: y,
        speed: 1 + Math.random() * 2,
        angle: Math.random() * Math.PI * 2,
      });
    }

    const resize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", resize);

    // Render loop processing custom vector updates
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = "rgba(0, 255, 136, 0.15)";
      ctx.lineWidth = 1;

      // Smooth cursor interpolation is handled in a ref to avoid re-rendering every frame.
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.1;
      mouse.y += (mouse.targetY - mouse.y) * 0.1;

      particles.forEach((p, idx) => {
        p.angle += 0.01;
        // Shift baseline coordinates matching orbital math variables
        const currentX = p.baseX + Math.cos(p.angle) * 30;
        const currentY = p.baseY + Math.sin(p.angle) * 30;

        // Interaction physics tracking mouse vectors
        const dx = mouse.x - currentX;
        const dy = mouse.y - currentY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist > 0.0001 && dist < 150) {
          const force = (150 - dist) / 150;
          p.x -= (dx / dist) * force * 8;
          p.y -= (dy / dist) * force * 8;
        } else {
          p.x += (currentX - p.x) * 0.05;
          p.y += (currentY - p.y) * 0.05;
        }

        ctx.fillStyle = idx === 0 ? "#00ff88" : "rgba(255, 255, 255, 0.4)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, idx === 0 ? 4 : 1.5, 0, Math.PI * 2);
        ctx.fill();

        // Connect immediate particle pairs within specified distance thresholds
        particles.forEach((p2) => {
          const dx2 = p.x - p2.x;
          const dy2 = p.y - p2.y;
          const d2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
          if (d2 < 80) {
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
    setMouseUI({ x: nextX, y: nextY });
  };

  return (
    <main
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative bg-[#030303] text-[#f4f4f5] overflow-x-hidden font-sans selection:bg-[#00ff88] selection:text-black"
    >
      {/* Interactive WebGL/Canvas Layer Simulation */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-80"
      />

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden border-b border-[#18181b]">
        <div className="absolute top-10 left-10 font-mono text-xs text-[#71717a] tracking-widest">
          GEN_STUDIO // SYSTEM_NODE_04
        </div>
        <div className="absolute bottom-10 right-10 font-mono text-xs text-[#00ff88] tracking-widest animate-pulse">
          // INTERACTIVE_MATRIX_ACTIVE
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <span className="text-xs uppercase tracking-[0.4em] text-[#00ff88] font-mono block mb-6">
            Procedural Spatial Media Labs
          </span>
          <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter leading-[0.85] text-white mb-8">
            Algorithmic <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff88] via-[#e4e4e7] to-[#27272a]">
              Phenomena
            </span>
          </h1>
          <p className="text-sm max-w-md mx-auto text-[#a1a1aa] font-light leading-relaxed tracking-wide">
            Synthesizing mathematical functions into raw physical art vectors.
            We build high-performance dynamic generative installations
            worldwide.
          </p>
        </div>
      </section>

      {/* Manifesto Section */}
      <section className="py-32 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10 border-b border-[#18181b]">
        <div className="lg:col-span-4 space-y-4">
          <span className="font-mono text-xs text-[#00ff88] block tracking-widest">
            // DECODE_THE_MATRIX
          </span>
          <h2 className="text-4xl font-bold uppercase tracking-tight text-white leading-none">
            The Code Manifesto
          </h2>
        </div>
        <div className="lg:col-span-8 text-sm md:text-base text-[#a1a1aa] font-light leading-relaxed grid grid-cols-1 md:grid-cols-2 gap-8">
          <p>
            We reject static artwork files. Our systems process live visual
            layouts derived entirely from data streams, local wind metrics,
            ambient noise signals, and active human interactions.
          </p>
          <p>
            By leveraging optimized rendering hardware pipelines, we compute
            millions of code-driven transformations every second, establishing
            an infinite canvas layer that never maps to the same pixel sequence
            twice.
          </p>
        </div>
      </section>

      {/* Interactive Project Space Matrix */}
      <section className="py-32 max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-left mb-16">
          <span className="font-mono text-xs text-[#00ff88] tracking-widest block mb-2">
            // DYNAMIC_EXHIBITIONS
          </span>
          <h3 className="text-4xl font-bold uppercase text-white tracking-tight">
            Active Fields
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Controls UI Grid */}
          <div className="lg:col-span-4 space-y-3">
            {[
              {
                num: "01",
                name: "Vector Field Lattice",
                engine: "Compute Shader v4",
              },
              {
                num: "02",
                name: "Attractor Point Array",
                engine: "Chaos Equations",
              },
              {
                num: "03",
                name: "Fluid Viscosity Map",
                engine: "Navier-Stokes Grid",
              },
            ].map((layer, idx) => (
              <div
                key={idx}
                onClick={() => setActiveLayer(idx)}
                className={`p-6 border font-mono cursor-pointer transition-all duration-300 ${activeLayer === idx ? "border-[#00ff88] bg-[#09090b]" : "border-[#18181b] hover:border-[#27272a]"}`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold text-white">
                    {layer.name}
                  </span>
                  <span className="text-[10px] text-[#71717a]">
                    {layer.num}
                  </span>
                </div>
                <div className="text-[10px] text-[#00ff88]">{layer.engine}</div>
              </div>
            ))}
          </div>

          {/* Core Interactive Showcase Render Panel */}
          <div className="lg:col-span-8 h-[55vh] bg-[#09090b] border border-[#18181b] rounded p-6 flex flex-col justify-between overflow-hidden relative group">
            <div className="flex justify-between font-mono text-[10px] text-[#71717a] z-10">
              <span>[ MATRIX_VIEWPORT_RENDER ]</span>
              <span>CURSOR_FORCE_X: {mouseUI.x.toFixed(0)}PX</span>
            </div>

            {/* Simulated Generative 3D Structural Core Mesh Elements */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40 mix-blend-screen">
              <div
                className="w-64 h-64 border border-dashed rounded-full transition-transform duration-500 animate-[spin_30s_linear_infinite]"
                style={{
                  borderColor:
                    activeLayer === 0
                      ? "#00ff88"
                      : activeLayer === 1
                        ? "#38bdf8"
                        : "#a855f7",
                  transform: `scale(${1 + mouseUI.y * 0.001}) rotate(${mouseUI.x * 0.1}deg)`,
                }}
              />
              <div
                className="w-48 h-48 border absolute transition-transform duration-300"
                style={{
                  borderColor: activeLayer === 0 ? "#ffffff" : "#ff3b30",
                  transform: `rotate(-${mouseUI.x * 0.2}deg) scale(${0.8 + mouseUI.x * 0.001})`,
                }}
              />
            </div>

            <div className="font-mono text-[10px] text-[#a1a1aa] flex justify-between items-center border-t border-[#18181b] pt-4 z-10">
              <span>RENDER_ENGINE: ACTIVE</span>
              <span className="text-[#00ff88]">
                VECTOR_LATTICE_0{activeLayer + 1}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Options Matrix */}
      <section className="py-32 border-t border-b border-[#18181b] bg-[#09090b] relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="font-mono text-xs text-[#00ff88] tracking-widest block mb-2">
              // COMMISSIONS
            </span>
            <h2 className="text-4xl font-bold uppercase tracking-tight text-white">
              System Integrations
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                package: "Digital Token Architecture",
                cost: "$12,000",
                cap: "Procedural",
                desc: "Custom parametric algorithms yielding generative file outputs configured for permanent ledger deployment.",
              },
              {
                package: "Immersive Physical System",
                cost: "$45,000+",
                cap: "Hardware Coupled",
                desc: "Permanent site builds leveraging depth sensor frames, spatial projector calibration arrays, and integrated spatial audio engines.",
              },
              {
                package: "Bespoke Event Core Pipeline",
                cost: "Custom Scope",
                cap: "Real-time Live",
                desc: "High-performance processing pipelines engineered for fashion runways and live event telemetry mapping arrays.",
              },
            ].map((tier, idx) => (
              <div
                key={idx}
                className="bg-[#030303] border border-[#18181b] p-8 flex flex-col justify-between group hover:border-[#00ff88]/40 transition-colors duration-500"
              >
                <div>
                  <div className="flex justify-between items-center mb-6 font-mono">
                    <span className="text-xs text-white font-bold uppercase">
                      {tier.package}
                    </span>
                    <span className="text-[10px] text-[#00ff88] bg-[#141416] px-2 py-0.5 rounded border border-[#18181b]">
                      {tier.cap}
                    </span>
                  </div>
                  <p className="text-xs text-[#a1a1aa] leading-relaxed mb-8 font-light">
                    {tier.desc}
                  </p>
                </div>
                <div>
                  <div className="text-2xl font-mono border-t border-[#18181b] pt-4 mb-6 text-white">
                    {tier.cost}
                  </div>
                  <button className="w-full py-3 bg-[#09090b] hover:bg-[#00ff88] border border-[#18181b] hover:border-[#00ff88] hover:text-black font-mono text-xs uppercase font-bold tracking-widest transition-all duration-300">
                    Initialize System Brief
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Route Footer */}
      <section className="py-40 max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-6 text-white">
          Transmit Payload
        </h2>
        <p className="font-mono text-xs text-[#a1a1aa] max-w-sm mx-auto leading-relaxed mb-12">
          Establish an active telemetry channel to deploy premium computational
          layers into your project space.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center w-full max-w-lg mx-auto font-mono">
          <input
            type="email"
            placeholder="USER_IDENTITY@DOMAIN.COM"
            className="bg-[#09090b] border border-[#18181b] text-xs px-6 py-4 w-full text-white tracking-widest focus:outline-none focus:border-[#00ff88] transition-colors rounded"
          />
          <button className="bg-[#00ff88] text-black px-8 py-4 text-xs uppercase tracking-widest font-bold hover:bg-white transition-colors whitespace-nowrap rounded">
            Connect Node
          </button>
        </div>
      </section>
    </main>
  );
}
