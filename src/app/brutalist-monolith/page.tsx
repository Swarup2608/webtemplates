"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function BrutalistMonolith() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);

  // 1. Volumetric Shifting Concrete Preloader
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          gsap.to(".monolith-loader", {
            clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
            duration: 1.5,
            ease: "power4.inOut",
            onComplete: () => setLoading(false),
          });
          return 100;
        }
        return prev + 5;
      });
    }, 25);
    return () => clearInterval(timer);
  }, []);

  // 2. GSAP Tectonic Parallax Mechanics
  useEffect(() => {
    if (loading) return;

    gsap.utils.toArray(".tectonic-panel").forEach((panel: any) => {
      gsap.fromTo(
        panel,
        { y: 80, opacity: 0 },
        {
          y: -40,
          opacity: 1,
          scrollTrigger: {
            trigger: panel,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        },
      );
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, [loading]);

  return (
    <main
      ref={containerRef}
      className="relative bg-[#ebebe8] text-[#191a1b] min-h-screen font-sans antialiased selection:bg-[#191a1b] selection:text-white overflow-x-hidden"
    >
      {/* 1. VOLUMETRIC CONCRETE SLAB PRELOADER */}
      {loading && (
        <div className="monolith-loader fixed inset-0 z-[999] bg-[#191a1b] flex flex-col justify-between p-12">
          <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-[#ebebe8]/50">
            <span>Volumetric Subtraction Engine</span>
            <span>Mass Index // 2026</span>
          </div>
          <div className="text-left">
            <h1 className="text-7xl md:text-[11rem] font-black text-[#ebebe8] tracking-tighter leading-none uppercase">
              {progress}% V_VOID
            </h1>
          </div>
          <div className="font-mono text-[9px] text-[#ebebe8]/30 tracking-widest uppercase">
            // measuring_cast_shadow_depths_stable
          </div>
        </div>
      )}

      {/* Hairline Structural Perimeter Layout Framework */}
      <div className="fixed inset-8 border border-[#191a1b]/10 pointer-events-none z-40" />
      <div className="fixed left-36 top-0 bottom-0 w-[1px] bg-[#191a1b]/10 pointer-events-none z-0" />

      {/* Museum-Grade Navigation Array */}
      <nav className="fixed top-12 left-44 right-16 z-40 flex justify-between items-center text-[10px] tracking-[0.4em] uppercase text-[#191a1b]">
        <span className="font-bold flex items-center gap-2">
          <span className="w-2 h-2 rounded-none bg-[#a3523b]" /> Atelier
          Monolith // Node_24
        </span>
        <div className="hidden md:flex space-x-12 text-[#191a1b]/40">
          <span>Tectonic Indexes</span>
          <span>Material Weight</span>
        </div>
      </nav>

      {/* Asymmetric Tectonic Hero Stage */}
      <section className="relative min-h-screen w-full flex flex-col justify-between pl-44 pr-16 pt-48 pb-16 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full items-start">
          <div className="lg:col-span-8">
            <span className="text-xs uppercase tracking-[0.4em] text-[#a3523b] font-mono block mb-6">
              // Volumetric Subtract Methods
            </span>
            <h1 className="text-5xl md:text-[8.5rem] font-black tracking-tighter leading-[0.8] uppercase text-[#191a1b]">
              Boardformed <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#191a1b] via-[#191a1b]/40 to-transparent">
                Masses
              </span>
            </h1>
          </div>
          <div className="lg:col-span-4 lg:pt-8 border-t border-[#191a1b]/10 pt-6">
            <p className="text-xs text-[#191a1b]/60 leading-relaxed tracking-wider uppercase">
              Fusing raw texture weight. We utilize custom heavy-pour concrete
              aggregates, extreme structural shadow framing, and seamless glass
              boundaries to construct geometric residential monoliths.
            </p>
          </div>
        </div>

        {/* Master Showcase Structural Frame Panel */}
        <div className="tectonic-panel w-full h-[52vh] mt-20 overflow-hidden relative border border-[#191a1b]/10 bg-[#191a1b]/5 rounded-none">
          <img
            src="https://cdn.shopify.com/s/files/1/0691/8363/5772/files/Natural_decor_element_600x600.png?v=1718781745"
            alt="Minimalist Concrete Architecture Showcase"
            className="w-full h-full object-cover grayscale opacity-70 mix-blend-multiply transition-transform duration-500 ease-out hover:scale-102"
          />
        </div>
      </section>

      {/* Tabular Tectonic Index Section */}
      <section className="py-40 pl-44 pr-16 max-w-7xl mx-auto relative z-10 border-t border-[#191a1b]/10">
        <div className="flex justify-between items-baseline pb-4 mb-24 border-b border-[#191a1b]/10">
          <h3 className="text-xl font-bold uppercase tracking-widest text-[#191a1b]">
            // PHYSICAL_ALLOCATIONS
          </h3>
          <span className="font-mono text-[10px] tracking-widest text-[#191a1b]/30">
            SERIES_VOID // 2026
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {[
            {
              id: "M_01",
              title: "The Obsidian Void",
              details: "Monolithic raw structural concrete slab massing.",
            },
            {
              id: "M_02",
              title: "Canyon Core Frame",
              details:
                "Asymmetric cantilever configuration balancing over rock fields.",
            },
            {
              id: "M_03",
              title: "Tectonic Slit Matrix",
              details:
                "Linear lighting incisions computed through massive load matrices.",
            },
          ].map((item, idx) => (
            <div key={idx} className="tectonic-panel space-y-6">
              <div className="aspect-[4/5] bg-[#191a1b]/5 border border-[#191a1b]/10 overflow-hidden relative group">
                <img
                  src="https://cdn.shopify.com/s/files/1/0691/8363/5772/files/Natural_decor_element_600x600.png?v=1718781745"
                  alt={item.title}
                  className="w-full h-full object-cover opacity-50 filter grayscale transition-all duration-700 group-hover:scale-105 group-hover:opacity-80 mix-blend-multiply"
                />
                <span className="absolute top-4 left-4 font-mono text-xs text-[#191a1b]/40">
                  {item.id}
                </span>
              </div>
              <div className="space-y-2">
                <h4 className="text-lg font-bold uppercase tracking-tight text-[#191a1b]">
                  {item.title}
                </h4>
                <p className="text-xs text-[#191a1b]/60 font-light leading-relaxed">
                  {item.details}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
