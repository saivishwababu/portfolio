"use client";

import { motion } from "framer-motion";
import { Brain, Sparkles, Database, Code, Terminal } from "lucide-react";
import { skillGroups } from "@/data/portfolio";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "Machine Learning & Deep Learning": Brain,
  "AI & LLM": Sparkles,
  "Backend & Databases": Database,
  "Programming": Code,
  "DevOps & Tools": Terminal
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 80, damping: 12 }
  }
};

const badgeVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 100, damping: 10 }
  }
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-gray-950/40 relative">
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
            My <span className="text-gradient-primary">Skills</span>
          </motion.h2>
          <motion.div
            className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: 64 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
        </div>

        {/* Grouped Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillGroups.map((group, index) => {
            const IconComponent = categoryIcons[group.category] || Code;
            
            return (
              <motion.div
                key={group.category}
                className="glass-panel glass-panel-hover p-6 rounded-2xl flex flex-col h-full border border-white/5 relative overflow-hidden group"
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.1 }}
              >
                {/* Accent glow corner */}
                <div className="absolute -top-12 -left-12 w-24 h-24 bg-cyan-500/5 rounded-full blur-xl group-hover:bg-cyan-500/10 transition-colors duration-300 pointer-events-none" />

                {/* Card Title & Icon */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 rounded-xl bg-gray-900 border border-gray-800 text-cyan-400 group-hover:text-cyan-300 group-hover:border-cyan-500/30 transition-all duration-300">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="text-md font-bold text-gray-200 group-hover:text-white transition-colors duration-200">
                    {group.category}
                  </h3>
                </div>

                {/* Skills Badges Container */}
                <div className="flex flex-wrap gap-2.5 mt-auto">
                  {group.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      className="px-3 py-1.5 text-xs font-medium rounded-lg bg-gray-900 border border-gray-800/80 text-gray-300 hover:text-white hover:border-cyan-500/40 hover:bg-cyan-950/10 cursor-default transition-all duration-300"
                      variants={badgeVariants}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
