"use client";

import { useEffect, useRef, useState } from "react";

export default function AudioAtelier() {
  const containerRef = useRef<HTMLDivElement>(null);
  const waveCanvasRef = useRef<HTMLCanvasElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [activeComponent, setActiveComponent] = useState(0);
  const [frequency, setFrequency] = useState({
    hz: 20,
    amplitude: 0.1,
    dampening: 1.0,
  });
  const [globalScroll, setGlobalScroll] = useState(0);

  // Kinetic Audio Frequency Waveform Canvas Simulation
  useEffect(() => {
    const canvas = waveCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    let phase = 0;

    const render = () => {
      ctx.fillStyle = "rgba(5, 5, 5, 0.15)";
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(255, 170, 0, 0.25)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();

      // Render mathematical acoustic wave lines across the layout width
      for (let x = 0; x < w; x++) {
        const angle = (x / w) * Math.PI * 4 + phase;
        // Map displacement to frequency tracking metrics
        const y =
          h / 2 +
          Math.sin(angle) * (120 * frequency.amplitude) * Math.sin(phase * 0.5);

        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      phase += frequency.hz / 400;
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
  }, [frequency]);

  // Map pointer acceleration to audio resonance dampening loops
  const handleTelemetryMove = (e: React.MouseEvent) => {
    const normX = e.clientX / window.innerWidth;
    const normY = e.clientY / window.innerHeight;

    setFrequency({
      hz: Math.round(20 + normX * 180), // 20Hz - 200Hz tracking sub-bass vectors
      amplitude: parseFloat((0.05 + (1 - normY) * 0.4).toFixed(3)),
      dampening: parseFloat((1.0 - normX * 0.2).toFixed(2)),
    });
  };

  // Track global document scroll depth calculations
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const maxScroll = containerRef.current.scrollHeight - window.innerHeight;
      const current = window.scrollY;
      setGlobalScroll(maxScroll > 0 ? current / maxScroll : 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main
      ref={containerRef}
      onMouseMove={handleTelemetryMove}
      className="relative bg-[#050505] text-[#dcdcdc] font-mono selection:bg-[#ffaa00] selection:text-black min-h-[300vh]"
    >
      {/* Real-Time Acoustic Waveform Backdrop */}
      <canvas
        ref={waveCanvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-40"
      />

      {/* FIXED ACOUSTIC HUD DATA BOARD */}
      <div className="fixed inset-8 pointer-events-none z-40 border border-[#ffaa00]/10 flex flex-col justify-between p-6">
        <div className="flex justify-between items-start text-[10px] text-[#ffaa00] tracking-widest">
          <div className="bg-[#0b0b0b] border border-[#ffaa00]/20 px-4 py-2 backdrop-blur-md">
            LAB_ATELIER // CALIBER_MONOLITH
          </div>
          <div className="bg-[#0b0b0b] border border-[#ffaa00]/20 px-4 py-2 backdrop-blur-md text-right space-y-1">
            <div>SIGNAL_FREQ: {frequency.hz} HZ</div>
            <div>AMP_RATIO: {frequency.amplitude} VRMS</div>
          </div>
        </div>

        <div className="flex justify-between items-end text-[10px] text-[#ffaa00] tracking-widest">
          <div className="bg-[#0b0b0b] border border-[#ffaa00]/20 px-4 py-2 backdrop-blur-md">
            DAMP_CONSTANT: {frequency.dampening} Q // SWEEP:{" "}
            {(globalScroll * 100).toFixed(0)}%
          </div>
          <div className="w-40 bg-[#151515] h-[2px] overflow-hidden border border-[#ffaa00]/10">
            <div
              className="bg-[#ffaa00] h-full transition-all duration-100"
              style={{ width: `${globalScroll * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* HERO HERO PAGE BLOCK */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden z-10">
        <div className="text-center px-4 max-w-4xl space-y-8">
          <div className="inline-block border border-[#ffaa00]/30 text-[#ffaa00] px-4 py-1.5 rounded text-[10px] uppercase tracking-[0.4em] bg-[#ffaa00]/5 animate-pulse">
            Acoustic Purity Without Component Compromise
          </div>

          <h1 className="text-6xl md:text-9xl font-sans font-black uppercase tracking-tighter leading-none text-white">
            Resonance <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffaa00] via-[#ffe8bd] to-transparent">
              Chambers
            </span>
          </h1>

          <p className="text-xs max-w-sm mx-auto text-[#7c7c7c] leading-relaxed tracking-wider">
            Milling zero-resonance isotropic crystalline monitor shells
            configured explicitly to erase interior horizontal acoustic echo
            arrays.
          </p>
        </div>
      </section>

      {/* MAGNETIC VIEWPORT HORIZONTAL TIMELINE PINNED */}
      <section className="sticky top-0 h-screen w-full overflow-hidden z-20 flex items-center bg-[#050505]/95 backdrop-blur-md border-t border-b border-[#ffaa00]/10">
        <div
          ref={trackRef}
          className="absolute flex items-center pl-32 space-x-16 transition-transform duration-300 ease-out"
          style={{ transform: `translateX(-${globalScroll * 60}%)` }}
        >
          <div className="w-[400px] flex-shrink-0 space-y-4">
            <h3 className="text-4xl font-light uppercase text-white tracking-tight">
              The Transducers
            </h3>
            <p className="text-xs text-[#7c7c7c] leading-relaxed">
              Track your axis downward to shift acoustic display channels.
              Review the isolated high-frequency matrix arrays.
            </p>
          </div>

          {[
            {
              id: "TX_01",
              title: "Crystalline Ribbon Tweeter",
              detail: "Pure Beryllium Ribbon",
            },
            {
              id: "TX_02",
              title: "Isotropic Mid Compression",
              detail: "Neodymium Magnetic Core",
            },
            {
              id: "TX_03",
              title: "Sub-Bass Wave Guide",
              detail: "Carbon Composite Core",
            },
            {
              id: "TX_04",
              title: "Solid Core Crossover",
              detail: "Silver-Foil Fluid Cage",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="w-[360px] h-[55vh] flex-shrink-0 bg-[#0b0b0b] border border-[#ffaa00]/10 p-8 flex flex-col justify-between group hover:border-[#ffaa00]/50 transition-all duration-300"
            >
              <div className="flex justify-between items-center border-b border-[#ffaa00]/10 pb-4">
                <span className="text-xs text-[#ffaa00] font-bold">
                  {item.id}
                </span>
                <span className="text-[10px] text-[#7c7c7c] uppercase tracking-widest">
                  {item.detail}
                </span>
              </div>

              {/* 3D Wave Projection Matrix Container */}
              <div className="h-44 bg-[#020202] border border-[#ffaa00]/5 rounded flex items-center justify-center relative overflow-hidden">
                <div
                  className="w-28 h-28 border border-[#ffaa00]/20 rounded-full absolute transition-transform duration-300 flex items-center justify-center"
                  style={{
                    transform: `scale(${1 + frequency.amplitude * 0.5}) rotate(${frequency.hz * 0.5}deg)`,
                  }}
                >
                  <div className="w-16 h-16 border border-dashed border-[#ffaa00]/40 rounded-full animate-ping" />
                </div>
                <span className="text-[8px] text-[#ffaa00]/40 uppercase tracking-widest z-10">
                  [ RESONANCE_MESH_3D ]
                </span>
              </div>

              <h4 className="text-lg font-bold text-white uppercase tracking-tight">
                {item.title}
              </h4>
            </div>
          ))}
        </div>
      </section>

      {/* EXPLODED CHASSIS RESISTANCE LAB BENCH */}
      <section className="relative min-h-screen py-36 max-w-7xl mx-auto px-6 z-30">
        <div className="flex justify-between items-baseline border-b border-[#ffaa00]/20 pb-6 mb-20">
          <h3 className="text-3xl font-light uppercase tracking-tight text-white">
            Chassis Dissociation Stage
          </h3>
          <span className="text-xs text-[#ffaa00]">// CONFIG_LAB_BENCH</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Controls Menu */}
          <div className="lg:col-span-4 space-y-4">
            {[
              "Outer Diamond Glass Shell",
              "Decoupled Suspension Ring",
              "Pure Solid Copper Matrix Base",
            ].map((comp, idx) => (
              <div
                key={idx}
                onClick={() => setActiveComponent(idx)}
                className={`p-6 border cursor-pointer transition-all duration-300 ${activeComponent === idx ? "border-[#ffaa00] bg-[#0b0b0b]" : "border-[#ffaa00]/10 bg-[#050505] hover:border-[#ffaa00]/30"}`}
              >
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-white uppercase">
                    {comp}
                  </span>
                  <span
                    className={`text-[10px] ${activeComponent === idx ? "text-[#ffaa00]" : "text-[#7c7c7c]"}`}
                  >
                    [0{idx + 1}]
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Acoustic Explosion Stage Render Framework */}
          <div className="lg:col-span-8 h-[60vh] bg-[#0b0b0b] border border-[#ffaa00]/10 rounded p-6 flex flex-col justify-between overflow-hidden relative group">
            <div className="flex justify-between text-[9px] text-[#7c7c7c]">
              <span>[ INTERNAL_CHASSIS_VOLUMETRIC_DECONSTRUCTION ]</span>
              <span>
                DISSOCIATION_INDEX: {(globalScroll * 160).toFixed(0)}PX
              </span>
            </div>

            {/* Exploded Architecture Components */}
            <div className="relative w-full h-64 flex flex-col items-center justify-center">
              <div
                className="w-52 h-12 border border-[#ffaa00]/30 bg-[#0b0b0b]/90 rounded absolute flex items-center justify-center transition-all duration-300 shadow-[0_20px_40px_rgba(0,0,0,0.8)]"
                style={{
                  transform: `translateY(-${globalScroll * 110}px) scale(${activeComponent === 0 ? 1.04 : 1})`,
                  borderColor:
                    activeComponent === 0
                      ? "#ffaa00"
                      : "rgba(255, 170, 0, 0.2)",
                }}
              >
                <span className="text-[9px] text-[#ffaa00]">
                  [ DIAMOND_SHELL_MODULE ]
                </span>
              </div>

              <div
                className="w-60 h-14 border border-[#ffaa00]/40 bg-[#050505] rounded absolute flex items-center justify-center z-20 transition-all duration-300 shadow-[0_20px_40px_rgba(0,0,0,0.9)]"
                style={{
                  transform: `scale(${activeComponent === 1 ? 1.04 : 1})`,
                  borderColor:
                    activeComponent === 1
                      ? "#ffaa00"
                      : "rgba(255, 170, 0, 0.4)",
                }}
              >
                <span className="text-xs text-white font-bold uppercase tracking-wider">
                  SUSPENSION_CORE_ACTIVE
                </span>
              </div>

              <div
                className="w-48 h-12 border border-[#ffaa00]/20 bg-[#0b0b0b]/90 rounded absolute flex items-center justify-center transition-all duration-300"
                style={{
                  transform: `translateY(${globalScroll * 110}px) scale(${activeComponent === 2 ? 1.04 : 1})`,
                  borderColor:
                    activeComponent === 2
                      ? "#ffaa00"
                      : "rgba(255, 170, 0, 0.1)",
                }}
              >
                <span className="text-[9px] text-[#7c7c7c]">
                  [ SOLID_COPPER_BASEPLATE ]
                </span>
              </div>
            </div>

            <div className="text-[10px] text-[#7c7c7c] flex justify-between items-center border-t border-[#ffaa00]/15 pt-4">
              <span>
                ACTIVE_CALIBRATION_STAGE: MATRIX_0{activeComponent + 1}
              </span>
              <span className="text-[#ffaa00] animate-pulse">
                // ACOUSTIC_SWEEP_STABLE
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
