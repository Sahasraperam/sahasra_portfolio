"use client";

import { motion } from "framer-motion";
import { Briefcase, ShieldCheck } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      title: "Cybersecurity Analyst Intern",
      company: "IBM",
      period: "Present",
      description: "Spearheading vulnerability assessments and implementing security protocols...",
      icon: <ShieldCheck className="w-5 h-5 text-[#00FF9D]" />,
    },
    {
      title: "Technical Intern",
      company: "Skill First Labs",
      period: "2024",
      description: "Developed and optimized full-stack solutions, enhancing system efficiency...",
      icon: <Briefcase className="w-5 h-5 text-[#00FF9D]" />,
    },
  ];

  return (
    <section id="experience" className="py-24 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-mono">// EXPERIENCE_LOG</h2>
          <div className="h-1 w-20 bg-[#00FF9D] mx-auto rounded-full" />
        </motion.div>

        <div className="relative border-l border-[#64748B]/30 ml-4 md:ml-10 space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Timeline Node */}
              <div className="absolute -left-[9px] top-0 bg-[#0A0A0B] border border-[#00FF9D] p-1 rounded-full z-10">
                {exp.icon}
              </div>

              {/* Content Card */}
              <div className="glass-card p-6 md:p-8 rounded-lg hover:border-[#00FF9D]/30 transition-all group hover-trigger">
                <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-[#00FF9D] transition-colors">{exp.title}</h3>
                  <span className="font-mono text-sm text-[#64748B] bg-[#64748B]/10 px-3 py-1 rounded-full border border-[#64748B]/20">
                    {exp.period}
                  </span>
                </div>
                <h4 className="text-lg text-[#00FF9D] mb-2">{exp.company}</h4>
                <p className="text-[#94a3b8] leading-relaxed">{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
