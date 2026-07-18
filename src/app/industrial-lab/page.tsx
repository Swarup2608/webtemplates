"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDownLeft,
  Terminal,
  ShieldAlert,
  Zap,
  Layers,
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function IndustrialLabWebGL() {
  const containerRef = useRef<HTMLDivElement>(null);
  const webglCanvasRef = useRef<HTMLCanvasElement>(null);
  const horizontalTrackRef = useRef<HTMLDivElement>(null);
  const horizontalSectionRef = useRef<HTMLDivElement>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [activeWorkspace, setActiveWorkspace] = useState(0);
  const [telemetryVec, setTelemetryVec] = useState({
    friction: 0.12,
    velocity: 0.0,
  });

  // 1. Dynamic Matrix Shutter Preloader Logic
  useEffect(() => {
    const timer = setInterval(() => {
      setLoadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);

          const tl = gsap.timeline({
            onComplete: () => setIsLoading(false),
          });

          tl.to(".shutter-counter", {
            opacity: 0,
            y: -50,
            duration: 0.5,
            ease: "power2.in",
          })
            .to(".shutter-panel-left", {
              xPercent: -100,
              duration: 1.2,
              ease: "power4.inOut",
            })
            .to(
              ".shutter-panel-right",
              { xPercent: 100, duration: 1.2, ease: "power4.inOut" },
              "-=1.2",
            );

          return 100;
        }
        return prev + 5;
      });
    }, 25);

    return () => clearInterval(timer);
  }, []);

  // 2. High-Performance Three.js Custom Shader Canvas Matrix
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
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Construct 3D Engineering Mesh Vector Points
    const geometry = new THREE.BufferGeometry();
    const count = 2000;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 15;
      positions[i + 1] = (Math.random() - 0.5) * 15;
      positions[i + 2] = (Math.random() - 0.5) * 10;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      size: 0.035,
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.25,
      blending: THREE.AdditiveBlending,
    });

    const meshCloud = new THREE.Points(geometry, material);
    scene.add(meshCloud);

    let mouseX = 0,
      mouseY = 0;
    let targetX = 0,
      targetY = 0;

    const handlePointerTrack = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 4;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 4;
    };
    window.addEventListener("mousemove", handlePointerTrack);

    let animId: number;
    const clock = new THREE.Clock();

    const renderTick = () => {
      const elapsed = clock.getElapsedTime();

      // Compute computational lattice wave distortion math variables
      const positionsArray = geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < count * 3; i += 3) {
        positionsArray[i + 1] += Math.sin(elapsed + positionsArray[i]) * 0.002;
      }
      geometry.attributes.position.needsUpdate = true;

      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      meshCloud.rotation.y = elapsed * 0.03 + targetX * 0.2;
      meshCloud.rotation.x = elapsed * 0.01 + targetY * 0.2;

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
      window.removeEventListener("mousemove", handlePointerTrack);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, [isLoading]);

  // 3. GSAP Kinetic Dual-Axis Track Setup
  useEffect(() => {
    if (isLoading) return;

    const track = horizontalTrackRef.current;
    const section = horizontalSectionRef.current;

    if (track && section) {
      const totalScroll = track.scrollWidth - window.innerWidth;

      gsap.to(track, {
        x: -totalScroll,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${totalScroll}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const vel = Math.abs(self.getVelocity() / 150);
            setTelemetryVec((prev) => ({
              ...prev,
              velocity: parseFloat(vel.toFixed(2)),
            }));

            // Apply fluid momentum skew transformations to targeted video panels
            gsap.to(".matrix-skew-panel", {
              skewY: self.getVelocity() / 400,
              ease: "power3.out",
              overwrite: "auto",
              duration: 0.2,
            });
          },
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [isLoading]);

  return (
    <main
      ref={containerRef}
      className="relative bg-[#050506] text-[#c9d1d9] overflow-x-hidden font-mono antialiased selection:bg-[#00e5ff] selection:text-black"
    >
      {/* 1. LIQUID MATRIX SHUTTER PRELOADER */}
      {isLoading && (
        <div className="fixed inset-0 z-[999] flex overflow-hidden pointer-events-none">
          <div className="shutter-panel-left w-1/2 h-full bg-[#0a0a0c] border-r border-[#00e5ff]/20 flex flex-col justify-between p-8 md:p-12 pointer-events-auto">
            <div className="text-[10px] tracking-widest text-[#00e5ff]">
              // PROTOCOL_INIT
            </div>
            <div className="text-white font-sans font-light text-5xl md:text-8xl shutter-counter">
              {loadProgress}%
            </div>
            <div className="text-[9px] text-[#586069]">
              [ CORE // CACHE_ALLOC_STABLE ]
            </div>
          </div>
          <div className="shutter-panel-right w-1/2 h-full bg-[#0a0a0c] border-l border-[#00e5ff]/20 flex flex-col justify-end p-8 md:p-12 pointer-events-auto items-end">
            <div className="text-[9px] text-[#586069] tracking-widest uppercase">
              System Node // v13.04
            </div>
          </div>
        </div>
      )}

      {/* RIGID TELEMETRY BOUNDARY LINE FRAME */}
      <div className="fixed inset-6 border border-[#21262d]/40 pointer-events-none z-40" />

      <nav className="fixed top-10 left-12 right-12 z-40 flex justify-between items-center bg-[#050506]/80 backdrop-blur-md px-6 py-3 border border-[#21262d]/50 rounded-sm text-[10px] tracking-widest">
        <span className="text-white font-bold flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5 text-[#00e5ff]" /> LAB_CORE //
          TELEMETRY_MATRIX
        </span>
        <div className="hidden md:flex space-x-8 text-[#8b949e]">
          <span>STATUS: OPERATIONAL</span>
          <span className="text-[#00e5ff] animate-pulse">
            // WEBGL_GRID: LIVE
          </span>
        </div>
      </nav>

      {/* THREE.JS DYNAMIC VECTOR CANVAS PLACEMENT */}
      <canvas
        ref={webglCanvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-70"
      />

      {/* 2. ADVANCED INTERACTIVE 3D PARALLAX HERO STAGE */}
      <section className="relative h-screen w-full flex items-center px-8 md:px-20 z-10 border-b border-[#21262d]/40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full max-w-7xl mx-auto items-center">
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex items-center gap-2 border border-[#00e5ff]/30 bg-[#00e5ff]/5 text-[#00e5ff] px-3 py-1 rounded text-[9px] uppercase tracking-widest">
              <Zap className="w-3 h-3 text-[#00e5ff] animate-pulse" />{" "}
              Parametric Simulation Pipeline Active
            </div>
            <h1 className="text-5xl md:text-[8rem] font-sans font-black tracking-tighter leading-[0.85] uppercase text-white">
              Autonomous <br />
              <span className="text-transparent bg-clip-text bg-clip-text bg-gradient-to-r from-[#00e5ff] via-[#c9d1d9] to-transparent">
                Topology
              </span>
            </h1>
          </div>
          <div className="lg:col-span-4 border-l border-[#21262d] pl-6 py-4 space-y-4">
            <p className="text-[11px] text-[#8b949e] leading-relaxed tracking-wide">
              Deconstructing hardware kinematics into modular software control
              tracks. Computing high-performance rigid boundary transformations
              in real-time.
            </p>
            <div className="text-[10px] text-[#586069] font-mono">
              // COORD_LATTICE: 45.90.11
            </div>
          </div>
        </div>
      </section>

      {/* 3. PREMIUM HORIZONTAL SPLIT GALLERY SHOWCASE */}
      <section
        ref={horizontalSectionRef}
        className="relative h-screen bg-[#09090b] overflow-hidden z-20 border-b border-[#21262d]/40"
      >
        <div
          ref={horizontalTrackRef}
          className="absolute top-0 left-0 h-full flex items-center pl-32 space-x-16 pr-[35vw]"
        >
          <div className="w-[400px] flex-shrink-0 space-y-4">
            <span className="text-[10px] text-[#00e5ff] tracking-widest block uppercase font-bold">
              // SYSTEMS_ROW
            </span>
            <h3 className="text-3xl md:text-4xl font-sans font-light uppercase text-white tracking-tight leading-none">
              Robotic <br /> Deployments
            </h3>
            <p className="text-[11px] text-[#8b949e] leading-relaxed">
              Execute horizontal viewport layout translations. Dynamic telemetry
              tracking monitors pipeline velocity metrics automatically.
            </p>
          </div>

          {[
            {
              id: "SYS_01",
              name: "Kinetic Arm Manipulator",
              label: "Multi-Axis Actuator",
            },
            {
              id: "SYS_02",
              name: "Autonomous Rover Base",
              label: "Tectonic Wheel Deck",
            },
            {
              id: "SYS_03",
              name: "Bipedal Balance Core",
              label: "Inertial Gyro Matrix",
            },
          ].map((sys, idx) => (
            <div
              key={idx}
              className="w-[400px] h-[55vh] flex-shrink-0 bg-[#050506] border border-[#21262d] p-6 flex flex-col justify-between group hover:border-[#00e5ff] transition-colors duration-500"
            >
              <div className="flex justify-between items-center border-b border-[#21262d] pb-3 text-[10px]">
                <span className="text-white font-bold">{sys.id}</span>
                <span className="text-[#8b949e] uppercase tracking-wider">
                  {sys.label}
                </span>
              </div>

              {/* Injected Live Architectural Mesh Image Frame with Custom Skew Targeting */}
              <div className="matrix-skew-panel h-48 bg-[#09090b] border border-[#21262d] rounded overflow-hidden relative">
                <img
                  src="https://muffinman.io/blog/neon-generative-art-piece-made-using-2d-vector-field/example.png"
                  alt={sys.name}
                  className="w-full h-full object-cover opacity-40 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700 ease-out filter saturate-50 hue-rotate-[90deg]"
                />
                <div className="absolute top-3 left-3 flex items-center gap-1.5 text-[8px] bg-black/80 px-2 py-0.5 rounded border border-[#21262d] text-[#00e5ff]">
                  <Layers className="w-2.5 h-2.5" /> TELEMETRY_NODE
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-lg font-sans font-bold text-white uppercase tracking-tight group-hover:text-[#00e5ff] transition-colors">
                  {sys.name}
                </h4>
                <div className="flex justify-between items-center text-[10px] text-[#8b949e] border-t border-[#21262d]/60 pt-3">
                  <span>SYSTEM // ONLINE</span>
                  <span className="text-white inline-flex items-center gap-1 cursor-pointer hover:underline">
                    Logs <ArrowDownLeft className="w-3 h-3 rotate-180" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. THREE-TIER PRODUCT INTERACTION WORKBENCH */}
      <section className="relative py-36 max-w-7xl mx-auto px-6 z-30">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4 space-y-4">
            <span className="text-[10px] text-[#8b949e] tracking-widest block uppercase font-bold">
              // CALIBRATION CONTROLS
            </span>
            {[
              {
                title: "Lattice Field Simulation",
                spec: "Compute Buffer Allocation",
                icon: Zap,
              },
              {
                title: "Hardware Chassis Integration",
                spec: "Monolithic Fabrication Spec",
                icon: ShieldAlert,
              },
            ].map((item, idx) => (
              <div
                key={idx}
                onClick={() => setActiveWorkspace(idx)}
                className={`p-6 border cursor-pointer transition-all duration-300 rounded-sm flex items-center justify-between ${activeWorkspace === idx ? "border-[#00e5ff] bg-[#0c131a]" : "border-[#21262d] bg-transparent hover:border-[#30363d]"}`}
              >
                <div className="space-y-1">
                  <span className="text-xs font-bold text-white uppercase tracking-wider block">
                    {item.title}
                  </span>
                  <span className="text-[9px] text-[#8b949e] uppercase tracking-widest">
                    {item.spec}
                  </span>
                </div>
                <item.icon
                  className={`w-5 h-5 ${activeWorkspace === idx ? "text-[#00e5ff]" : "text-[#30363d]"}`}
                />
              </div>
            ))}
          </div>

          <div className="lg:col-span-8 h-[48vh] bg-[#09090b] border border-[#21262d] rounded-sm p-6 flex flex-col justify-between overflow-hidden relative">
            <div className="flex justify-between text-[9px] text-[#8b949e]">
              <span>[ SIMULATION_WORKBENCH_STREAM ]</span>
              <span>SCROLL_VELOCITY // {telemetryVec.velocity} M/S</span>
            </div>

            {/* Dynamic Morphing Visual Base Core Mesh */}
            <div className="relative w-full h-36 flex items-center justify-center pointer-events-none">
              <div
                className="w-36 h-36 border border-dashed rounded-sm transition-all duration-700 ease-out flex items-center justify-center"
                style={{
                  transform: `rotateX(${activeWorkspace * 45}deg) rotateY(${activeWorkspace * 90}deg) scale(${activeWorkspace === 0 ? 1 : 1.15})`,
                  borderColor: activeWorkspace === 0 ? "#8b949e" : "#00e5ff",
                  boxShadow:
                    activeWorkspace === 1
                      ? "0 0 40px rgba(0,229,255,0.1)"
                      : "none",
                }}
              >
                <span className="text-[8px] text-[#30363d] uppercase tracking-widest">
                  [ LAYER_0{activeWorkspace + 1} ]
                </span>
              </div>
            </div>

            <div className="text-[9px] text-[#8b949e] flex justify-between items-center border-t border-[#21262d] pt-4">
              <span>WORKBENCH_LIVE_CORRIDOR</span>
              <span className="text-white uppercase tracking-widest">
                Active_Node // Matrix_0{activeWorkspace + 1}
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
