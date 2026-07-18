"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Wind, Gauge, Compass, ArrowUpRight, ShieldAlert } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AerodynamicsLabWebGL() {
  const containerRef = useRef<HTMLDivElement>(null);
  const webglCanvasRef = useRef<HTMLCanvasElement>(null);
  const horizontalTrackRef = useRef<HTMLDivElement>(null);
  const horizontalSectionRef = useRef<HTMLDivElement>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [activeMatrix, setActiveMatrix] = useState(0);
  const [machStats, setMachStats] = useState({
    airflowVelocity: 0.0,
    dragCoef: 0.12,
  });

  // 1. Pneumatic Pressure Shutter Preloader Logic
  useEffect(() => {
    const timer = setInterval(() => {
      setLoadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          const tl = gsap.timeline({ onComplete: () => setIsLoading(false) });
          tl.to(".preloader-velocity", {
            opacity: 0,
            y: -40,
            duration: 0.4,
            ease: "power2.in",
          }).to(".preloader-mask", {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
            duration: 1.3,
            ease: "power4.inOut",
          });
          return 100;
        }
        return prev + 5;
      });
    }, 20);
    return () => clearInterval(timer);
  }, []);

  // 2. High-Performance Three.js Supersonic Airflow Vector Field Matrix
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
    camera.position.z = 7;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Construct 3D Streamline Vector Array Maps
    const geometry = new THREE.BufferGeometry();
    const count = 2000;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 14;
      positions[i + 1] = (Math.random() - 0.5) * 8;
      positions[i + 2] = (Math.random() - 0.5) * 6;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      size: 0.03,
      color: 0x00ffcc,
      transparent: true,
      opacity: 0.25,
      blending: THREE.AdditiveBlending,
    });

    const flowPointCloud = new THREE.Points(geometry, material);
    scene.add(flowPointCloud);

    let mouseX = 0,
      mouseY = 0;
    let targetX = 0,
      targetY = 0;

    const handlePointerTrack = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 3;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 3;
    };
    window.addEventListener("mousemove", handlePointerTrack);

    let animId: number;
    const clock = new THREE.Clock();

    const tick = () => {
      const elapsed = clock.getElapsedTime();
      const posArr = geometry.attributes.position.array as Float32Array;

      // Compute vector field calculation mapping updates
      for (let i = 0; i < count * 3; i += 3) {
        posArr[i] += 0.05; // Continuous forward linear layout drift vector
        if (posArr[i] > 7) posArr[i] = -7;

        // Apply complex mathematical wave offsets matching boundary patterns
        posArr[i + 1] += Math.sin(elapsed + posArr[i] * 0.5) * 0.005 * targetY;
      }
      geometry.attributes.position.needsUpdate = true;

      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      flowPointCloud.rotation.z = elapsed * 0.02 + targetX * 0.1;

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

  // 3. GSAP Kinetic Pinned horizontal track Setup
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
            setMachStats({
              airflowVelocity: parseFloat((vel * 0.4).toFixed(2)),
              dragCoef: parseFloat((0.12 + vel * 0.01).toFixed(3)),
            });
            // Apply fluid momentum skew transformations to targeted vector panels
            gsap.to(".flow-skew-panel", {
              skewY: self.getVelocity() / 420,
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
      className="relative bg-[#050606] text-[#cbd5e1] overflow-x-hidden font-mono antialiased selection:bg-[#00ffcc] selection:text-black"
    >
      {/* 1. PNEUMATIC PRESSURE LOADER LOADER STAGE */}
      {isLoading && (
        <div className="preloader-mask fixed inset-0 z-[999] bg-[#0b0c0c] flex flex-col justify-between p-8 md:p-16">
          <div className="flex justify-between items-center text-[10px] tracking-[0.4em] text-[#475569] uppercase">
            <span>Tunnel Node // Supersonic Init</span>
            <span>Est. 2026</span>
          </div>
          <div className="overflow-hidden h-24 md:h-40 flex items-center">
            <h1 className="preloader-velocity text-6xl md:text-[10rem] font-sans font-black text-white leading-none">
              MACH {(loadProgress * 0.034).toFixed(2)}
            </h1>
          </div>
          <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 border-t border-[#1e293b] pt-6 text-[9px] uppercase tracking-widest text-[#475569]">
            <span>Compiling Three.js Vector Flow Buffers...</span>
            <span>Site 17 / 25 Secure</span>
          </div>
        </div>
      )}

      {/* RIGID BOUNDARY HUD OVERLAY LINES */}
      <div className="fixed inset-6 border border-[#1e293b]/50 pointer-events-none z-40" />

      <nav className="fixed top-10 left-12 right-12 z-40 flex justify-between items-center bg-[#050606]/80 backdrop-blur-md px-6 py-3 border border-[#1e293b] rounded-sm text-[9px] tracking-[0.25em]">
        <span className="text-white font-bold flex items-center gap-2">
          <Wind className="w-4 h-4 text-[#00ffcc]" /> VELOCITY_LAB //
          TELEMETRY_MATRIX_17
        </span>
        <div className="hidden md:flex space-x-8 text-[#475569]">
          <span>STATUS: OPERATIONAL</span>
          <span>VELOCITY_STREAM: {machStats.airflowVelocity} MACH</span>
        </div>
      </nav>

      {/* THREE.JS AIRFLOW CANVASES PLACEMENT CONTAINER */}
      <canvas
        ref={webglCanvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-80"
      />

      {/* 2. ADVANCED INTERACTIVE 3D PARALLAX HERO STAGE */}
      <section className="relative h-screen w-full flex items-center px-6 md:px-20 z-10 border-b border-[#1e293b]/40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full max-w-7xl mx-auto items-center">
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex items-center gap-2 border border-[#00ffcc]/30 bg-[#00ffcc]/5 text-[#00ffcc] px-3 py-1 rounded text-[9px] uppercase tracking-widest">
              <Gauge className="w-3.5 h-3.5 text-[#00ffcc] animate-pulse" />{" "}
              Boundary-Layer Flow Active
            </div>
            <h1 className="text-5xl md:text-[8rem] font-sans font-black tracking-tighter leading-[0.85] uppercase text-white">
              Laminar <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ffcc] via-[#cbd5e1] to-transparent">
                Deformation
              </span>
            </h1>
          </div>
          <div className="lg:col-span-4 border-l border-[#1e293b] pl-6 py-2 space-y-4">
            <p className="text-[11px] text-[#64748b] leading-relaxed tracking-wide">
              Deconstructing composite frame profiles inside simulated
              computational wind tunnels. Computing high-velocity boundary
              vectors layout logic dynamically.
            </p>
          </div>
        </div>
      </section>

      {/* 3. PREMIUM HORIZONTAL SPLIT SHOWCASE TRACK */}
      <section
        ref={horizontalSectionRef}
        className="relative h-screen bg-[#090b0b] overflow-hidden z-20 border-b border-[#1e293b]/40"
      >
        <div
          ref={horizontalTrackRef}
          className="absolute top-0 left-0 h-full flex items-center pl-32 space-x-16 pr-[35vw]"
        >
          <div className="w-[380px] flex-shrink-0 space-y-4">
            <span className="text-[10px] text-[#00ffcc] tracking-widest block uppercase font-bold">
              // HARDWARE_TRACKS
            </span>
            <h3 className="text-3xl font-sans font-light uppercase text-white tracking-tight leading-none">
              Experimental <br /> Prototypes
            </h3>
            <p className="text-[11px] text-[#64748b] leading-relaxed">
              Execute vertical layout scrolling inputs to translate the frame
              matrix horizontally. Observe boundary layer flow telemetry metrics
              updating live.
            </p>
          </div>

          {[
            {
              id: "PROT_01",
              name: "Anisotropic Monocoque Chassis",
              type: "Carbon Fiber Frame",
            },
            {
              id: "PROT_02",
              name: "Swept-Wing Sweep Actuator",
              type: "Kinetic Geometry",
            },
            {
              id: "PROT_03",
              name: "Isotropic Hydrofoil Grid",
              type: "Cavitation Core",
            },
          ].map((prot, idx) => (
            <div
              key={idx}
              className="w-[400px] h-[55vh] flex-shrink-0 bg-[#050606] border border-[#1e293b] p-6 flex flex-col justify-between group hover:border-[#00ffcc] transition-colors duration-500"
            >
              <div className="flex justify-between items-center border-b border-[#1e293b] pb-3 text-[10px]">
                <span className="text-white font-bold">{prot.id}</span>
                <span className="text-[#64748b] uppercase tracking-wider">
                  {prot.type}
                </span>
              </div>

              {/* Injected Conceptual Airflow Grid Image Frame with Skew Targeting */}
              <div className="flow-skew-panel h-48 bg-[#090b0b] border border-[#1e293b] rounded overflow-hidden relative">
                <img
                  src="https://muffinman.io/blog/neon-generative-art-piece-made-using-2d-vector-field/example.png"
                  alt={prot.name}
                  className="w-full h-full object-cover opacity-20 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700 ease-out filter hue-rotate-[60deg]"
                />
                <div className="absolute top-3 left-3 flex items-center gap-1.5 text-[8px] bg-black/80 px-2 py-0.5 rounded border border-[#1e293b] text-[#00ffcc]">
                  <Compass className="w-2.5 h-2.5 text-[#00ffcc] animate-spin" />{" "}
                  VECT_FIELD_LIVE
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-lg font-sans font-bold text-white uppercase tracking-tight group-hover:text-[#00ffcc] transition-colors">
                  {prot.name}
                </h4>
                <div className="flex justify-between items-center text-[10px] text-[#64748b] border-t border-[#1e293b]/60 pt-3">
                  <span>EMISSION // STABLE</span>
                  <span className="text-white inline-flex items-center gap-1 cursor-pointer hover:underline">
                    Specs <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. DYNAMIC SYSTEM CHANNEL CONTROLS WORKBENCH */}
      <section className="relative py-36 max-w-7xl mx-auto px-6 z-30">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4 space-y-4">
            <span className="text-[10px] text-[#64748b] tracking-widest block uppercase font-bold">
              // TUNNEL MATRIX CONTROLS
            </span>
            {[
              {
                title: "Supersonic Boundary Matrix",
                spec: "Ray Field Deconstruction Buffer",
                icon: Gauge,
              },
              {
                title: "Monocoque Core Shell Spec",
                spec: "Monolithic Fabrication Grid Core",
                icon: ShieldAlert,
              },
            ].map((item, idx) => (
              <div
                key={idx}
                onClick={() => setActiveMatrix(idx)}
                className={`p-6 border cursor-pointer transition-all duration-300 rounded flex items-center justify-between ${activeMatrix === idx ? "border-[#00ffcc] bg-[#0c1212]" : "border-[#1e293b] bg-transparent hover:border-[#334155]"}`}
              >
                <div className="space-y-1">
                  <span className="text-xs font-bold text-white uppercase tracking-wider block">
                    {item.title}
                  </span>
                  <span className="text-[9px] text-[#64748b] uppercase tracking-widest">
                    {item.spec}
                  </span>
                </div>
                <item.icon
                  className={`w-5 h-5 ${activeMatrix === idx ? "text-[#00ffcc]" : "text-[#1e293b]"}`}
                />
              </div>
            ))}
          </div>

          <div className="lg:col-span-8 h-[45vh] bg-[#090b0b] border border-[#1e293b] rounded p-6 flex flex-col justify-between overflow-hidden relative">
            <div className="flex justify-between text-[9px] text-[#64748b]">
              <span>[ REGIONAL_VECTOR_TELEMETRY_DATABOARD ]</span>
              <span>DRAG_COEF // {machStats.dragCoef} CD</span>
            </div>

            {/* Dynamic Geometry Transform Component */}
            <div className="relative w-full h-32 flex items-center justify-center pointer-events-none">
              <div
                className="w-36 h-36 border border-dashed rounded-sm transition-all duration-700 ease-out flex items-center justify-center shadow-[0_0_50px_rgba(0,255,204,0.05)]"
                style={{
                  transform: `rotate(${activeMatrix * 180}deg) scale(${activeMatrix === 0 ? 1 : 1.25})`,
                  borderColor: activeMatrix === 0 ? "#64748b" : "#00ffcc",
                }}
              >
                <span className="font-mono text-[8px] text-[#334155] uppercase tracking-widest">
                  [ COORD_ARRAY_0{activeMatrix + 1} ]
                </span>
              </div>
            </div>

            <div className="text-[9px] text-[#64748b] flex justify-between items-center border-t border-[#1e293b] pt-4">
              <span>STREAM_CHANNEL: ACTIVE</span>
              <span className="text-white uppercase tracking-widest">
                Active_Node // Phase_0{activeMatrix + 1}
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
