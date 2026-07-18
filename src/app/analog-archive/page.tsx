"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Disc, Radio, Activity, ArrowUpRight, ShieldAlert } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AnalogArchive() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [loadHex, setLoadHex] = useState("0x00");

  // 1. Bitstream Hexadecimal Matrix Preloader
  useEffect(() => {
    let count = 0;
    const timer = setInterval(() => {
      count += 4;
      setLoadHex(`0x${count.toString(16).toUpperCase().padStart(2, "0")}`);
      if (count >= 100) {
        clearInterval(timer);
        gsap.to(".preloader-gate", {
          clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)",
          duration: 1.1,
          ease: "power4.inOut",
          onComplete: () => setLoading(false),
        });
      }
    }, 25);
    return () => clearInterval(timer);
  }, []);

  // 2. GSAP Sound-Wave Layout Matrix Activation
  useEffect(() => {
    if (loading) return;

    gsap.utils.toArray(".brutalist-panel").forEach((panel: any) => {
      gsap.fromTo(
        panel,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: panel,
            start: "top 90%",
          },
        },
      );
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, [loading]);

  return (
    <main
      ref={containerRef}
      className="relative bg-[#090a0a] text-[#e4e7eb] min-h-screen font-mono antialiased selection:bg-[#d4ff00] selection:text-black"
    >
      {/* Heavy Brutalist Frame Guides */}
      <div className="fixed inset-0 pointer-events-none z-50 border-[14px] border-[#090a0a]" />
      <div className="fixed top-0 bottom-0 left-12 w-[1px] bg-[#1c1d1f] pointer-events-none z-0" />
      <div className="fixed top-0 bottom-0 right-12 w-[1px] bg-[#1c1d1f] pointer-events-none z-0" />

      {/* 1. BITSTREAM HEXADECIMAL PRELOADER GATE */}
      {loading && (
        <div className="preloader-gate fixed inset-0 z-[999] bg-[#0c0d0d] flex flex-col justify-between p-12 border-b-4 border-[#d4ff00]">
          <div className="flex justify-between text-[10px] tracking-widest text-[#d4ff00]">
            <span>ANALOG_ARCHIVE // BUFF_INIT</span>
            <span>SYS_NODE_20</span>
          </div>
          <div className="h-32 flex items-center overflow-hidden">
            <h1 className="text-7xl md:text-[11rem] font-black text-white leading-none tracking-tighter">
              {loadHex}
            </h1>
          </div>
          <div className="text-[9px] text-[#4b4e54]">
            // DUMPING_AUDIO_LATENCY_STACKS_OK
          </div>
        </div>
      )}

      {/* HUD Navigation Command Grid */}
      <nav className="fixed top-8 left-16 right-16 z-40 flex justify-between items-center bg-[#090a0a]/90 border-2 border-[#1c1c1f] px-6 py-4 rounded-none text-[10px] tracking-widest">
        <span className="text-white font-bold flex items-center gap-2">
          <Disc
            className="w-4 h-4 text-[#d4ff00] animate-spin"
            style={{ animationDuration: "4s" }}
          />
          BLACK_WAX // ARCHIVE_20
        </span>
        <div className="hidden md:flex space-x-8 text-[#585c64]">
          <span>CORE: UNFILTERED</span>
          <span>OUT_DB: +2.4</span>
        </div>
      </nav>

      {/* Hero Header Area */}
      <section className="relative min-h-screen w-full flex flex-col justify-center items-start px-6 md:px-24 pt-20 overflow-hidden border-b-2 border-[#1c1c1f]">
        <div
          className="absolute top-1/2 right-24 -translate-y-1/2 w-[35vw] h-[35vw] rounded-full border-4 border-dashed border-[#1c1c1f] flex items-center justify-center pointer-events-none opacity-20 animate-spin"
          style={{ animationDuration: "30s" }}
        >
          <div className="w-3/4 h-3/4 rounded-full border-2 border-dashed border-[#d4ff00]/40" />
        </div>

        <div className="max-w-5xl space-y-8 z-10">
          <div className="inline-flex items-center gap-2 border-2 border-[#d4ff00] bg-[#d4ff00]/5 text-[#d4ff00] px-4 py-1.5 text-[10px] uppercase font-bold tracking-widest">
            <Radio className="w-4 h-4" /> 33_RPM Compressed Mastering Pipeline
            Configured
          </div>
          <h1 className="text-5xl md:text-[8rem] font-black tracking-tighter leading-[0.85] uppercase text-white">
            Uncut <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4ff00] via-[#e4e7eb] to-transparent">
              Frequencies
            </span>
          </h1>
          <p className="text-xs max-w-sm text-[#79808a] leading-relaxed tracking-wider">
            Deconstructing concrete underground master tracks directly into
            uncompressed wax matrices. Zero digital normalization constants
            applied.
          </p>
        </div>
      </section>

      {/* Asymmetrical Tabular Collection Grid */}
      <section className="py-36 px-6 md:px-20 max-w-7xl mx-auto z-10 relative">
        <div className="flex justify-between items-baseline border-b-2 border-[#1c1c1f] pb-4 mb-20">
          <h3 className="text-2xl font-bold uppercase tracking-tight text-[#d4ff00]">
            // ARCHIVE_INDEX
          </h3>
          <span className="font-mono text-xs text-[#585c64]">BATCH_08_26</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {[
            {
              cat: "INDUSTRIAL_TECHNO",
              title: "Subterranean Static Core",
              bpm: "142 BPM",
            },
            {
              cat: "DUB_MINIMAL",
              title: "Low-Frequency Hydro-Basin",
              bpm: "128 BPM",
            },
            {
              cat: "DARK_AMBIENT",
              title: "Anisotropic Tape Saturation",
              bpm: "090 BPM",
            },
          ].map((track, idx) => (
            <div
              key={idx}
              className="brutalist-panel lg:col-span-4 bg-[#0d0e0f] border-2 border-[#1c1c1f] p-6 flex flex-col justify-between h-[50vh] hover:border-[#d4ff00] transition-colors duration-300 group"
            >
              <div className="flex justify-between font-bold items-center text-[10px] border-b border-[#1c1c1f] pb-4">
                <span className="text-[#d4ff00]">{track.cat}</span>
                <span className="text-[#585c64] font-mono">
                  NODE_0{idx + 1}
                </span>
              </div>

              {/* Brutalist Asset Frame Simulation */}
              <div className="h-40 bg-[#090a0a] border-2 border-[#1c1c1f] flex items-center justify-center relative overflow-hidden">
                <img
                  src="https://muffinman.io/blog/neon-generative-art-piece-made-using-2d-vector-field/example.png"
                  alt={track.title}
                  className="w-full h-full object-cover opacity-10 group-hover:opacity-40 filter grayscale contrast-200 sepia-[100%] hue-rotate-[65deg] transition-all duration-500"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Activity className="w-8 h-8 text-[#1c1c1f] group-hover:text-[#d4ff00] transition-colors" />
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-md font-bold text-white uppercase tracking-tight leading-none group-hover:text-white">
                  {track.title}
                </h4>
                <div className="flex justify-between items-center text-[10px] border-t border-[#1c1c1f] pt-4 text-[#585c64]">
                  <span>SPEED // 45_RPM</span>
                  <span className="text-white font-bold flex items-center gap-1 cursor-pointer">
                    LOAD <ArrowUpRight className="w-3 h-3 text-[#d4ff00]" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Booking Allocations Pricing */}
      <section className="py-32 border-t-2 border-[#1c1c1f] bg-[#0c0d0d]">
        <div className="max-w-7xl mx-auto px-6 md:px-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              pack: "Standard Acetate Cut",
              price: "€250",
              spec: "12-INCH WAX",
              info: "Bespoke short-run custom lathe cut lacquer optimization configured for sub-system checks.",
            },
            {
              pack: "Full Master Matrix Allocation",
              price: "€1,200",
              spec: "GALVANIC CORE",
              info: "Complete physical silver plating deposition matrix generation delivering perfect permanence parameters.",
            },
            {
              pack: "Bespoke Archive Comm",
              price: "Custom Cost",
              spec: "1 OF 1 COMM",
              info: "Collaborative spatial frequency deconstruction engineered exclusively for multi-channel acoustic labs.",
            },
          ].map((tier, idx) => (
            <div
              key={idx}
              className="bg-[#090a0a] border-2 border-[#1c1c1f] p-8 flex flex-col justify-between hover:border-white transition-colors duration-300 rounded-none"
            >
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h4 className="text-xs uppercase font-bold text-white tracking-widest">
                    {tier.pack}
                  </h4>
                  <span className="text-[9px] font-bold text-black bg-[#d4ff00] px-2 py-0.5 border border-[#d4ff00]">
                    {tier.spec}
                  </span>
                </div>
                <p className="text-[11px] text-[#79808a] leading-relaxed mb-8 font-light tracking-wide">
                  {tier.info}
                </p>
              </div>
              <div>
                <div className="text-2xl font-bold border-t border-[#1c1c1f] pt-4 mb-6 text-white">
                  {tier.price}
                </div>
                <button className="w-full py-4 bg-[#0c0d0d] border-2 border-[#1c1c1f] hover:border-white hover:bg-white hover:text-black text-xs font-bold uppercase tracking-widest transition-all duration-300">
                  INITIATE DUPLICATION CORRIDOR
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
