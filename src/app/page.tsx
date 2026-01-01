"use client";

import dynamic from "next/dynamic";
import SmoothScroll from "@/components/ui/SmoothScroll";

// Dynamically import Scene to disable SSR (Three.js needs window)
const Scene = dynamic(() => import("@/components/canvas/Scene"), {
  ssr: false,
  loading: () => <div className="fixed inset-0 flex items-center justify-center text-white">Loading 3D Experience...</div>
});

const Section = ({ title, subtitle, id, align = "center" }: { title: string, subtitle: string, id: string, align?: "left" | "center" | "right" }) => {
  return (
    <section id={id} className="h-screen w-full relative flex items-center justify-center pointer-events-none">
      <div className={`container mx-auto px-6 ${align === "left" ? "text-left" : align === "right" ? "text-right" : "text-center"}`}>
        <h2 className="text-5xl md:text-8xl font-bold mb-4 tracking-tighter text-white drop-shadow-lg">{title}</h2>
        <p className="text-xl md:text-2xl text-zinc-300 max-w-2xl mx-auto">{subtitle}</p>
      </div>
    </section>
  );
};

export default function Home() {
  return (
    <SmoothScroll>
      <main className="relative w-full">
        {/* 3D Scene Background */}
        <Scene />

        {/* Scroll Content */}
        <div className="relative z-10">
          <Section
            id="hero"
            title="Creative Developer"
            subtitle="Building immersive digital experiences with code and design."
          />
          <Section
            id="experience"
            title="Experience"
            subtitle="Years of crafting high-performance web applications."
            align="right"
          />
          <Section
            id="projects"
            title="Selected Projects"
            subtitle="A showcase of technical complexity and visual aesthetics."
            align="left"
          />
          <Section
            id="skills"
            title="Technical Skills"
            subtitle="Next.js, React Three Fiber, WebGL, Tailwind CSS."
            align="right"
          />
          <Section
            id="contact"
            title="Get In Touch"
            subtitle="Let's build something extraordinary together."
          />
        </div>
      </main>
    </SmoothScroll>
  );
}
