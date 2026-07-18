"use client";

import { useEffect, useRef, useState } from "react";

export default function KineticRobotics() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const horizontalTrackRef = useRef<HTMLDivElement>(null);

  const [activeLayer, setActiveLayer] = useState(0);
  const [telemetry, setTelemetry] = useState({
    pitch: 0,
    roll: 0,
    velocity: 45.2,
  });
  const [scrollProgress, setScrollProgress] = useState(0);

  // Math-Driven Fluid Physics Velocity Field Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      alpha: number;
      size: number;
    }> = [];

    // Generate particles
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 1,
        alpha: Math.random() * 0.5 + 0.2,
        size: Math.random() * 2 + 0.5,
      });
    }

    const render = () => {
      ctx.fillStyle = "rgba(10, 11, 16, 0.2)"; // Trailing motion blur effect
      ctx.fillRect(0, 0, w, h);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        // Screen boundary wrapping mechanics
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        ctx.fillStyle = `rgba(0, 240, 255, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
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

  // Capture mouse metrics to map interactive flight telemetry
  const handleMouseMove = (e: React.MouseEvent) => {
    const xPercent = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
    const yPercent = (e.clientY / window.innerHeight - 0.5) * 2; // -1 to 1

    setTelemetry({
      pitch: parseFloat((yPercent * -45).toFixed(1)),
      roll: parseFloat((xPercent * 60).toFixed(1)),
      velocity: parseFloat((45.2 + Math.abs(xPercent) * 25).toFixed(1)),
    });
  };

  // Monitor document scrolling for layout conversions
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const totalHeight =
        containerRef.current.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      setScrollProgress(totalHeight > 0 ? currentScroll / totalHeight : 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative bg-[#0a0b10] text-[#e2e4e9] font-mono selection:bg-[#00f0ff] selection:text-black min-h-[300vh]"
    >
      {/* Absolute Dynamic Vector Physics Backdrop */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-0"
      />

      {/* FIXED TACTICAL TELEMETRY HUD OVERLAY */}
      <div className="fixed inset-6 pointer-events-none z-40 border border-[#00f0ff]/10 flex flex-col justify-between p-4">
        <div className="flex justify-between items-start text-[10px] text-[#00f0ff] tracking-widest">
          <div className="bg-[#0f111a] border border-[#00f0ff]/20 px-3 py-1.5 backdrop-blur-md">
            SYS_NODE // ZEPHYR_DRONE_CORE
          </div>
          <div className="bg-[#0f111a] border border-[#00f0ff]/20 px-3 py-1.5 backdrop-blur-md text-right space-y-1">
            <div>VELOCITY: {telemetry.velocity} KTS</div>
            <div>SCROLL_PHASE: {(scrollProgress * 100).toFixed(0)}%</div>
          </div>
        </div>

        <div className="flex justify-between items-end text-[10px] text-[#00f0ff] tracking-widest">
          <div className="bg-[#0f111a] border border-[#00f0ff]/20 px-3 py-1.5 backdrop-blur-md">
            PITCH: {telemetry.pitch}° // ROLL: {telemetry.roll}°
          </div>
          <div className="w-32 bg-[#141724] h-[3px] rounded overflow-hidden border border-[#00f0ff]/20">
            <div
              className="bg-[#00f0ff] h-full transition-all duration-150"
              style={{ width: `${scrollProgress * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* HERO PHASE (STATIONARY IMMERSIVE MATRIX) */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden z-10">
        <div className="text-center px-4 max-w-4xl space-y-6">
          <div className="inline-block border border-[#00f0ff]/30 text-[#00f0ff] px-4 py-1 rounded-full text-xs uppercase tracking-[0.3em] bg-[#00f0ff]/5 animate-pulse">
            Next-Gen Autonomous Aerodynamics
          </div>

          <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none text-white">
            Kinetic <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] via-[#b6f6ff] to-transparent">
              Propulsion
            </span>
          </h1>

          <p className="text-xs max-w-md mx-auto text-[#7e8494] leading-relaxed tracking-wider">
            Deploying intelligent hardware structures capable of sub-millisecond
            balancing adjustments across chaotic cross-wind matrix barriers.
          </p>
        </div>
      </section>

      {/* CONTINUOUS HORIZONTAL EXHIBITION PIN MATRIX */}
      <section className="sticky top-0 h-screen w-full overflow-hidden z-20 flex items-center border-t border-b border-[#00f0ff]/10 bg-[#0a0b10]/90 backdrop-blur-sm">
        <div
          ref={horizontalTrackRef}
          className="absolute flex items-center pl-24 space-x-12 transition-transform duration-300 ease-out"
          style={{ transform: `translateX(-${scrollProgress * 50}%)` }}
        >
          <div className="w-[380px] flex-shrink-0 space-y-4">
            <h3 className="text-4xl font-bold uppercase text-white tracking-tight">
              System Modules
            </h3>
            <p className="text-xs text-[#7e8494] leading-relaxed">
              Scroll downward to actuate the vector alignment track. Review
              current laboratory execution setups.
            </p>
          </div>

          {[
            {
              tag: "MOD_01",
              title: "Carbon Rotor Hub",
              spec: "Hexa-axial Frame",
            },
            {
              tag: "MOD_02",
              title: "Optical Grid Array",
              spec: "LiDAR Integration",
            },
            {
              tag: "MOD_03",
              title: "Quantum Telemetry Core",
              spec: "Sub-ms Processing",
            },
            {
              tag: "MOD_04",
              title: "Mag-Lev Motor Shell",
              spec: "Zero Friction Cage",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="w-[340px] h-[50vh] flex-shrink-0 bg-[#0f111a] border border-[#00f0ff]/10 p-6 flex flex-col justify-between relative group hover:border-[#00f0ff]/40 transition-all duration-300"
            >
              <div className="flex justify-between items-center border-b border-[#00f0ff]/10 pb-3">
                <span className="text-[10px] text-[#00f0ff] font-bold">
                  {item.tag}
                </span>
                <span className="text-[9px] text-[#7e8494] uppercase tracking-widest">
                  {item.spec}
                </span>
              </div>

              {/* Simulated 3D Mesh Interactive Shell */}
              <div className="h-40 bg-[#07080c] border border-[#00f0ff]/5 rounded flex items-center justify-center relative overflow-hidden group-hover:bg-black transition-colors">
                <div
                  className="w-24 h-24 border border-[#00f0ff]/20 rounded-lg absolute transition-transform duration-500 flex items-center justify-center"
                  style={{
                    transform: `rotateX(${telemetry.pitch}deg) rotateY(${telemetry.roll}deg)`,
                  }}
                >
                  <div className="w-12 h-12 border border-dashed border-[#00f0ff]/40 rounded-full animate-spin" />
                </div>
                <span className="text-[8px] text-[#00f0ff]/30 uppercase tracking-widest z-10">
                  [ INTERACTIVE_3D_MESH ]
                </span>
              </div>

              <h4 className="text-md font-bold text-white uppercase tracking-tight">
                {item.title}
              </h4>
            </div>
          ))}
        </div>
      </section>

      {/* DYNAMIC EXPLODED-VIEW WORKBENCH */}
      <section className="relative min-h-screen py-36 max-w-7xl mx-auto px-6 z-30">
        <div className="flex justify-between items-baseline border-b border-[#00f0ff]/20 pb-6 mb-16">
          <h3 className="text-3xl font-bold uppercase tracking-tight text-white">
            Chassis Deconstruction
          </h3>
          <span className="text-xs text-[#00f0ff]">// LIVE_LAB_BENCH</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Controls UI Menu */}
          <div className="lg:col-span-4 space-y-3">
            {[
              "Upper Protection Shell",
              "Integrated Sensor Stack",
              "Core Motor Baseplate",
            ].map((layer, idx) => (
              <div
                key={idx}
                onClick={() => setActiveLayer(idx)}
                className={`p-6 border cursor-pointer transition-all duration-300 rounded ${activeLayer === idx ? "border-[#00f0ff] bg-[#0f111a]" : "border-[#00f0ff]/10 bg-[#0a0b10] hover:border-[#00f0ff]/30"}`}
              >
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-white uppercase">
                    {layer}
                  </span>
                  <span
                    className={`text-[9px] ${activeLayer === idx ? "text-[#00f0ff]" : "text-[#7e8494]"}`}
                  >
                    [0{idx + 1}]
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Exploded Architecture Interactive Frame */}
          <div className="lg:col-span-8 h-[60vh] bg-[#0f111a] border border-[#00f0ff]/10 rounded-lg p-6 flex flex-col justify-between overflow-hidden relative group">
            <div className="flex justify-between text-[9px] text-[#7e8494]">
              <span>[ STRUCTURAL_DECONSTRUCTION_STAGE ]</span>
              <span>
                EXPANSION_VECTOR: {(scrollProgress * 120).toFixed(0)}PX
              </span>
            </div>

            {/* Dynamic Multi-Layer Stack Explosions */}
            <div className="relative w-full h-64 flex flex-col items-center justify-center">
              <div
                className="w-48 h-10 border border-[#00f0ff]/30 bg-[#141724]/90 rounded absolute flex items-center justify-center transition-all duration-300"
                style={{
                  transform: `translateY(-${scrollProgress * 90}px) scale(${activeLayer === 0 ? 1.05 : 1})`,
                  borderColor:
                    activeLayer === 0 ? "#00f0ff" : "rgba(0, 240, 255, 0.3)",
                }}
              >
                <span className="text-[9px] text-[#00f0ff]">
                  [ AVIONICS_SHELL_MASK ]
                </span>
              </div>
              <div
                className="w-56 h-12 border border-[#00f0ff]/40 bg-[#0a0b10] rounded absolute flex items-center justify-center z-20 transition-all duration-300"
                style={{
                  transform: `scale(${activeLayer === 1 ? 1.05 : 1})`,
                  borderColor:
                    activeLayer === 1 ? "#00f0ff" : "rgba(0, 240, 255, 0.4)",
                }}
              >
                <span className="text-xs text-white font-bold uppercase">
                  PROPULSION_MATRIX_X1
                </span>
              </div>
              <div
                className="w-44 h-10 border border-[#00f0ff]/20 bg-[#141724]/90 rounded absolute flex items-center justify-center transition-all duration-300"
                style={{
                  transform: `translateY(${scrollProgress * 90}px) scale(${activeLayer === 2 ? 1.05 : 1})`,
                  borderColor:
                    activeLayer === 2 ? "#00f0ff" : "rgba(0, 240, 255, 0.2)",
                }}
              >
                <span className="text-[9px] text-[#7e8494]">
                  [ POWER_BASEPLATE_CORE ]
                </span>
              </div>
            </div>

            <div className="text-[10px] text-[#7e8494] flex justify-between items-center border-t border-[#00f0ff]/15 pt-4">
              <span>ACTIVE_COMPUTATION: ZONE_0{activeLayer + 1}</span>
              <span className="text-[#00f0ff] animate-pulse">
                // TELEMETRY_LIVE
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
