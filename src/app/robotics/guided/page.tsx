"use client";

export default function RoboticsGuided() {
  return (
    <main className="min-h-screen bg-[#0a0b10] text-[#7e8494] py-20 px-6 max-w-4xl mx-auto font-mono text-xs leading-relaxed">
      <div className="border-b border-[#00f0ff]/20 pb-6 mb-10">
        <span className="text-[#00f0ff]">// LAB PRODUCTION MANUAL</span>
        <h1 className="text-3xl font-bold text-white mt-1 uppercase">
          Site #5 Robotics Interface Specifications
        </h1>
      </div>

      <div className="space-y-12">
        <section>
          <h3 className="text-sm font-bold text-white mb-2">
            1. Interactive Mechanics Breakdown
          </h3>
          <ul className="list-disc pl-5 space-y-3">
            <li>
              <strong className="text-[#00f0ff]">Fluid Velocity Field:</strong>{" "}
              Utilizes a light-weight standard HTML5 canvas matrix context
              executing particle rendering offsets inside an autonomous{" "}
              <code className="bg-[#141724] text-[#00f0ff] px-1 py-0.5 rounded">
                requestAnimationFrame
              </code>{" "}
              loop array.
            </li>
            <li>
              <strong className="text-white">
                Continuous Horizontal Pinning:
              </strong>{" "}
              Translates structural element positioning grids dynamically across
              absolute values based on tracked document window scrolling height
              percentage updates.
            </li>
            <li>
              <strong className="text-white">
                Exploded Assembly Controls:
              </strong>{" "}
              Computes separation metrics dynamically to manipulate distinct
              layered containers without causing tracking layout skips.
            </li>
          </ul>
        </section>

        <section className="bg-[#0f111a] p-6 border border-[#00f0ff]/20 rounded">
          <h4 className="text-white font-bold mb-2">Replication Prompt Code</h4>
          <pre className="text-[#00f0ff] whitespace-pre-wrap">
            {`Build a premium tactical telemetry interface layout inside Next.js. Establish an overlay HUD, an optimized HTML5 background particle canvas loop, and an interactive structural layout that offsets stacked layered cards to simulate an exploded physics diagram matching page scroll percentage inputs.`}
          </pre>
        </section>
      </div>
    </main>
  );
}
