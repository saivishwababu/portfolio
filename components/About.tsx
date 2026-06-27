"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Eye, Layers, Cpu } from "lucide-react";
import { personalInfo, lookingFor } from "@/data/portfolio";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Briefcase: Briefcase,
  GraduationCap: GraduationCap,
  Eye: Eye,
  Layers: Layers,
  Cpu: Cpu
};

export default function About() {
  return (
    <section id="about" className="py-24 bg-gray-950/20 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.h2
            className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            About <span className="text-gradient-primary">Me</span>
          </motion.h2>
          <motion.div
            className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: 64 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Summary / Text Description */}
          <motion.div
            className="lg:col-span-6 space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-xl font-bold text-gray-200">
              Transforming Complex Data into Robust AI Solutions
            </h3>
            
            <p className="text-gray-400 leading-relaxed text-justify sm:text-left">
              {personalInfo.about}
            </p>

            <p className="text-gray-400 leading-relaxed text-justify sm:text-left">
              Currently living in <span className="text-white font-medium">{personalInfo.location}</span>, I am pursuing my Master of Science degree at <span className="text-cyan-400 font-medium">Saarland University</span>. This institution is renowned for its world-class research in computer science, and studying here provides me with a deep theoretical background in trustworthy AI models and state-of-the-art architectures.
            </p>
            
            <p className="text-gray-400 leading-relaxed text-justify sm:text-left">
              I am keen to apply my academic learnings to real-world deployment. In the German ecosystem, I am actively seeking positions that allow me to collaborate on challenging ML systems and research projects, particularly in computer vision, LLM integration, and neural sequence modeling.
            </p>
          </motion.div>

          {/* "Currently looking for" Cards */}
          <motion.div
            className="lg:col-span-6 flex flex-col space-y-4"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-lg font-semibold text-gray-300 font-mono tracking-wide uppercase mb-2">
              Currently Looking For
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {lookingFor.map((item, index) => {
                const IconComponent = iconMap[item.icon] || Briefcase;
                return (
                  <motion.div
                    key={item.title}
                    className="glass-panel glass-panel-hover p-5 rounded-2xl flex items-start gap-4 relative overflow-hidden group"
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    {/* Glow effect on hover */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/10 transition-colors duration-300 pointer-events-none" />
                    
                    <div className="p-3 rounded-xl bg-gray-900 border border-gray-800 text-cyan-400 group-hover:text-cyan-300 group-hover:border-cyan-500/30 transition-all duration-300">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    
                    <div className="flex-1 min-w-0 pt-0.5">
                      <h4 className="text-sm font-semibold text-gray-200 group-hover:text-white transition-colors duration-200">
                        {item.title}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1 font-mono">Germany / Remote</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
