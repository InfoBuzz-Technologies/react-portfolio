"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { OWNER } from "@/data/config";

export default function Footer() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      setTime(new Date().toLocaleTimeString("en-US", { hour12: true, hour: "numeric", minute: "2-digit" }));
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer id="footer" className="relative w-full h-[50vh] md:h-[60vh] bg-[#050505] overflow-hidden flex flex-col justify-end">

      {/* Large background name */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <span className="text-[20vw] font-headline font-bold uppercase tracking-tighter text-white/[0.03]">
          {OWNER.name}
        </span>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 w-full px-8 md:px-16 lg:px-24 pb-16 max-w-[1800px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end border-t border-white/10 pt-8">

          {/* Location & Time */}
          <div className="col-span-1 md:col-span-4 flex flex-col gap-1 text-[10px] font-code uppercase tracking-[0.2em] text-white/40">
            <span>{OWNER.location}</span>
            <span>Local Time // {time || "..."}</span>
          </div>

          {/* Email */}
          <div className="col-span-1 md:col-span-4 flex items-center md:justify-center">
            <a
              href={`mailto:${OWNER.email}`}
              className="group inline-flex items-center gap-2 text-[14px] md:text-[16px] font-body border-b border-white/20 hover:border-primary pb-1 transition-colors text-white hover:text-primary"
            >
              {OWNER.email}
              <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          </div>

          {/* Social links */}
          <div className="col-span-1 md:col-span-4 flex gap-8 md:justify-end">
            <a href={OWNER.github} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 text-[10px] font-code uppercase tracking-[0.2em] text-white/60 hover:text-white transition-colors">
              Github <ArrowUpRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
            </a>
            <a href={OWNER.linkedin} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 text-[10px] font-code uppercase tracking-[0.2em] text-white/60 hover:text-white transition-colors">
              LinkedIn <ArrowUpRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
            </a>
            <a href={OWNER.resume} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 text-[10px] font-code uppercase tracking-[0.2em] text-white/60 hover:text-white transition-colors">
              Resume <ArrowUpRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
}
