"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Activity, Cpu, Layers } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function HauteCoutureWebGL() {
  const mainContainerRef = useRef<HTMLDivElement>(null);
  const webglCanvasRef = useRef<HTMLCanvasElement>(null);
  const horizontalTrackRef = useRef<HTMLDivElement>(null);
  const horizontalSectionRef = useRef<HTMLDivElement>(null);

  const [loading, setLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [activeSku, setActiveSku] = useState(0);

  // Multi-Stage High-End Asset Preloader
  useEffect(() => {
    const timer = setInterval(() => {
      setLoadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);

          // Animate Preloader Mask Out Using Complex Polygon Vector Shifts
          const tl = gsap.timeline({
            onComplete: () => setLoading(false),
          });

          tl.to(".preloader-counter", {
            y: -80,
            opacity: 0,
            duration: 0.6,
            ease: "power3.in",
          }).to(
            ".preloader-mask",
            {
              clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
              duration: 1.4,
              ease: "power4.inOut",
            },
            "-=0.2",
          );

          return 100;
        }
        return prev + 4;
      });
    }, 40);

    return () => clearInterval(timer);
  }, []);

  // Three.js WebGL Interactive Particle Field Architecture
  useEffect(() => {
    if (loading || !webglCanvasRef.current) return;

    const canvas = webglCanvasRef.current;
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000,
    );
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Construct 3D Computational Mesh Data Points
    const geometry = new THREE.BufferGeometry();
    const count = 1500;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i += 3) {
      // Create Spherical Distribution Array Matrices
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 2.5 + Math.random() * 0.8;

      positions[i] = r * Math.sin(phi) * Math.cos(theta);
      positions[i + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i + 2] = r * Math.cos(phi);

      // Map color hues ranging between off-white and high-end warm charcoal tones
      colors[i] = 0.9;
      colors[i + 1] = 0.85;
      colors[i + 2] = 0.8;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    // Material parameters mapping custom particles
    const material = new THREE.PointsMaterial({
      size: 0.025,
      vertexColors: true,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending,
    });

    const pointCloud = new THREE.Points(geometry, material);
    scene.add(pointCloud);

    // Track system cursor movements to affect 3D orbit constants
    let targetX = 0;
    let targetY = 0;

    const handlePointerUpdate = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handlePointerUpdate);

    // Core Animation Frame Loop Engine
    let animFrameId: number;
    const clock = new THREE.Clock();

    const tick = () => {
      const elapsedTime = clock.getElapsedTime();

      // Continuous rotation variations
      pointCloud.rotation.y = elapsedTime * 0.05;
      pointCloud.rotation.x = elapsedTime * 0.02;

      // Apply fluid mouse interpolation values straight into the camera layout path
      camera.position.x += (targetX * 1.5 - camera.position.x) * 0.05;
      camera.position.y += (-targetY * 1.5 - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
      animFrameId = requestAnimationFrame(tick);
    };

    tick();

    // Responsive window resizing adjustment matrix
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener("mousemove", handlePointerUpdate);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, [loading]);

  // GSAP Inertial Horizontal Scroll & Frame Skew Matrix Setup
  useEffect(() => {
    if (loading) return;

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
            // Calculate browser scroll velocity vectors to apply direct image frame dynamic distortion mapping skew overrides
            const velocity = self.getVelocity() / 300;
            gsap.to(".skew-target", {
              skewX: velocity,
              ease: "power2.out",
              overwrite: "auto",
              duration: 0.3,
            });
          },
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [loading]);

  return (
    <main
      ref={mainContainerRef}
      className="relative bg-[#08080a] text-[#e4e4e7] overflow-x-hidden font-sans antialiased selection:bg-white selection:text-black"
    >
      {/* 1. LIQUID MASK PRELOADER CORE STAGE */}
      {loading && (
        <div className="preloader-mask fixed inset-0 z-[999] bg-[#0f0f12] flex flex-col justify-between p-8 md:p-16">
          <div className="flex justify-between items-center font-mono text-xs uppercase tracking-[0.4em] text-[#71717a]">
            <span>Atelier Core // WebGL Engine</span>
            <span>Est. 2026</span>
          </div>
          <div className="overflow-hidden h-24 md:h-40 flex items-center">
            <h1 className="preloader-counter text-7xl md:text-[11rem] font-serif font-light text-white leading-none">
              {loadProgress.toString().padStart(3, "0")}
            </h1>
          </div>
          <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 border-t border-[#27272a] pt-6 font-mono text-[10px] uppercase tracking-widest text-[#52525b]">
            <span>Initialising Three.js WebGL Buffers...</span>
            <span>Allocations Secure [12/25]</span>
          </div>
        </div>
      )}

      {/* FIXED SYSTEM LAYOUT HUD FRAME */}
      <div className="fixed inset-6 pointer-events-none z-40 border border-[#27272a]/40" />
      <nav className="fixed top-10 left-12 right-12 flex justify-between items-center z-40 font-mono text-[9px] uppercase tracking-[0.3em] bg-[#08080a]/40 backdrop-blur-md px-4 py-3 border border-[#27272a]/20 rounded">
        <span className="text-white font-bold">
          Atelier Couture // Core v12
        </span>
        <div className="hidden md:flex space-x-8 text-[#a1a1aa]">
          <span>[ System: Stable ]</span>
          <span>[ Engine: WebGL_Mesh ]</span>
        </div>
      </nav>

      {/* 3D INTERACTIVE PARTICLE CANVAS RECEPTACLE */}
      <canvas
        ref={webglCanvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-0"
      />

      {/* 2. ADVANCED INTERACTIVE 3D PARALLAX HERO STAGE */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden z-10 border-b border-[#27272a]/30">
        <div className="text-center px-6 max-w-5xl space-y-8">
          <div className="inline-flex items-center gap-2 border border-white/20 bg-white/5 text-[#d4d4d8] px-4 py-1.5 rounded-full text-[10px] uppercase tracking-[0.3em] font-mono backdrop-blur-sm">
            <Activity className="w-3 h-3 text-white animate-pulse" /> 3D
            Computational Wireframe Array Active
          </div>

          <h1 className="text-5xl md:text-[9.5rem] font-serif font-light tracking-tighter leading-[0.8] uppercase text-white">
            Kinetic <br />
            <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-white via-[#a1a1aa] to-transparent">
              Silhouettes
            </span>
          </h1>

          <p className="text-xs font-mono max-w-sm mx-auto text-[#71717a] leading-relaxed tracking-wider uppercase">
            Deconstructing spatial garment parameters inside continuous
            real-time Three.js canvas buffer matrices.
          </p>
        </div>
      </section>

      {/* 3. PREMIUM HORIZONTAL PINNED TRACK SHOWCASE */}
      <section
        ref={horizontalSectionRef}
        className="relative h-screen bg-[#0c0c0f] overflow-hidden z-20 border-b border-[#27272a]/30"
      >
        <div
          ref={horizontalTrackRef}
          className="absolute top-0 left-0 h-full flex items-center pl-32 space-x-16 pr-[35vw]"
        >
          <div className="w-[420px] flex-shrink-0 space-y-6">
            <span className="font-mono text-xs text-[#a1a1aa] tracking-widest block uppercase">
              // THE MATRICES
            </span>
            <h3 className="text-4xl md:text-5xl font-serif font-light uppercase text-white tracking-tight leading-none">
              Physical <br /> Releases
            </h3>
            <p className="text-xs text-[#71717a] leading-relaxed font-mono">
              Execute vertical navigation iterations to translate the frame
              array track horizontally. Observe image coordinate velocity
              parameters tracking automatically.
            </p>
          </div>

          {[
            {
              id: "SKU_01",
              name: "Asymmetric Volcanic Matrix Shell",
              label: "Structural Outer",
            },
            {
              id: "SKU_02",
              name: "Kinetic Fluid Drape Trench",
              label: "Parametric Textile",
            },
            {
              id: "SKU_03",
              name: "Isotropic Compressed Base Layer",
              label: "Aerodynamic Core",
            },
            {
              id: "SKU_04",
              name: "Crystalline Polymer Mesh Cloak",
              label: "Refractive Lens Shield",
            },
          ].map((sku, idx) => (
            <div
              key={idx}
              className="w-[380px] h-[60vh] flex-shrink-0 bg-[#08080a] border border-[#27272a] p-8 flex flex-col justify-between group hover:border-white transition-all duration-500"
            >
              <div className="flex justify-between items-center border-b border-[#27272a] pb-4 font-mono text-[10px]">
                <span className="text-white font-bold tracking-wider">
                  {sku.id}
                </span>
                <span className="text-[#a1a1aa] uppercase tracking-widest">
                  {sku.label}
                </span>
              </div>

              {/* Injected Live Image Grid Frame Wrapper with Custom Velocity Skew Targeting class */}
              <div className="skew-target h-52 bg-[#0c0c0f] border border-[#27272a] rounded overflow-hidden relative group-hover:border-[#52525b] transition-colors duration-300">
                <img
                  src="https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQxeGK9BLzthK1uGigOShQilQBXlrdSFz0_AbSENB_Y2snKakMWEle4FXTw-c5Tqs1pesFQpNVhf7o_UZE"
                  alt={sku.name}
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700 ease-out"
                />
                <div className="absolute top-3 left-3 flex items-center gap-1.5 font-mono text-[8px] bg-black/80 px-2 py-0.5 rounded border border-white/10 text-white">
                  <Layers className="w-2.5 h-2.5" /> LIVE_RENDER_NODE
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-lg font-serif text-white uppercase tracking-tight leading-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-[#a1a1aa] transition-all duration-300">
                  {sku.name}
                </h4>
                <div className="flex justify-between items-center font-mono text-[10px] text-[#71717a] border-t border-[#27272a]/50 pt-3">
                  <span>SYSTEM // LOADED</span>
                  <span className="text-white inline-flex items-center gap-1 group-hover:underline cursor-pointer">
                    Brief <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. THREE-TIER PRODUCT INTERACTION WORKBENCH */}
      <section className="relative py-36 max-w-7xl mx-auto px-6 z-30 border-b border-[#27272a]/30">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4 space-y-4 font-mono">
            <span className="text-[10px] text-[#a1a1aa] tracking-widest block uppercase font-bold">
              // HARDWARE TIERS
            </span>
            {[
              {
                title: "Parametric Mesh Access",
                spec: "Digital Allocation",
                icon: Cpu,
              },
              {
                title: "Physical Atelier Prototype",
                spec: "Custom Milled Shell",
                icon: Layers,
              },
            ].map((item, idx) => (
              <div
                key={idx}
                onClick={() => setActiveSku(idx)}
                className={`p-6 border cursor-pointer transition-all duration-300 rounded flex items-center justify-between ${activeSku === idx ? "border-white bg-[#16161a]" : "border-[#27272a] bg-transparent hover:border-[#52525b]"}`}
              >
                <div className="space-y-1">
                  <span className="text-xs font-bold text-white uppercase tracking-wider block">
                    {item.title}
                  </span>
                  <span className="text-[9px] text-[#71717a] uppercase tracking-widest">
                    {item.spec}
                  </span>
                </div>
                <item.icon
                  className={`w-5 h-5 ${activeSku === idx ? "text-white" : "text-[#52525b]"}`}
                />
              </div>
            ))}
          </div>

          <div className="lg:col-span-8 h-[50vh] bg-[#0c0c0f] border border-[#27272a] rounded p-6 flex flex-col justify-between overflow-hidden relative group">
            <div className="flex justify-between font-mono text-[9px] text-[#71717a]">
              <span>[ STRUCTURAL_MESH_TELEMETRY_DATABOARD ]</span>
              <span>INDEX // CHANNELS_STABLE</span>
            </div>

            {/* Exploded Wireframe Transform Node */}
            <div className="relative w-full h-40 flex items-center justify-center pointer-events-none">
              <div
                className="w-32 h-44 border border-dashed rounded transition-all duration-700 ease-out flex items-center justify-center shadow-[0_30px_60px_rgba(0,0,0,0.8)]"
                style={{
                  transform: `rotateX(${activeSku * 45}deg) rotateY(${activeSku * 90}deg) scale(${activeSku === 0 ? 1 : 1.15})`,
                  borderColor: activeSku === 0 ? "#71717a" : "#ffffff",
                }}
              >
                <span className="font-mono text-[8px] text-[#52525b] uppercase tracking-widest">
                  [ COMPUTE_NODE_0{activeSku + 1} ]
                </span>
              </div>
            </div>

            <div className="font-mono text-[9px] text-[#71717a] flex justify-between items-center border-t border-[#27272a] pt-4">
              <span>WORKBENCH_STREAM: ACTIVE</span>
              <span className="text-white uppercase tracking-widest">
                Active_Spec // Matrix_0{activeSku + 1}
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
