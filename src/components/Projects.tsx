"use client";

import { motion } from "framer-motion";
import { Lock, Code, Activity, ExternalLink, Github } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "Steganography Tool",
      category: "Security & Encryption",
      description: "A robust tool implementing LSB steganography combined with AES encryption for secure data hiding within image files.",
      tech: ["Python", "AES Encryption", "LSB Algorithm", "Tkinter"],
      icon: <Lock className="w-6 h-6 text-[#00FF9D]" />,
      tags: ["Security", "Cryptography"],
      links: { github: "#", live: "#" }
    },
    {
      title: "AutomateJobApplier",
      category: "Automation",
      description: "An intelligent bot utilizing Selenium and BeautifulSoup to automate the job application process on major portals, significantly reducing manual effort.",
      tech: ["Python", "Selenium", "BeautifulSoup", "Automation"],
      icon: <Code className="w-6 h-6 text-[#00FF9D]" />,
      tags: ["Automation", "Scripting"],
      links: { github: "#", live: "#" }
    },
    {
      title: "Wallet Watch",
      category: "FinTech",
      description: "A comprehensive financial tracking application featuring intuitive data visualization for expense monitoring and budget planning.",
      tech: ["React.js", "Chart.js", "Node.js", "MongoDB"],
      icon: <Activity className="w-6 h-6 text-[#00FF9D]" />,
      tags: ["Full Stack", "Data Viz"],
      links: { github: "#", live: "#" }
    }
  ];

  return (
    <section id="projects" className="py-24 px-4 bg-[#0A0A0B]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-mono">// PROJECT_SHOWCASE</h2>
          <div className="h-1 w-20 bg-[#00FF9D] mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card rounded-lg overflow-hidden group hover:border-[#00FF9D]/50 transition-all hover-trigger flex flex-col h-full"
            >
              <div className="p-6 md:p-8 flex flex-col h-full">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-[#00FF9D]/10 rounded-lg border border-[#00FF9D]/20 group-hover:bg-[#00FF9D]/20 transition-colors">
                    {project.icon}
                  </div>
                  <div className="flex gap-2">
                    <a href={project.links.github} className="text-[#64748B] hover:text-[#00FF9D] transition-colors"><Github size={20} /></a>
                    <a href={project.links.live} className="text-[#64748B] hover:text-[#00FF9D] transition-colors"><ExternalLink size={20} /></a>
                  </div>
                </div>

                <div className="flex gap-2 mb-4 flex-wrap">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-mono text-[#00FF9D] border border-[#00FF9D]/30 px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-[#00FF9D] transition-colors">{project.title}</h3>
                <p className="text-[#64748B] text-sm mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>

                <div className="pt-6 border-t border-[#64748B]/20">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t, i) => (
                      <span key={i} className="text-xs text-[#94a3b8] bg-[#64748B]/10 px-2 py-1 rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
