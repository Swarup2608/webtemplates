"use client";

import { useEffect, useRef, useState } from "react";

export default function AbyssalVoyager() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sonarCanvasRef = useRef<HTMLCanvasElement>(null);
  const [activeTrench, setActiveTrench] = useState(0);
  const [targetDepth, setTargetDepth] = useState(4000);
  const [sonarStats, setSonarStats] = useState({ azimuth: 0, frequency: 12.5 });

  // Mathematical Sonar Sweep Canvas Loop
  useEffect(() => {
    const canvas = sonarCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let w = (canvas.width = canvas.offsetWidth);
    let h = (canvas.height = canvas.offsetHeight);
    let sweepAngle = 0;
    const pings: Array<{
      x: number;
      y: number;
      radius: number;
      maxRadius: number;
      alpha: number;
    }> = [];

    const render = () => {
      ctx.fillStyle = "rgba(2, 4, 8, 0.08)";
      ctx.fillRect(0, 0, w, h);

      const centerX = w / 2;
      const centerY = h / 2;
      const maxDist = Math.min(w, h) * 0.45;

      // Draw Radar Concentric Circular Grids
      ctx.strokeStyle = "rgba(0, 255, 204, 0.05)";
      ctx.lineWidth = 1;
      for (let r = maxDist * 0.25; r <= maxDist; r += maxDist * 0.25) {
        ctx.beginPath();
        ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw Sweep Beam Line
      sweepAngle += 0.015;
      const sweepX = centerX + Math.cos(sweepAngle) * maxDist;
      const sweepY = centerY + Math.sin(sweepAngle) * maxDist;

      ctx.strokeStyle = "rgba(0, 255, 204, 0.3)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(sweepX, sweepY);
      ctx.stroke();

      // Render Dynamic Sonar Waves
      pings.forEach((p, idx) => {
        p.radius += 2;
        p.alpha -= 0.008;

        ctx.strokeStyle = `rgba(0, 255, 204, ${p.alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.stroke();

        if (p.alpha <= 0) pings.splice(idx, 1);
      });

      setSonarStats({
        azimuth: parseFloat(
          ((sweepAngle % (Math.PI * 2)) * (180 / Math.PI)).toFixed(1),
        ),
        frequency: parseFloat((12.5 + Math.sin(sweepAngle) * 3.2).toFixed(2)),
      });

      animId = requestAnimationFrame(render);
    };

    render();

    // Trigger radar ping on canvas tracking movement
    const handlePointerPing = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pings.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 0,
        maxRadius: Math.random() * 80 + 40,
        alpha: 0.6,
      });
    };
    canvas.addEventListener("mousemove", handlePointerPing);

    const handleResize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      if (canvas) canvas.removeEventListener("mousemove", handlePointerPing);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <main
      ref={containerRef}
      className="relative bg-[#020408] text-[#dce4ec] font-mono overflow-x-hidden min-h-screen p-6 md:p-12 selection:bg-[#00ffcc] selection:text-black"
    >
      {/* Abyssal Instrument Boundary Overlay Lines */}
      <div className="fixed inset-6 pointer-events-none z-40 border border-[#00ffcc]/10" />
      <div className="fixed top-10 left-10 right-10 flex justify-between text-[9px] tracking-[0.3em] text-[#00ffcc] z-30 uppercase bg-[#020408]/60 backdrop-blur-sm p-2">
        <div>Sub-Surface Node // Challenger_VI</div>
        <div>
          Depth Telemetry: -{targetDepth}m // AZIMUTH: {sonarStats.azimuth}°
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-24 grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        {/* HERO SONIC TITLE HUBS */}
        <section className="lg:col-span-8 flex flex-col justify-center min-h-[55vh] border border-[#00ffcc]/10 bg-[#060c16]/80 backdrop-blur-md p-8 relative overflow-hidden">
          <span className="block text-xs uppercase tracking-[0.5em] text-[#00ffcc] mb-4">
            // Mariana Research Fleet Operations
          </span>
          <h1 className="text-4xl md:text-7xl font-sans font-black uppercase tracking-tighter leading-none text-white">
            Hadopelagic <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ffcc] via-[#75ffd6] to-transparent">
              Voyages
            </span>
          </h1>
          <p className="text-xs text-[#7c8b9c] max-w-md leading-relaxed tracking-wider mt-6">
            Private deep-sea charter allocations conducting radical bathymetric
            surveys inside targeted oceanographic pressure zones.
          </p>
        </section>

        {/* RADAR SONAR VIEWPORT COMPONENT */}
        <div className="lg:col-span-4 h-[55vh] border border-[#00ffcc]/20 bg-[#03070e] rounded relative overflow-hidden group">
          <canvas
            ref={sonarCanvasRef}
            className="absolute inset-0 w-full h-full cursor-crosshair"
          />
          <div className="absolute bottom-4 left-4 right-4 font-mono text-[9px] text-[#00ffcc]/40 uppercase tracking-widest flex justify-between pointer-events-none">
            <span>[ PING_RADAR_STAGE ]</span>
            <span className="animate-pulse text-[#00ffcc]">
              // PING: {sonarStats.frequency} KHZ
            </span>
          </div>
        </div>

        {/* INTERACTIVE OCEAN TRENCH SELECTION MATRIX */}
        <section className="lg:col-span-4 border border-[#00ffcc]/10 bg-[#060c16]/70 p-6 space-y-3">
          <span className="text-[10px] text-[#00ffcc] tracking-widest block font-bold">
            // DESTINATION CORRIDORS
          </span>

          {[
            {
              name: "Challenger Deep Void",
              depth: 10994,
              locale: "Western Pacific",
            },
            {
              name: "Puerto Rico Fracture",
              depth: 8376,
              locale: "Atlantic Basin",
            },
            {
              name: "Java Hadal Trench",
              depth: 7725,
              locale: "Eastern Indian",
            },
          ].map((trench, idx) => (
            <div
              key={idx}
              onClick={() => {
                setActiveTrench(idx);
                setTargetDepth(trench.depth);
              }}
              className={`p-4 border cursor-pointer transition-all duration-300 ${activeTrench === idx ? "border-[#00ffcc] bg-[#00ffcc]/5" : "border-[#00ffcc]/10 hover:border-[#00ffcc]/30"}`}
            >
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold uppercase text-white tracking-tight">
                  {trench.name}
                </span>
                <span className="text-[9px] text-[#00ffcc] bg-[#020408] px-2 py-0.5 border border-[#00ffcc]/20">
                  0{idx + 1}
                </span>
              </div>
              <div className="flex justify-between items-center mt-2 text-[10px] text-[#7c8b9c]">
                <span>{trench.locale}</span>
                <span>-{trench.depth}M</span>
              </div>
            </div>
          ))}
        </section>

        {/* ABYSSAL PRESSURE EXPLORATION LAB STAGE */}
        <section className="lg:col-span-8 border border-[#00ffcc]/10 bg-[#060c16]/50 backdrop-blur-md p-8 flex flex-col justify-between min-h-[35vh] relative overflow-hidden">
          <div className="flex justify-between text-[9px] text-[#7c8b9c] border-b border-[#00ffcc]/10 pb-2">
            <span>[ CHASSIS_HYDROSTATIC_STABILITY ]</span>
            <span>
              PRESSURE_VECTOR: {(targetDepth * 0.1013).toFixed(1)} MPA
            </span>
          </div>

          {/* Morphing Structural Hydro-Mesh Emulation */}
          <div className="relative w-full h-36 flex items-center justify-center pointer-events-none">
            <div
              className="border border-[#00ffcc]/30 absolute transition-all duration-700 ease-in-out rounded-sm"
              style={{
                width: `${140 - activeTrench * 25}px`,
                height: `${140 - activeTrench * 25}px`,
                transform: `rotate(${activeTrench * 30}deg)`,
                boxShadow: `0 0 ${targetDepth * 0.003}px rgba(0, 255, 204, 0.15)`,
              }}
            >
              <div className="absolute inset-2 border border-dashed border-[#00ffcc]/10 animate-spin" />
            </div>
          </div>

          <div className="text-[10px] text-[#7c8b9c] flex justify-between items-center pt-4 border-t border-[#00ffcc]/10">
            <span>ACTIVE_TRENCH: Hadal_0{activeTrench + 1}</span>
            <span className="text-[#00ffcc]">// COMPUTE_STRUCT_STABLE</span>
          </div>
        </section>
      </div>
    </main>
  );
}
