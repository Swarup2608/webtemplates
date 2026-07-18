"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Compass, Anchor, Layers, ArrowUpRight, Globe } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function PrivateReserveWebGL() {
  const containerRef = useRef<HTMLDivElement>(null);
  const webglCanvasRef = useRef<HTMLCanvasElement>(null);
  const horizontalTrackRef = useRef<HTMLDivElement>(null);
  const horizontalSectionRef = useRef<HTMLDivElement>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [activeParcel, setActiveParcel] = useState(0);
  const [terrainStats, setTerrainStats] = useState({
    elevation: 120,
    latency: 0.0,
  });

  // 1. Chamber Velocity Clip Preloader
  useEffect(() => {
    const timer = setInterval(() => {
      setLoadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          const tl = gsap.timeline({ onComplete: () => setIsLoading(false) });
          tl.to(".preloader-brand", {
            opacity: 0,
            y: -30,
            duration: 0.5,
            ease: "power2.in",
          })
            .to(".preloader-curtain-top", {
              yPercent: -100,
              duration: 1.2,
              ease: "power4.inOut",
            })
            .to(
              ".preloader-curtain-bottom",
              { yPercent: 100, duration: 1.2, ease: "power4.inOut" },
              "-=1.2",
            );
          return 100;
        }
        return prev + 5;
      });
    }, 20);
    return () => clearInterval(timer);
  }, []);

  // 2. High-Performance Three.js Terrain Wireframe Matrix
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
    camera.position.set(0, 3, 7);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Construct 3D Island Contour Geometry Grid Map
    const geometry = new THREE.PlaneGeometry(10, 10, 32, 32);
    geometry.rotateX(-Math.PI / 2);

    const positionAttribute = geometry.attributes.position;
    const count = positionAttribute.count;

    for (let i = 0; i < count; i++) {
      const x = positionAttribute.getX(i);
      const z = positionAttribute.getZ(i);
      // Generate parametric mathematical island topology waves
      const y =
        Math.sin(x * 0.5) * Math.cos(z * 0.5) * 0.6 + Math.sin(x * 1.5) * 0.2;
      positionAttribute.setY(i, y);
    }
    geometry.computeVertexNormals();

    const material = new THREE.MeshBasicMaterial({
      color: 0x111112,
      wireframe: true,
      transparent: true,
      opacity: 0.04,
    });

    const terrainMesh = new THREE.Mesh(geometry, material);
    scene.add(terrainMesh);

    let targetX = 0,
      targetY = 0;
    const handlePointerUpdate = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handlePointerUpdate);

    let animId: number;
    const clock = new THREE.Clock();

    const renderTick = () => {
      const elapsed = clock.getElapsedTime();

      terrainMesh.rotation.y = elapsed * 0.02;

      // Interpolate camera viewport mechanics matching client cursor fields
      camera.position.x += (targetX * 2 - camera.position.x) * 0.05;
      camera.position.y += (3 + -targetY * 1.5 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      animId = requestAnimationFrame(renderTick);
    };
    renderTick();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handlePointerUpdate);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, [isLoading]);

  // 3. GSAP Kinetic Smooth Pinned Horizontal Row Setup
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
            const vel = Math.abs(self.getVelocity() / 180);
            setTerrainStats({
              elevation: Math.round(120 + Math.abs(self.getVelocity() * 0.05)),
              latency: parseFloat(vel.toFixed(2)),
            });
            // Apply continuous frame translation shifts during active scroll transitions
            gsap.to(".estate-skew-target", {
              skewX: self.getVelocity() / 450,
              ease: "power2.out",
              overwrite: "auto",
              duration: 0.2,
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
      className="relative bg-[#f7f7f5] text-[#111112] overflow-x-hidden font-sans antialiased selection:bg-[#111112] selection:text-white"
    >
      {/* 1. CHAMBER VELOCITY CLIP PRELOADER CORES */}
      {isLoading && (
        <div className="fixed inset-0 z-[999] flex flex-col pointer-events-none">
          <div className="preloader-curtain-top w-full h-1/2 bg-[#111112] border-b border-[#c3b59f]/20 flex flex-col justify-between p-8 md:p-12 pointer-events-auto">
            <div className="font-mono text-[9px] tracking-[0.4em] text-[#c3b59f] uppercase">
              Private Reserve Systems // Init
            </div>
            <div className="text-[#f7f7f5] font-light font-serif text-5xl md:text-8xl preloader-brand">
              {loadProgress}%
            </div>
          </div>
          <div className="preloader-curtain-bottom w-full h-1/2 bg-[#111112] border-t border-[#c3b59f]/20 flex flex-col justify-end p-8 md:p-12 pointer-events-auto items-end">
            <div className="font-mono text-[9px] text-[#c3b59f]/50 uppercase tracking-widest">
              [ COORD_INDEX: SECURE ]
            </div>
          </div>
        </div>
      )}

      {/* FIXED TELEMETRY RULE FRAME OVERLAYS */}
      <div className="fixed inset-6 border border-[#111112]/5 pointer-events-none z-40" />

      <nav className="fixed top-10 left-12 right-12 z-40 flex justify-between items-center bg-[#f7f7f5]/80 backdrop-blur-md px-6 py-3 border border-[#111112]/10 rounded-sm text-[9px] font-mono tracking-[0.25em]">
        <span className="text-[#111112] font-bold flex items-center gap-2">
          <Compass className="w-4 h-4 text-[#c3b59f]" /> RESERVA_ISLE //
          PORTFOLIO_CORE
        </span>
        <div className="hidden md:flex space-x-8 text-[#88888c]">
          <span>INDEX: STABLE</span>
          <span>ELEVATION_MAP: {terrainStats.elevation}M</span>
        </div>
      </nav>

      {/* THREE.JS GEOMETRIC MESH PLACEMENT CONTAINER */}
      <canvas
        ref={webglCanvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-0"
      />

      {/* 2. ASYMMETRIC LANDING HERO STAGE */}
      <section className="relative h-screen w-full flex items-center px-6 md:px-20 z-10 border-b border-[#111112]/5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full max-w-7xl mx-auto items-end">
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex items-center gap-2 border border-[#111112]/10 bg-white/40 px-3 py-1 rounded text-[9px] font-mono uppercase tracking-widest">
              <Globe className="w-3 h-3 text-[#c3b59f]" /> Subterranean Atoll
              Formations Active
            </div>
            <h1 className="text-5xl md:text-[8rem] font-serif font-light tracking-tighter leading-[0.85] uppercase text-[#111112]">
              Territorial <br />
              <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#111112] via-[#88888c] to-transparent">
                Isolation
              </span>
            </h1>
          </div>
          <div className="lg:col-span-4 border-l border-[#111112]/10 pl-6 py-4 space-y-4">
            <p className="text-xs text-[#5c5d60] font-mono leading-relaxed tracking-wider uppercase">
              Curating rare territorial enclaves carved directly into deep
              coastal topography basins. Limited to global allocation retainers.
            </p>
          </div>
        </div>
      </section>

      {/* 3. GSAP INERTIAL horizontal PINNED SHOWCASE TRACK */}
      <section
        ref={horizontalSectionRef}
        className="relative h-screen bg-[#111112] overflow-hidden z-20 border-b border-[#111112]/10"
      >
        <div
          ref={horizontalTrackRef}
          className="absolute top-0 left-0 h-full flex items-center pl-32 space-x-16 pr-[35vw]"
        >
          <div className="w-[380px] flex-shrink-0 space-y-4 text-white">
            <span className="font-mono text-[10px] text-[#c3b59f] tracking-widest block uppercase font-bold">
              // PARCEL_RELEASES
            </span>
            <h3 className="text-3xl md:text-4xl font-serif font-light uppercase text-white tracking-tight leading-none">
              Archipelago <br /> Formations
            </h3>
            <p className="text-[11px] text-[#88888c] leading-relaxed font-mono">
              Execute horizontal viewport transitions. Real-time topology
              tracking script indexes chassis displacement rates fluidly.
            </p>
          </div>

          {[
            {
              id: "LOT_01",
              name: "The Obsidian Atoll Ridge",
              zone: "Nordic Basin",
            },
            {
              id: "LOT_02",
              name: "Subterranean Coral Vault",
              zone: "Pacific Fracture",
            },
            {
              id: "LOT_03",
              name: "Crystalline Basalt Enclave",
              zone: "Aegean Outpost",
            },
          ].map((parcel, idx) => (
            <div
              key={idx}
              className="w-[400px] h-[55vh] flex-shrink-0 bg-[#f7f7f5] border border-[#111112]/10 p-6 flex flex-col justify-between group hover:border-[#c3b59f] transition-all duration-500 rounded-sm"
            >
              <div className="flex justify-between items-center border-b border-[#111112]/10 pb-3 font-mono text-[10px]">
                <span className="text-[#111112] font-bold">{parcel.id}</span>
                <span className="text-[#5c5d60] uppercase tracking-wider">
                  {parcel.zone}
                </span>
              </div>

              {/* Injected Premium Visual Frame with Custom Displacement Skew targeting */}
              <div className="estate-skew-target h-48 bg-[#111112] border border-[#111112]/10 rounded-sm overflow-hidden relative">
                <img
                  src="https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcTq_QtFrxKMhmFgOLUYzhOZmNak_VaGlvvNf_pqeSN759oea9dp29vQ8Iz7h-FWfnPYgOarjZzufnuAWLM"
                  alt={parcel.name}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out filter grayscale mix-blend-screen"
                />
                <div className="absolute top-3 left-3 flex items-center gap-1.5 font-mono text-[8px] bg-black/80 px-2 py-0.5 rounded-sm border border-white/10 text-white">
                  <Anchor className="w-2.5 h-2.5 text-[#c3b59f]" />{" "}
                  PARCEL_CORRIDOR_LIVE
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-lg font-serif text-[#111112] uppercase tracking-tight leading-tight group-hover:text-[#c3b59f] transition-colors">
                  {parcel.name}
                </h4>
                <div className="flex justify-between items-center font-mono text-[10px] text-[#5c5d60] border-t border-[#111112]/10 pt-3">
                  <span>TELEMETRY // SIGNED</span>
                  <span className="text-[#111112] inline-flex items-center gap-1 cursor-pointer hover:underline">
                    Inquire <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. DYNAMIC INTERACTIVE STRATEGY DECK */}
      <section className="relative py-36 max-w-7xl mx-auto px-6 z-30">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4 space-y-4 font-mono">
            <span className="text-[10px] text-[#5c5d60] tracking-widest block uppercase font-bold">
              // COMMISSION METRICS
            </span>
            {[
              {
                title: "Topographical Analysis Core",
                spec: "Mesh Array Computation",
                icon: Globe,
              },
              {
                title: "Subterranean Concrete Spec",
                spec: "Structural Vault Blueprint",
                icon: Layers,
              },
            ].map((item, idx) => (
              <div
                key={idx}
                onClick={() => setActiveParcel(idx)}
                className={`p-6 border cursor-pointer transition-all duration-300 rounded flex items-center justify-between ${activeParcel === idx ? "border-[#111112] bg-white shadow-md" : "border-[#111112]/10 bg-transparent hover:border-[#111112]/30"}`}
              >
                <div className="space-y-1">
                  <span className="text-xs font-bold text-[#111112] uppercase tracking-wider block">
                    {item.title}
                  </span>
                  <span className="text-[9px] text-[#88888c] uppercase tracking-widest">
                    {item.spec}
                  </span>
                </div>
                <item.icon
                  className={`w-5 h-5 ${activeParcel === idx ? "text-[#c3b59f]" : "text-[#88888c]"}`}
                />
              </div>
            ))}
          </div>

          <div className="lg:col-span-8 h-[45vh] bg-[#111112] border border-[#111112]/10 rounded p-6 flex flex-col justify-between overflow-hidden relative">
            <div className="flex justify-between font-mono text-[9px] text-[#c3b59f]">
              <span>[ REGIONAL_TOPOLOGY_CALIBRATION_STAGE ]</span>
              <span>SCROLL_LATENCY // {terrainStats.latency} RAD/S</span>
            </div>

            {/* Dynamic Wireframe Deconstruction Framework Representation */}
            <div className="relative w-full h-32 flex items-center justify-center pointer-events-none">
              <div
                className="w-36 h-36 border border-dashed rounded-full transition-all duration-700 ease-out flex items-center justify-center"
                style={{
                  transform: `rotateX(${activeParcel * 90}deg) scale(${activeParcel === 0 ? 1 : 1.25})`,
                  borderColor: activeParcel === 0 ? "#88888c" : "#c3b59f",
                }}
              >
                <span className="font-mono text-[8px] text-[#5c5d60] uppercase tracking-widest">
                  [ DEPLOY_NODE_0{activeParcel + 1} ]
                </span>
              </div>
            </div>

            <div className="font-mono text-[9px] text-[#88888c] flex justify-between items-center border-t border-[#c3b59f]/20 pt-4">
              <span>TOPOLOGY_CHANNEL: OPERATIONAL</span>
              <span className="text-white uppercase tracking-widest">
                Active_Spec // Parcel_0{activeParcel + 1}
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
