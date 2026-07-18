"use client";

import { useEffect, useRef, useState } from "react";

export default function CyberThreatProtocol() {
  const containerRef = useRef<HTMLDivElement>(null);
  const dataStreamRef = useRef<HTMLCanvasElement>(null);
  const [encryptionLevel, setEncryptionLevel] = useState(88);
  const [activeNode, setActiveNode] = useState(0);
  const [systemLog, setSystemLog] = useState<string[]>([
    "[INIT]: Core network bounds verified.",
  ]);

  // Live Canvas Hexadecimal Stream Animation
  useEffect(() => {
    const canvas = dataStreamRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let w = (canvas.width = canvas.offsetWidth);
    let h = (canvas.height = canvas.offsetHeight);

    const hexChars = "0123456789ABCDEFØX§#@";
    const fontSize = 10;
    const columns = Math.floor(w / fontSize);
    const drops: number[] = Array(columns).fill(0);

    const render = () => {
      ctx.fillStyle = "rgba(2, 2, 3, 0.08)";
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = "rgba(255, 0, 85, 0.35)";
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = hexChars[Math.floor(Math.random() * hexChars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        ctx.fillText(char, x, y);

        if (y > h && Math.random() > 0.98) {
          drops[i] = 0;
        }
        drops[i]++;
      }

      animId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const triggerNodeBreach = (idx: number) => {
    setActiveNode(idx);
    const logs = [
      `[OVERRIDE]: Requesting access tunnel node 0${idx + 1}...`,
      `[SECURITY]: Cryptographic payload deployed.`,
      `[STATUS]: Node connection status: OPERATIONAL.`,
    ];
    setSystemLog((prev) => [...prev, ...logs].slice(-5));
    setEncryptionLevel(Math.floor(Math.random() * 40) + 60);
  };

  return (
    <main
      ref={containerRef}
      className="relative bg-[#020203] text-[#ff0055] font-mono select-none overflow-x-hidden min-h-screen p-6"
    >
      {/* HUD Telemetry Frame Borders */}
      <div className="fixed inset-4 border border-[#ff0055]/20 pointer-events-none z-40" />
      <div className="fixed top-8 left-8 right-8 flex justify-between text-[9px] tracking-widest text-[#ff0055]/60 z-30">
        <div>PROTOCOL // OVERRIDE_ALPHA_NODE</div>
        <div>SYS_STATUS: SECURE // ENC_RATE: {encryptionLevel}%</div>
      </div>

      <div className="max-w-7xl mx-auto pt-16 grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        {/* HERO TITLE HUD COMPONENT */}
        <section className="lg:col-span-12 border border-[#ff0055]/30 bg-[#07070a]/90 backdrop-blur-md p-8 flex flex-col justify-between relative overflow-hidden h-[45vh]">
          {/* Background Matrix Fall integration overlay */}
          <canvas
            ref={dataStreamRef}
            className="absolute inset-0 w-full h-full pointer-events-none opacity-40 z-0"
          />

          <div className="z-10 flex justify-between items-start">
            <span className="text-[10px] uppercase border border-[#ff0055]/40 px-2 py-0.5 bg-[#ff0055]/5 animate-pulse">
              // Threat Matrix Engine Activated
            </span>
            <span className="text-[9px] text-[#ff0055]/60">
              // TERM_ID: 889-X
            </span>
          </div>

          <div className="z-10 max-w-2xl my-4">
            <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-4 text-white">
              Decentralized <br />
              <span className="text-[#ff0055] glitch-text">Intelligence</span>
            </h1>
            <p className="text-[11px] text-[#ff0055]/70 leading-relaxed tracking-wider max-w-md">
              Isolating complex zero-day vectors inside decoupled container
              environments. Continuous autonomous threat hunting operational
              across global pipelines.
            </p>
          </div>

          <div className="z-10 border-t border-[#ff0055]/20 pt-4 flex justify-between text-[9px] text-[#ff0055]/50">
            <span>CORE_VER: 4.89.0</span>
            <span>SECURE_CORRIDOR_VERIFIED</span>
          </div>
        </section>

        {/* INTERACTIVE THREAT BENCH MATRIX */}
        <section className="lg:col-span-4 border border-[#ff0055]/20 bg-[#07070a]/80 backdrop-blur-md p-6 space-y-3">
          <span className="text-[10px] text-[#ff0055]/60 tracking-widest block font-bold">
            // ROUTING_CHANNELS
          </span>

          {[
            { label: "Firewall Gateway Isolation", status: "ONLINE" },
            { label: "Quantum Handshake Cipher", status: "ENCRYPTED" },
            { label: "Bespoke Telemetry Sandbox", status: "ACTIVE" },
          ].map((node, idx) => (
            <div
              key={idx}
              onClick={() => triggerNodeBreach(idx)}
              className={`p-4 border cursor-pointer transition-all duration-300 ${activeNode === idx ? "border-[#ff0055] bg-[#ff0055]/10" : "border-[#ff0055]/10 hover:border-[#ff0055]/40"}`}
            >
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold uppercase text-white tracking-tight">
                  {node.label}
                </span>
                <span className="text-[9px] text-[#ff0055] bg-[#020203] px-2 py-0.5 border border-[#ff0055]/30">
                  {node.status}
                </span>
              </div>
            </div>
          ))}
        </section>

        {/* REALTIME SYSTEM TELEMETRY LOGGER PANEL */}
        <section className="lg:col-span-8 border border-[#ff0055]/20 bg-[#07070a]/80 backdrop-blur-md p-6 flex flex-col justify-between h-[35vh]">
          <div className="flex justify-between text-[9px] text-[#ff0055]/60 border-b border-[#ff0055]/10 pb-2">
            <span>[ SYSTEM_CONSOLE_STREAM ]</span>
            <span className="animate-pulse">// MONITOR_LIVE</span>
          </div>

          <div className="h-32 overflow-y-auto space-y-2 py-3 text-[11px] text-[#ff0055]/80 font-mono">
            {systemLog.map((log, i) => (
              <div key={i} className="tracking-wide">
                {log}
              </div>
            ))}
          </div>

          <div className="border-t border-[#ff0055]/10 pt-3 flex justify-between items-center text-[10px]">
            <span>NODE_SELECTION: NODE_0{activeNode + 1}</span>
            <span className="text-white">SYS_LOCK: SECURE</span>
          </div>
        </section>
      </div>

      {/* Presentation asset reference context layout mapping */}
      <div className="max-w-7xl mx-auto mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        <div className="lg:col-span-12 border border-[#ff0055]/20 p-4 bg-[#07070a]/50 flex flex-col items-center">
          <span className="text-[9px] text-[#ff0055]/50 uppercase tracking-widest mb-4">
            // REFERENCE TELEMETRY MATRIX VISUALIZATION
          </span>
          <img
            src="https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQ8S77zZRJCgj7GplYQnS_qzg9Lk9VyDuA-C5lbZiAC-9MzTytfYprgJbgHjliH54u_dIWdfGzKbGLUxj0"
            alt="Cyber HUD Data Matrix Stream"
            className="w-full max-h-48 object-cover rounded border border-[#ff0055]/30 filter hue-rotate-[280deg]"
          />
        </div>
      </div>
    </main>
  );
}
