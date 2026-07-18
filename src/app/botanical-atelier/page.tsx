"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function BotanicalAtelier() {
  const containerRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          gsap.to(".organic-loader", {
            clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
            duration: 1.4,
            ease: "power4.inOut",
            onComplete: () => setLoading(false),
          });
          return 100;
        }
        return prev + 4;
      });
    }, 20);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (loading) return;

    // Organic parallax movement for asymmetrical editorial imagery
    gsap.utils.toArray(".parallax-img-block").forEach((img: any) => {
      gsap.fromTo(
        img,
        { y: 60, opacity: 0 },
        {
          y: -40,
          opacity: 1,
          scrollTrigger: {
            trigger: img,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        },
      );
    });
  }, [loading]);

  return (
    <main
      ref={containerRef}
      className="relative bg-[#f4f6f4] text-[#0b1612] overflow-x-hidden font-sans selection:bg-[#0b1612] selection:text-white"
    >
      {/* Organic Loader Curtain */}
      {loading && (
        <div className="organic-loader fixed inset-0 z-[999] bg-[#0b1612] flex flex-col justify-between p-12">
          <div className="flex justify-between font-mono text-xs uppercase tracking-widest text-[#f4f6f4]/60">
            <span>Atelier de Fleurs</span>
            <span>Collection 2026</span>
          </div>
          <h1 className="text-8xl md:text-[12rem] font-serif font-light italic text-[#f4f6f4] opacity-20">
            {progress}%
          </h1>
          <div className="text-xs text-[#f4f6f4]/40 font-mono tracking-widest">
            // DECOMPRESSION_CYCLE_INIT
          </div>
        </div>
      )}

      {/* Hero Layout Stage */}
      <section className="relative min-h-screen w-full flex flex-col justify-between px-6 md:px-16 pt-32 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full items-start">
          <div className="lg:col-span-8">
            <span className="text-xs font-mono uppercase tracking-[0.4em] text-[#0b1612]/60 block mb-6">
              Bespoke Avant-Garde Floristry
            </span>
            <h1 className="text-6xl md:text-[9.5rem] font-serif font-light tracking-tighter leading-[0.85] uppercase">
              Radical <br />
              <span className="italic font-normal text-red-700">Botanals</span>
            </h1>
          </div>
          <div className="lg:col-span-4 lg:pt-16">
            <p className="text-sm font-light text-[#0b1612]/80 leading-relaxed tracking-wide border-t border-[#0b1612]/20 pt-6">
              Discarding the constraints of classical symmetry. Sourcing
              architectural, volatile, and rare organic matters to construct
              structural living sculptures.
            </p>
          </div>
        </div>

        {/* Hero Visual Block */}
        <div className="w-full h-[50vh] mt-12 bg-[#0b1612]/5 overflow-hidden relative rounded-sm">
          <img
            src="https://cdn.shopify.com/s/files/1/0691/8363/5772/files/Natural_decor_element_600x600.png?v=1718781745"
            alt="Avant-Garde Bouquet Design"
            className="w-full h-full object-cover grayscale opacity-40 hover:grayscale-0 transition-all duration-1000"
          />
        </div>
      </section>

      {/* Curated Editorial Collection Section */}
      <section
        ref={galleryRef}
        className="py-32 px-6 md:px-16 max-w-7xl mx-auto"
      >
        <div className="flex justify-between items-baseline border-b border-[#0b1612]/20 pb-6 mb-24">
          <h2 className="text-3xl font-serif uppercase tracking-tight">
            Active Curations
          </h2>
          <span className="font-mono text-xs text-[#0b1612]/60">
            // VOLUMES_01_03
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 items-start">
          {[
            {
              id: "01",
              name: "Asymmetric Thistle Array",
              desc: "Structured architectural arrangement using sharp native elements.",
            },
            {
              id: "02",
              name: "Liquid Bleached Orchids",
              desc: "Minimalist spatial composition showcasing clean drop paths.",
            },
            {
              id: "03",
              name: "Velvet Moss Monolith",
              desc: "Heavy, dense ground layout contrasting deep textures.",
            },
          ].map((item, idx) => (
            <div key={idx} className="space-y-6 parallax-img-block">
              <div className="aspect-[3/4] bg-[#0b1612]/5 overflow-hidden rounded-sm relative group border border-[#0b1612]/10">
                <img
                  src="https://cdn.shopify.com/s/files/1/0691/8363/5772/files/Natural_decor_element_600x600.png?v=1718781745"
                  alt={item.name}
                  className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />
                <span className="absolute top-4 left-4 font-mono text-xs text-[#0b1612] bg-[#f4f6f4] px-3 py-1 border border-[#0b1612]/10 rounded-full">
                  {item.id}
                </span>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-serif text-[#0b1612] uppercase tracking-tight">
                  {item.name}
                </h3>
                <p className="text-xs text-[#0b1612]/60 font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Retainer Allocations Pricing */}
      <section className="py-32 bg-[#0b1612] text-[#f4f6f4]">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="mb-20 max-w-xl">
            <span className="text-xs font-mono uppercase tracking-widest text-[#f4f6f4]/60 block mb-2">
              // COMMISSIONS
            </span>
            <h2 className="text-4xl font-serif font-light">
              Spatial Investment Tiers
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                tier: "Editorial Editorial Setup",
                price: "$1,800",
                desc: "Bespoke short-duration installations crafted for high-fashion lookbook contexts.",
              },
              {
                tier: "Private Atelier Residency",
                price: "$4,500",
                desc: "Bi-weekly interior floral transformations engineered for luxury private spaces.",
              },
              {
                tier: "Avant Architectural Scope",
                price: "Custom Portfolio",
                desc: "Massive scale structural builds incorporating preserved flora, ironwork, and lights.",
              },
            ].map((box, idx) => (
              <div
                key={idx}
                className="border border-[#f4f6f4]/20 p-8 flex flex-col justify-between rounded-sm bg-[#12211b]"
              >
                <div>
                  <h4 className="text-lg font-serif uppercase text-white mb-2">
                    {box.tier}
                  </h4>
                  <p className="text-xs text-[#f4f6f4]/70 leading-relaxed font-light mb-8">
                    {box.desc}
                  </p>
                </div>
                <div>
                  <div className="text-2xl font-mono text-white mb-6 border-t border-[#f4f6f4]/10 pt-4">
                    {box.price}
                  </div>
                  <button className="w-full py-3 bg-transparent border border-[#f4f6f4]/40 hover:border-white hover:bg-white hover:text-[#0b1612] text-xs font-mono uppercase tracking-wider transition-all duration-300 rounded-sm">
                    Initiate Procurement Tunnel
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
