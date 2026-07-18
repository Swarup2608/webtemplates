"use client";

export default function ArchitectureGuided() {
  return (
    <main className="min-h-screen bg-[#09090b] text-[#a1a1aa] py-20 px-6 md:px-24 max-w-4xl mx-auto font-sans font-light">
      <div className="border-b border-[#27272a] pb-8 mb-12">
        <span className="text-xs uppercase tracking-[0.4em] text-white">
          // Technical Manual
        </span>
        <h1 className="text-4xl font-serif text-white font-light mt-2 uppercase tracking-tight">
          Site #2 Architecture Masterclass
        </h1>
      </div>

      <div className="space-y-12 text-sm leading-relaxed">
        <section>
          <h3 className="text-lg uppercase tracking-wider text-white mb-3">
            1. Premium Visual Workflow (Pinterest + GPT Image 2)
          </h3>
          <p className="mb-4">
            To scale out the high-end editorial visuals for your presentation,
            assemble a minimalist architectural moodboard on Pinterest
            containing high-contrast light and shadow compositions. Feed those
            aesthetic traits into the image engine:
          </p>
          <div className="border-l-2 border-white bg-[#141416] p-4 font-mono text-xs text-[#e4e4e7]">
            "Prompt for GPT Image 2: Ultra-minimal brutalist concrete estate,
            architectural raw textures, deep dramatic volumetric shadows, high
            fashion sharp framing, cold color palette, sharp high-fidelity glass
            panels --ar 16:9"
          </div>
        </section>

        <section>
          <h3 className="text-lg uppercase tracking-wider text-white mb-3">
            2. Framer Motion Implementation Logic
          </h3>
          <ul className="list-disc pl-5 space-y-3">
            <li>
              <strong className="text-white">Kinetic Pointer Trailing:</strong>{" "}
              Using highly responsive spring hooks (
              <code className="bg-[#18181b] text-white px-1 text-xs">
                framer-motion springs
              </code>
              ), the cursor spot calculation creates visual elasticity without
              taxing the browser paint stack.
            </li>
            <li>
              <strong className="text-white">
                Staggered Clip Path Openings:
              </strong>{" "}
              Instead of simple transparency shifts, sections load using
              asymmetrical clip vectors, creating a physical sense of structural
              weight shifting dynamically as components fill the frame.
            </li>
            <li>
              <strong className="text-white">
                Dynamic Floating Orbitarium:
              </strong>{" "}
              The data grid listens for mouse triggers to inject high-fidelity
              element previews via layout tracking rules, preventing structural
              jumps across layout state updates.
            </li>
          </ul>
        </section>

        <section className="bg-[#141416] border border-[#27272a] p-6 rounded">
          <h4 className="text-white font-mono text-xs uppercase mb-2">
            Replication Prompt Formula
          </h4>
          <pre className="bg-[#09090b] p-4 text-xs font-mono text-white/80 overflow-x-auto whitespace-pre-wrap border border-[#27272a]">
            {`Build a premium Next.js layout centered around an ultra-minimal architecture studio layout. Integrate an elastic spring-based custom mouse cursor, an asymmetric hero split mask opening using polygon clip transitions, and a clean tabular project list that dynamically maps floating 3D previews to mouse hover events without triggering document element shifts.`}
          </pre>
        </section>
      </div>
    </main>
  );
}
