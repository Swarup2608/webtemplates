"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function LuxuryArchitecture() {
  const containerRef = useRef<HTMLDivElement>(null);
  const horizontalRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeCanvasItem, setActiveCanvasItem] = useState<number | null>(null);

  // Track global scroll for fluid kinetic elements
  const { scrollYProgress } = useScroll({ target: containerRef });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
  });

  // Custom transform metrics for parallax text layers
  const textXOffset = useTransform(smoothProgress, [0, 0.4], ["0%", "-30%"]);
  const bgScale = useTransform(smoothProgress, [0, 0.3], [1, 1.15]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <main
      ref={containerRef}
      className="relative bg-[#09090b] text-[#fafafa] overflow-x-hidden font-sans selection:bg-[#fafafa] selection:text-black"
    >
      {/* Custom Kinetic Cursor Spot Mask */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-white pointer-events-none z-50 mix-blend-difference hidden md:block"
        animate={{ x: mousePos.x - 16, y: mousePos.y - 16 }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
      />

      {/* Hero Section: Editorial Split Grid with Kinetic Depth Reveal */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden border-b border-[#27272a]/40">
        <motion.div style={{ scale: bgScale }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#09090b]/80 z-10" />
          <div className="w-full h-full bg-gradient-to-tr from-[#18181b] via-[#09090b] to-[#27272a] opacity-60" />
        </motion.div>

        {/* Dynamic Asymmetric Layout Panels */}
        <div className="absolute inset-0 grid grid-cols-12 pointer-events-none z-10 opacity-10">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="border-r border-white/20 h-full w-full" />
          ))}
        </div>

        {/* Main Content Reveal */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-8">
            <div className="overflow-hidden">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="block text-xs uppercase tracking-[0.5em] text-[#a1a1aa]"
              >
                Studio Kinesis — Space Redefined
              </motion.span>
            </div>

            <h1 className="text-6xl md:text-8xl font-light tracking-tighter leading-[0.9] uppercase">
              Monolithic <br />
              <span className="font-serif italic font-normal text-[#e4e4e7]">
                Silences
              </span>
            </h1>
          </div>

          <div className="lg:col-span-5 relative mt-12 lg:mt-0">
            <motion.div
              initial={{
                clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
              }}
              animate={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
              transition={{
                duration: 1.4,
                ease: [0.76, 0, 0.24, 1],
                delay: 0.2,
              }}
              className="w-full h-[50vh] bg-[#18181b] border border-[#27272a] relative overflow-hidden p-6 flex flex-col justify-between group"
            >
              <span className="font-mono text-xs text-[#71717a]">
                // MODEL_088 // BRUTALIST_GLASS
              </span>
              <div className="w-full h-48 bg-[#09090b] border border-[#27272a] relative flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-[#27272a]/20 to-transparent group-hover:scale-110 transition-transform duration-700" />
                <span className="font-mono text-[10px] text-[#52525b]">
                  [ 3D MESH EMBED ]
                </span>
              </div>
              <p className="text-xs text-[#a1a1aa] leading-relaxed max-w-xs font-light">
                Constructing stark volumetric structural masses leveraging
                cast-shadow fields.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Manifesto: Large Kinetic Text Scroll Section */}
      <section className="py-40 bg-[#09090b] relative overflow-hidden border-b border-[#27272a]/40">
        <motion.div
          style={{ x: textXOffset }}
          className="whitespace-nowrap flex text-[15vw] font-black tracking-tighter text-[#18181b] select-none pointer-events-none leading-none uppercase"
        >
          Tectonic Purity • Structural Void • Tectonic Purity • Structural Void
        </motion.div>

        <div className="max-w-5xl mx-auto px-6 mt-16 grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
          <h2 className="text-3xl font-light leading-tight">
            We operate within the spatial vacuum between radical architecture
            and existential isolation.
          </h2>
          <div className="text-sm text-[#a1a1aa] space-y-6 font-light leading-relaxed">
            <p>
              Founded under the ethos of minimal subtraction, our studio designs
              high-end residential estates that prioritize material weight,
              absolute balance, and raw texture capture.
            </p>
            <p>
              By fusing heavy brutalist board-formed concrete configurations
              with seamless structural glass installations, we dissolve the
              boundaries between secure interiors and raw external terrain.
            </p>
          </div>
        </div>
      </section>

      {/* Orbitarium Interaction (Product / Project Showcase Grid) */}
      <section className="py-32 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-baseline border-b border-[#27272a] pb-8 mb-16">
          <h3 className="text-4xl font-light uppercase tracking-tight">
            Active Inquiries
          </h3>
          <span className="font-mono text-xs text-[#71717a]">
            // INDEX_2026
          </span>
        </div>

        <div className="space-y-4">
          {[
            {
              name: "The Obsidian Pavilion",
              locale: "Reykjavík, IS",
              area: "8,400 sq ft",
            },
            {
              name: "Canyon Core Residence",
              locale: "Utah, USA",
              area: "12,200 sq ft",
            },
            {
              name: "Monolith Coast Complex",
              locale: "Oaxaca, MX",
              area: "15,600 sq ft",
            },
            {
              name: "Glass Retainer Villa",
              locale: "Kyoto, JP",
              area: "6,100 sq ft",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setActiveCanvasItem(idx)}
              onMouseLeave={() => setActiveCanvasItem(null)}
              className="group relative border-b border-[#27272a] py-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-center cursor-none transition-colors duration-300 hover:bg-[#141416] px-4"
            >
              <div className="md:col-span-1 font-mono text-xs text-[#52525b] group-hover:text-white transition-colors">
                0{idx + 1}
              </div>
              <div className="md:col-span-5 text-2xl font-light group-hover:translate-x-2 transition-transform duration-300">
                {item.name}
              </div>
              <div className="md:col-span-3 text-sm text-[#71717a] group-hover:text-white transition-colors">
                {item.locale}
              </div>
              <div className="md:col-span-3 text-right font-mono text-xs text-[#52525b] group-hover:text-[#a1a1aa] transition-colors">
                {item.area}
              </div>

              {/* Float Orbit Asset Emulation */}
              {activeCanvasItem === idx && (
                <motion.div
                  layoutId="hover-box"
                  className="absolute right-[20%] z-30 w-44 h-56 bg-[#27272a] border border-white/20 hidden lg:flex flex-col justify-between p-3 rounded shadow-2xl pointer-events-none"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                >
                  <span className="font-mono text-[9px] text-[#a1a1aa] uppercase">
                    Orbit Asset Render
                  </span>
                  <div className="w-full h-32 bg-[#09090b] border border-[#3f3f46] rounded flex items-center justify-center">
                    <div className="w-4 h-4 border border-white rounded-full animate-ping" />
                  </div>
                  <span className="font-mono text-[9px] text-right text-[#52525b]">
                    // ACTIVE
                  </span>
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Pricing / Engagement Matrix */}
      <section className="py-32 bg-[#141416] border-t border-b border-[#27272a]/60">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-4xl font-light uppercase tracking-tight mb-4">
              Engagement Tiers
            </h2>
            <p className="text-xs text-[#a1a1aa] font-light tracking-wide leading-relaxed">
              We operate exclusively under unified contractual structures
              ensuring total aesthetic and conceptual control over architectural
              assets.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Conceptual Blueprinting",
                fee: "$25,000",
                timeline: "6-8 Weeks",
                note: "Complete structural strategy blueprints, digital lighting iterations, and full custom spatial layouts.",
              },
              {
                title: "Full Execution Architecture",
                fee: "$85,000+",
                timeline: "Variable",
                note: "Continuous schematic oversight, physical materials assessment, site integration management, and structural execution.",
              },
              {
                title: "Bespoke Furnishing Scoping",
                fee: "$40,000",
                timeline: "12 Weeks",
                note: "Custom structural ironwork layouts, imported brutalist masonry sourcing, and monolithic textile design.",
              },
            ].map((tier, index) => (
              <div
                key={index}
                className="bg-[#09090b] border border-[#27272a] p-8 flex flex-col justify-between group hover:border-white transition-colors duration-500"
              >
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h4 className="text-lg font-light uppercase">
                      {tier.title}
                    </h4>
                    <span className="font-mono text-[10px] text-[#71717a] bg-[#18181b] px-2 py-0.5 rounded border border-[#27272a]">
                      {tier.timeline}
                    </span>
                  </div>
                  <p className="text-xs text-[#a1a1aa] leading-relaxed font-light mb-8">
                    {tier.note}
                  </p>
                </div>
                <div>
                  <div className="text-2xl font-mono border-t border-[#27272a] pt-4 mb-6 text-white">
                    {tier.fee}
                  </div>
                  <button className="w-full py-3 bg-[#18181b] hover:bg-white border border-[#27272a] hover:text-black font-mono text-xs uppercase tracking-wider transition-all duration-300">
                    Acquire Portfolio Allocation
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Route */}
      <section className="py-40 max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-5xl md:text-7xl font-light uppercase tracking-tighter mb-8">
          Initiate Monolith
        </h2>
        <p className="text-sm text-[#a1a1aa] max-w-md mx-auto font-light leading-relaxed mb-12">
          Secure communication tunnels are processed immediately by our main
          design partners.
        </p>
        <div className="inline-flex flex-col md:flex-row gap-6 justify-center w-full max-w-xl">
          <input
            type="email"
            placeholder="SECURE_CORRIDOR@EMAIL.COM"
            className="bg-[#141416] border border-[#27272a] text-xs font-mono px-6 py-4 w-full text-white tracking-widest focus:outline-none focus:border-white transition-colors"
          />
          <button className="bg-white text-black px-10 py-4 font-mono text-xs uppercase tracking-widest hover:bg-[#d4d4d8] transition-colors whitespace-nowrap">
            Open Interface
          </button>
        </div>
      </section>
    </main>
  );
}
