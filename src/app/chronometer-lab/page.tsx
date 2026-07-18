"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ChronometerLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [rotationDegrees, setRotationDegrees] = useState(0);

  // 1. Dynamic Angular Shutter Preloader Logic
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          gsap.to(".horology-loader", {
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

  // 2. GSAP Horological Gear Mechanical Scroll Loop
  useEffect(() => {
    if (loading) return;

    gsap.to(".gear-vector", {
      rotate: 360,
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
        onUpdate: (self) => {
          setRotationDegrees(Math.round(self.progress * 360));
        },
      },
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, [loading]);

  return (
    <main
      ref={containerRef}
      className="relative bg-[#f4f4f2] text-[#18191b] min-h-[200vh] font-mono antialiased selection:bg-[#18191b] selection:text-white overflow-x-hidden"
    >
      {/* 1. DYNAMIC EPHEMERIS SHUTTER PRELOADER */}
      {loading && (
        <div className="horology-loader fixed inset-0 z-[999] bg-[#18191b] flex flex-col justify-between p-12">
          <div className="flex justify-between text-[10px] uppercase tracking-[0.3em] text-[#f4f4f2]/40">
            <span>Escapement Calibration Array</span>
            <span>Chronometric Run // 2026</span>
          </div>
          <div className="text-left">
            <h1 className="text-6xl md:text-[9rem] font-sans font-black text-[#f4f4f2] tracking-tighter leading-none">
              {(progress * 3.6).toFixed(1)}° ROT
            </h1>
          </div>
          <div className="text-[9px] text-[#f4f4f2]/30 tracking-widest uppercase">
            // optimizing_balance_spring_amplitude_ok
          </div>
        </div>
      )}

      {/* Rigid Structural Horizon Framing Outlines */}
      <div className="fixed inset-8 border border-[#18191b]/5 pointer-events-none z-40" />
      <div className="fixed left-36 top-0 bottom-0 w-[1px] bg-[#18191b]/5 pointer-events-none z-0" />

      {/* Minimalist Top Deck Deck Navigation */}
      <nav className="fixed top-12 left-44 right-16 z-40 flex justify-between items-center text-[10px] tracking-[0.4em] uppercase text-[#18191b]">
        <span className="font-bold flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#ff2a00]" /> CHRONO_LAB //
          NODE_26
        </span>
        <div className="hidden md:flex space-x-12 text-[#18191b]/40">
          <span>Escapements</span>
          <span>Amplitude Matrix</span>
        </div>
      </nav>

      {/* Asymmetric Mechanical Hero Stage */}
      <section className="relative min-h-screen w-full flex flex-col justify-between pl-44 pr-16 pt-48 pb-16 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full items-start">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-xs uppercase tracking-[0.4em] text-[#ff2a00] font-bold block">
              // CALIBRATION_SERIES_026
            </span>
            <h1 className="text-5xl md:text-[8.5rem] font-sans font-black tracking-tighter leading-[0.8] uppercase text-[#18191b]">
              Mechanical <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#18191b] via-[#18191b]/30 to-transparent">
                Escapements
              </span>
            </h1>
          </div>
          <div className="lg:col-span-4 lg:pt-8 border-t border-[#18191b]/10 pt-6">
            <p className="text-xs text-[#18191b]/60 leading-relaxed tracking-wider uppercase">
              Milling high-amplitude balance wheels via custom computational
              geometry. We isolate architectural titanium components, tourbillon
              layout matrices, and optimized structural springs to yield
              pristine permanence indices.
            </p>
          </div>
        </div>

        {/* Dynamic Interactive Gear Component Box */}
        <div className="w-full h-[50vh] mt-20 border border-[#18191b]/10 bg-[#ffffff] relative p-8 flex flex-col justify-between overflow-hidden shadow-sm">
          <div className="flex justify-between text-[9px] text-[#18191b]/40">
            <span>[ HOROLOGICAL_GEAR_TRAIN_STREAM ]</span>
            <span className="text-[#ff2a00]">
              // ORIENTATION: {rotationDegrees}°
            </span>
          </div>

          {/* Rotating Geometry Transform Component */}
          <div className="relative w-full h-36 flex items-center justify-center pointer-events-none">
            <div
              className="gear-vector w-36 h-36 border-2 border-dashed border-[#18191b]/30 rounded-full flex items-center justify-center relative"
              style={{ transform: `rotate(${rotationDegrees}deg)` }}
            >
              <div className="w-4 h-4 bg-[#ff2a00] rounded-none absolute -top-2" />
              <div className="w-2 h-2 bg-[#18191b] rounded-full" />
            </div>
          </div>

          <div className="flex justify-between text-[9px] text-[#18191b]/40 border-t border-[#18191b]/5 pt-3">
            <span>FREQUENCY: 4.0 HZ (28,800 VPH)</span>
            <span>SYSTEM_NODE: CALIBRATING</span>
          </div>
        </div>
      </section>

      {/* Tabular Technical Component Specs Grid */}
      <section className="py-40 pl-44 pr-16 max-w-7xl mx-auto relative z-10 border-t border-[#18191b]/10">
        <div className="flex justify-between items-baseline pb-4 mb-20 border-b border-[#18191b]/10">
          <h3 className="text-lg font-bold uppercase tracking-tight text-[#18191b]">
            // CALIBRATION_BATCH_DATA
          </h3>
          <span className="text-[10px] text-[#18191b]/30">
            SERIES // CAL_ALPHA_2026
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              tag: "ISOTROPIC_BALANCE",
              title: "Titanium Balance Cage",
              spec: "Aerodynamic Drag Reduction Metrics",
            },
            {
              tag: "TOURBILLON_CORE",
              title: "Decoupled Gravity Matrix",
              spec: "Multi-Axis Deflection Compensation Array",
            },
            {
              tag: "HAIRSPRING_LATTICE",
              title: "Parametric Silicon Coil",
              spec: "Concentric Thermal Stability Expansion",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-[#ffffff] border border-[#18191b]/10 p-6 hover:border-[#ff2a00] transition-colors duration-500 group flex flex-col justify-between h-44 shadow-sm"
            >
              <div className="flex justify-between items-center text-[9px]">
                <span className="text-[#ff2a00] font-bold">{item.tag}</span>
                <span className="text-[#18191b]/30">0{idx + 1}</span>
              </div>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#18191b] mb-1 group-hover:text-[#ff2a00] transition-colors">
                  {item.title}
                </h4>
                <p className="text-[10px] text-[#18191b]/50 uppercase tracking-widest leading-normal">
                  {item.spec}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
