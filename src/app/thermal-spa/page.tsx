"use client";

import { useEffect, useRef, useState } from "react";

export default function VolcanicThermalSpa() {
  const containerRef = useRef<HTMLDivElement>(null);
  const steamCanvasRef = useRef<HTMLCanvasElement>(null);
  const [activePool, setActivePool] = useState(0);
  const [mineralDepth, setMineralDepth] = useState(42);

  // Live Steam Floating Particle Canvas Loop
  useEffect(() => {
    const canvas = steamCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const particles: Array<{
      x: number;
      y: number;
      r: number;
      vy: number;
      vx: number;
      alpha: number;
    }> = [];

    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h + h * 0.2,
        r: Math.random() * 30 + 10,
        vy: -(Math.random() * 0.4 + 0.1),
        vx: (Math.random() - 0.5) * 0.2,
        alpha: Math.random() * 0.15 + 0.05,
      });
    }

    const render = () => {
      ctx.fillStyle = "#111512";
      ctx.fillRect(0, 0, w, h);

      particles.forEach((p) => {
        p.y += p.vy;
        p.x += p.vx;

        if (p.y < -p.r) {
          p.y = h + p.r;
          p.x = Math.random() * w;
        }

        ctx.fillStyle = `rgba(168, 186, 154, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <main
      ref={containerRef}
      className="relative bg-[#111512] text-[#e8dfd8] font-sans antialiased overflow-x-hidden min-h-screen p-6 md:p-12 selection:bg-[#a8ba9a] selection:text-[#111512]"
    >
      {/* Perimeter Organic Tracking HUD */}
      <div className="fixed inset-6 pointer-events-none z-40 border border-[#e8dfd8]/10" />
      <div className="fixed top-10 left-10 right-10 flex justify-between font-mono text-[9px] tracking-[0.25em] text-[#a8ba9a] z-30 uppercase">
        <div>Reserve Subterranean // Est. 2026</div>
        <div>Depth Telemetry: {mineralDepth}m // Temp: 41.5°C</div>
      </div>

      <div className="max-w-7xl mx-auto pt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
        {/* HERO TITLE SECTION BLOCK */}
        <section className="lg:col-span-8 flex flex-col justify-center min-h-[60vh] space-y-8">
          <span className="block font-mono text-xs uppercase tracking-[0.4em] text-[#a8ba9a]">
            // Volcanic Thermal Hydrology Lab
          </span>
          <h1 className="text-5xl md:text-8xl font-light tracking-tighter leading-[0.85] uppercase text-[#e8dfd8]">
            Subterranean <br />
            <span className="italic font-serif font-normal text-[#a8ba9a]">
              Sanctuaries
            </span>
          </h1>
          <p className="text-xs font-mono uppercase tracking-widest text-[#e8dfd8]/60 max-w-sm leading-relaxed">
            Curating hyper-exclusive volcanic hot springs carved directly into
            deep geothermal basalt layers.
          </p>
        </section>

        {/* ECO LOGIC CANVAS FRAME */}
        <div className="lg:col-span-4 relative h-[60vh] w-full border border-[#e8dfd8]/10 rounded overflow-hidden">
          <canvas
            ref={steamCanvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none z-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111512] via-transparent to-transparent z-10" />
          <div className="absolute bottom-6 left-6 right-6 z-20 font-mono text-[9px] text-[#e8dfd8]/40 uppercase tracking-widest flex justify-between">
            <span>[ Live Geothermal Matrix ]</span>
            <span className="animate-pulse text-[#a8ba9a]">
              // STEAM_STABLE
            </span>
          </div>
        </div>

        {/* INTERACTIVE COMPOSITION SHIFT MATRIX */}
        <section className="lg:col-span-5 border border-[#e8dfd8]/10 bg-[#161c18]/80 backdrop-blur-md p-8 space-y-6">
          <span className="font-mono text-[10px] text-[#a8ba9a] tracking-widest block font-bold">
            // THERMAL RESERVE BRACKETS
          </span>

          {[
            {
              name: "Basalt Chamber Pool",
              comp: "98% Sulfur Infused",
              depth: 42,
            },
            {
              name: "Obsidian Steaming Vault",
              comp: "Pure Aqueous Vapor",
              depth: 12,
            },
            {
              name: "Crystalline Mineral Well",
              comp: "Lithium Silica Salt",
              depth: 85,
            },
          ].map((pool, idx) => (
            <div
              key={idx}
              onClick={() => {
                setActivePool(idx);
                setMineralDepth(pool.depth);
              }}
              className={`p-5 border cursor-pointer transition-all duration-500 rounded-sm ${activePool === idx ? "border-[#a8ba9a] bg-[#1a221d]" : "border-[#e8dfd8]/10 bg-transparent hover:border-[#e8dfd8]/30"}`}
            >
              <div className="flex justify-between items-center">
                <h3 className="text-md uppercase tracking-tight text-white">
                  {pool.name}
                </h3>
                <span className="font-mono text-[10px] text-[#a8ba9a]">
                  [0{idx + 1}]
                </span>
              </div>
              <p className="font-mono text-[9px] text-[#e8dfd8]/40 uppercase mt-2">
                {pool.comp}
              </p>
            </div>
          ))}
        </section>

        {/* DYNAMIC TELEMETRY VISUALIZER PANEL */}
        <section className="lg:col-span-7 border border-[#e8dfd8]/10 bg-[#161c18]/50 backdrop-blur-md p-8 flex flex-col justify-between min-h-[40vh] relative group overflow-hidden">
          <div className="flex justify-between font-mono text-[9px] text-[#a8ba9a]">
            <span>[ CHAMBER_DECONSTRUCTION_VIEW ]</span>
            <span>HYDRATION_VECTOR: {mineralDepth * 1.5}PX</span>
          </div>

          {/* Morphing Geometric Fluid Layout representation */}
          <div className="relative w-full h-36 flex items-center justify-center pointer-events-none">
            <div
              className="border border-[#a8ba9a]/30 absolute transition-all duration-700 ease-out flex items-center justify-center rounded-full"
              style={{
                width: `${100 + activePool * 40}px`,
                height: `${100 + activePool * 40}px`,
                transform: `scale(${1 + mineralDepth * 0.005})`,
                borderColor:
                  activePool === 0
                    ? "#a8ba9a"
                    : activePool === 1
                      ? "#e8dfd8"
                      : "#4e5e46",
              }}
            >
              <div className="w-2 h-2 bg-[#a8ba9a] rounded-full animate-ping" />
            </div>
          </div>

          <div className="font-mono text-[9px] text-[#e8dfd8]/50 flex justify-between items-center border-t border-[#e8dfd8]/10 pt-4">
            <span>ACTIVE_CHAMBER: Reserve_0{activePool + 1}</span>
            <span className="text-[#a8ba9a]">// SYSTEM_OPERATIONAL</span>
          </div>
        </section>
      </div>
    </main>
  );
}
