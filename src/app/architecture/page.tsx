"use client";

import { useEffect, useRef, useState } from "react";

export default function LuxuryArchitecture() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Monitor layout navigation depth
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
      className="relative bg-[#09090b] text-[#fafafa] overflow-x-hidden font-sans selection:bg-white selection:text-black"
    >
      {/* Structural Perimeter Frame */}
      <div className="fixed inset-0 pointer-events-none z-50 border-[12px] border-[#09090b]" />

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden border-b border-[#27272a]/40">
        {/* Monolithic Backdrop Layer */}
        <div
          className="absolute inset-0 z-0 transition-transform duration-700 ease-out scale-105"
          style={{
            transform: `scale(${1 + scrollProgress * 0.1}) translateY(${scrollProgress * 50}px)`,
          }}
        >
          <img
            src="https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcTq_QtFrxKMhmFgOLUYzhOZmNak_VaGlvvNf_pqeSN759oea9dp29vQ8Iz7h-FWfnPYgOarjZzufnuAWLM"
            alt="Monolithic Architectural Silhouette"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent z-10" />

        <div className="relative z-20 w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-6">
            <span className="block text-xs uppercase tracking-[0.6em] text-[#a1a1aa] font-mono">
              // STUDIO_KINESIS // MONOLITH_SERIES
            </span>
            <h1 className="text-5xl md:text-8xl font-light tracking-tighter leading-[0.9] uppercase text-white">
              Volumetric <br />
              <span className="italic font-serif font-normal text-[#d4d4d8]">
                Silences
              </span>
            </h1>
          </div>
        </div>
      </section>

      {/* Tectonic Manifesto Line */}
      <section className="py-40 bg-[#09090b] relative overflow-hidden border-b border-[#27272a]/40">
        <div
          className="whitespace-nowrap flex text-[12vw] font-black tracking-tighter text-[#18181b] select-none pointer-events-none leading-none uppercase transition-transform duration-300"
          style={{ transform: `translateX(-${scrollProgress * 20}%)` }}
        >
          Tectonic Purity • Structural Void • Tectonic Purity
        </div>

        <div className="max-w-5xl mx-auto px-6 mt-16 grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
          <h2 className="text-2xl md:text-3xl font-light leading-tight text-white">
            We operate within the spatial vacuum between radical architecture
            and tectonic balance.
          </h2>
          <div className="text-sm text-[#a1a1aa] space-y-6 font-light leading-relaxed">
            <p>
              By fusing raw cast-concrete configurations with structural glass
              installations, we dissolve the boundaries separating interior
              secure zones from volatile external landscapes.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Project Showcase Grid */}
      <section className="py-36 max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-baseline border-b border-[#27272a] pb-6 mb-16">
          <h3 className="text-3xl font-light uppercase tracking-tight">
            Active Blueprint Allocations
          </h3>
          <span className="font-mono text-xs text-[#71717a]">
            // CAPTURE_INDEX
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            {[
              { title: "The Obsidian Pavilion", locale: "Reykjavík, IS" },
              { title: "Canyon Core Residence", locale: "Utah, USA" },
              { title: "Monolith Coast Complex", locale: "Oaxaca, MX" },
            ].map((item, idx) => (
              <div
                key={idx}
                onMouseEnter={() => setHoveredIndex(idx)}
                className={`p-6 border transition-all duration-300 cursor-pointer ${hoveredIndex === idx ? "border-white bg-[#18181b]" : "border-[#27272a]"}`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-mono text-xs text-[#52525b]">
                    0{idx + 1}
                  </span>
                  <h4 className="text-lg font-light uppercase text-white">
                    {item.title}
                  </h4>
                  <span className="text-xs text-[#71717a]">{item.locale}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Spatial Frame Viewport */}
          <div className="lg:col-span-7 h-[55vh] bg-[#141416] border border-[#27272a] rounded relative overflow-hidden group">
            <img
              src="https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcTq_QtFrxKMhmFgOLUYzhOZmNak_VaGlvvNf_pqeSN759oea9dp29vQ8Iz7h-FWfnPYgOarjZzufnuAWLM"
              alt="Structural Preview Matrix"
              className="w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute top-4 left-4 font-mono text-[10px] bg-[#09090b] border border-[#27272a] px-3 py-1 rounded">
              [ MATRIX_VIEWPORT_RENDER ]
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Commission Retainers */}
      <section className="py-32 bg-[#141416] border-t border-[#27272a]/60">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              tier: "Conceptual Strategy",
              price: "$25,000",
              desc: "Complete structural mapping layouts and interior lighting iterations.",
            },
            {
              tier: "Execution Architecture",
              price: "$85,000",
              desc: "Continuous design oversight, structural engineering coordination, and procurement.",
            },
            {
              tier: "Bespoke Scoping",
              price: "$40,000",
              desc: "Custom structural metalwork drafts and primitive furniture design maps.",
            },
          ].map((tier, idx) => (
            <div
              key={idx}
              className="bg-[#09090b] border border-[#27272a] p-8 flex flex-col justify-between group hover:border-white transition-colors"
            >
              <div>
                <h4 className="text-md uppercase tracking-wider text-white mb-2">
                  {tier.tier}
                </h4>
                <p className="text-xs text-[#a1a1aa] leading-relaxed mb-8 font-light">
                  {tier.desc}
                </p>
              </div>
              <div>
                <div className="text-2xl font-mono text-white mb-6 border-t border-[#27272a] pt-4">
                  {tier.price}
                </div>
                <button className="w-full py-3 bg-[#18181b] hover:bg-white text-xs font-mono uppercase border border-[#27272a] hover:text-black transition-colors">
                  Secure Allocation Slot
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
