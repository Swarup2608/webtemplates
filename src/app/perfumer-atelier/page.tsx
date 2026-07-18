"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function PerfumerAtelier() {
  const containerRef = useRef<HTMLDivElement>(null);
  const introTextRef = useRef<HTMLHeadingElement>(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);

  // Luminescent Curtain Preloader Logic
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          gsap.to(".luxury-preloader", {
            clipPath: "circle(0% at 50% 50%)",
            duration: 1.6,
            ease: "power4.inOut",
            onComplete: () => setLoading(false),
          });
          return 100;
        }
        return prev + 5;
      });
    }, 30);
    return () => clearInterval(timer);
  }, []);

  // Smooth Editorial Reveal Effects
  useEffect(() => {
    if (loading) return;

    gsap.utils.toArray(".reveal-fade-up").forEach((element: any) => {
      gsap.fromTo(
        element,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
          },
        },
      );
    });
  }, [loading]);

  return (
    <main
      ref={containerRef}
      className="relative bg-[#fcfbf7] text-[#141416] min-h-screen font-serif antialiased selection:bg-[#141416] selection:text-white overflow-x-hidden"
    >
      {/* 1. LUMINESCENT SPILL PRELOADER */}
      {loading && (
        <div className="luxury-preloader fixed inset-0 z-[999] bg-[#141416] flex flex-col justify-between p-12 clip-path-circle-full">
          <div className="flex justify-between font-sans text-[10px] uppercase tracking-[0.3em] text-[#fcfbf7]/60">
            <span>L'Alchimie Organique</span>
            <span>Nomenclature 2026</span>
          </div>
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-light italic text-[#fcfbf7] opacity-90 tracking-wide font-serif">
              {progress}%
            </h1>
          </div>
          <div className="font-sans text-[9px] text-[#fcfbf7]/40 text-right tracking-widest uppercase">
            // steeping_botanical_resins
          </div>
        </div>
      )}

      {/* Floating Aesthetic Overlay Framework */}
      <div className="fixed inset-8 border border-[#141416]/5 pointer-events-none z-40" />

      {/* Luxury Editorial Navigation */}
      <nav className="absolute top-10 left-12 right-12 z-40 flex justify-between items-center font-sans text-[10px] tracking-[0.4em] uppercase text-[#141416]">
        <span className="font-bold">Maison d'Oubli</span>
        <div className="hidden md:flex space-x-12 text-[#141416]/60">
          <span className="hover:text-black cursor-pointer transition-colors">
            Les Collections
          </span>
          <span className="hover:text-black cursor-pointer transition-colors">
            L'Atelier
          </span>
        </div>
      </nav>

      {/* Asymmetric Editorial Hero Stage */}
      <section className="relative min-h-screen w-full flex flex-col justify-between px-6 md:px-20 pt-40 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 w-full items-start">
          <div className="lg:col-span-8">
            <span className="font-sans text-xs uppercase tracking-[0.4em] text-[#141416]/50 block mb-6">
              Bespoke Olfactory Architecture
            </span>
            <h1
              ref={introTextRef}
              className="text-5xl md:text-[8.5rem] font-light tracking-tight leading-[0.9] uppercase text-[#141416]"
            >
              Olfactory <br />
              <span className="italic font-normal text-red-900/90">
                Vaporization
              </span>
            </h1>
          </div>
          <div className="lg:col-span-4 lg:pt-12">
            <p className="font-sans text-xs text-[#141416]/80 leading-relaxed tracking-wider uppercase border-t border-[#141416]/10 pt-8">
              We bottle memory. Capturing fleeting chemical states, crushed
              volcanic amber, and rare cold-pressed smoke elements to formulate
              private liquid architectures.
            </p>
          </div>
        </div>

        {/* Large Aesthetic Canvas Image Block Integration */}
        <div className="w-full h-[55vh] mt-16 overflow-hidden relative rounded-sm group shadow-sm bg-[#141416]/5">
          <img
            src="https://cdn.shopify.com/s/files/1/0691/8363/5772/files/Natural_decor_element_600x600.png?v=1718781745"
            alt="Luxury Scent Architecture"
            className="w-full h-full object-cover mix-blend-multiply opacity-80 filter sepia-[20%] transition-transform duration-1000 group-hover:scale-102"
          />
        </div>
      </section>

      {/* Curated Journal Grid */}
      <section className="py-40 px-6 md:px-20 max-w-7xl mx-auto relative z-10">
        <div className="flex justify-between items-baseline border-b border-[#141416]/15 pb-4 mb-24">
          <h3 className="text-2xl font-light uppercase tracking-widest text-[#141416]">
            Les Essences
          </h3>
          <span className="font-sans text-[10px] tracking-widest text-[#141416]/40">
            EDITION_FALL_01
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 items-start">
          {[
            {
              num: "I",
              name: "Crushed Black Amber",
              notes: "Volcanic ash, bitter cacao core, wet earth resin panels.",
            },
            {
              num: "II",
              name: "Vaporized Crystalline Ash",
              notes: "Cold metal particles, white birch extract, smoke lines.",
            },
            {
              num: "III",
              name: "Anisotropic Cedar Core",
              notes: "Stark dry cedar shavings, sun-bleached linen notes.",
            },
          ].map((essence, idx) => (
            <div key={idx} className="reveal-fade-up space-y-6">
              <div className="aspect-[4/5] bg-[#141416]/5 overflow-hidden rounded-sm relative group border border-[#141416]/5">
                <img
                  src="https://cdn.shopify.com/s/files/1/0691/8363/5772/files/Natural_decor_element_600x600.png?v=1718781745"
                  alt={essence.name}
                  className="w-full h-full object-cover opacity-60 mix-blend-luminosity filter contrast-125 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
                />
                <span className="absolute top-6 left-6 font-serif italic text-lg text-[#141416]">
                  {essence.num}
                </span>
              </div>
              <div className="space-y-2">
                <h4 className="text-lg uppercase tracking-wider text-[#141416]">
                  {essence.name}
                </h4>
                <p className="font-sans text-[11px] text-[#141416]/60 leading-relaxed tracking-wide uppercase">
                  {essence.notes}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Allocation Acquisition Grid */}
      <section className="py-32 bg-[#141416] text-[#fcfbf7]">
        <div className="max-w-7xl mx-auto px-6 md:px-20">
          <div className="mb-20 max-w-lg">
            <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#fcfbf7]/50 block mb-2">
              // RESERVATIONS
            </span>
            <h2 className="text-3xl md:text-4xl font-light uppercase tracking-wider">
              Atelier Formulations
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Standard Alchemic Vial",
                price: "$340",
                capacity: "50 ML",
                details:
                  "Hand-blended small batch formulation enclosed inside light-protected smoked silicate containers.",
              },
              {
                title: "Private Formula Commission",
                price: "$2,800",
                capacity: "BESPOKE",
                details:
                  "Exclusive olfactory allocation profile engineered iteratively via direct laboratory consultations.",
              },
              {
                title: "Spatial Atmosphere Curation",
                price: "Custom Scope",
                capacity: "RETAINER",
                details:
                  "Permanent micro-vaporization infrastructure configuration engineered for high-end gallery environments.",
              },
            ].map((box, idx) => (
              <div
                key={idx}
                className="border border-[#fcfbf7]/10 p-8 flex flex-col justify-between bg-[#19191c] rounded-sm"
              >
                <div>
                  <div className="flex justify-between items-baseline mb-6">
                    <h4 className="text-sm font-light uppercase tracking-wider text-white">
                      {box.title}
                    </h4>
                    <span className="font-sans text-[9px] border border-[#fcfbf7]/20 px-2 py-0.5 tracking-widest text-[#fcfbf7]/60">
                      {box.capacity}
                    </span>
                  </div>
                  <p className="font-sans text-xs text-[#fcfbf7]/70 leading-relaxed tracking-wide font-light mb-8">
                    {box.details}
                  </p>
                </div>
                <div>
                  <div className="text-xl font-sans tracking-widest text-white mb-6 border-t border-[#fcfbf7]/10 pt-4">
                    {box.price}
                  </div>
                  <button className="w-full py-3.5 bg-transparent border border-[#fcfbf7]/30 hover:border-white hover:bg-white hover:text-black font-sans text-[10px] uppercase tracking-[0.2em] transition-all duration-300 rounded-sm">
                    Initiate Private Order
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
