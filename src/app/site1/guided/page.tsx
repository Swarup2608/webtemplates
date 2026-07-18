"use client";

export default function GuidedRoute() {
  return (
    <main className="min-h-screen bg-[#080909] text-[#d1d5d3] py-20 px-6 md:px-24 max-w-5xl mx-auto font-sans">
      <div className="border-b border-[#1c221f] pb-8 mb-12">
        <span className="text-xs uppercase tracking-[0.3em] text-[#c2a678]">
          // Architectural Breakdown
        </span>
        <h1 className="text-5xl font-serif text-white font-light mt-2">
          Site #1: Avant-Garde Botanical Studio
        </h1>
        <p className="text-sm text-[#8c9690] mt-4 max-w-xl font-light leading-relaxed">
          An engineering breakdown explaining exactly how to prompt,
          asset-source, and choreograph this immersive interface.
        </p>
      </div>

      <div className="space-y-12">
        {/* Section 1 */}
        <section>
          <h3 className="text-xl font-serif text-[#c2a678] mb-4">
            1. Asset Generation & Higgsfield Workflow
          </h3>
          <p className="text-sm text-[#8c9690] leading-relaxed mb-4">
            To achieve true premium execution, replace placeholder blocks with
            procedural video/image sets using this workflow:
          </p>
          <blockquote className="border-l-2 border-[#c2a678] bg-[#111413] p-4 font-mono text-xs text-[#a2aca6] leading-relaxed">
            "Prompt for Midjourney/GPT-Image: Macro cinematic shot of surreal,
            metallic chrome orchids blending with structural deep green moss,
            dark moody atmospheric lighting, studio lighting, hyper-realistic
            texture depth, ultra-minimalist framing --ar 4:5"
          </blockquote>
          <p className="text-sm text-[#8c9690] leading-relaxed mt-4">
            Take those generated frames and process them through **Higgsfield
            AI** using text-guided camera motions like{" "}
            <code className="bg-[#1c221f] text-[#c2a678] px-1 rounded text-xs">
              "slow orbital pan zoom-in"
            </code>{" "}
            to yield seamless looping structural motions, matching the
            application's native framerate.
          </p>
        </section>

        {/* Section 2 */}
        <section>
          <h3 className="text-xl font-serif text-[#c2a678] mb-4">
            2. Interaction & Animation Breakdown
          </h3>
          <ul className="list-disc pl-5 space-y-3 text-sm text-[#8c9690] font-light">
            <li>
              <strong className="text-white">Custom Clip-Path Loader:</strong>{" "}
              Built using a React state engine tracking asset rendering cycles,
              coupled to a GSAP{" "}
              <code className="text-xs bg-[#1c221f] text-[#c2a678] px-1 rounded">
                clip-path: polygon()
              </code>{" "}
              scale animation to expose the underlying canvas layout smoothly
              without causing page stutter.
            </li>
            <li>
              <strong className="text-white">
                3D Multi-Layer Mouse Parallax:
              </strong>{" "}
              Implements native window coordinate tracking computed relative to
              viewport center, scaling elements at disparate intervals (
              <code className="text-xs bg-[#1c221f] text-[#c2a678] px-1 rounded">
                0.5x, -1.2x, 2x
              </code>
              ) to synthesize false physical optics without overloading GPU
              pipelines.
            </li>
            <li>
              <strong className="text-white">Pinned Horizontal Scroll:</strong>{" "}
              Managed entirely via GSAP{" "}
              <code className="text-xs bg-[#1c221f] text-[#c2a678] px-1 rounded">
                ScrollTrigger
              </code>
              , mapping standard vertical mouse travel to horizontal{" "}
              <code className="text-xs bg-[#1c221f] text-[#c2a678] px-1 rounded">
                translateX
              </code>{" "}
              metrics.
            </li>
          </ul>
        </section>

        {/* Section 3 */}
        <section className="bg-[#111413] border border-[#1c221f] p-6 rounded">
          <h3 className="text-lg font-serif text-white mb-2">
            Replication Prompt Formula
          </h3>
          <p className="text-xs text-[#8c9690] leading-relaxed mb-4">
            Copy the configuration parameters below to build variant versions of
            this design layout using structural prompt instructions:
          </p>
          <pre className="bg-[#080909] p-4 text-xs font-mono text-[#c2a678] overflow-x-auto whitespace-pre-wrap border border-[#1c221f]">
            {`Build a production-grade high-end React framework component utilizing an ultra-dark luxurious palette (#0D0F0E, #C2A678). Include an animated custom loading mask utilizing clip-paths, an interactive multi-axis mouse parallax background layer simulating depth, and a GSAP pinned horizontal viewport section displaying horizontal gallery items with smooth layout changes on active hover.`}
          </pre>
        </section>
      </div>
    </main>
  );
}
