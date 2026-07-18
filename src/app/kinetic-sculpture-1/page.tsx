"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RefreshCw, Play, Sliders, ArrowUpRight, Activity } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function KineticSculptureWebGL() {
  const containerRef = useRef<HTMLDivElement>(null);
  const webglCanvasRef = useRef<HTMLCanvasElement>(null);
  const horizontalTrackRef = useRef<HTMLDivElement>(null);
  const horizontalSectionRef = useRef<HTMLDivElement>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [activeFrequency, setActiveFrequency] = useState(0);
  const [hertzStats, setHertzStats] = useState({
    operationalHz: 1.2,
    latency: 0.0,
  });

  // 1. Kinetic Hinge Shutter Preloader Logic
  useEffect(() => {
    const timer = setInterval(() => {
      setLoadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          const tl = gsap.timeline({ onComplete: () => setIsLoading(false) });
          tl.to(".preloader-brand", {
            opacity: 0,
            y: -40,
            duration: 0.4,
            ease: "power2.in",
          })
            .to(".preloader-shutter-1", {
              rotateX: 90,
              transformOrigin: "top",
              duration: 1.2,
              ease: "power4.inOut",
            })
            .to(
              ".preloader-shutter-2",
              {
                rotateX: -90,
                transformOrigin: "bottom",
                duration: 1.2,
                ease: "power4.inOut",
              },
              "-=1.2",
            );
          return 100;
        }
        return prev + 4;
      });
    }, 20);
    return () => clearInterval(timer);
  }, []);

  // 2. High-Performance Three.js Kinetic Wave Mesh Ribbon Matrix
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
    camera.position.set(0, 3, 6);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Construct 3D Parametric Mesh Point Array Maps
    const geometry = new THREE.BufferGeometry();
    const xSize = 40,
      zSize = 40;
    const count = xSize * zSize;
    const positions = new Float32Array(count * 3);

    let idx = 0;
    for (let x = 0; x < xSize; x++) {
      for (let z = 0; z < zSize; z++) {
        positions[idx * 3] = (x - xSize / 2) * 0.3;
        positions[idx * 3 + 1] = 0;
        positions[idx * 3 + 2] = (z - zSize / 2) * 0.3;
        idx++;
      }
    }
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      size: 0.025,
      color: 0xd4af37, // Museum Gold Tone Accent
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
    });

    const meshPoints = new THREE.Points(geometry, material);
    scene.add(meshPoints);

    let mouseX = 0,
      targetX = 0;
    const handlePointerTrack = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    };
    window.addEventListener("mousemove", handlePointerTrack);

    let animId: number;
    const clock = new THREE.Clock();

    const tick = () => {
      const elapsed = clock.getElapsedTime();
      const posArr = geometry.attributes.position.array as Float32Array;

      idx = 0;
      for (let x = 0; x < xSize; x++) {
        for (let z = 0; z < zSize; z++) {
          // Complex mathematical wave deconstruction modeling physical pendulum frequencies
          posArr[idx * 3 + 1] =
            Math.sin(x * 0.2 + elapsed * 2.0) *
            Math.cos(z * 0.2 + elapsed * 1.0) *
            (0.2 + targetX);
          idx++;
        }
      }
      geometry.attributes.position.needsUpdate = true;

      targetX += (mouseX - targetX) * 0.05;
      meshPoints.rotation.y = elapsed * 0.05 + targetX * 0.3;
      camera.lookAt(0, 0, 0);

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

  // 3. GSAP Kinetic Rotational Pinned horizontal row track Setup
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
            const vel = Math.abs(self.getVelocity() / 150);
            setHertzStats({
              operationalHz: parseFloat((1.2 + vel * 0.5).toFixed(2)),
              latency: parseFloat(vel.toFixed(2)),
            });
            // Apply fluid layout rotational momentum shifts during active scrolling transitions
            gsap.to(".sculpture-skew-panel", {
              rotationY: self.getVelocity() / 350,
              skewX: self.getVelocity() / 500,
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
      className="relative bg-[#070708] text-[#cccccc] overflow-x-hidden font-mono antialiased selection:bg-[#d4af37] selection:text-black"
    >
      {/* 1. KINETIC HINGE SHUTTER PRELOADER MATRIX */}
      {isLoading && (
        <div className="fixed inset-0 z-[999] flex flex-col pointer-events-none perspective-1000">
          <div className="preloader-shutter-1 w-full h-1/2 bg-[#0c0c0e] border-b border-[#d4af37]/20 flex flex-col justify-between p-8 md:p-16 pointer-events-auto">
            <div className="text-[10px] tracking-[0.4em] text-[#55555a] uppercase">
              Kinetic Core // Parametric Frame Setup
            </div>
            <div className="text-white font-sans font-light text-5xl md:text-9xl preloader-brand">
              {loadProgress}%
            </div>
          </div>
          <div className="preloader-shutter-2 w-full h-1/2 bg-[#0c0c0e] border-t border-[#d4af37]/20 flex flex-col justify-end p-8 md:p-16 pointer-events-auto items-end">
            <div className="text-[9px] text-[#55555a] uppercase tracking-widest">
              [ MATRIX // PHASE_LATTICE_OK ]
            </div>
          </div>
        </div>
      )}

      {/* FIXED BOUNDARY RULE OVERLAYS */}
      <div className="fixed inset-6 border border-[#222226] pointer-events-none z-40" />

      <nav className="fixed top-10 left-12 right-12 z-40 flex justify-between items-center bg-[#070708]/80 backdrop-blur-md px-6 py-3 border border-[#222226] rounded text-[9px] tracking-[0.25em]">
        <span className="text-white font-bold flex items-center gap-2">
          <RefreshCw className="w-4 h-4 text-[#d4af37]" /> ART_LATTICE //
          CHOREO_NODE_18
        </span>
        <div className="hidden md:flex space-x-8 text-[#55555a]">
          <span>TELEMETRY: OPERATIONAL</span>
          <span>CYCLE_PACE: {hertzStats.operationalHz} HZ</span>
        </div>
      </nav>

      {/* THREE.JS CHOREOGRAPHED MATRIX CANVAS PLACEMENT */}
      <canvas
        ref={webglCanvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-80"
      />

      {/* 2. ADVANCED INTERACTIVE 3D PARALLAX HERO STAGE */}
      <section className="relative h-screen w-full flex items-center px-6 md:px-20 z-10 border-b border-[#222226]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full max-w-7xl mx-auto items-center">
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex items-center gap-2 border border-[#d4af37]/30 bg-[#d4af37]/5 text-[#d4af37] px-3 py-1 rounded text-[9px] uppercase tracking-widest">
              <Activity className="w-3.5 h-3.5 text-[#d4af37] animate-pulse" />{" "}
              Parametric Motion Sequence Pipeline Active
            </div>
            <h1 className="text-6xl md:text-[8.5rem] font-serif font-light tracking-tighter leading-[0.85] uppercase text-white">
              Harmonic <br />
              <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] via-[#cccccc] to-transparent">
                Oscillation
              </span>
            </h1>
          </div>
          <div className="lg:col-span-4 border-l border-[#222226] pl-6 py-4 space-y-4">
            <p className="text-[11px] text-[#77777a] leading-relaxed tracking-wide">
              Deconstructing mechanical balance matrices inside continuous
              Three.js rendering loops. Computing high-performance physical
              vector tracks fluidly.
            </p>
          </div>
        </div>
      </section>

      {/* 3. PREMIUM HORIZONTAL SPLIT GALLERY SHOWCASE */}
      <section
        ref={horizontalSectionRef}
        className="relative h-screen bg-[#0b0b0d] overflow-hidden z-20 border-b border-[#222226]"
      >
        <div
          ref={horizontalTrackRef}
          className="absolute top-0 left-0 h-full flex items-center pl-32 space-x-16 pr-[35vw]"
        >
          <div className="w-[380px] flex-shrink-0 space-y-4">
            <span className="text-[10px] text-[#d4af37] tracking-widest block uppercase font-bold">
              // MOTION_CATALOG
            </span>
            <h3 className="text-3xl font-sans font-light uppercase text-white tracking-tight leading-none">
              Choreographed <br /> Sculptures
            </h3>
            <p className="text-[11px] text-[#55555a] leading-relaxed">
              Execute vertical navigation iterations to translate the frame
              array horizontally. Observe dynamic orientation vector parameters
              updating live.
            </p>
          </div>

          {[
            {
              id: "SCULPT_01",
              name: "Anisotropic Pendulum Ring",
              type: "Rotational Mass",
            },
            {
              id: "SCULPT_02",
              name: "Kinetic Lattice Canopy",
              type: "Morphing Wave Grid",
            },
            {
              id: "SCULPT_03",
              name: "Isotropic Gyro Matrix",
              type: "Balance Chassis",
            },
          ].map((sculpt, idx) => (
            <div
              key={idx}
              className="w-[400px] h-[55vh] flex-shrink-0 bg-[#070708] border border-[#222226] p-6 flex flex-col justify-between group hover:border-[#d4af37] transition-all duration-500 perspective-1000"
            >
              <div className="flex justify-between items-center border-b border-[#222226] pb-3 text-[10px]">
                <span className="text-white font-bold">{sculpt.id}</span>
                <span className="text-[#55555a] uppercase tracking-wider">
                  {sculpt.type}
                </span>
              </div>

              {/* Injected Conceptual Drawing Canvas Image Frame with Rotational Skew Targeting */}
              <div className="sculpture-skew-panel h-48 bg-[#0b0b0d] border border-[#222226] rounded overflow-hidden relative">
                <img
                  src="https://muffinman.io/blog/neon-generative-art-piece-made-using-2d-vector-field/example.png"
                  alt={sculpt.name}
                  className="w-full h-full object-cover opacity-15 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700 ease-out filter invert sepia-[30%] hue-rotate-[10deg] saturate-200"
                />
                <div className="absolute top-3 left-3 flex items-center gap-1.5 text-[8px] bg-black/80 px-2 py-0.5 rounded border border-[#222226] text-[#d4af37]">
                  <Play className="w-2.5 h-2.5 text-[#d4af37]" />{" "}
                  SIMULATION_LIVE
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-lg font-serif text-white uppercase tracking-tight group-hover:text-[#d4af37] transition-colors">
                  {sculpt.name}
                </h4>
                <div className="flex justify-between items-center text-[10px] text-[#55555a] border-t border-[#222226]/60 pt-3">
                  <span>SIGNAL // TRANSMITTED</span>
                  <span className="text-white inline-flex items-center gap-1 cursor-pointer hover:underline">
                    Logs <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. DYNAMIC INTERACTIVE ATTENUATOR WORKBENCH */}
      <section className="relative py-36 max-w-7xl mx-auto px-6 z-30">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4 space-y-4">
            <span className="text-[10px] text-[#55555a] tracking-widest block uppercase font-bold">
              // WORKSPACE BOUNDARIES
            </span>
            {[
              {
                title: "Lattice Wave Attenuation",
                spec: "Compute Buffer Allocation",
                icon: Sliders,
              },
              {
                title: "Gyro Chassis Fabrication",
                spec: "Monolithic Blueprint Core",
                icon: RefreshCw,
              },
            ].map((item, idx) => (
              <div
                key={idx}
                onClick={() => setActiveFrequency(idx)}
                className={`p-6 border cursor-pointer transition-all duration-300 rounded flex items-center justify-between ${activeFrequency === idx ? "border-[#d4af37] bg-[#141412]" : "border-[#222226] bg-transparent hover:border-[#38383e]"}`}
              >
                <div className="space-y-1">
                  <span className="text-xs font-bold text-white uppercase tracking-wider block">
                    {item.title}
                  </span>
                  <span className="text-[9px] text-[#55555a] uppercase tracking-widest">
                    {item.spec}
                  </span>
                </div>
                <item.icon
                  className={`w-5 h-5 ${activeFrequency === idx ? "text-[#d4af37]" : "text-[#222226]"}`}
                />
              </div>
            ))}
          </div>

          <div className="lg:col-span-8 h-[45vh] bg-[#0b0b0d] border border-[#222226] rounded p-6 flex flex-col justify-between overflow-hidden relative">
            <div className="flex justify-between text-[9px] text-[#55555a]">
              <span>[ SIMULATION_WORKBENCH_STREAM ]</span>
              <span>COMPUTE_LATENCY // {hertzStats.latency} RAD/S</span>
            </div>

            {/* Dynamic Geometry Transform Grid Representation */}
            <div className="relative w-full h-32 flex items-center justify-center pointer-events-none">
              <div
                className="w-36 h-36 border border-dashed rounded transition-all duration-700 ease-out flex items-center justify-center shadow-[0_0_50px_rgba(212,175,55,0.05)]"
                style={{
                  transform: `rotateX(${activeFrequency * 90}deg) scale(${activeFrequency === 0 ? 1 : 1.2})`,
                  borderColor: activeFrequency === 0 ? "#55555a" : "#d4af37",
                }}
              >
                <span className="font-mono text-[8px] text-[#38383e] uppercase tracking-widest">
                  [ LAYER_0{activeFrequency + 1} ]
                </span>
              </div>
            </div>

            <div className="text-[9px] text-[#55555a] flex justify-between items-center border-t border-[#222226] pt-4">
              <span>WORKBENCH_LIVE_CORRIDOR</span>
              <span className="text-white uppercase tracking-widest">
                Active_Node // Phase_0{activeFrequency + 1}
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
