"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin, Globe } from "lucide-react";
import { educationList, languages } from "@/data/portfolio";

export default function Education() {
  return (
    <section id="education" className="py-24 bg-gray-950/40 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Education */}
          <div className="lg:col-span-7 space-y-12">
            <div className="flex flex-col mb-8">
              <motion.h2
                className="text-3xl font-bold tracking-tight text-white mb-3"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                My <span className="text-gradient-primary">Education</span>
              </motion.h2>
              <motion.div
                className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                initial={{ opacity: 0, width: 0 }}
                whileInView={{ opacity: 1, width: 64 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              />
            </div>

            <div className="space-y-6">
              {educationList.map((edu, index) => (
                <motion.div
                  key={edu.degree}
                  className="glass-panel glass-panel-hover p-6 rounded-2xl border border-white/5 relative overflow-hidden group flex gap-5"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", delay: index * 0.15 }}
                >
                  {/* Accent glow on hover */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/10 transition-colors duration-300 pointer-events-none" />

                  {/* Icon */}
                  <div className="p-3.5 rounded-xl bg-gray-900 border border-gray-800 text-cyan-400 group-hover:text-cyan-300 group-hover:border-cyan-500/30 transition-all duration-300 h-fit">
                    <GraduationCap className="w-6 h-6" />
                  </div>

                  {/* Details */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-gray-200 group-hover:text-white transition-colors duration-200">
                      {edu.degree}
                    </h3>
                    <h4 className="text-sm font-semibold text-cyan-400">
                      {edu.institution}
                    </h4>
                    
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500 pt-1">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {edu.location}
                      </span>
                      <span className="h-3 w-px bg-gray-800 hidden sm:inline" />
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {edu.period}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Languages */}
          <div className="lg:col-span-5 space-y-12">
            <div className="flex flex-col mb-8">
              <motion.h2
                className="text-3xl font-bold tracking-tight text-white mb-3"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                Language <span className="text-gradient-primary">Proficiency</span>
              </motion.h2>
              <motion.div
                className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                initial={{ opacity: 0, width: 0 }}
                whileInView={{ opacity: 1, width: 64 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              />
            </div>

            <motion.div
              className="glass-panel p-6 rounded-2xl border border-white/5 space-y-6 relative overflow-hidden"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Header Icon */}
              <div className="flex items-center gap-3 mb-2 border-b border-white/5 pb-4">
                <Globe className="w-5 h-5 text-cyan-400" />
                <span className="text-sm font-semibold tracking-wider text-gray-300 uppercase font-mono">
                  Languages spoken
                </span>
              </div>

              <div className="space-y-5">
                {languages.map((lang) => (
                  <div key={lang.name} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-semibold text-gray-200">{lang.name}</span>
                      <span className="text-xs text-gray-500 font-mono">{lang.level}</span>
                    </div>
                    {/* Visual Progress Bar */}
                    <div className="h-2 w-full bg-gray-900 rounded-full overflow-hidden border border-gray-800/80">
                      <motion.div
                        className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${lang.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
