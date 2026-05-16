"use client";

import { motion } from "framer-motion";
import { TypeWriter } from "@/components/ui/TypeWriter";
import Link from "next/link";

export function Hero() {
  return (
    <section id="hero" className="min-h-[80vh] flex flex-col justify-center px-6 md:px-20" style={{ textShadow: "0 0 10px #00ff00" }}>
      <div className="max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <p className="text-[#ff0080] mb-4 text-sm md:text-base">
            <TypeWriter text="> initializing james_wu.sh..." speed={25} />
            <span className="inline-block animate-cursor ml-1">█</span>
          </p>

          <h1 className="text-4xl md:text-6xl font-bold text-[#00ff00] mb-6 tracking-tight">
            YUWEN JAMES WU
          </h1>

          <p className="text-[#a0ff00] text-lg md:text-xl mb-2">
            product engineer · ai builder · hackathon champion · former esports competitor
          </p>

          <p className="text-[#a0ff00] mb-10">
            [ Location: SF Bay Area ]
          </p>

          <div className="flex flex-wrap gap-4 mb-12 text-[#ff0080]">
            <Link
              href="/projects"
              className="px-4 py-2 border border-[#00ff00] bg-[#000000] hover:bg-[#0a0a0a] hover:border-[#ff0080] shadow-[0_0_10px_#ff0080] hover:shadow-[0_0_15px_#ff0080] transition-all duration-200"
            >
              [View Projects]
            </Link>
            <Link
              href="/hackathons"
              className="px-4 py-2 border border-[#00ff00] bg-[#000000] hover:bg-[#0a0a0a] hover:border-[#ff0080] shadow-[0_0_10px_#ff0080] hover:shadow-[0_0_15px_#ff0080] transition-all duration-200"
            >
              [Hackathons]
            </Link>
            <button
              onClick={() => {
                const clawster = document.querySelector("[title='Click me!']") as HTMLElement;
                clawster?.click();
              }}
              className="px-4 py-2 border border-[#00ff00] bg-[#000000] hover:bg-[#0a0a0a] hover:border-[#ff0080] shadow-[0_0_10px_#ff0080] hover:shadow-[0_0_15px_#ff0080] transition-all duration-200"
            >
              [Talk to Clawster]
            </button>
          </div>

          <p className="text-[#ff0080] text-sm opacity-80">
            <span className="text-[#a0ff00]">SYS_MSG:</span> press <kbd className="bg-[#000000] border border-[#00ff00] px-2 py-0.5 rounded text-[#ff0080]">`</kbd> for terminal mode
          </p>
        </motion.div>
      </div>
    </section>
  );
}
