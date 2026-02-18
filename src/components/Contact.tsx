"use client";

import { motion } from "framer-motion";
import { Send, MapPin, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-4 relative">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-card p-8 md:p-12 rounded-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00FF9D] to-transparent opacity-50"></div>

          <h2 className="text-3xl md:text-4xl font-bold mb-6 font-mono text-white">
            // INITIATE_UPLINK
          </h2>

          <p className="text-[#94a3b8] mb-8 max-w-xl mx-auto leading-relaxed">
            Ready to secure your digital infrastructure or build the next big thing?
            My communication channels are open.
          </p>

          <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-8">
            <a href="mailto:sahasra@example.com" className="flex items-center gap-3 text-white hover:text-[#00FF9D] transition-colors group">
              <div className="p-3 bg-[#1e293b] rounded-full group-hover:bg-[#00FF9D]/20 transition-colors">
                <Mail className="w-6 h-6" />
              </div>
              <span className="font-mono">sahasra@example.com</span>
            </a>

            <div className="flex items-center gap-3 text-white">
              <div className="p-3 bg-[#1e293b] rounded-full">
                <MapPin className="w-6 h-6 text-[#64748B]" />
              </div>
              <span className="font-mono text-[#64748B]">Bangalore, India</span>
            </div>
          </div>

          <a
            href="mailto:sahasra@example.com"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#00FF9D] text-[#0A0A0B] font-bold rounded-sm hover:bg-[#00cc7d] transition-colors hover-trigger"
          >
            <Send className="w-5 h-5" />
            TRANSMIT_MESSAGE
          </a>
        </motion.div>
      </div>
    </section>
  );
}
