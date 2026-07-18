"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Maximize2, Compass, Layers, ArrowUpRight } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ArchitecturalPavilion() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [activePlan, setActivePlan] = useState(0);

  // 1. Structural Beam Expansion Preloader Logic
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          gsap.to(".structural-loader", {
            clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)",
            duration: 1.4,
            ease: "power4.inOut",
            onComplete: () => setLoading(false),
          });
          return 100;
        }
        return prev + 5;
      });
    }, 20);
    return () => clearInterval(timer);
  }, []);

  // 2. GSAP Tectonic Plan Mask Reveal Mechanics
  useEffect(() => {
    if (loading) return;

    gsap.utils.toArray(".reveal-trigger").forEach((element: any) => {
      gsap.fromTo(
        element,
        { clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)" },
        {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          duration: 1.2,
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, [loading]);

  return (
    <main
      ref={containerRef}
      className="relative bg-[#fafafd] text-[#111112] min-h-screen font-mono antialiased selection:bg-[#111112] selection:text-white overflow-x-hidden"
    >
      {/* 1. STRUCTURAL BEAM EXPANSION PRELOADER */}
      {loading && (
        <div className="structural-loader fixed inset-0 z-[999] bg-[#111112] flex flex-col justify-between p-12">
          <div className="flex justify-between text-[10px] uppercase tracking-[0.3em] text-[#fafafd]/40">
            <span>Spatial Form Beam Array</span>
            <span>Tectonic Pour // 2026</span>
          </div>
          <div className="text-left">
            <h1 className="text-6xl md:text-[9rem] font-sans font-black text-[#fafafd] tracking-tighter leading-none">
              {(progress * 1.8).toFixed(0)}m MASK
            </h1>
          </div>
          <div className="text-[9px] text-[#fafafd]/30 tracking-widest uppercase">
            // monitoring_cantilever_deflection_indexes_ok
          </div>
        </div>
      )}

      {/* Rigid Structural Horizon Framing Outlines */}
      <div className="fixed inset-8 border border-[#111112]/5 pointer-events-none z-40" />
      <div className="fixed left-36 top-0 bottom-0 w-[1px] bg-[#111112]/5 pointer-events-none z-0" />

      {/* Museum-Grade Top Deck Navigation */}
      <nav className="fixed top-12 left-44 right-16 z-40 flex justify-between items-center text-[10px] tracking-[0.4em] uppercase text-[#111112]">
        <span className="font-bold flex items-center gap-2">
          <span className="w-2 h-2 rounded-none bg-[#111112]" /> Monolith Studio
          // Node_27
        </span>
        <div className="hidden md:flex space-x-12 text-[#111112]/40">
          <span>Pavilions</span>
          <span>Massing Studies</span>
        </div>
      </nav>

      {/* Asymmetric Tectonic Hero Stage */}
      <section className="relative min-h-screen w-full flex flex-col justify-between pl-44 pr-16 pt-48 pb-16 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full items-start">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-xs uppercase tracking-[0.4em] text-[#111112] font-bold block">
              // CANTONMENT_STUDY_027
            </span>
            <h1 className="text-5xl md:text-[8.5rem] font-sans font-black tracking-tighter leading-[0.8] uppercase text-[#111112]">
              Monolithic <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#111112] via-[#111112]/30 to-transparent">
                Cantilevers
              </span>
            </h1>
          </div>
          <div className="lg:col-span-4 lg:pt-8 border-t border-[#111112]/10 pt-6">
            <p className="text-xs text-[#111112]/60 leading-relaxed tracking-wider uppercase">
              Casting high-load structural surfaces via refined computational
              grids. We cross-link low-iron structural glass spans, raw volcanic
              limestone, and post-tensioned overhead masses to yield balanced
              environmental lines.
            </p>
          </div>
        </div>

        {/* Dynamic Interactive Presentation Platform Showcase */}
        <div className="w-full h-[50vh] mt-20 border border-[#111112]/10 bg-[#ffffff] relative p-8 flex flex-col justify-between overflow-hidden shadow-sm">
          <div className="flex justify-between text-[9px] text-[#111112]/40">
            <span>[ VOLUMETRIC_SUBTRACTION_STREAM ]</span>
            <span className="text-[#111112]">// MODEL: MASS_VOID</span>
          </div>

          {/* Morphing Dynamic Framework Representation Component */}
          <div className="relative w-full h-36 flex items-center justify-center pointer-events-none">
            <div
              className="w-56 h-32 border border-dashed border-[#111112]/30 rounded-none transition-all duration-700 ease-out flex items-center justify-center"
              style={{
                transform: `rotate(${activePlan * 90}deg) scale(${activePlan === 1 ? 1.1 : 1})`,
              }}
            >
              <span className="text-[8px] text-[#111112]/30">
                [ STRUCT_ARRAY_0{activePlan + 1} ]
              </span>
            </div>
          </div>

          <div className="flex justify-between text-[9px] text-[#111112]/40 border-t border-[#111112]/5 pt-3">
            <span>AXIS: STABLE</span>
            <span>SYSTEM_NODE: ONLINE</span>
          </div>
        </div>
      </section>

      {/* Tabular Performance Configuration Specs Array */}
      <section className="py-40 pl-44 pr-16 max-w-7xl mx-auto relative z-10 border-t border-[#111112]/10">
        <div className="flex justify-between items-baseline pb-4 mb-20 border-b border-[#111112]/10">
          <h3 className="text-lg font-bold uppercase tracking-tight text-[#111112]">
            // STRUCTURAL_BATCH_RELEASES
          </h3>
          <span className="text-[10px] text-[#111112]/30">
            SERIES // ATELIER_2026
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              tag: "ISOTROPIC_GLASS",
              title: "Low-Iron Structural Span",
              spec: "Prismatic Transparency Field Arrays",
            },
            {
              tag: "VOLCANIC_BASE",
              title: "Milled Limestone Chassis",
              spec: "High-Density Ground Anchor System",
            },
            {
              tag: "TENSION_SLAB",
              title: "Post-Tensioned Cantilever",
              spec: "Asymmetric Balanced Weight Profile",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              onClick={() => setActivePlan(idx)}
              className={`bg-[#ffffff] border p-6 hover:border-[#111112] transition-colors duration-500 group flex flex-col justify-between h-44 shadow-sm ${activePlan === idx ? "border-[#111112]" : "border-[#111112]/10"}`}
            >
              <div className="flex justify-between items-center text-[9px]">
                <span className="text-[#111112] font-bold">{item.tag}</span>
                <span className="text-[#111112]/30">0{idx + 1}</span>
              </div>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#111112] mb-1 flex items-center justify-between">
                  {item.title} <ArrowUpRight className="w-3.5 h-3.5" />
                </h4>
                <p className="text-[10px] text-[#111112]/50 uppercase tracking-widest leading-normal">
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
