"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sun, Eye, Zap, ArrowUpRight, Shield } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function PhotonicLabWebGL() {
  const containerRef = useRef<HTMLDivElement>(null);
  const webglCanvasRef = useRef<HTMLCanvasElement>(null);
  const horizontalTrackRef = useRef<HTMLDivElement>(null);
  const horizontalSectionRef = useRef<HTMLDivElement>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [activeChannel, setActiveChannel] = useState(0);
  const [luxStats, setLuxStats] = useState({
    luminousFlux: 1200,
    latency: 0.0,
  });

  // 1. Photonic Shutter Preloader Logic
  useEffect(() => {
    const timer = setInterval(() => {
      setLoadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          const tl = gsap.timeline({ onComplete: () => setIsLoading(false) });
          tl.to(".preloader-flux", {
            opacity: 0,
            y: -30,
            duration: 0.4,
            ease: "power2.in",
          }).to(".preloader-mask", {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
            duration: 1.2,
            ease: "power4.inOut",
          });
          return 100;
        }
        return prev + 4;
      });
    }, 20);
    return () => clearInterval(timer);
  }, []);

  // 2. High-Performance Three.js Volumetric Lighting Shader Matrix
  useEffect(() => {
    if (isLoading || !webglCanvasRef.current) return;

    const canvas = webglCanvasRef.current;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      100,
    );
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Construct 3D Light Beam Vector Array Maps
    const geometry = new THREE.BufferGeometry();
    const count = 1800;
    const positions = new Float32Array(count * 3);
    const customScales = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      customScales[i] = Math.random();
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute(
      "customScale",
      new THREE.BufferAttribute(customScales, 1),
    );

    const material = new THREE.PointsMaterial({
      size: 0.03,
      color: 0xfff9e6,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
    });

    const lightPointCloud = new THREE.Points(geometry, material);
    scene.add(lightPointCloud);

    let mouseX = 0,
      mouseY = 0;
    let targetX = 0,
      targetY = 0;

    const handlePointerTrack = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handlePointerTrack);

    let animId: number;
    const clock = new THREE.Clock();

    const tick = () => {
      const elapsed = clock.getElapsedTime();

      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      lightPointCloud.rotation.y = elapsed * 0.03 + targetX * 0.1;
      lightPointCloud.rotation.x = elapsed * 0.01 + targetY * 0.1;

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
      window.removeEventListener("mousemove", handlePointerTrack);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, [isLoading]);

  // 3. GSAP Kinetic Luminal Pinned horizontal track Setup
  useEffect(() => {
    if (isLoading) return;
    const track = horizontalTrackRef.current;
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
          onUpdate: (self) => {
            const vel = Math.abs(self.getVelocity() / 200);
            setLuxStats({
              luminousFlux: Math.round(
                1200 + Math.abs(self.getVelocity() * 0.2),
              ),
              latency: parseFloat(vel.toFixed(2)),
            });
            // Apply continuous frame dynamic exposure transformation shifts during active scroll transitions
            gsap.to(".luminal-skew-panel", {
              skewX: self.getVelocity() / 380,
              ease: "power2.out",
              overwrite: "auto",
              duration: 0.3,
            });
          },
        },
      });
    }
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, [isLoading]);

  return (
    <main
      ref={containerRef}
      className="relative bg-[#060608] text-[#c5c5ca] overflow-x-hidden font-mono antialiased selection:bg-white selection:text-black"
    >
      {/* 1. PHOTONIC SHUTTER MASK LOADER STAGE */}
      {isLoading && (
        <div className="preloader-mask fixed inset-0 z-[999] bg-[#0c0c0e] flex flex-col justify-between p-8 md:p-16">
          <div className="flex justify-between items-center text-[10px] tracking-[0.4em] text-[#52525b] uppercase">
            <span>Photonic Pipeline // Core Init</span>
            <span>Est. 2026</span>
          </div>
          <div className="overflow-hidden h-24 md:h-40 flex items-center">
            <h1 className="preloader-flux text-6xl md:text-[10rem] font-sans font-black text-white leading-none">
              {loadProgress * 12} LM
            </h1>
          </div>
          <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 border-t border-[#1c1c22] pt-6 text-[9px] uppercase tracking-widest text-[#52525b]">
            <span>Calibrating Volumetric Light Shader Buffers...</span>
            <span>Site 16 / 25 Secure</span>
          </div>
        </div>
      )}

      {/* RIGID TELEMETRY BOUNDARY FRAME overlay LINES */}
      <div className="fixed inset-6 border border-[#1c1c22] pointer-events-none z-40" />

      <nav className="fixed top-10 left-12 right-12 z-40 flex justify-between items-center bg-[#060608]/80 backdrop-blur-md px-6 py-3 border border-[#1c1c22] rounded text-[9px] tracking-[0.25em]">
        <span className="text-white font-bold flex items-center gap-2">
          <Sun className="w-4 h-4 text-[#fff3e0]" /> PHOTONIC_LAB //
          EMISSION_NODE_16
        </span>
        <div className="hidden md:flex space-x-8 text-[#52525b]">
          <span>STATUS: OPERATIONAL</span>
          <span>INTENSITY: {luxStats.luminousFlux} LM</span>
        </div>
      </nav>

      {/* THREE.JS DYNAMIC RAY CANVASES PLACEMENT CONTAINER */}
      <canvas
        ref={webglCanvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-80"
      />

      {/* 2. ADVANCED INTERACTIVE 3D PARALLAX HERO STAGE */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden z-10 border-b border-[#1c1c22]">
        <div className="text-center px-6 max-w-4xl space-y-8">
          <div className="inline-flex items-center gap-2 border border-[#fff3e0]/20 bg-[#fff3e0]/5 text-[#fff3e0] px-4 py-1.5 rounded-full text-[9px] uppercase tracking-widest font-mono backdrop-blur-sm">
            <Zap className="w-3.5 h-3.5 text-[#fff3e0] animate-pulse" />{" "}
            Volumetric Light Ray Simulation Pipeline Active
          </div>
          <h1 className="text-5xl md:text-[8.5rem] font-sans font-black tracking-tighter leading-[0.85] uppercase text-white">
            Rayleigh <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fff3e0] via-[#8e8e93] to-transparent">
              Scattering
            </span>
          </h1>
          <p className="text-[11px] max-w-sm mx-auto tracking-wide leading-relaxed text-[#52525b]">
            Deconstructing luminal properties inside continuous real-time
            Three.js point-cloud buffer configurations.
          </p>
        </div>
      </section>

      {/* 3. PREMIUM HORIZONTAL SPLIT GALLERY SHOWCASE */}
      <section
        ref={horizontalSectionRef}
        className="relative h-screen bg-[#0c0c0f] overflow-hidden z-20 border-b border-[#1c1c22]"
      >
        <div
          ref={horizontalTrackRef}
          className="absolute top-0 left-0 h-full flex items-center pl-32 space-x-16 pr-[35vw]"
        >
          <div className="w-[380px] flex-shrink-0 space-y-4">
            <span className="text-[10px] text-[#fff3e0] tracking-widest block uppercase font-bold">
              // LUMINAL_TRACKS
            </span>
            <h3 className="text-3xl font-sans font-light uppercase text-white tracking-tight leading-none">
              Photonic <br /> Hardware
            </h3>
            <p className="text-[11px] text-[#52525b] leading-relaxed">
              Execute vertical layout scroll inputs to translate the track
              horizontally. Volumetric particle emitters compute acceleration
              parameters.
            </p>
          </div>

          {[
            {
              id: "FIXTURE_01",
              name: "Anisotropic Volumetric Array",
              type: "Linear Ray",
            },
            {
              id: "FIXTURE_02",
              name: "Bespoke Refractive Silica Prism",
              type: "Lens Matrix",
            },
            {
              id: "FIXTURE_03",
              name: "Isotropic Diffuse Spatial Field",
              type: "Chamber Core",
            },
          ].map((fixture, idx) => (
            <div
              key={idx}
              className="w-[400px] h-[55vh] flex-shrink-0 bg-[#060608] border border-[#1c1c22] p-6 flex flex-col justify-between group hover:border-white transition-colors duration-500"
            >
              <div className="flex justify-between items-center border-b border-[#1c1c22] pb-3 text-[10px]">
                <span className="text-white font-bold">{fixture.id}</span>
                <span className="text-[#52525b] uppercase tracking-wider">
                  {fixture.type}
                </span>
              </div>

              {/* Injected High-Fidelity Conceptual Generating Image Frame with Skew Targeting */}
              <div className="luminal-skew-panel h-48 bg-[#0c0c0f] border border-[#1c1c22] rounded overflow-hidden relative">
                <img
                  src="https://muffinman.io/blog/neon-generative-art-piece-made-using-2d-vector-field/example.png"
                  alt={fixture.name}
                  className="w-full h-full object-cover opacity-20 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700 ease-out filter invert hue-rotate-[180deg]"
                />
                <div className="absolute top-3 left-3 flex items-center gap-1.5 text-[8px] bg-black/80 px-2 py-0.5 rounded border border-[#1c1c22] text-[#fff3e0]">
                  <Eye className="w-2.5 h-2.5 text-[#fff3e0] animate-pulse" />{" "}
                  PHOTONIC_STREAM_LIVE
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-lg font-sans font-bold text-white uppercase tracking-tight group-hover:text-[#fff3e0] transition-colors">
                  {fixture.name}
                </h4>
                <div className="flex justify-between items-center text-[10px] text-[#52525b] border-t border-[#1c1c22]/60 pt-3">
                  <span>SPECTRUM // BALANCED</span>
                  <span className="text-white inline-flex items-center gap-1 cursor-pointer hover:underline">
                    Specs <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. DYNAMIC INTERACTIVE TELEMETRY LAB CHANNEL WORKBENCH */}
      <section className="relative py-36 max-w-7xl mx-auto px-6 z-30">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4 space-y-4">
            <span className="text-[10px] text-[#52525b] tracking-widest block uppercase font-bold">
              // EMISSION MATRIX CONTROLS
            </span>
            {[
              {
                title: "Volumetric Scattering Matrix",
                spec: "Ray Field Deconstruction Buffer",
                icon: Zap,
              },
              {
                title: "Refractive Prism Chassis Spec",
                spec: "Monolithic Quartz Enclosure Core",
                icon: Shield,
              },
            ].map((item, idx) => (
              <div
                key={idx}
                onClick={() => setActiveChannel(idx)}
                className={`p-6 border cursor-pointer transition-all duration-300 rounded flex items-center justify-between ${activeChannel === idx ? "border-[#fff3e0] bg-[#111115]" : "border-[#1c1c22] bg-transparent hover:border-[#2e2e38]"}`}
              >
                <div className="space-y-1">
                  <span className="text-xs font-bold text-white uppercase tracking-wider block">
                    {item.title}
                  </span>
                  <span className="text-[9px] text-[#52525b] uppercase tracking-widest">
                    {item.spec}
                  </span>
                </div>
                <item.icon
                  className={`w-5 h-5 ${activeChannel === idx ? "text-[#fff3e0]" : "text-[#1c1c22]"}`}
                />
              </div>
            ))}
          </div>

          <div className="lg:col-span-8 h-[45vh] bg-[#0c0c0f] border border-[#1c1c22] rounded p-6 flex flex-col justify-between overflow-hidden relative">
            <div className="flex justify-between text-[9px] text-[#52525b]">
              <span>[ REGIONAL_EMISSION_TELEMETRY_DATABOARD ]</span>
              <span>SCROLL_LATENCY // {luxStats.latency} RAD/S</span>
            </div>

            {/* Dynamic Geometry Transform Grid Representation */}
            <div className="relative w-full h-32 flex items-center justify-center pointer-events-none">
              <div
                className="w-36 h-36 border border-dashed rounded-full transition-all duration-700 ease-out flex items-center justify-center shadow-[0_0_50px_rgba(255,243,224,0.05)]"
                style={{
                  transform: `rotate(${activeChannel * 180}deg) scale(${activeChannel === 0 ? 1 : 1.25})`,
                  borderColor: activeChannel === 0 ? "#52525b" : "#fff3e0",
                }}
              >
                <span className="font-mono text-[8px] text-[#2e2e38] uppercase tracking-widest">
                  [ COORD_ARRAY_0{activeChannel + 1} ]
                </span>
              </div>
            </div>

            <div className="text-[9px] text-[#52525b] flex justify-between items-center border-t border-[#1c1c22] pt-4">
              <span>EMISSION_CHANNEL: ACTIVE</span>
              <span className="text-white uppercase tracking-widest">
                Active_Node // Phase_0{activeChannel + 1}
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
