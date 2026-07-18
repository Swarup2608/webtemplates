"use client";

export default function HauteCoutureGuided() {
  return (
    <main className="min-h-screen bg-[#08080a] text-[#a1a1aa] py-20 px-6 max-w-4xl mx-auto font-mono text-xs leading-relaxed tracking-wide">
      <div className="border-b border-[#27272a] pb-6 mb-10">
        <span className="text-white">
          // WEBGL & MOTION SPECIFICATIONS MANUAL
        </span>
        <h1 className="text-3xl font-serif text-white mt-1 uppercase tracking-tight">
          Site #12 Computational Interface Setup
        </h1>
      </div>

      <div className="space-y-12">
        <section>
          <h3 className="text-sm font-bold text-white mb-2">
            1. Three.js WebGL Particle Buffer Mechanics
          </h3>
          <p>
            The landing page initializes an explicit{" "}
            <code className="bg-[#16161a] text-white px-1 py-0.5 rounded">
              THREE.Points
            </code>{" "}
            cluster matrix rendering 1,500 active float coordinates. Camera
            vector loops transform dynamically matching client cursor axis
            updates to simulate three-dimensional depth fields without creating
            frame layer hitching.
          </p>
        </section>

        <section>
          <h3 className="text-sm font-bold text-white mb-2">
            2. GSAP Velocity Inertia Skew Logic
          </h3>
          <p>
            Inside the pinned layout container track, the application monitors
            real-time browser scrolling differentials via GreenSock{" "}
            <code className="bg-[#16161a] text-white px-1 py-0.5 rounded">
              ScrollTrigger.getVelocity()
            </code>{" "}
            arrays. It transforms that raw math output directly into inline
            dynamic element{" "}
            <code className="bg-[#16161a] text-white px-1 py-0.5 rounded">
              skewX
            </code>{" "}
            attributes to synthesize a physical momentum illusion.
          </p>
        </section>

        <section className="bg-[#0c0c0f] p-6 border border-[#27272a] rounded">
          <h4 className="text-white font-bold mb-2">
            Replication Prompt Framework Configuration
          </h4>
          <pre className="text-white/70 whitespace-pre-wrap text-[11px]">
            {`Build a premium high-end portfolio layout configuration in Next.js using WebGL. Deploy an autonomous multi-stage asset counting loading screen utilizing polygon clip masks, a Three.js point cloud tracking canvas translating to cursor physics, and a GSAP horizontal pinning track rendering dynamic element frame skews mapped directly to scroll velocity updates.`}
          </pre>
        </section>
      </div>
    </main>
  );
}
