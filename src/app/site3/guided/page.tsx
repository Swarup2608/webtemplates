"use client";

export default function HorologyGuided() {
  return (
    <main className="min-h-screen bg-[#050505] text-[#8e8e93] py-20 px-6 md:px-24 max-w-4xl mx-auto font-mono text-xs">
      <div className="border-b border-[#1c1c1e] pb-8 mb-12">
        <span className="text-[10px] uppercase text-[#ff3b30] tracking-widest">
          // ENGINEERING SYSTEMS MANUAL
        </span>
        <h1 className="text-3xl font-sans font-bold text-white mt-2 uppercase tracking-tight">
          Site #3 Horology Interface Systems
        </h1>
      </div>

      <div className="space-y-12 leading-relaxed">
        <section>
          <h3 className="text-sm font-bold uppercase text-white mb-3">
            1. Premium Technical Workflow (Pinterest + Mechanical Prompting)
          </h3>
          <p className="mb-4">
            To curate the high-fidelity horological assets for this interface
            layout, build a moodboard focused on transparent luxury watches,
            structural skeletal schematics, and clean carbon textures. Supply
            these exact instructions to the asset generator:
          </p>
          <div className="border-l-2 border-[#ff3b30] bg-[#0a0a0c] p-4 text-[#ff3b30]/90 font-mono text-[11px]">
            "Prompt for Asset Engine: Isolated studio product macro layout,
            high-end skeleton watch structure, exposed titanium tourbillon gear
            wheels, dark stealth technical engineering background, strict red
            calibration lines, computational aesthetics --ar 1:1"
          </div>
        </section>

        <section>
          <h3 className="text-sm font-bold uppercase text-white mb-3">
            2. Core Interface Math Logic
          </h3>
          <ul className="list-disc pl-5 space-y-3">
            <li>
              <strong className="text-white">
                Multi-Axis Mouse Transform:
              </strong>{" "}
              The interface tracks screen coordinates from the center
              zero-point, mapping the output directly to real-time{" "}
              <code className="bg-[#1c1c1e] text-white px-1 py-0.5 rounded">
                rotateX
              </code>{" "}
              and{" "}
              <code className="bg-[#1c1c1e] text-white px-1 py-0.5 rounded">
                rotateY
              </code>{" "}
              CSS declarations to create spatial tracking.
            </li>
            <li>
              <strong className="text-white">
                Scroll Decompression Engine:
              </strong>{" "}
              Computes the precise global layout scroll ratios, using that value
              to smoothly offset individual absolute panels along the vertical
              index, mimicking a physical machine breakdown.
            </li>
            <li>
              <strong className="text-white">
                Telemetry State Integration:
              </strong>{" "}
              Intercepts interaction events to toggle detailed sub-layouts
              instantly, ensuring flawless state changes without context loss.
            </li>
          </ul>
        </section>

        <section className="bg-[#0a0a0c] border border-[#1c1c1e] p-6 rounded">
          <h4 className="text-white font-bold uppercase mb-2">
            Replication Prompt Formula
          </h4>
          <pre className="bg-[#050505] p-4 text-[#8e8e93] overflow-x-auto whitespace-pre-wrap border border-[#1c1c1e]">
            {`Build a premium, dark technical horology UI using Next.js. Implement an absolute coordinate mouse tracking script powering multi-axis rotation matrices on a central product frame. Integrate a reactive scroll engine that calculates overall document scroll percentages to drive vertical exploded-view translation shifts across multiple stacked layer elements.`}
          </pre>
        </section>
      </div>
    </main>
  );
}
