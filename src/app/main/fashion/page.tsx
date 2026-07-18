"use client";

import { useEffect, useRef, useState } from "react";

export default function HighFashionStudio() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);
  const [meshParams, setMeshParams] = useState({ rotateX: 0, rotateY: 0 });

  // Monitor scrolling metrics for parallax shifts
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

  // Compute localized coordinate matrices for perspective distortions
  const handleMeshMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.12;
    const y = (e.clientY - rect.top - rect.height / 2) * -0.12;
    setMeshParams({ rotateX: y, rotateY: x });
  };

  return (
    <main
      ref={containerRef}
      className="relative bg-[#0a0a0a] text-[#f5f5f7] overflow-x-hidden font-sans antialiased selection:bg-[#f5f5f7] selection:text-black"
    >
      {/* Perimeter Aesthetic Grid Line Rules */}
      <div className="fixed inset-0 pointer-events-none z-40 border-[16px] border-[#0a0a0a]" />
      <div className="fixed left-12 top-0 bottom-0 w-[1px] bg-[#1f1f23]/20 pointer-events-none z-0" />
      <div className="fixed right-12 top-0 bottom-0 w-[1px] bg-[#1f1f23]/20 pointer-events-none z-0" />

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden border-b border-[#1f1f23]/40">
        <div className="absolute top-12 left-16 font-mono text-[10px] uppercase tracking-[0.3em] text-[#86868b]">
          Collection Node // Autumn_Winter_2026
        </div>
        <div className="absolute top-12 right-16 font-mono text-[10px] uppercase tracking-[0.3em] text-[#86868b]">
          ATELIER_DEPTH // {(scrollProgress * 100).toFixed(0)}%
        </div>

        <div
          className="absolute inset-0 z-0 opacity-20 scale-105 transition-transform duration-700 ease-out"
          style={{ transform: `scale(${1 + scrollProgress * 0.08})` }}
        >
          <img
            src="https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQxeGK9BLzthK1uGigOShQilQBXlrdSFz0_AbSENB_Y2snKakMWEle4FXTw-c5Tqs1pesFQpNVhf7o_UZE"
            alt="Runway Backstage Atmosphere"
            className="w-full h-full object-cover grayscale"
          />
        </div>

        <div className="relative z-10 text-center px-4 max-w-6xl">
          <span className="text-xs uppercase tracking-[0.5em] text-[#aeaea5] block mb-6">
            Bespoke Digital Atelier
          </span>
          <h1 className="text-6xl md:text-[8.5rem] font-serif font-light tracking-tighter leading-[0.85] uppercase mb-10 text-white">
            Monolithic <br />
            <span className="italic font-normal text-[#c5c5b8]">
              Silhouettes
            </span>
          </h1>
          <p className="text-xs max-w-xs mx-auto text-[#86868b] leading-relaxed tracking-widest uppercase font-light">
            Deconstructing textile architecture through computational structural
            parameters.
          </p>
        </div>
      </section>

      {/* Interactive 3D Mesh Core Section */}
      <section className="py-36 max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex justify-between items-baseline border-b border-[#1f1f23] pb-6 mb-20">
          <h3 className="text-3xl font-serif font-light uppercase text-white tracking-tight">
            Active Releases
          </h3>
          <span className="font-mono text-[10px] text-[#86868b]">
            // COMPUTE_ARCHIVE
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Interface Menu Selector */}
          <div className="lg:col-span-5 space-y-4">
            {[
              {
                id: "01",
                name: "Asymmetric Shell Matrix",
                structuralCost: "$1,850",
              },
              {
                id: "02",
                name: "Kinetic Drape Trench",
                structuralCost: "$3,400",
              },
              {
                id: "03",
                name: "Parametric Knit Core",
                structuralCost: "$1,200",
              },
            ].map((prod, idx) => (
              <div
                key={idx}
                onMouseEnter={() => setHoveredProduct(idx)}
                onMouseLeave={() => setHoveredProduct(null)}
                className={`p-8 border cursor-pointer transition-all duration-500 ${hoveredProduct === idx ? "border-white bg-[#111113]" : "border-[#1f1f23] hover:border-[#3a3a40]"}`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <span className="font-mono text-[9px] text-[#86868b] block mb-1">
                      PIECE_INDEX_0{prod.id}
                    </span>
                    <h4 className="text-xl font-serif text-white uppercase tracking-tight">
                      {prod.name}
                    </h4>
                  </div>
                  <span className="font-mono text-sm text-[#c5c5b8]">
                    {prod.structuralCost}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Core Display Grid Frame */}
          <div
            onMouseMove={handleMeshMove}
            onMouseLeave={() => setMeshParams({ rotateX: 0, rotateY: 0 })}
            className="lg:col-span-7 h-[60vh] bg-[#111113] border border-[#1f1f23] rounded p-8 flex flex-col justify-between overflow-hidden relative group cursor-crosshair [perspective:1200px]"
          >
            <div className="flex justify-between font-mono text-[9px] text-[#86868b] z-10 uppercase tracking-widest">
              <span>[ MESH_RENDER_VIEWPORT ]</span>
              <span>
                ROT_X: {meshParams.rotateX.toFixed(1)}° // ROT_Y:{" "}
                {meshParams.rotateY.toFixed(1)}°
              </span>
            </div>

            {/* Dynamic Mesh Transform Block Layer Simulation */}
            <div
              className="absolute inset-0 flex items-center justify-center transition-transform duration-200 ease-out pointer-events-none"
              style={{
                transform: `rotateX(${meshParams.rotateX}deg) rotateY(${meshParams.rotateY}deg)`,
              }}
            >
              <div
                className={`w-72 h-[45vh] border border-white/10 bg-[#0a0a0b] flex flex-col justify-between p-4 rounded shadow-[0_30px_60px_rgba(0,0,0,0.7)] transition-all duration-500 transform ${hoveredProduct !== null ? "scale-105 border-white/20" : "scale-100"}`}
              >
                <div className="w-full h-full bg-[#121214] border border-[#1f1f23] rounded relative overflow-hidden">
                  <img
                    src="https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQxeGK9BLzthK1uGigOShQilQBXlrdSFz0_AbSENB_Y2snKakMWEle4FXTw-c5Tqs1pesFQpNVhf7o_UZE"
                    alt="Active Collection Frame"
                    className="w-full h-full object-cover filter brightness-90 group-hover:scale-110 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 font-mono text-[9px] text-[#c5c5b8] tracking-widest">
                    {hoveredProduct !== null
                      ? `LIVE_CORE // MODE_0${hoveredProduct + 1}`
                      : "WAITING_SELECTION"}
                  </span>
                </div>
              </div>
            </div>

            <div className="font-mono text-[9px] text-[#86868b] flex justify-between items-center border-t border-[#1f1f23] pt-4 z-10 tracking-widest">
              <span>ACTIVE_LAYER // DIGITAL</span>
              <span className="text-white">SYS_MODE: COMPUTE</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contract / Acquisition Options */}
      <section className="py-32 bg-[#111113] border-t border-[#1f1f23]/60">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { tier: "Virtual Asset Suite", cost: "$950", spec: "Mesh Access" },
            {
              tier: "Physical Spec Build",
              cost: "$4,500+",
              spec: "Custom Mill",
            },
            {
              tier: "Collaborative Vanguard",
              cost: "Custom",
              spec: "1 of 1 Build",
            },
          ].map((tier, idx) => (
            <div
              key={idx}
              className="bg-[#0a0a0a] border border-[#1f1f23] p-8 flex flex-col justify-between group hover:border-white transition-colors"
            >
              <div>
                <h4 className="text-sm font-bold uppercase text-white font-mono tracking-wider mb-2">
                  {tier.tier}
                </h4>
                <p className="text-xs text-[#86868b] font-light leading-relaxed mb-6">
                  Securing full parametric compliance metrics configured
                  explicitly for runtime graphic environments.
                </p>
              </div>
              <div>
                <span className="font-mono text-[10px] text-[#c5c5b8] bg-[#111113] px-2 py-0.5 rounded border border-[#1f1f23]">
                  {tier.spec}
                </span>
                <div className="text-2xl font-mono text-white mt-6 mb-4">
                  {tier.cost}
                </div>
                <button className="w-full py-3 bg-[#111113] border border-[#1f1f23] text-xs font-mono uppercase text-[#c5c5b8] hover:bg-white hover:text-black transition-colors">
                  Transmit Order Pipeline
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
