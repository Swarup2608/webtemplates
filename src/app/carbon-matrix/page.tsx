"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cpu, ShieldCheck, Database, ArrowUpRight } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function CarbonMatrixLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [activeMatrix, setActiveMatrix] = useState(0);
  const [matrixStats, setMatrixStats] = useState({ pressure: 0, tension: 850 });

  // 1. Autoclave Hydrostatic Pressure Preloader Logic
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          gsap.to(".foundry-loader", {
            clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)",
            duration: 1.3,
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

  // 2. GSAP Fluid Filament Scroll Loop Mechanics
  useEffect(() => {
    if (loading) return;

    gsap.utils.toArray(".filament-layer").forEach((layer: any, idx: number) => {
      gsap.fromTo(
        layer,
        { x: -30, opacity: 0.3 },
        {
          x: (idx + 1) * 35,
          opacity: 0.9,
          scrollTrigger: {
            trigger: layer,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            onUpdate: (self) => {
              setMatrixStats({
                pressure: Math.round(self.progress * 7.2),
                tension: Math.round(850 + self.progress * 350),
              });
            },
          },
        },
      );
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, [loading]);

  return (
    <main
      ref={containerRef}
      className="relative bg-[#0a0a0c] text-[#cbd5e1] min-h-[180vh] font-mono antialiased selection:bg-[#00ff66] selection:text-black overflow-x-hidden"
    >
      {/* 1. AUTOCLAVE HYDROSTATIC PRESSURE PRELOADER */}
      {loading && (
        <div className="foundry-loader fixed inset-0 z-[999] bg-[#050507] border-b border-[#00ff66]/20 flex flex-col justify-between p-12">
          <div className="flex justify-between text-[10px] uppercase tracking-[0.3em] text-[#808b96]">
            <span>Autoclave Vacuum Core</span>
            <span>Curing Cycle // 2026</span>
          </div>
          <div className="text-left">
            <h1 className="text-6xl md:text-[9rem] font-sans font-black text-white tracking-tighter leading-none">
              {(progress * 0.072).toFixed(2)} BAR
            </h1>
          </div>
          <div className="text-[9px] text-[#808b96] tracking-widest uppercase">
            // optimizing_resin_infusion_matrix_ok
          </div>
        </div>
      )}

      {/* Rigid Grid Overlay Frames */}
      <div className="fixed inset-6 border border-[#1b1c22]/50 pointer-events-none z-40" />
      <div className="fixed left-28 top-0 bottom-0 w-[1px] bg-[#1b1c22]/40 pointer-events-none z-0" />

      {/* Technical Lab Navigation */}
      <nav className="fixed top-10 left-36 right-12 z-40 flex justify-between items-center text-[10px] tracking-[0.25em] bg-[#0a0a0c]/80 border border-[#1b1c22] px-6 py-3 rounded-none">
        <span className="text-white font-bold flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#00ff66] animate-pulse" />{" "}
          MATRIX_FOUNDRY // LAYER_28
        </span>
        <div className="hidden md:flex space-x-12 text-[#808b96]">
          <span>Tensile Index</span>
          <span>Filament Data</span>
        </div>
      </nav>

      {/* Asymmetric Technical Product Hero Stage */}
      <section className="relative min-h-screen w-full flex flex-col justify-between pl-36 pr-12 pt-44 pb-16 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full items-start">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-xs uppercase tracking-[0.4em] text-[#00ff66] font-bold block">
              // REINFORCED_PROTOTYPE_028
            </span>
            <h1 className="text-5xl md:text-[8rem] font-sans font-black tracking-tighter leading-[0.85] uppercase text-white">
              Anisotropic <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff66] via-[#cbd5e1] to-transparent">
                Weaves
              </span>
            </h1>
          </div>
          <div className="lg:col-span-4 lg:pt-8 border-t border-[#1b1c22] pt-6">
            <p className="text-[11px] text-[#808b96] leading-relaxed tracking-wider uppercase">
              Weaving high-modulus pre-preg carbon matrices via computational
              layout arrays. We embed integrated load paths, variant fiber
              orientations, and pressurized epoxy bounds to yield maximum
              geometric strength.
            </p>
          </div>
        </div>

        {/* Dynamic Exploded Carbon Matrix Mock Component Box */}
        <div className="w-full h-[50vh] mt-16 border border-[#1b1c22] bg-[#0f1015] relative p-8 overflow-hidden flex flex-col justify-between rounded-sm">
          <div className="flex justify-between text-[9px] text-[#808b96]">
            <span>[ COMPOSITE_FILAMENT_WEAVE_STREAM ]</span>
            <span className="text-[#00ff66]">
              // LOAD: {matrixStats.tension} MPA
            </span>
          </div>

          {/* Simulated Exploded Filament Components */}
          <div className="relative w-full h-40 flex flex-col items-center justify-center pointer-events-none space-y-2">
            <div className="filament-layer w-64 h-5 border border-[#00ff66]/30 bg-[#0a0a0c] text-[8px] flex items-center justify-center text-[#00ff66]">
              0° LONGITUDINAL WAP FILAMENTS // CORE_ALPHA
            </div>
            <div className="filament-layer w-56 h-5 border border-white/10 bg-[#12131a] text-[8px] flex items-center justify-center text-white">
              45° CROSS-AXIS COMPRESSION PLY // CORE_BETA
            </div>
            <div className="filament-layer w-60 h-5 border border-[#808b96]/30 bg-[#07080b] text-[8px] flex items-center justify-center text-[#808b96]">
              90° TRANSVERSE SHEAR LAYER // CORE_GAMMA
            </div>
          </div>

          <div className="flex justify-between text-[9px] text-[#808b96] border-t border-[#1b1c22] pt-3">
            <span>CURING_PRESSURE: {matrixStats.pressure} BAR</span>
            <span>SYSTEM_NODE: ACTIVE</span>
          </div>
        </div>
      </section>

      {/* Tabular Performance Configuration Specs */}
      <section className="py-36 pl-36 pr-12 max-w-7xl mx-auto relative z-10 border-t border-[#1b1c22]">
        <div className="flex justify-between items-baseline pb-4 mb-20 border-b border-[#1b1c22]">
          <h3 className="text-lg font-bold uppercase tracking-tight text-white">
            // FACTORY_FOUNDRY_DATA
          </h3>
          <span className="text-[10px] text-[#808b96]">
            ALLOCATION // SERIES_2026
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              tag: "HIGH_MODULUS",
              title: "Pre-Preg Carbon Matrix",
              spec: "Pressurized Epoxy Infusion Calibration Arrays",
              icon: Cpu,
            },
            {
              tag: "MONOCOQUE_SHELL",
              title: "Integrated Stress Core",
              spec: "Exploded Aerospace Geometry Deconstruction",
              icon: ShieldCheck,
            },
            {
              tag: "FILAMENT_GRID",
              title: "Anisotropic Rib Lattice",
              spec: "Variant Angle Tensile Strength Optimization",
              icon: Database,
            },
          ].map((item, idx) => (
            <div
              key={idx}
              onClick={() => setActiveMatrix(idx)}
              className={`bg-[#0f1015] border p-6 flex flex-col justify-between h-44 cursor-pointer transition-all duration-500 ${activeMatrix === idx ? "border-[#00ff66]" : "border-[#1b1c22] hover:border-[#1b1c22]/60"}`}
            >
              <div className="flex justify-between items-center text-[9px]">
                <span className="text-[#00ff66] font-bold">{item.tag}</span>
                <span className="text-[#808b96]">0{idx + 1}</span>
              </div>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-1 flex items-center justify-between">
                  {item.title} <ArrowUpRight className="w-3.5 h-3.5" />
                </h4>
                <p className="text-[10px] text-[#808b96] uppercase tracking-widest leading-normal">
                  {item.spec}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
