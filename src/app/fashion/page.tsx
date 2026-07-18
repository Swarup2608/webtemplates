"use client";

import { useEffect, useRef, useState } from "react";

export default function HighFashionStudio() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);
  const [meshParams, setMeshParams] = useState({ rotateX: 0, rotateY: 0 });

  // Monitor document scrolling for parallax conversions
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

  // Multi-axis physical canvas simulation for active hover frames
  const handleMeshMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.15;
    const y = (e.clientY - rect.top - rect.height / 2) * -0.15;
    setMeshParams({ rotateX: y, rotateY: x });
  };

  return (
    <main
      ref={containerRef}
      className="relative bg-[#0a0a0a] text-[#f5f5f7] overflow-x-hidden font-sans antialiased selection:bg-[#f5f5f7] selection:text-black"
    >
      {/* Editorial Grid Backdrop Layout lines */}
      <div className="fixed inset-0 pointer-events-none z-40 border-[16px] border-[#0a0a0a]" />
      <div className="fixed left-12 top-0 bottom-0 w-[1px] bg-[#1f1f23]/30 pointer-events-none z-0" />
      <div className="fixed right-12 top-0 bottom-0 w-[1px] bg-[#1f1f23]/30 pointer-events-none z-0" />

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden border-b border-[#1f1f23]/40">
        <div className="absolute top-12 left-16 font-mono text-[10px] uppercase tracking-[0.3em] text-[#86868b]">
          Collection Node // Autumn_Winter_2026
        </div>
        <div className="absolute top-12 right-16 font-mono text-[10px] uppercase tracking-[0.3em] text-[#86868b]">
          INDEX_PROG // {(scrollProgress * 100).toFixed(0)}%
        </div>

        {/* Dynamic Center Backdrop Scale Layer */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#121214] via-[#0a0a0a] to-[#1a1a1c] opacity-30 transition-transform duration-700 pointer-events-none"
          style={{ transform: `scale(${1 + scrollProgress * 0.1})` }}
        />

        <div className="relative z-10 text-center px-4 max-w-6xl">
          <span className="text-xs uppercase tracking-[0.5em] text-[#aeaea5] block mb-6">
            Bespoke Digital Atelier
          </span>
          <h1 className="text-6xl md:text-[9rem] font-serif font-light tracking-tighter leading-[0.8] uppercase mb-10 text-white">
            Monolithic <br />
            <span className="italic font-normal text-[#c5c5b8]">
              Silhouettes
            </span>
          </h1>
          <p className="text-xs max-w-sm mx-auto text-[#86868b] leading-relaxed tracking-widest uppercase font-light">
            Deconstructing textile architecture via high-performance parametric
            engineering arrays.
          </p>
        </div>
      </section>

      {/* Manifesto Matrix Layout */}
      <section className="py-36 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10 border-b border-[#1f1f23]/40">
        <div className="lg:col-span-5 space-y-6">
          <span className="font-mono text-[10px] text-[#c5c5b8] block tracking-[0.4em]">
            // ATELIER_MANIFESTO
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-light uppercase tracking-tight text-white leading-[1.1]">
            Challenging spatial drape logic structures.
          </h2>
        </div>
        <div className="lg:col-span-7 font-sans text-sm text-[#86868b] font-light leading-loose tracking-wide grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
          <p>
            We reject mass production templates. Our laboratory crafts physical
            silhouettes alongside computational apparel models, utilizing
            variable weight algorithms to simulate flawless movement vectors
            across digital environments.
          </p>
          <p>
            Every piece undergoes hyper-detailed structural configuration
            mapping. By embedding specialized weave matrices, our fabrics shift
            optical reflection values dynamically based on incoming environment
            luminosity signals.
          </p>
        </div>
      </section>

      {/* Interactive 3D Product Mesh Scale Showcase */}
      <section className="py-36 max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-baseline border-b border-[#1f1f23] pb-8 mb-20">
          <h3 className="text-3xl font-serif font-light uppercase text-white tracking-tight">
            Active Releases
          </h3>
          <span className="font-mono text-[10px] text-[#86868b] tracking-widest">
            // ARCHIVE_SYSTEM
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Product Items List Menu */}
          <div className="lg:col-span-5 space-y-4">
            {[
              { id: "01", name: "Asymmetric Shell Matrix", price: "$1,850" },
              { id: "02", name: "Kinetic Drape Trench", price: "$3,400" },
              { id: "03", name: "Parametric Knit Core", price: "$1,200" },
            ].map((prod, idx) => (
              <div
                key={idx}
                onMouseEnter={() => setHoveredProduct(idx)}
                onMouseLeave={() => setHoveredProduct(null)}
                className={`p-8 border cursor-pointer transition-all duration-500 ${hoveredProduct === idx ? "border-white bg-[#111113]" : "border-[#1f1f23] hover:border-[#3a3a40]"}`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <span className="font-mono text-[10px] text-[#86868b] block mb-1">
                      DESIGN_PIECE_0{prod.id}
                    </span>
                    <h4 className="text-xl font-serif text-white uppercase tracking-tight">
                      {prod.name}
                    </h4>
                  </div>
                  <span className="font-mono text-sm text-[#c5c5b8]">
                    {prod.price}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Core Display Grid Frame */}
          <div
            onMouseMove={handleMeshMove}
            onMouseLeave={() => setMeshParams({ rotateX: 0, rotateY: 0 })}
            className="lg:col-span-7 h-[60vh] bg-[#111113] border border-[#1f1f23] rounded p-8 flex flex-col justify-between overflow-hidden relative group cursor-crosshair perspective-1000"
          >
            <div className="flex justify-between font-mono text-[9px] text-[#86868b] z-10 uppercase tracking-widest">
              <span>[ MESH_RENDER_VIEWPORT ]</span>
              <span>
                ANG_X: {meshParams.rotateX.toFixed(1)}° // ANG_Y:{" "}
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
                className={`w-64 h-80 border border-white/10 bg-[#0a0a0b] flex flex-col justify-between p-6 rounded shadow-[0_30px_60px_rgba(0,0,0,0.8)] transition-all duration-500 transform ${hoveredProduct !== null ? "scale-105 border-white/30" : "scale-100"}`}
              >
                <span className="font-mono text-[9px] text-[#86868b] uppercase tracking-wider">
                  {hoveredProduct !== null
                    ? `LIVE_RENDER_PIECE_0${hoveredProduct + 1}`
                    : "WAITING_SELECTION"}
                </span>
                <div className="w-full h-40 bg-[#121214] border border-[#1f1f23] rounded flex items-center justify-center relative overflow-hidden">
                  <div className="absolute w-12 h-12 border border-dashed border-[#c5c5b8]/40 rounded-full animate-spin" />
                  <span className="font-mono text-[9px] text-[#44444a] uppercase tracking-widest">
                    [ WIREFRAME_MESH ]
                  </span>
                </div>
                <span className="font-mono text-[9px] text-right text-[#c5c5b8] tracking-widest">
                  // CONFIG_STABLE
                </span>
              </div>
            </div>

            <div className="font-mono text-[9px] text-[#86868b] flex justify-between items-center border-t border-[#1f1f23] pt-4 z-10 tracking-widest">
              <span>ACTIVE_LAYER // DIGITAL</span>
              <span className="text-white">SYS_MODE: COMPUTE</span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing & Acquisition Matrix */}
      <section className="py-36 border-t border-b border-[#1f1f23]/60 bg-[#111113] relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-24">
            <span className="font-mono text-[10px] text-[#c5c5b8] tracking-0.4em block mb-3 uppercase">
              // COLLECTION_ALLOCATIONS
            </span>
            <h2 className="text-4xl font-serif font-light uppercase tracking-tight text-white">
              Acquisition Tiers
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                tier: "Digital Asset Access",
                cost: "$950",
                spec: "Virtual Core",
                desc: "Full decryption access codes for raw cloth engine mesh files optimized for integration across real-time graphic platforms.",
              },
              {
                tier: "Atelier Physical Spec",
                cost: "$4,500+",
                spec: "Hand Milled",
                desc: "Custom structural tailoring adjustments processed individually by label masters leveraging premium raw hardware alloys.",
              },
              {
                tier: "Creative Vanguard Scope",
                cost: "Custom Budget",
                spec: "1 of 1 Build",
                desc: "Collaborative structural architecture configurations creating exclusive media apparel matrices for spatial exhibitions.",
              },
            ].map((tier, idx) => (
              <div
                key={idx}
                className="bg-[#0a0a0a] border border-[#1f1f23] p-8 flex flex-col justify-between group hover:border-white transition-colors duration-500"
              >
                <div>
                  <div className="flex justify-between items-center mb-8 font-mono">
                    <span className="text-xs text-white font-bold uppercase tracking-wider">
                      {tier.tier}
                    </span>
                    <span className="text-[9px] text-[#c5c5b8] bg-[#111113] px-2 py-0.5 rounded border border-[#1f1f23]">
                      {tier.spec}
                    </span>
                  </div>
                  <p className="text-xs text-[#86868b] leading-relaxed mb-8 font-light tracking-wide">
                    {tier.desc}
                  </p>
                </div>
                <div>
                  <div className="text-2xl font-mono border-t border-[#1f1f23] pt-4 mb-6 text-white">
                    {tier.cost}
                  </div>
                  <button className="w-full py-4 bg-[#111113] hover:bg-white border border-[#1f1f23] hover:border-white hover:text-black font-mono text-xs uppercase font-bold tracking-widest transition-all duration-300">
                    Submit Order Corridor
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transmit Interface Secure Line */}
      <section className="py-44 max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-4xl md:text-6xl font-serif font-light uppercase tracking-tighter mb-6 text-white">
          Secure Interface Corridor
        </h2>
        <p className="font-mono text-xs text-[#86868b] max-w-sm mx-auto leading-relaxed uppercase tracking-wider mb-12">
          Verify encrypted signatures to authorize allocation distribution
          pipelines immediately.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center w-full max-w-lg mx-auto font-mono">
          <input
            type="text"
            placeholder="ATELIER_SIGN_KEY"
            className="bg-[#111113] border border-[#1f1f23] text-xs px-6 py-4 w-full text-white tracking-widest focus:outline-none focus:border-white transition-colors rounded-none"
          />
          <button className="bg-white text-black px-10 py-4 text-xs uppercase tracking-widest font-bold hover:bg-[#c5c5b8] transition-colors whitespace-nowrap rounded-none">
            Transmit Verification
          </button>
        </div>
      </section>
    </main>
  );
}
