"use client";

import { useEffect, useRef, useState } from "react";

export default function CyberneticHorology() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [activeSpec, setActiveSpec] = useState(0);
  const [scrollPercent, setScrollPercent] = useState(0);

  // Track scroll position to power the 3D scroll-decompression effect
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const totalHeight =
        containerRef.current.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      setScrollPercent(
        totalHeight > 0 ? (currentScroll / totalHeight) * 100 : 0,
      );
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Compute multi-axis mouse parallax for the main mechanical visual token
  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const x = (clientX - window.innerWidth / 2) * 0.05;
    const y = (clientY - window.innerHeight / 2) * 0.05;
    setRotation({ x, y });
  };

  return (
    <main
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative bg-[#050505] text-[#e5e5e5] overflow-x-hidden font-mono selection:bg-[#ff3b30] selection:text-white"
    >
      {/* Precision Frame Overlay Lines */}
      <div className="fixed inset-0 pointer-events-none z-40 border-[12px] border-[#050505] mix-blend-difference" />
      <div className="fixed top-0 left-1/4 w-[1px] h-full bg-[#1c1c1e]/30 pointer-events-none z-0" />
      <div className="fixed top-0 left-3/4 w-[1px] h-full bg-[#1c1c1e]/30 pointer-events-none z-0" />

      {/* Hero Section: The Mechanical Matrix */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden border-b border-[#1c1c1e]">
        {/* Dynamic Telemetry HUD */}
        <div className="absolute top-8 left-8 text-[10px] text-[#8e8e93] space-y-1 z-30">
          <div>CHRONO_LABS // ALPHA_03</div>
          <div>SYSTEM_STATUS: STABLE</div>
        </div>
        <div className="absolute top-8 right-8 text-[10px] text-[#8e8e93] text-right space-y-1 z-30">
          <div>SYS_TIME: 14:10:28</div>
          <div>SCROLL_DEPTH: {Math.round(scrollPercent)}%</div>
        </div>

        {/* Core Mechanical Visual Token with Multi-Axis Mouse Depth */}
        <div
          className="absolute w-[80vw] h-[80vw] max-w-[500px] max-h-[500px] border border-[#2c2c2e]/60 rounded-full flex items-center justify-center transition-transform duration-300 pointer-events-none z-10"
          style={{
            transform: `rotateX(${rotation.y}deg) rotateY(${rotation.x}deg)`,
          }}
        >
          {/* Outer Layer: Calibrated Rotational Ring */}
          <div className="absolute inset-4 border border-dashed border-[#ff3b30]/30 rounded-full animate-[spin_40s_linear_infinite]" />

          {/* Mid Layer: Escapement Framework Layout */}
          <div className="absolute inset-16 border border-[#2c2c2e] rounded-full flex items-center justify-center">
            <div className="w-1 h-32 bg-[#ff3b30] opacity-80 rounded transform origin-center animate-[spin_60s_linear_infinite]" />
          </div>

          {/* Inner Core: Physical Mesh Simulation Box */}
          <div className="w-24 h-24 bg-[#0a0a0c] border-2 border-white/20 rounded-md flex items-center justify-center shadow-[0_0_50px_rgba(255,59,48,0.05)]">
            <span className="text-[9px] text-[#ff3b30] tracking-widest animate-pulse">
              CORE
            </span>
          </div>
        </div>

        {/* Central Typographic Overlay */}
        <div className="relative z-20 text-center px-4">
          <h1 className="text-5xl md:text-8xl font-sans font-black tracking-tighter uppercase leading-none text-white mix-blend-difference mb-4">
            Chronograph <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e5e5e5] via-[#8e8e93] to-[#2c2c2e]">
              Tactics
            </span>
          </h1>
          <p className="text-xs max-w-sm mx-auto text-[#8e8e93] leading-relaxed tracking-wider">
            Deconstructing spatial mechanics into bespoke, micro-calibrated
            horological objects engineered for extreme durability.
          </p>
        </div>
      </section>

      {/* About Section: The Technical Grid */}
      <section className="py-32 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-b border-[#1c1c1e]">
        <div className="lg:col-span-4 space-y-4">
          <span className="text-[10px] uppercase text-[#ff3b30] tracking-widest">
            // SPECIFICATION SHEET
          </span>
          <h2 className="text-3xl font-sans font-bold uppercase tracking-tight text-white">
            The Caliber Matrix
          </h2>
        </div>

        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8 text-xs text-[#8e8e93] leading-relaxed">
          <p>
            Operating inside standard laboratory vacuum cleanrooms, our horology
            engineers challenge traditional timepiece construction. We discard
            superfluous decorative metals in pursuit of strict kinetic function.
          </p>
          <p>
            Every watch chassis is milled from high-density aerospace grade
            carbon blocks, shielding the interior electromagnetic gears from
            gravity shifts, spatial drops, and extreme weather variances.
          </p>
        </div>
      </section>

      {/* Interactive Product & Decompression Scroll Layout */}
      <section className="py-32 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Spec Explanations (Interactive Controls) */}
          <div className="lg:col-span-5 space-y-4">
            {[
              {
                id: "01",
                name: "Titanium Chassis Core",
                desc: "Monolithic protective enclosure milled to 0.002mm engineering tolerances.",
              },
              {
                id: "02",
                name: "Magnetic Escapement Module",
                desc: "Frictionless gear interface leveraging active repulsive physics fields.",
              },
              {
                id: "03",
                name: "Laser-Fused Sapphire Crystal",
                desc: "Scratch-immune outer optical interface with double anti-reflective masks.",
              },
            ].map((spec, idx) => (
              <div
                key={idx}
                onClick={() => setActiveSpec(idx)}
                className={`p-6 border cursor-pointer transition-all duration-300 ${activeSpec === idx ? "border-[#ff3b30] bg-[#0a0a0c]" : "border-[#1c1c1e] hover:border-[#2c2c2e]"}`}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bold text-white uppercase">
                    {spec.name}
                  </span>
                  <span
                    className={`text-[10px] ${activeSpec === idx ? "text-[#ff3b30]" : "text-[#48484a]"}`}
                  >
                    [SELECT_0{idx + 1}]
                  </span>
                </div>
                <p className="text-xs text-[#8e8e93] leading-relaxed">
                  {spec.desc}
                </p>
              </div>
            ))}
          </div>

          {/* 3D Scroll Decompression Visualizer Frame */}
          <div className="lg:col-span-7 h-[60vh] bg-[#0a0a0c] border border-[#1c1c1e] relative rounded p-8 flex flex-col justify-between overflow-hidden group">
            <div className="flex justify-between text-[10px] text-[#48484a]">
              <span>[ DECOMPRESSION_MODEL_RENDER ]</span>
              <span>
                GAP_EXPANSION_RATE: {(scrollPercent * 0.4).toFixed(2)}mm
              </span>
            </div>

            {/* Dynamic Mechanical Exploded Layout Layer Simulation */}
            <div className="relative w-full h-64 flex flex-col items-center justify-center">
              <div
                className="w-40 h-8 border border-white/20 bg-[#1c1c1e] rounded absolute transition-transform duration-200 shadow-xl flex items-center justify-center"
                style={{
                  transform: `translateY(-${scrollPercent * 0.8}px) rotate(${scrollPercent * 0.1}deg)`,
                }}
              >
                <span className="text-[9px] text-[#48484a]">
                  [ SAPPHIRE_CRYSTAL_MASK ]
                </span>
              </div>
              <div
                className="w-44 h-12 border border-[#ff3b30]/40 bg-[#0d0d10] rounded absolute transition-transform duration-200 shadow-xl z-20 flex items-center justify-center"
                style={{ transform: `rotate(-${scrollPercent * 0.05}deg)` }}
              >
                <span className="text-[10px] text-white font-sans uppercase">
                  Caliber X-01
                </span>
              </div>
              <div
                className="w-36 h-8 border border-white/10 bg-[#141417] rounded absolute transition-transform duration-200 shadow-xl flex items-center justify-center"
                style={{
                  transform: `translateY(${scrollPercent * 0.8}px) rotate(${scrollPercent * 0.2}deg)`,
                }}
              >
                <span className="text-[9px] text-[#48484a]">
                  [ BASEPLATE_MATRIX ]
                </span>
              </div>
            </div>

            <div className="text-[10px] text-[#8e8e93] flex justify-between items-center border-t border-[#1c1c1e] pt-4">
              <span>ACTIVE_SPEC: 0{activeSpec + 1}</span>
              <span className="text-[#ff3b30] animate-pulse">
                // KINETIC_LIVE
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing / Investment Options Matrix */}
      <section className="py-32 border-t border-b border-[#1c1c1e] bg-[#0a0a0c]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-[10px] uppercase text-[#ff3b30] tracking-widest block mb-2">
              // COMMISSIONS
            </span>
            <h2 className="text-4xl font-sans font-bold uppercase tracking-tight text-white">
              Batch Output Allocations
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                series: "Series Alpha // Carbon",
                price: "CHF 14,500",
                quantity: "Limited to 25 Pieces",
                details:
                  "Raw industrial carbon structure, explicit open-heart balance mechanics, matte stealth finish parameters.",
              },
              {
                series: "Series Beta // Mag-Lev",
                price: "CHF 28,000",
                quantity: "Limited to 10 Pieces",
                details:
                  "Magnetic repulsive levitation escapement interface, clear crystalline chassis elements, zero friction metrics.",
              },
              {
                series: "Custom Laboratory Spec",
                price: "Upon Application",
                quantity: "1 of 1 Commissions",
                details:
                  "Bespoke telemetry tracking modules, custom case engineering configuration, hand-milled composite alloys.",
              },
            ].map((tier, idx) => (
              <div
                key={idx}
                className="bg-[#050505] border border-[#1c1c1e] p-8 flex flex-col justify-between group hover:border-[#ff3b30]/50 transition-colors duration-500"
              >
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-xs text-white font-bold uppercase">
                      {tier.series}
                    </span>
                    <span className="text-[9px] bg-[#1c1c1e] text-[#ff3b30] px-2 py-0.5 rounded">
                      {tier.quantity}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#8e8e93] leading-relaxed mb-8">
                    {tier.details}
                  </p>
                </div>
                <div>
                  <div className="text-xl font-bold border-t border-[#1c1c1e] pt-4 mb-6 text-white">
                    {tier.price}
                  </div>
                  <button className="w-full py-3 bg-[#0a0a0c] hover:bg-[#ff3b30] border border-[#1c1c1e] hover:border-[#ff3b30] hover:text-white text-[10px] uppercase font-bold tracking-widest transition-all duration-300">
                    Submit Laboratory Brief
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Secure Inquiries Interface */}
      <section className="py-40 max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-6xl font-sans font-black uppercase tracking-tight mb-6 text-white">
          Secure Allocation Tunnel
        </h2>
        <p className="text-xs text-[#8e8e93] max-w-md mx-auto leading-relaxed mb-12">
          Verify digital keys and register allocations directly inside the
          central core matrix database.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center w-full max-w-lg mx-auto">
          <input
            type="text"
            placeholder="ENCRYPTED_SIGNATURE_KEY"
            className="bg-[#0a0a0c] border border-[#1c1c1e] text-[10px] px-6 py-4 w-full text-white tracking-widest focus:outline-none focus:border-[#ff3b30] transition-colors rounded"
          />
          <button className="bg-[#ff3b30] text-white px-8 py-4 text-[10px] uppercase tracking-widest font-bold hover:bg-[#df2c22] transition-colors whitespace-nowrap rounded">
            Transmit Verification
          </button>
        </div>
      </section>
    </main>
  );
}
