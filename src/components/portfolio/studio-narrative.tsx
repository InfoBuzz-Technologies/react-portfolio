"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ABOUT, OWNER } from "@/data/config";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type TechCategory = keyof typeof ABOUT.techCategories;

export function StudioNarrative() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<TechCategory>(
    Object.keys(ABOUT.techCategories)[0] as TechCategory
  );

  useEffect(() => {
    const ctx = gsap.context(() => {

      // Entrance: both halves slide in from opposite sides
      const introTl = gsap.timeline({
        scrollTrigger: { trigger: "#panel-1", start: "top 90%", end: "center center", scrub: 1.5 },
      });
      introTl.fromTo(".slide-me",
        { x: "-40vw", scale: 0.6, filter: "blur(12px)", opacity: 0 },
        { x: 0, scale: 1, filter: "blur(0px)", opacity: 1, ease: "power1.out" }, 0
      );
      introTl.fromTo(".slide-myself",
        { x: "40vw", scale: 0.6, filter: "blur(12px)", opacity: 0 },
        { x: 0, scale: 1, filter: "blur(0px)", opacity: 1, ease: "power1.out" }, 0
      );
      introTl.fromTo(".bio-parallax",
        { y: "10vh", opacity: 0 },
        { y: 0, opacity: 1, ease: "power1.out" }, 0
      );

      // Desktop: horizontal scroll through two panels
      gsap.matchMedia().add("(min-width: 1024px)", () => {
        const trackTl = gsap.timeline({
          scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "+=200%", pin: true, scrub: 1 },
        });
        trackTl.to(trackRef.current, { xPercent: -50, ease: "none" }, 0);
        trackTl.fromTo(terminalRef.current,
          { scale: 0.8, rotateY: 15, opacity: 0.5 },
          { scale: 1, rotateY: 0, opacity: 1, ease: "power2.out" }, 0.2
        );
      });

    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="narrative" className="relative w-full overflow-hidden bg-transparent">

      <div ref={trackRef} className="flex flex-col lg:flex-row w-full lg:w-[200vw] will-change-transform">

        {/* PANEL 1 — Bio */}
        <div id="panel-1" className="relative w-full lg:w-[100vw] h-screen flex flex-col items-center justify-center px-8 md:px-16">

          <div className="absolute top-24 left-12 text-metadata uppercase opacity-40 font-code tracking-[0.2em] slide-me hidden md:block">
            02 / Journey
          </div>

          <div className="relative w-full max-w-5xl flex flex-col md:flex-row justify-center items-center z-10 select-none">
            <h2 className="slide-me text-[18vw] md:text-[14vw] font-headline font-bold leading-[0.8] uppercase tracking-tighter z-10 drop-shadow-2xl text-foreground">
              ME &
            </h2>
            <h2 className="slide-myself text-[18vw] md:text-[14vw] font-headline font-bold leading-[0.8] uppercase tracking-tighter text-primary italic z-20 md:-ml-8 md:mt-24 drop-shadow-2xl">
              MYSELF.
            </h2>
          </div>

          {/* Bio pulled from config */}
          <div className="bio-parallax absolute bottom-[15%] right-[5%] md:right-[10%] w-[80%] md:w-[35%] z-20">
            <p className="text-xl md:text-2xl font-body leading-snug opacity-70 border-l border-primary/50 pl-6 backdrop-blur-sm bg-background/30 p-4 rounded-xl">
              {ABOUT.bio}
            </p>
          </div>

        </div>

        {/* PANEL 2 — Tech Stack Terminal */}
        <div className="relative w-full lg:w-[100vw] h-screen flex items-center px-8 md:px-12 lg:px-24">
          <div className="w-full max-w-screen-xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">

              <div className="col-span-1 lg:col-span-5 space-y-8 z-10">
                <div className="text-metadata uppercase opacity-40 font-code tracking-[0.2em]">The Arsenal</div>
                <h4 className="text-5xl md:text-6xl font-headline font-bold uppercase tracking-tight leading-[0.9]">
                  Tools I <br /><span className="text-primary italic">Know</span>.
                </h4>
                <div className="flex flex-col gap-2 pt-8">
                  {(Object.keys(ABOUT.techCategories) as TechCategory[]).map((category, idx) => (
                    <button
                      key={category}
                      onClick={() => setActiveCategory(category)}
                      className={`text-left text-xl md:text-2xl font-headline font-bold uppercase tracking-widest transition-all duration-300 py-4 border-b group flex items-center ${
                        activeCategory === category
                          ? "text-primary border-primary"
                          : "text-foreground/30 border-foreground/10 hover:text-foreground/80"
                      }`}
                    >
                      <span className={`text-[10px] font-code mr-6 transition-all ${activeCategory === category ? "opacity-100" : "opacity-30 group-hover:opacity-100"}`}>
                        0{idx + 1}
                      </span>
                      {category.replace("_", " ")}
                    </button>
                  ))}
                </div>
              </div>

              <div className="col-span-1 lg:col-span-7 perspective-[1000px]">
                <div ref={terminalRef} className="rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.8)] bg-[#0A0A0A] text-[#F0F0F0] will-change-transform">
                  <div className="h-10 bg-white/5 border-b border-white/10 flex items-center px-4 relative backdrop-blur-md">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                      <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                      <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                    </div>
                    <div className="absolute left-1/2 -translate-x-1/2 text-[10px] font-code text-white/30 uppercase tracking-[0.2em] hidden md:block">
                      {OWNER.name.toLowerCase()}@system:~/{activeCategory.toLowerCase()}
                    </div>
                  </div>
                  <div className="p-8 md:p-12 min-h-[350px] md:min-h-[450px] relative">
                    <div className="text-primary mb-12 font-code text-xs md:text-sm tracking-widest opacity-80">
                      $ ls ./{activeCategory.toLowerCase()}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12">
                      {ABOUT.techCategories[activeCategory].map((tech) => (
                        <div key={tech} className="font-code text-sm md:text-base tracking-widest flex items-center gap-4 border-b border-white/5 pb-2">
                          <span className="text-primary/50 select-none">↳</span>
                          <span className="text-white/90">{tech}</span>
                        </div>
                      ))}
                    </div>
                    <div className="absolute bottom-12 left-12 flex items-center gap-3 font-code text-sm text-primary/70">
                      $ <span className="w-2 h-4 bg-primary animate-pulse" />
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
