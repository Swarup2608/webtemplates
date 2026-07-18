"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AvantGardeBotanical() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const horizontalSectionRef = useRef<HTMLDivElement>(null);
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  // Asset loader simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress >= 100) {
          clearInterval(interval);
          gsap.to(".preloader", {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
            duration: 1.2,
            ease: "power4.inOut",
            onComplete: () => setLoading(false),
          });
          return 100;
        }
        return oldProgress + 2;
      });
    }, 20);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (loading) return;

    // Mouse Parallax Engine
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const moveX = (clientX - window.innerWidth / 2) * 0.03;
      const moveY = (clientY - window.innerHeight / 2) * 0.03;

      gsap.to(".parallax-bg", {
        x: moveX * 0.5,
        y: moveY * 0.5,
        ease: "power2.out",
        duration: 0.5,
      });
      gsap.to(".parallax-mid", {
        x: -moveX * 1.2,
        y: -moveY * 1.2,
        ease: "power2.out",
        duration: 0.5,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Pinned Horizontal Track
    const track = scrollTrackRef.current;
    const section = horizontalSectionRef.current;
    if (track && section) {
      const scrollWidth = track.scrollWidth - window.innerWidth;
      gsap.to(track, {
        x: -scrollWidth,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${scrollWidth}`,
          invalidateOnRefresh: true,
        },
      });
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [loading]);

  return (
    <main
      ref={containerRef}
      className="relative bg-[#0d0f0e] text-[#e3e7e4] overflow-x-hidden font-sans selection:bg-[#c2a678] selection:text-black"
    >
      {/* Premium Loader */}
      {loading && (
        <div className="preloader fixed inset-0 z-[999] bg-[#141816] flex flex-col justify-between p-10">
          <div className="flex justify-between items-center text-xs tracking-[0.3em] text-[#8c9690] uppercase">
            <span>Studio Floreale</span>
            <span>Est. 2026</span>
          </div>
          <h1 className="text-7xl md:text-9xl font-serif text-[#c2a678] font-light">
            {progress}%
          </h1>
          <div className="w-full bg-[#1c221f] h-[2px]">
            <div
              className="bg-[#c2a678] h-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Hero Section with Interactive Live Visual Backdrop */}
      <section
        ref={heroRef}
        className="relative h-screen w-full flex items-center justify-center overflow-hidden border-b border-[#1c221f]"
      >
        <div className="parallax-bg absolute inset-0 z-0 opacity-40 scale-110 object-cover">
          <img
            src="https://cdn.shopify.com/s/files/1/0691/8363/5772/files/Natural_decor_element_600x600.png?v=1718781745"
            alt="Botanical Installation Art"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0d0f0e] z-10" />

        <div className="relative z-20 text-center max-w-4xl px-4">
          <span className="block text-xs uppercase tracking-[0.4em] text-[#c2a678] mb-6">
            Avant-Garde Floral Scenography
          </span>
          <h1 className="text-6xl md:text-8xl font-serif font-light tracking-tight leading-none mb-8">
            Ephemeral <br />
            <span className="italic font-normal text-[#c2a678]">
              Architectures
            </span>
          </h1>
          <p className="text-sm max-w-md mx-auto tracking-wide text-[#8c9690] leading-relaxed font-light">
            Curating high-end living environments that challenge traditional
            structure using natural materials and spatial dynamics.
          </p>
        </div>
      </section>

      {/* Horizontal Scroll Exhibition */}
      <section
        ref={horizontalSectionRef}
        className="relative h-screen bg-[#111413] overflow-hidden"
      >
        <div
          ref={scrollTrackRef}
          className="absolute top-0 left-0 h-full flex items-center pl-24 space-x-12 pr-[30vw]"
        >
          <div className="w-[400px] flex-shrink-0">
            <h3 className="text-5xl font-serif font-light text-[#c2a678] mb-4">
              The Exhibition
            </h3>
            <p className="text-sm text-[#8c9690] leading-relaxed font-light">
              Explore dynamic sculptural pieces composed using structural
              organic design strategies.
            </p>
          </div>

          {[
            { id: "01", title: "Neo-Moss Obelisks", cat: "Structural" },
            { id: "02", title: "Liquid Orchid Array", cat: "Kinetic" },
            { id: "03", title: "Fractal Fern Canopy", cat: "Generative" },
          ].map((item, idx) => (
            <div
              key={idx}
              className="w-[420px] h-[60vh] flex-shrink-0 bg-[#161a18] border border-[#242b27] p-6 flex flex-col justify-between group hover:border-[#c2a678]/40 transition-colors"
            >
              <div className="flex justify-between items-start">
                <span className="font-mono text-xs text-[#4e5953]">
                  {item.id}
                </span>
                <span className="text-[10px] tracking-widest text-[#c2a678] uppercase">
                  {item.cat}
                </span>
              </div>
              <div className="h-64 bg-[#0d0f0e] rounded border border-[#1c221f] overflow-hidden relative">
                <img
                  src="https://cdn.shopify.com/s/files/1/0691/8363/5772/files/Natural_decor_element_600x600.png?v=1718781745"
                  alt={item.title}
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div>
                <h4 className="font-serif text-xl text-white">{item.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Options */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-serif font-light">
            Spatial Investment Retainers
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: "Editorial Curation",
              price: "$2,500",
              desc: "Single-day architectural flora configurations optimized for luxury lookbooks.",
            },
            {
              name: "Residency Architecture",
              price: "$6,000",
              desc: "Bi-weekly ongoing physical installations tailored for estate spaces.",
            },
            {
              name: "Avant Corporate",
              price: "Custom",
              desc: "Large scale structural layout integrations incorporating architectural ironwork.",
            },
          ].map((tier, idx) => (
            <div
              key={idx}
              className="bg-[#111413] border border-[#1c221f] p-8 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-serif text-xl mb-2 text-white">
                  {tier.name}
                </h3>
                <p className="text-xs text-[#8c9690] mb-8 leading-relaxed font-light">
                  {tier.desc}
                </p>
              </div>
              <div>
                <div className="text-2xl font-serif text-[#c2a678] mb-6">
                  {tier.price}
                </div>
                <button className="w-full py-3 bg-transparent border border-[#c2a678]/30 hover:border-[#c2a678] text-xs tracking-wider uppercase transition-all duration-300 text-[#c2a678] hover:bg-[#c2a678] hover:text-black">
                  Initiate Allocation Brief
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
