"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function CeramicLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);

  // 1. Lustre Glaze Expansion Preloader Logic
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          gsap.to(".glaze-loader", {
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

  // 2. GSAP Pure Expansion Scaling Mechanics
  useEffect(() => {
    if (loading) return;

    gsap.utils.toArray(".glaze-scale-box").forEach((box: any) => {
      gsap.fromTo(
        box.querySelector("img"),
        { scale: 1.15 },
        {
          scale: 1.0,
          scrollTrigger: {
            trigger: box,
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
      className="relative bg-[#ffffff] text-[#1a1b1d] min-h-screen font-sans antialiased selection:bg-[#1a1b1d] selection:text-white overflow-x-hidden"
    >
      {/* 1. LUSTRE GLAZE EXPANSION PRELOADER */}
      {loading && (
        <div className="glaze-loader fixed inset-0 z-[999] bg-[#ffffff] border-b border-[#eef0f2] flex flex-col justify-between p-12">
          <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-[#1a1b1d]/40">
            <span>Silicon Dioxide Matrix</span>
            <span>Batch Run // 2026</span>
          </div>
          <div className="text-left">
            <h1 className="text-7xl md:text-[10rem] font-sans font-black text-[#1a1b1d] tracking-tighter leading-none">
              {progress * 12} K
            </h1>
          </div>
          <div className="font-mono text-[9px] text-[#1a1b1d]/30 tracking-widest uppercase">
            // monitoring_kiln_fusion_metrics_ok
          </div>
        </div>
      )}

      {/* Stark Geometric Border Outlines */}
      <div className="fixed inset-8 border border-[#eef0f2] pointer-events-none z-40" />
      <div className="fixed left-32 top-0 bottom-0 w-[1px] bg-[#eef0f2] pointer-events-none z-0" />

      {/* Minimalist Top Deck Navigation */}
      <nav className="fixed top-12 left-40 right-16 z-40 flex justify-between items-center text-[10px] tracking-[0.4em] uppercase text-[#1a1b1d]">
        <span className="font-bold flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#0066ff]" /> Silicate Lab //
          Node_22
        </span>
        <div className="hidden md:flex space-x-12 text-[#1a1b1d]/40">
          <span>Exhibitions</span>
          <span>Chemical Composition</span>
        </div>
      </nav>

      {/* Pure Stark Minimalist Hero Stage */}
      <section className="relative min-h-screen w-full flex flex-col justify-between pl-40 pr-16 pt-48 pb-16 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full items-start">
          <div className="lg:col-span-8">
            <span className="text-xs uppercase tracking-[0.4em] text-[#0066ff] font-mono block mb-6">
              Bespoke Structural Porcelains
            </span>
            <h1 className="text-5xl md:text-[8rem] font-sans font-black tracking-tighter leading-[0.85] uppercase text-[#1a1b1d]">
              Crystalline <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1a1b1d] to-[#eef0f2]">
                Reductions
              </span>
            </h1>
          </div>
          <div className="lg:col-span-4 lg:pt-8 border-t border-[#eef0f2] pt-6">
            <p className="text-xs text-[#1a1b1d]/60 leading-relaxed tracking-wider uppercase">
              Formulating extreme covalent glaze interfaces. We isolate raw
              silicate minerals, zinc oxides, and cobalt fractions to fuse
              high-gloss structural ceramics.
            </p>
          </div>
        </div>

        {/* Master Presentation Image Frame Block */}
        <div className="glaze-scale-box w-full h-[50vh] mt-16 overflow-hidden relative border border-[#eef0f2] bg-[#eef0f2]/30">
          <img
            src="https://cdn.shopify.com/s/files/1/0691/8363/5772/files/Natural_decor_element_600x600.png?v=1718781745"
            alt="Crystalline Glaze Pottery Exhibition Asset"
            className="w-full h-full object-cover opacity-80 filter saturate-50 transition-transform duration-300 ease-out"
          />
        </div>
      </section>

      {/* Tabular Collection Catalog Array */}
      <section className="py-40 pl-40 pr-16 max-w-7xl mx-auto relative z-10 border-t border-[#eef0f2]">
        <div className="flex justify-between items-baseline pb-4 mb-20 border-b border-[#eef0f2]">
          <h3 className="text-xl font-bold uppercase tracking-widest text-[#1a1b1d]">
            // KILN_BATCH_OUT
          </h3>
          <span className="font-mono text-[10px] tracking-widest text-[#1a1b1d]/30">
            SERIES_ALPHA // 2026
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            {
              num: "C_01",
              name: "Zinc Crystalline Macro",
              chemical: "Zn2SiO4 Matrix Configuration",
            },
            {
              num: "C_02",
              name: "Anisotropic Reduction Vase",
              chemical: "Cobalt Reduction Complex",
            },
            {
              num: "C_03",
              name: "Mercury Silicate Vessel",
              chemical: "Pure Alumina Oxide Frame",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="space-y-4 border border-[#eef0f2] p-6 hover:border-[#0066ff] transition-colors duration-500 group"
            >
              <div className="flex justify-between items-center font-mono text-[10px] text-[#1a1b1d]/40">
                <span>{item.num}</span>
                <span className="text-[#0066ff] font-bold">MATTE</span>
              </div>
              <div className="glaze-scale-box aspect-square overflow-hidden relative border border-[#eef0f2] bg-[#eef0f2]/10">
                <img
                  src="https://cdn.shopify.com/s/files/1/0691/8363/5772/files/Natural_decor_element_600x600.png?v=1718781745"
                  alt={item.name}
                  className="w-full h-full object-cover opacity-70 filter saturate-[20%] group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#1a1b1d]">
                  {item.name}
                </h4>
                <p className="font-mono text-[9px] text-[#1a1b1d]/40 uppercase tracking-widest">
                  {item.chemical}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
