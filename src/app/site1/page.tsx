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

  // Simulated High-End Asset Loader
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
    }, 30);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (loading) return;

    // 3D Mouse Parallax on Hero Elements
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
      gsap.to(".parallax-fg", {
        x: moveX * 2,
        y: moveY * 2,
        ease: "power2.out",
        duration: 0.5,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    // GSAP Horizontal Scroll for the Exhibition Gallery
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

    // Reveal animations for text elements
    gsap.utils.toArray(".reveal-text").forEach((text: any) => {
      gsap.fromTo(
        text,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power4.out",
          scrollTrigger: { trigger: text, start: "top 85%" },
        },
      );
    });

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
        <div className="preloader fixed inset-0 z-[999] bg-[#141816] flex flex-col justify-between p-10 clip-path-initial">
          <div className="flex justify-between items-center text-xs tracking-[0.3em] text-[#8c9690] uppercase">
            <span>Studio Floreale</span>
            <span>Est. 2026</span>
          </div>
          <div className="overflow-hidden">
            <h1 className="text-7xl md:text-9xl font-serif text-[#c2a678] font-light leading-none transform translate-y-0">
              {progress}%
            </h1>
          </div>
          <div className="w-full bg-[#1c221f] h-[2px]">
            <div
              className="bg-[#c2a678] h-full transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Hero Section with 3D Layered Depth Parallax */}
      <section
        ref={heroRef}
        className="relative h-screen w-full flex items-center justify-center overflow-hidden border-b border-[#1c221f]"
      >
        {/* Layer 1: Deep Abstract Background Gradient */}
        <div className="parallax-bg absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(40,55,48,0.4)_0%,rgba(13,15,14,1)_70%)] mix-blend-screen scale-110" />

        {/* Layer 2: Typographic Backdrop */}
        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none select-none">
          <h2 className="text-[25vw] font-serif font-bold tracking-tight text-white leading-none">
            FLORE
          </h2>
        </div>

        {/* Layer 3: Abstract Botanical Visual Tokens (Simulating 3D Assets) */}
        <div className="parallax-mid absolute top-1/4 left-1/4 w-72 h-96 rounded-full bg-gradient-to-br from-[#2a3831] to-[#17211c] opacity-40 blur-2xl pointer-events-none" />
        <div className="parallax-fg absolute bottom-10 right-10 md:right-24 z-20 w-80 h-80 rounded-3xl border border-[#c2a678]/20 bg-[#141816]/80 backdrop-blur-md p-6 flex flex-col justify-between shadow-2xl">
          <span className="text-xs uppercase tracking-[0.2em] text-[#c2a678]">
            Concept 01 // Digital Flora
          </span>
          <p className="font-serif text-lg text-[#8c9690] leading-relaxed">
            Sculpting spatial installations using organic matter and temporal
            light properties.
          </p>
          <div className="text-sm font-mono text-[#4e5953]">// 45.109.88</div>
        </div>

        {/* Hero Interactive Title */}
        <div className="z-10 text-center max-w-4xl px-4">
          <span className="block text-xs uppercase tracking-[0.4em] text-[#c2a678] mb-6">
            Avant-Garde Floral Scenography
          </span>
          <h1 className="text-6xl md:text-8xl font-serif font-light tracking-tight leading-none mb-8">
            Ephemeral <br />
            <span className="italic font-normal text-[#c2a678]">
              Architectures
            </span>
          </h1>
          <p className="text-sm md:text-base max-w-md mx-auto tracking-wide text-[#8c9690] leading-relaxed font-light">
            We curate living environments that challenge traditional structure,
            utilizing computational floral balance and radical botanical design.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="py-32 px-6 md:px-24 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-xs uppercase tracking-[0.3em] text-[#c2a678] block mb-4">
            // Manifesto
          </span>
          <h2 className="reveal-text text-4xl md:text-5xl font-serif font-light leading-tight mb-8">
            Breaking the structural bounds of modern floral layout.
          </h2>
        </div>
        <div className="space-y-6 text-[#8c9690] font-light leading-relaxed text-sm md:text-base">
          <p className="reveal-text">
            Operating at the cross-section of structural botany, digital
            fashion, and industrial design, our practice views nature not as
            decoration, but as an volatile architectural medium.
          </p>
          <p className="reveal-text">
            Every arrangement is conceptualized as an installation—engineered
            with gravity-defying dynamics, stark metallic contrasts, and rich
            color theory to trigger visceral sensory shifts.
          </p>
        </div>
      </section>

      {/* Horizontal Scroll Gallery Section */}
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
              The Collections
            </h3>
            <p className="text-sm text-[#8c9690] leading-relaxed font-light">
              Swipe across our digital showcase of current living forms. Each
              dynamic piece is composed using procedural, custom physics logic.
            </p>
          </div>

          {/* Gallery Items */}
          {[
            { id: "01", title: "Neo-Moss Obelisks", category: "Structural" },
            { id: "02", title: "Liquid Orchid Array", category: "Kinetic" },
            { id: "03", title: "Fractal Fern Canopy", category: "Generative" },
            {
              id: "04",
              title: "Metamorphic Petals",
              category: "Cryo-preserved",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="w-[450px] h-[65vh] flex-shrink-0 bg-[#161a18] border border-[#242b27] p-8 flex flex-col justify-between group hover:border-[#c2a678]/40 transition-colors duration-500"
            >
              <div className="flex justify-between items-start">
                <span className="font-mono text-sm text-[#4e5953]">
                  {item.id}
                </span>
                <span className="text-xs tracking-widest text-[#c2a678] uppercase">
                  {item.category}
                </span>
              </div>
              <div className="h-64 bg-[#0d0f0e] rounded border border-[#1c221f] overflow-hidden relative flex items-center justify-center">
                {/* Visual Placeholder for high-end generated video elements */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#16201b] to-transparent opacity-50 group-hover:scale-105 transition-transform duration-700" />
                <span className="font-mono text-xs text-[#4e5953] tracking-widest">
                  [ RENDER_ASSET_{item.id} ]
                </span>
              </div>
              <div>
                <h4 className="font-serif text-2xl group-hover:text-[#c2a678] transition-colors duration-300">
                  {item.title}
                </h4>
                <span className="text-xs text-[#8c9690] mt-2 block tracking-wider">
                  Available for Custom Exhibition / Spatial Curations
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Options */}
      <section className="py-32 px-6 md:px-24 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-xs uppercase tracking-[0.3em] text-[#c2a678] block mb-4">
            // Retainers
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-light">
            Spatial Investments
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: "Editorial Curation",
              price: "$2,500",
              desc: "Single-day installations optimized for fashion lookbooks and premium commercial shoots.",
            },
            {
              name: "Residency Architecture",
              price: "$6,000",
              desc: "Bi-weekly interior transformations. Living, breathing plant systems evolved iteratively over seasons.",
            },
            {
              name: "Avant Corporate",
              price: "Custom",
              desc: "Massive scale structural build-outs integrating architectural ironwork and preserved flora.",
            },
          ].map((tier, idx) => (
            <div
              key={idx}
              className="bg-[#111413] border border-[#1c221f] p-8 rounded-lg flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300"
            >
              <div>
                <h3 className="font-serif text-xl mb-2">{tier.name}</h3>
                <p className="text-xs text-[#8c9690] mb-8 leading-relaxed font-light">
                  {tier.desc}
                </p>
              </div>
              <div>
                <div className="text-3xl font-serif text-[#c2a678] mb-6">
                  {tier.price}
                </div>
                <button className="w-full py-3 bg-transparent border border-[#c2a678]/30 hover:border-[#c2a678] hover:bg-[#c2a678] hover:text-black text-sm tracking-wider uppercase transition-all duration-300">
                  Initiate Commission
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-32 px-6 bg-[#0a0c0b] border-t border-[#1c221f]">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-serif font-light mb-6 text-[#c2a678]">
              Commission an Installation.
            </h2>
            <p className="text-sm text-[#8c9690] leading-relaxed font-light mb-8">
              We collaborate worldwide with discerning galleries, luxury fashion
              concepts, and private spaces looking to fundamentally reframe
              structural aesthetics.
            </p>
            <div className="font-mono text-xs text-[#4e5953] space-y-1">
              <div>INQUIRIES: studio@floreale.design</div>
              <div>STUDIO: 52 BIS RUE D'HAUTEVILLE, PARIS</div>
            </div>
          </div>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <input
              type="text"
              placeholder="Identity / Studio Name"
              className="w-full bg-[#111413] border border-[#242b27] px-4 py-3 text-sm focus:outline-none focus:border-[#c2a678] text-[#e3e7e4] transition-colors"
            />
            <input
              type="email"
              placeholder="Secure Corridor (Email)"
              className="w-full bg-[#111413] border border-[#242b27] px-4 py-3 text-sm focus:outline-none focus:border-[#c2a678] text-[#e3e7e4] transition-colors"
            />
            <textarea
              rows={4}
              placeholder="Project Vision Scope"
              className="w-full bg-[#111413] border border-[#242b27] px-4 py-3 text-sm focus:outline-none focus:border-[#c2a678] text-[#e3e7e4] transition-colors resize-none"
            />
            <button className="px-8 py-3 bg-[#c2a678] text-black uppercase tracking-widest text-xs font-semibold hover:bg-white transition-colors duration-300">
              Transmit Brief
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
