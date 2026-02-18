"use client";

import { motion } from "framer-motion";
import { Shield, Cpu, Zap } from "lucide-react";

export default function WhyMe() {
  const pillars = [
    {
      title: "Security-First Mindset",
      description: "Unlike generalist developers, I build with a security-first lens. My background in Cybersecurity (CGPA 9.0) ensures that every line of code I write is optimized for both performance and protection.",
      icon: <Shield className="w-8 h-8 text-[#0A0A0B]" />
    },
    {
      title: "Automation Specialist",
      description: "I have a proven track record of identifying manual inefficiencies and automating them—as seen in my job application bot and financial tracking tools—saving time and reducing human error.",
      icon: <Cpu className="w-8 h-8 text-[#0A0A0B]" />
    },
    {
      title: "Adaptable & Results-Driven",
      description: "From hybrid technical internships to finishing as a finalist in HackNight'25, I thrive in fast-paced, collaborative environments where problem-solving is the primary currency.",
      icon: <Zap className="w-8 h-8 text-[#0A0A0B]" />
    }
  ];

  return (
    <section id="why-me" className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0B] to-[#0f172a] -z-10" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-mono text-white">// THE_VALUE_ADD</h2>
          <p className="text-[#64748B] max-w-2xl mx-auto">Why I am the asset your team needs.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#1e293b]/50 border border-[#64748B]/20 p-8 rounded-lg hover:bg-[#1e293b] transition-all group hover-trigger"
            >
              <div className="w-16 h-16 bg-[#00FF9D] rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(0,255,157,0.3)]">
                {pillar.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{pillar.title}</h3>
              <p className="text-[#94a3b8] leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
