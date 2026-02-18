"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00FF9D] rounded-full blur-[150px] opacity-[0.05] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10"
      >
        <div className="inline-block px-4 py-1.5 rounded-full border border-[#00FF9D]/20 bg-[#00FF9D]/5 text-[#00FF9D] text-xs font-mono tracking-widest mb-6 backdrop-blur-sm">
          SYSTEM_STATUS: ONLINE
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6">
          Sahasra Peram <span className="text-[#00FF9D] animate-pulse">_</span>
        </h1>

        <h2 className="text-xl md:text-2xl text-[#64748B] font-light max-w-2xl mx-auto mb-8 font-mono">
          // Securing the Digital Frontier
        </h2>

        <p className="text-lg md:text-xl text-[#94a3b8] max-w-2xl mx-auto mb-10 leading-relaxed">
          Bridging the gap between robust <span className="text-[#00FF9D]">Full-Stack Architecture</span> and uncompromising <span className="text-[#00FF9D]">Cybersecurity</span>. Building systems that are not just functional, but fortress-secure.
        </p>

        <div className="flex gap-4 justify-center">
          <a
            href="#projects"
            className="px-8 py-3 bg-[#00FF9D] text-[#0A0A0B] font-bold rounded-sm hover:bg-[#00cc7d] transition-colors hover-trigger"
          >
            view_projects()
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border border-[#64748B] text-[#64748B] font-medium rounded-sm hover:border-[#00FF9D] hover:text-[#00FF9D] transition-colors hover-trigger"
          >
            contact_me()
          </a>
        </div>
      </motion.div>
    </section>
  );
}
