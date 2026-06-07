"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TopoCanvas } from "@/components/portfolio/topo-background";
import { HERO } from "@/data/config";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const topLineRef = useRef<HTMLDivElement>(null);
  const bottomLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-line span", {
        y: "110%",
        opacity: 0,
        rotateX: -45,
        duration: 1.8,
        stagger: 0.15,
        ease: "expo.out",
      });

      gsap.to(topLineRef.current, {
        y: -250,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(bottomLineRef.current, {
        y: 350,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen overflow-hidden">
      <TopoCanvas />

      <div id="hero-inner-content" className="w-full h-full flex flex-col justify-center p-8 md:p-12 relative z-10">

        <div className="relative z-10 w-full">
          <div className="mb-8 text-center lg:text-left">
            <span className="text-metadata opacity-40">Hey, welcome to my portfolio</span>
          </div>

          <h1 className="text-huge font-headline leading-[0.75] uppercase tracking-tighter select-none flex flex-col">

            {/* Line 1 — static "Your" */}
            <div ref={topLineRef} className="hero-line overflow-hidden w-full text-center lg:text-left">
              <span>{HERO.word3}</span>
            </div>

            {/* Line 2 — word1 from config (e.g. DESIGN) */}
            <div className="hero-line overflow-hidden self-center lg:self-end text-primary lg:pr-[15vw] group z-20">
              <span className="inline-flex items-center gap-4 lg:gap-6">
                <div className="transition-all duration-500 ease-[cubic-bezier(0.87,0,0.13,1)] group-hover:tracking-[0.05em] group-hover:opacity-80">
                  {HERO.word1}
                </div>
                <div className="text-[0.9em] transition-transform duration-500 ease-[cubic-bezier(0.87,0,0.13,1)] rotate-45 group-hover:rotate-0 origin-center">
                  +
                </div>
              </span>
            </div>

            {/* Line 3 — word2 from config (e.g. CODE), outlined with video fill on hover */}
            <div ref={bottomLineRef} className="hero-line overflow-hidden -mt-8 md:-mt-12 lg:-mt-20 w-full relative h-[15vw] min-h-[120px] group">
              <span className="block relative w-full h-full">
                <svg className="absolute inset-0 w-full h-full z-20 pointer-events-none">
                  <defs>
                    <clipPath id="code-clip">
                      <text x="0" y="50%" dominantBaseline="central" className="text-[15vw] font-headline font-bold uppercase tracking-tighter">
                        &nbsp;{HERO.word2}
                      </text>
                    </clipPath>
                  </defs>
                  <g clipPath="url(#code-clip)" className="transition-opacity duration-700 ease-out opacity-0 group-hover:opacity-100">
                    <foreignObject x="0" y="0" width="100%" height="100%">
                      <div className="absolute inset-0 w-full h-[98%] top-[1%] overflow-hidden flex items-center justify-center scale-[0.99] origin-center">
                        <video autoPlay loop muted playsInline className="w-full h-full object-cover will-change-transform">
                          <source src="/lib/hack.mp4" type="video/mp4" />
                        </video>
                      </div>
                    </foreignObject>
                  </g>
                  <text
                    x="0" y="50%" dominantBaseline="central"
                    className="text-[15vw] font-headline font-bold uppercase tracking-tighter fill-transparent stroke-current stroke-[1px] transition-opacity duration-700 opacity-100 group-hover:opacity-30"
                  >
                    &nbsp;{HERO.word2}
                  </text>
                </svg>
              </span>
            </div>

          </h1>
        </div>

        {/* Quote from config */}
        <div className="absolute bottom-12 left-8 right-8 lg:left-12 lg:right-12 z-20">
          <p className="text-sm md:text-base max-w-[320px] leading-relaxed tracking-[0.08em] opacity-70 font-code pl-2">
            {HERO.quote}
          </p>
        </div>

      </div>
    </section>
  );
}
