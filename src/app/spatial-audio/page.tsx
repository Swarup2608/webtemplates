"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Volume2, Radio, Disc, Maximize2, ArrowUpRight } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function SpatialAudioWebGL() {
  const containerRef = useRef<HTMLDivElement>(null);
  const webglCanvasRef = useRef<HTMLCanvasElement>(null);
  const horizontalTrackRef = useRef<HTMLDivElement>(null);
  const horizontalSectionRef = useRef<HTMLDivElement>(null);

  const [loading, setLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [frequencyHz, setFrequencyHz] = useState(440);
  const [activePreset, setActivePreset] = useState(0);

  // 1. Sonic Frequency Preloader
  useEffect(() => {
    const timer = setInterval(() => {
      setLoadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          const tl = gsap.timeline({ onComplete: () => setLoading(false) });
          tl.to(".preloader-text", {
            opacity: 0,
            y: -40,
            duration: 0.4,
            ease: "power2.in",
          }).to(".preloader-curtain", {
            clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
            duration: 1.2,
            ease: "power4.inOut",
          });
          return 100;
        }
        return prev + 2;
      });
    }, 15);
    return () => clearInterval(timer);
  }, []);

  // 2. Three.js High-Performance Waveform Field Canvas
  useEffect(() => {
    if (loading || !webglCanvasRef.current) return;

    const canvas = webglCanvasRef.current;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      100,
    );
    camera.position.set(0, 2, 6);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Create a 3D grid layout map for fluid particles mapping
    const geometry = new THREE.BufferGeometry();
    const xSize = 50,
      zSize = 50;
    const count = xSize * zSize;
    const positions = new Float32Array(count * 3);

    let idx = 0;
    for (let x = 0; x < xSize; x++) {
      for (let z = 0; z < zSize; z++) {
        positions[idx * 3] = (x - xSize / 2) * 0.25;
        positions[idx * 3 + 1] = 0;
        positions[idx * 3 + 2] = (z - zSize / 2) * 0.25;
        idx++;
      }
    }
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      size: 0.02,
      color: 0xe5c184,
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    let targetMouseY = 0;
    const handlePointerMove = (e: MouseEvent) => {
      targetMouseY = (e.clientY / window.innerHeight) * 2;
    };
    window.addEventListener("mousemove", handlePointerMove);

    let animId: number;
    const clock = new THREE.Clock();

    const tick = () => {
      const elapsed = clock.getElapsedTime();
      const posArr = geometry.attributes.position.array as Float32Array;

      idx = 0;
      for (let x = 0; x < xSize; x++) {
        for (let z = 0; z < zSize; z++) {
          // Complex dynamic wave deconstruction formula using spatial sine calculations
          posArr[idx * 3 + 1] =
            Math.sin(x * 0.15 + elapsed * 2.5) *
            Math.cos(z * 0.15 + elapsed * 1.5) *
            (0.3 + targetMouseY);
          idx++;
        }
      }
      geometry.attributes.position.needsUpdate = true;
      points.rotation.y = elapsed * 0.04;

      renderer.render(scene, camera);
      animId = requestAnimationFrame(tick);
    };
    tick();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, [loading]);

  // 3. GSAP Kinetic Dual-Axis Track
  useEffect(() => {
    if (loading) return;
    const track = horizontalTrackRef.current;
    const section = horizontalSectionRef.current;

    if (track && section) {
      const totalWidth = track.scrollWidth - window.innerWidth;
      gsap.to(track, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${totalWidth}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const currentVelocity = self.getVelocity() / 350;
            setFrequencyHz(
              Math.round(440 + Math.abs(self.getVelocity() * 0.1)),
            );
            gsap.to(".audio-skew-panel", {
              skewX: currentVelocity,
              ease: "power2.out",
              overwrite: "auto",
              duration: 0.2,
            });
          },
        },
      });
    }
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, [loading]);

  return (
    <main
      ref={containerRef}
      className="relative bg-[#080808] text-[#8a8a86] overflow-x-hidden font-mono antialiased selection:bg-[#e5c184] selection:text-black"
    >
      {/* 1. SONIC FREQUENCY CURTAIN LOADER */}
      {loading && (
        <div className="preloader-curtain fixed inset-0 z-[999] bg-[#0c0c0c] border-b border-[#e5c184]/20 flex flex-col justify-between p-8 md:p-12">
          <div className="flex justify-between text-[10px] tracking-widest text-[#e5c184]/70">
            <span>Acoustic Lab // Frequency Pipeline</span>
            <span>Est. 2026</span>
          </div>
          <div className="preloader-text overflow-hidden h-28 flex items-center">
            <h1 className="text-6xl md:text-[8.5rem] font-sans font-light tracking-tighter text-white leading-none">
              {loadProgress * 4.4} Hz
            </h1>
          </div>
          <div className="w-full bg-[#161616] h-[1px]">
            <div
              className="bg-[#e5c184] h-full transition-all duration-150"
              style={{ width: `${loadProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* RIGID TELEMETRY BOUNDARY FRAME */}
      <div className="fixed inset-6 border border-[#1c1c1a]/60 pointer-events-none z-40" />

      <nav className="fixed top-10 left-12 right-12 z-40 flex justify-between items-center bg-[#080808]/80 backdrop-blur-md px-6 py-3 border border-[#1c1c1a] rounded text-[9px] tracking-[0.2em]">
        <span className="text-white font-bold flex items-center gap-2">
          <Volume2 className="w-4 h-4 text-[#e5c184]" /> RESONANCE_LAB //
          GRID_NODE_14
        </span>
        <div className="hidden md:flex space-x-8 text-[#646460]">
          <span>TELEMETRY: STABLE</span>
          <span>AUDIO_FLOW: {frequencyHz} HZ</span>
        </div>
      </nav>

      {/* THREE.JS WAVEFORM GRID PLACEMENT */}
      <canvas
        ref={webglCanvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-60"
      />

      {/* 2. ADVANCED INTERACTIVE 3D PARALLAX HERO STAGE */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden z-10 border-b border-[#1c1c1a]">
        <div className="text-center px-6 max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 border border-[#e5c184]/30 bg-[#e5c184]/5 text-[#e5c184] px-4 py-1.5 rounded-full text-[9px] uppercase tracking-widest font-mono backdrop-blur-sm">
            <Radio className="w-3.5 h-3.5 text-[#e5c184] animate-pulse" /> 3D
            Spatial Waveform Buffer Engine Active
          </div>
          <h1 className="text-5xl md:text-[9rem] font-sans font-black tracking-tighter leading-[0.85] uppercase text-white">
            Isotropic <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e5c184] via-[#8a8a86] to-transparent">
              Resonance
            </span>
          </h1>
          <p className="text-[11px] max-w-sm mx-auto tracking-wide leading-relaxed text-[#646460]">
            Deconstructing spatial harmonics via continuous fluid mesh
            transformations inside local real-time hardware buffer arrays.
          </p>
        </div>
      </section>

      {/* 3. GSAP KINETIC DUAL-AXIS TRACK SHOWCASE */}
      <section
        ref={horizontalSectionRef}
        className="relative h-screen bg-[#0c0c0c] overflow-hidden z-20 border-b border-[#1c1c1a]"
      >
        <div
          ref={horizontalTrackRef}
          className="absolute top-0 left-0 h-full flex items-center pl-32 space-x-16 pr-[35vw]"
        >
          <div className="w-[380px] flex-shrink-0 space-y-4">
            <span className="text-[10px] text-[#e5c184] tracking-widest block uppercase font-bold">
              // ACOUSTIC_TRACKS
            </span>
            <h3 className="text-3xl font-sans font-light uppercase text-white tracking-tight leading-none">
              Monolithic <br /> Transducers
            </h3>
            <p className="text-[11px] text-[#646460] leading-relaxed">
              Execute vertical navigation updates to translate the catalog
              layout track horizontally. Watch waveform telemetry shift
              frequency properties dynamically.
            </p>
          </div>

          {[
            {
              id: "NODE_01",
              name: "Anisotropic Ribbon Array",
              type: "Planar Driver",
            },
            {
              id: "NODE_02",
              name: "Bespoke Silica Pressure Chamber",
              type: "Hydro-Isolator",
            },
            {
              id: "NODE_03",
              name: "Parametric Field Waveguide",
              type: "Horn Matrix",
            },
          ].map((audio, idx) => (
            <div
              key={idx}
              className="w-[400px] h-[55vh] flex-shrink-0 bg-[#080808] border border-[#1c1c1a] p-6 flex flex-col justify-between group hover:border-[#e5c184] transition-colors duration-500"
            >
              <div className="flex justify-between items-center border-b border-[#1c1c1a] pb-3 text-[10px]">
                <span className="text-white font-bold">{audio.id}</span>
                <span className="text-[#646460] uppercase tracking-wider">
                  {audio.type}
                </span>
              </div>

              {/* Injected High-Fidelity Conceptual Engineering Image Frame with Skew Targeting */}
              <div className="audio-skew-panel h-48 bg-[#0c0c0c] border border-[#1c1c1a] rounded overflow-hidden relative">
                <img
                  src="https://muffinman.io/blog/neon-generative-art-piece-made-using-2d-vector-field/example.png"
                  alt={audio.name}
                  className="w-full h-full object-cover opacity-20 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700 ease-out filter invert saturate-50 sepia-[40%] hue-rotate-[340deg]"
                />
                <div className="absolute top-3 left-3 flex items-center gap-1.5 text-[8px] bg-black/80 px-2 py-0.5 rounded border border-[#1c1c1a] text-[#e5c184]">
                  <Disc className="w-2.5 h-2.5 text-[#e5c184] animate-spin" />{" "}
                  SIG_PROCESSOR_LIVE
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-lg font-sans font-bold text-white uppercase tracking-tight group-hover:text-[#e5c184] transition-colors">
                  {audio.name}
                </h4>
                <div className="flex justify-between items-center text-[10px] text-[#646460] border-t border-[#1c1c1a] pt-3">
                  <span>SIGNAL // BALANCED</span>
                  <span className="text-white inline-flex items-center gap-1 cursor-pointer hover:underline">
                    Specs <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. DYNAMIC SYSTEM TELEMETRY WORKBENCH */}
      <section className="relative py-36 max-w-7xl mx-auto px-6 z-30">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4 space-y-4">
            <span className="text-[10px] text-[#646460] tracking-widest block uppercase font-bold">
              // ATTENUATOR CHANNELS
            </span>
            {[
              {
                title: "Fluid Acoustic Lattice Map",
                spec: "Deformation Field Buffer",
                icon: Radio,
              },
              {
                title: "Hydrostatic Transducer Spec",
                spec: "Monolithic Enclosure Core",
                icon: Maximize2,
              },
            ].map((item, idx) => (
              <div
                key={idx}
                onClick={() => setActivePreset(idx)}
                className={`p-6 border cursor-pointer transition-all duration-300 rounded flex items-center justify-between ${activePreset === idx ? "border-[#e5c184] bg-[#11110f]" : "border-[#1c1c1a] bg-transparent hover:border-[#383835]"}`}
              >
                <div className="space-y-1">
                  <span className="text-xs font-bold text-white uppercase tracking-wider block">
                    {item.title}
                  </span>
                  <span className="text-[9px] text-[#646460] uppercase tracking-widest">
                    {item.spec}
                  </span>
                </div>
                <item.icon
                  className={`w-5 h-5 ${activePreset === idx ? "text-[#e5c184]" : "text-[#1c1c1a]"}`}
                />
              </div>
            ))}
          </div>

          <div className="lg:col-span-8 h-[45vh] bg-[#0c0c0c] border border-[#1c1c1a] rounded p-6 flex flex-col justify-between overflow-hidden relative">
            <div className="flex justify-between text-[9px] text-[#646460]">
              <span>[ INTERACTIVE_OSCILLOSCOPE_STREAM ]</span>
              <span>CALIBRATION // COMPUTE_STABLE</span>
            </div>

            {/* Dynamic Geometry Transform Component */}
            <div className="relative w-full h-32 flex items-center justify-center pointer-events-none">
              <div
                className="w-48 h-12 border border-dashed rounded-full transition-all duration-700 ease-out flex items-center justify-center shadow-[0_0_50px_rgba(229,193,132,0.05)]"
                style={{
                  transform: `rotate(${activePreset * 180}deg) scale(${activePreset === 0 ? 1 : 1.2})`,
                  borderColor: activePreset === 0 ? "#646460" : "#e5c184",
                }}
              >
                <span className="text-[8px] text-[#383835] uppercase tracking-widest">
                  [ COORD_ARRAY_0{activePreset + 1} ]
                </span>
              </div>
            </div>

            <div className="text-[9px] text-[#646460] flex justify-between items-center border-t border-[#1c1c1a] pt-4">
              <span>OSCILLOSCOPE_CHANNEL // ACTIVE</span>
              <span className="text-white uppercase tracking-widest">
                Active_Node // Phase_0{activePreset + 1}
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
