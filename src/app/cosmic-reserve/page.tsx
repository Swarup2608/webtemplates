"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, Orbit, ShieldAlert, ArrowUpRight } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function CosmicReserve() {
  const containerRef = useRef<HTMLDivElement>(null);
  const matrixCanvasRef = useRef<HTMLCanvasElement>(null);
  const [loading, setLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [activeTransit, setActiveTransit] = useState(0);

  // 1. Volumetric Celestial Alignment Preloader
  useEffect(() => {
    const timer = setInterval(() => {
      setLoadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          gsap.to(".cosmic-loader", {
            clipPath: "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)",
            duration: 1.5,
            ease: "power4.inOut",
            onComplete: () => setLoading(false),
          });
          return 100;
        }
        return prev + 4;
      });
    }, 20);
    return () => clearInterval(timer);
  }, []);

  // 2. High-Performance Keplerian Vector Array Canvas Loop
  useEffect(() => {
    if (loading || !matrixCanvasRef.current) return;

    const canvas = matrixCanvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const stars: Array<{
      x: number;
      y: number;
      r: number;
      angle: number;
      speed: number;
    }> = [];
    for (let i = 0; i < 60; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.5 + 0.5,
        angle: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.002 + 0.0005,
      });
    }

    const render = () => {
      ctx.fillStyle = "rgba(2, 2, 5, 0.1)";
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = "rgba(224, 220, 211, 0.4)";
      stars.forEach((s) => {
        s.angle += s.speed;
        const offsetX = Math.cos(s.angle) * 30;
        const offsetY = Math.sin(s.angle) * 30;

        ctx.beginPath();
        ctx.arc(s.x + offsetX, s.y + offsetY, s.r, 0, Math.PI * 2);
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
  }, [loading]);

  return (
    <main
      ref={containerRef}
      className="relative bg-[#020205] text-[#e0dcd3] min-h-screen font-mono antialiased selection:bg-[#bf9c60] selection:text-black overflow-x-hidden"
    >
      {/* 1. VOLUMETRIC CELESTIAL ALIGNMENT PRELOADER */}
      {loading && (
        <div className="cosmic-loader fixed inset-0 z-[999] bg-[#07070f] flex flex-col justify-between p-12 border-b border-[#bf9c60]/20">
          <div className="flex justify-between text-[9px] tracking-[0.3em] text-[#bf9c60] uppercase">
            <span>Orbital Transit Buffer</span>
            <span>Epoch System // 2026</span>
          </div>
          <div>
            <h1 className="text-6xl md:text-[9rem] font-sans font-black text-white tracking-tighter leading-none uppercase">
              RA_{loadProgress * 3}°
            </h1>
          </div>
          <div className="text-[9px] text-[#e0dcd3]/30 tracking-widest uppercase">
            // optimizing_refractive_aperture_array_ok
          </div>
        </div>
      )}

      {/* Hairline Technical Grid Coordinates */}
      <div className="fixed inset-6 border border-[#e0dcd3]/10 pointer-events-none z-40" />
      <canvas
        ref={matrixCanvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-0"
      />

      {/* Elite Tactical Astral Navigation */}
      <nav className="fixed top-10 left-12 right-12 z-40 flex justify-between items-center text-[10px] tracking-[0.25em] bg-[#020205]/80 border border-[#e0dcd3]/10 px-6 py-4">
        <span className="text-white font-bold flex items-center gap-2">
          <Orbit
            className="w-4 h-4 text-[#bf9c60] animate-spin"
            style={{ animationDuration: "12s" }}
          />{" "}
          OBSERVATORY_RESERVE // v25
        </span>
        <div className="hidden md:flex space-x-12 text-[#e0dcd3]/40">
          <span>Declination Vectors</span>
          <span>Interstellar Light</span>
        </div>
      </nav>

      {/* Asymmetric Keplerian Hero Stage */}
      <section className="relative min-h-screen w-full flex flex-col justify-between px-12 pt-44 pb-16 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full items-start">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-xs uppercase tracking-[0.4em] text-[#bf9c60] font-bold block">
              // DEEP_SPACE_APERTURE_025
            </span>
            <h1 className="text-5xl md:text-[8rem] font-sans font-black tracking-tighter leading-[0.85] uppercase text-white">
              Keplerian <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#bf9c60] via-[#e0dcd3] to-transparent">
                Trajectories
              </span>
            </h1>
          </div>
          <div className="lg:col-span-4 lg:pt-8 border-t border-[#e0dcd3]/10 pt-6">
            <p className="text-[11px] text-[#e0dcd3]/60 leading-relaxed tracking-wider uppercase">
              Mapping astronomical telemetry lines across dark matrices. We
              process volumetric spatial light anomalies, catalog distant
              exoplanet coordinate sweeps, and compute focal deviations.
            </p>
          </div>
        </div>

        {/* Dynamic Presentation Showcase Platform */}
        <div className="w-full h-[48vh] mt-16 border border-[#e0dcd3]/10 bg-[#07070f]/80 backdrop-blur-md relative p-8 flex flex-col justify-between overflow-hidden">
          <div className="flex justify-between text-[9px] text-[#e0dcd3]/40">
            <span>[ SYSTEM_LIGHT_CURVE_FLUX_STREAM ]</span>
            <span className="text-[#bf9c60]">// OBJECT: VERA-C</span>
          </div>

          <div className="relative w-full h-32 flex items-center justify-center pointer-events-none">
            <div
              className="border-2 border-[#bf9c60]/30 absolute transition-all duration-700 ease-out flex items-center justify-center rounded-full"
              style={{
                width: `${120 + activeTransit * 40}px`,
                height: `${120 + activeTransit * 40}px`,
                transform: `rotate(${activeTransit * 45}deg)`,
              }}
            >
              <div className="w-2 h-2 bg-[#bf9c60] rounded-full absolute -top-1" />
            </div>
            <Star className="w-6 h-6 text-white animate-pulse" />
          </div>

          <div className="flex justify-between text-[9px] text-[#e0dcd3]/40 border-t border-[#e0dcd3]/10 pt-3">
            <span>PARALLAX_INDEX: CALCULATED</span>
            <span>ASTRO_NODE_ACTIVE</span>
          </div>
        </div>
      </section>

      {/* Stellar Matrix Configuration Table */}
      <section className="py-36 px-12 max-w-7xl mx-auto relative z-10 border-t border-[#e0dcd3]/10">
        <div className="flex justify-between items-baseline pb-4 mb-20 border-b border-[#e0dcd3]/10">
          <h3 className="text-lg font-bold uppercase tracking-tight text-white">
            // OBSERVATION_RUN_DATA
          </h3>
          <span className="text-[10px] text-[#e0dcd3]/40">
            CATALOG // EPOCH_2026
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              tag: "NEBULA_FIELD",
              title: "Orion Volumetric Core",
              desc: "Infrared particle tracking analysis mapping high-density gas.",
            },
            {
              tag: "TRANSIT_DECK",
              title: "Kepler-186f Orbit Sweep",
              desc: "Radial velocity calibration calculations tracking structural fluxes.",
            },
            {
              tag: "QUASAR_PULSE",
              title: "Anisotropic Radio Wave",
              desc: "Deep-space mathematical signal processing filtering galactic static.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              onClick={() => setActiveTransit(idx)}
              className={`bg-[#07070f]/50 border p-6 flex flex-col justify-between h-44 cursor-pointer transition-all duration-500 ${activeTransit === idx ? "border-[#bf9c60] bg-[#0c0c17]" : "border-[#e0dcd3]/10 hover:border-[#e0dcd3]/30"}`}
            >
              <div className="flex justify-between items-center text-[9px]">
                <span className="text-[#bf9c60] font-bold">{item.tag}</span>
                <span className="text-[#e0dcd3]/40">0{idx + 1}</span>
              </div>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-1 flex items-center justify-between">
                  {item.title}{" "}
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#bf9c60]" />
                </h4>
                <p className="text-[10px] text-[#e0dcd3]/60 uppercase tracking-widest leading-normal">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
