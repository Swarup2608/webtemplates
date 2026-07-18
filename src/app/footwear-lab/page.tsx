"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function FootwearLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);

  // 1. Pneumatic Pressure Inflation Preloader Logic
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          gsap.to(".footwear-loader", {
            clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)",
            duration: 1.2,
            ease: "power4.inOut",
            onComplete: () => setLoading(false),
          });
          return 100;
        }
        return prev + 4;
      });
    }, 25);
    return () => clearInterval(timer);
  }, []);

  // 2. Exploded Mesh Scroll Parallax Mechanics
  useEffect(() => {
    if (loading) return;

    gsap.utils.toArray(".exploded-layer").forEach((layer: any, idx: number) => {
      gsap.fromTo(
        layer,
        { y: 0 },
        {
          y: (idx + 1) * -45,
          scrollTrigger: {
            trigger: layer,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, [loading]);

  return (
    <main
      ref={containerRef}
      className="relative bg-[#0b0c0e] text-[#cbd5e1] min-h-screen font-mono antialiased selection:bg-[#ff5500] selection:text-black overflow-x-hidden"
    >
      {/* 1. PNEUMATIC PRESSURE INFLATION PRELOADER */}
      {loading && (
        <div className="footwear-loader fixed inset-0 z-[999] bg-[#070809] border-b-2 border-[#ff5500] flex flex-col justify-between p-12">
          <div className="flex justify-between text-[10px] uppercase tracking-[0.3em] text-[#7e848c]">
            <span>Chassis Inflation Array</span>
            <span>Pressure Test // 2026</span>
          </div>
          <div className="text-left">
            <h1 className="text-6xl md:text-[9rem] font-sans font-black text-white tracking-tighter leading-none">
              {(progress * 3.2).toFixed(1)} PSI
            </h1>
          </div>
          <div className="text-[9px] text-[#7e848c] tracking-widest uppercase">
            // optimizing_sole_density_matrix_ok
          </div>
        </div>
      )}

      {/* Rigid Grid Overlay Frames */}
      <div className="fixed inset-6 border border-[#1e222b]/50 pointer-events-none z-40" />
      <div className="fixed left-24 top-0 bottom-0 w-[1px] bg-[#1e222b]/40 pointer-events-none z-0" />

      {/* Technical Lab Navigation */}
      <nav className="fixed top-10 left-32 right-12 z-40 flex justify-between items-center text-[10px] tracking-[0.25em] bg-[#0b0c0e]/80 border border-[#1e222b] px-6 py-3 rounded-none">
        <span className="text-white font-bold flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#ff5500] animate-pulse" />{" "}
          KINETIC_LAB // LAYER_23
        </span>
        <div className="hidden md:flex space-x-12 text-[#7e848c]">
          <span>Ergonomics Index</span>
          <span>Mesh Calibrations</span>
        </div>
      </nav>

      {/* Asymmetric Technical Product Hero Stage */}
      <section className="relative min-h-screen w-full flex flex-col justify-between pl-32 pr-12 pt-44 pb-16 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full items-start">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-xs uppercase tracking-[0.4em] text-[#00d5ff] font-bold block">
              // CONCEPT_PROTOTYPE_023
            </span>
            <h1 className="text-5xl md:text-[8rem] font-sans font-black tracking-tighter leading-[0.85] uppercase text-white">
              Parametric <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff5500] via-[#cbd5e1] to-transparent">
                Chassis
              </span>
            </h1>
          </div>
          <div className="lg:col-span-4 lg:pt-8 border-t border-[#1e222b] pt-6">
            <p className="text-[11px] text-[#7e848c] leading-relaxed tracking-wider uppercase">
              Milling organic polymer structures via computational data sets. We
              embed dynamic carbon plate shanks, knit density variations, and
              decoupled outer tread metrics to maximize compression balance.
            </p>
          </div>
        </div>

        {/* Dynamic Exploded Footwear Mock Component Box */}
        <div className="w-full h-[50vh] mt-16 border border-[#1e222b] bg-[#0f1115] relative p-8 overflow-hidden flex flex-col justify-between rounded-sm">
          <div className="flex justify-between text-[9px] text-[#7e848c]">
            <span>[ ASSEMBLY_EXPLODED_LAYERS_STREAM ]</span>
            <span className="text-[#ff5500]">// MODEL: X-RIFT</span>
          </div>

          {/* Simulated Exploded Footwear Components */}
          <div className="relative w-full h-40 flex flex-col items-center justify-center pointer-events-none">
            <div className="exploded-layer w-56 h-6 border border-[#00d5ff]/40 bg-[#0b0c0e] rounded text-[8px] flex items-center justify-center text-[#00d5ff] shadow-lg">
              KINETIC_MESH_UPPER // LAYER_01
            </div>
            <div className="exploded-layer w-60 h-8 border border-[#ff5500]/40 bg-[#12141a] rounded text-[9px] flex items-center justify-center text-white font-bold shadow-xl z-10">
              CARBON_COMPOSITE_SHANK // CORE_02
            </div>
            <div className="exploded-layer w-48 h-6 border border-white/10 bg-[#070809] rounded text-[8px] flex items-center justify-center text-[#7e848c] shadow-lg">
              NITROGEN_INFUSED_MIDSOLE // BASE_03
            </div>
          </div>

          <div className="flex justify-between text-[9px] text-[#7e848c] border-t border-[#1e222b] pt-3">
            <span>DAMPING_RATE: CONSTANT</span>
            <span>SYSTEM_NODE: ACTIVE</span>
          </div>
        </div>
      </section>

      {/* Tabular Performance Configuration Specs */}
      <section className="py-36 pl-32 pr-12 max-w-7xl mx-auto relative z-10 border-t border-[#1e222b]">
        <div className="flex justify-between items-baseline pb-4 mb-20 border-b border-[#1e222b]">
          <h3 className="text-lg font-bold uppercase tracking-tight text-white">
            // FACTORY_BATCH_DATA
          </h3>
          <span className="text-[10px] text-[#7e848c]">
            ALLOCATION // SYSTEM_2026
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              tag: "ANISOTROPIC_KNIT",
              title: "Variable Thread Lattice",
              spec: "Zonal Tension Adjustments Mapping",
            },
            {
              tag: "CARBON_SHANK",
              title: "Decoupled Propulsion Core",
              spec: "High-Deflection Response Geometry",
            },
            {
              tag: "HEX_TREAD",
              title: "Asymmetric Traction Matrix",
              spec: "Multi-Angle Traction Configuration",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-[#0f1115] border border-[#1e222b] p-6 hover:border-[#ff5500] transition-colors duration-500 group flex flex-col justify-between h-44"
            >
              <div className="flex justify-between items-center text-[9px]">
                <span className="text-[#ff5500] font-bold">{item.tag}</span>
                <span className="text-[#7e848c]">0{idx + 1}</span>
              </div>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-1 group-hover:text-[#ff5500] transition-colors">
                  {item.title}
                </h4>
                <p className="text-[10px] text-[#7e848c] uppercase tracking-widest leading-normal">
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
