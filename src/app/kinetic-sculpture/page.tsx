"use client";

import { useEffect, useRef, useState } from "react";

export default function KineticSculpture() {
  const containerRef = useRef<HTMLDivElement>(null);
  const blobCanvasRef = useRef<HTMLCanvasElement>(null);
  const [activeStage, setActiveStage] = useState(0);
  const [blobMetrics, setBlobMetrics] = useState({ scale: 1.0, stretch: 0.0 });
  const mouseRef = useRef({ x: 0, y: 0, prevX: 0, prevY: 0, speed: 0 });

  // Math-Driven Spring Mesh Blob Canvas Simulation
  useEffect(() => {
    const canvas = blobCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    let angle = 0;

    const render = () => {
      ctx.fillStyle = "#fbfbf9";
      ctx.fillRect(0, 0, w, h);

      // Interpolate speed tracking adjustments
      const m = mouseRef.current;
      const dx = m.x - m.prevX;
      const dy = m.y - m.prevY;
      const targetSpeed = Math.sqrt(dx * dx + dy * dy);
      m.speed += (targetSpeed - m.speed) * 0.1;
      m.prevX = m.x;
      m.prevY = m.y;

      // Map mathematical blob vector updates
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.fillStyle = "rgba(17, 18, 21, 0.04)";
      ctx.strokeStyle = "#111215";
      ctx.lineWidth = 1.5;

      ctx.beginPath();
      const numPoints = 80;
      const radius = 180 + m.speed * 1.5;

      for (let i = 0; i < numPoints; i++) {
        const a = (i / numPoints) * Math.PI * 2;
        // Apply complex deformation sine waves
        const warp =
          Math.sin(a * 6 + angle) *
          (15 + m.speed * 0.8) *
          Math.cos(a * 3 + angle * 0.5);
        const currRadius = radius + warp;

        const x = Math.cos(a) * currRadius;
        const y = Math.sin(a) * currRadius * (1 + m.speed * 0.005);

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      angle += 0.02 + m.speed * 0.002;

      setBlobMetrics({
        scale: parseFloat((1.0 + m.speed * 0.004).toFixed(3)),
        stretch: parseFloat(m.speed.toFixed(1)),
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

  const handlePointerTrack = (e: React.MouseEvent) => {
    mouseRef.current.x = e.clientX;
    mouseRef.current.y = e.clientY;
  };

  return (
    <main
      ref={containerRef}
      onMouseMove={handlePointerTrack}
      className="relative bg-[#fbfbf9] text-[#111215] font-sans antialiased selection:bg-[#111215] selection:text-[#fbfbf9] min-h-[250vh]"
    >
      {/* Dynamic Physics Liquid Canvas Mask Layer */}
      <canvas
        ref={blobCanvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-0"
      />

      {/* MINIMALIST EDITORIAL METRIC HUD */}
      <div className="fixed inset-8 pointer-events-none z-40 flex flex-col justify-between text-[10px] tracking-[0.2em] uppercase font-mono">
        <div className="flex justify-between items-start">
          <div>LAB_INDEX // VOL_07</div>
          <div className="text-right">
            <div>MESH_SCALE: {blobMetrics.scale}X</div>
            <div>VELOCITY_VEC: {blobMetrics.stretch} PX/S</div>
          </div>
        </div>
        <div className="flex justify-between items-end">
          <div>GEOMETRY: KINETIC_FIELD</div>
          <div>EST_STUDIO_2026</div>
        </div>
      </div>

      {/* ASYMMETRIC TEXT EDITORIAL HERO ARCHITECTURE */}
      <section className="relative min-h-screen w-full flex items-center px-8 md:px-24 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full max-w-7xl mx-auto">
          <div className="lg:col-span-8 space-y-12">
            <span className="block font-mono text-xs uppercase tracking-[0.4em] text-[#717275]">
              // Spatial Fluid Dynamics Studio
            </span>
            <h1 className="text-6xl md:text-[7.5rem] font-light tracking-tighter leading-[0.85] uppercase">
              Deforming <br />
              <span className="font-serif italic font-normal text-[#515255]">
                Equilibrium
              </span>
            </h1>
          </div>
          <div className="lg:col-span-4 flex flex-col justify-end pt-12 lg:pt-0">
            <p className="text-xs text-[#515255] max-w-xs leading-loose tracking-wide uppercase font-mono">
              Crafting solid physical forms configured to interact directly with
              environment movement forces and mathematical air resistance
              layers.
            </p>
          </div>
        </div>
      </section>

      {/* ASYMMETRIC MULTI-COLUMN EXPLORATION ROW */}
      <section className="relative py-40 max-w-7xl mx-auto px-8 md:px-24 z-20 border-t border-[#111215]/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-4 space-y-4 sticky top-24">
            <span className="font-mono text-xs text-[#717275] tracking-widest block">
              // EXH_07
            </span>
            <h3 className="text-3xl font-light uppercase tracking-tight">
              Active Forms
            </h3>
            <p className="text-xs text-[#515255] leading-relaxed max-w-xs font-mono">
              Accelerate your pointer across the canvas interface matrix to
              trigger immediate velocity deformations inside the structural
              layout mesh.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-12 pt-8">
            {[
              {
                num: "I",
                title: "Elastic Wind Membrane",
                tech: "Carbon Tension Grid",
              },
              {
                num: "II",
                title: "Oscillating Iron Axis",
                tech: "Magnetic Torque Hub",
              },
              {
                num: "III",
                title: "Fluid Counterbalance Core",
                tech: "Liquid Density Cell",
              },
              {
                num: "IV",
                title: "Thermal Lattice Pendulum",
                tech: "Bimetallic Easing Cage",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className={`p-8 border border-[#111215]/10 bg-[#fbfbf9]/40 backdrop-blur-md flex flex-col justify-between h-[45vh] transition-all duration-500 group hover:border-[#111215] ${idx % 2 === 1 ? "md:translate-y-12" : ""}`}
              >
                <div className="flex justify-between items-baseline font-mono">
                  <span className="text-sm font-bold">{item.num}</span>
                  <span className="text-[9px] text-[#717275] uppercase tracking-widest">
                    {item.tech}
                  </span>
                </div>
                <div>
                  <h4 className="text-xl font-serif tracking-tight text-[#111215] mb-2 uppercase group-hover:italic transition-all">
                    {item.title}
                  </h4>
                  <div className="w-full bg-[#111215]/10 h-[1px] mt-4 overflow-hidden relative">
                    <div className="bg-[#111215] h-full w-0 group-hover:w-full transition-all duration-700 ease-out" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DYNAMIC SCULPTURE MORPH STATE WORKBENCH */}
      <section className="relative py-36 max-w-7xl mx-auto px-8 md:px-24 z-30 border-t border-[#111215]/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4 space-y-3 font-mono">
            {[
              "Resting Equilibrium",
              "Chaotic Resonance Phase",
              "Aerodynamic Displacement",
            ].map((stage, idx) => (
              <div
                key={idx}
                onClick={() => setActiveStage(idx)}
                className={`p-5 border cursor-pointer transition-all duration-300 text-xs uppercase tracking-wider ${activeStage === idx ? "border-[#111215] bg-[#111215] text-[#fbfbf9]" : "border-[#111215]/10 bg-transparent hover:border-[#111215]/40"}`}
              >
                <div className="flex justify-between items-center">
                  <span>{stage}</span>
                  <span>[0{idx + 1}]</span>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-8 h-[55vh] border border-[#111215]/10 rounded bg-[#fbfbf9]/60 backdrop-blur-md p-6 flex flex-col justify-between overflow-hidden relative group">
            <div className="flex justify-between font-mono text-[9px] text-[#717275]">
              <span>[ STRUCTURAL_MORPHOLOGY_SIMULATION ]</span>
              <span>ACTIVE_PHASE // STG_0{activeStage + 1}</span>
            </div>

            {/* Interactive Deformation Framework Grid */}
            <div className="relative w-full h-48 flex items-center justify-center">
              <div
                className="w-36 h-36 border-2 border-[#111215] rounded-full absolute transition-all duration-700 ease-out"
                style={{
                  transform: `scale(${activeStage === 0 ? 1 : activeStage === 1 ? 1.2 : 0.85}) rotate(${activeStage * 45}deg)`,
                  borderRadius:
                    activeStage === 0
                      ? "50%"
                      : activeStage === 1
                        ? "40% 60% 40% 60%"
                        : "60% 40% 70% 30%",
                  opacity:
                    activeStage === 0 ? 1 : activeStage === 1 ? 0.7 : 0.9,
                }}
              />
              <div
                className="w-24 h-24 border border-dashed border-[#111215]/40 absolute transition-all duration-500"
                style={{
                  transform: `rotate(-${activeStage * 60}deg) scale(${activeStage === 1 ? 0.8 : 1.1})`,
                }}
              />
            </div>

            <div className="font-mono text-[9px] text-[#717275] flex justify-between items-center border-t border-[#111215]/10 pt-4">
              <span>SIMULATION_PIPELINE: ACTIVE</span>
              <span>GEOM_SYSTEM // RIGID_FRAME</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
