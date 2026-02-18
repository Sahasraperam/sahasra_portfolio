"use client";

import { motion } from "framer-motion";

export default function Skills() {
  const skillGroups = [
    {
      title: "Core Security",
      skills: ["Network Security", "Penetration Testing", "Cryptography", "Risk Assessment", "Digital Forensics"],
    },
    {
      title: "Development",
      skills: ["C++", "Python", "JavaScript (ES6+)", "React.js", "Node.js", "Next.js"],
    },
    {
      title: "Tools & Tech",
      skills: ["MongoDB", "Git/GitHub", "Docker", "Linux (Kali/Ubuntu)", "Wireshark", "Burp Suite"],
    },
  ];

  return (
    <section id="skills" className="py-24 px-4 bg-[#0A0A0B]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-mono">// TECHNICAL_ARSENAL</h2>
          <div className="h-1 w-20 bg-[#00FF9D] mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillGroups.map((group, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 md:p-8 rounded-lg border-t-2 border-t-[#00FF9D]/50 hover:border-t-[#00FF9D] transition-colors relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <div className="grid grid-cols-3 gap-1">
                  {[...Array(9)].map((_, i) => (
                    <div key={i} className="w-1 h-1 bg-[#00FF9D] rounded-full" />
                  ))}
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-6 font-mono flex items-center gap-2">
                <span className="text-[#00FF9D]">0{index + 1}.</span> {group.title}
              </h3>

              <ul className="space-y-3">
                {group.skills.map((skill, i) => (
                  <li key={i} className="flex items-center gap-2 text-[#94a3b8] hover:text-white transition-colors">
                    <span className="w-1.5 h-1.5 bg-[#64748B] rounded-sm group-hover:bg-[#00FF9D] transition-colors" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
