"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Hero } from "@/components/portfolio/hero";
import { ProjectMatrix } from "@/components/portfolio/project-matrix";
import { StudioNarrative } from "@/components/portfolio/studio-narrative";
import { ServicesHover } from "@/components/portfolio/services-hover";
import { CustomCursor } from "@/components/portfolio/custom-cursor";
import { SectionHUD } from "@/components/portfolio/section-hud";
import Footer from "@/components/ui/Footer";
import { OWNER } from "@/data/config";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const mainRef = useRef<HTMLDivElement>(null);

  const dismissLoader = () => {
    gsap.to(".loader-wrapper", { opacity: 0, pointerEvents: "none", duration: 0.6, ease: "power2.out" });
  };

  useEffect(() => {
    gsap.set("body", { backgroundColor: "#f9f8f5", color: "#050505" });

    const tl = gsap.timeline({
      scrollTrigger: { trigger: mainRef.current, start: "top top", end: "bottom bottom", scrub: 0.5 },
    });
    tl.to("body", { backgroundColor: "#050505", color: "#ffffff", duration: 0.1 }, 0.1)
      .to("body", { backgroundColor: "#f9f8f5", color: "#050505", duration: 0.1 }, 0.4)
      .to("body", { backgroundColor: "#050505", color: "#ffffff", duration: 0.1 }, 1.85);

    ScrollTrigger.create({
      trigger: "#hero",
      start: "top top",
      endTrigger: "#archive",
      end: "top top",
      pin: true,
      pinSpacing: false,
    });

    gsap.to("#hero-inner-content", {
      scale: 0.85, opacity: 0, filter: "blur(10px)",
      scrollTrigger: { trigger: "#archive", start: "top bottom", end: "top top", scrub: true },
    });

    gsap.fromTo("#archive",
      { clipPath: "inset(15% 10% 15% 10% round 24px)" },
      { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none",
        scrollTrigger: { trigger: "#archive", start: "top bottom", end: "top top", scrub: true } }
    );

    const timer = setTimeout(dismissLoader, 2000);
    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); clearTimeout(timer); };
  }, []);

  return (
    <main ref={mainRef} className="relative">

      {/* Loader */}
      <div className="loader-wrapper">
        <div className="relative flex flex-col items-center">
          <svg viewBox="0 0 600 160" className="w-[80vw] max-w-xl overflow-visible">
            <text x="50%" y="50%" dy=".32em" textAnchor="middle" className="loader-text-body font-headline font-bold text-[120px] uppercase tracking-[-0.05em]">
              {OWNER.name}
            </text>
            <text x="50%" y="50%" dy=".32em" dx="1.55em" textAnchor="middle" className="loader-text-dot font-headline font-bold text-[120px]">
              .
            </text>
          </svg>
        </div>
      </div>

      <CustomCursor />
      <SectionHUD />

      <section id="hero" className="min-h-screen">
        <Hero />
      </section>

      <section id="archive" className="relative h-screen overflow-hidden bg-[#050505]">
        <div className="absolute top-12 left-12 z-20 pointer-events-none">
          <div className="text-metadata opacity-40">01 / The Archive</div>
          <h2 className="text-4xl font-headline font-bold text-white uppercase tracking-tighter">Spatial Shards</h2>
        </div>
        <ProjectMatrix onLoaded={dismissLoader} />
      </section>

      <section id="narrative" className="min-h-screen">
        <StudioNarrative />
      </section>

      <section id="services" className="min-h-screen">
        <ServicesHover />
      </section>

      <Footer />
    </main>
  );
}
