"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { experiences } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-gray-950/20 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent" />

      <div className="max-w-4xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.h2
            className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            Professional <span className="text-gradient-primary">Experience</span>
          </motion.h2>
          <motion.div
            className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: 64 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
        </div>

        {/* Timeline Container */}
        <div className="relative border-l border-gray-800/80 ml-4 md:ml-32 py-2 space-y-12">
          {experiences.map((exp, index) => (
            <div key={exp.id} className="relative pl-8 md:pl-10">
              {/* Timeline dot */}
              <div className="absolute -left-[17px] top-1.5 flex items-center justify-center">
                <motion.div
                  className="w-8 h-8 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center text-cyan-400 shadow-md group-hover:border-cyan-400 transition-colors duration-300"
                  initial={{ scale: 0.5, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", delay: index * 0.15 }}
                >
                  <Briefcase className="w-3.5 h-3.5" />
                </motion.div>
              </div>

              {/* Responsive date (only visible on large screens to the left of the line) */}
              <div className="hidden md:block absolute -left-36 top-2 text-right w-28">
                <span className="text-xs font-mono font-semibold text-gray-500">{exp.period}</span>
              </div>

              {/* Timeline Card */}
              <motion.div
                className="glass-panel glass-panel-hover p-6 rounded-2xl relative overflow-hidden group"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ type: "spring", stiffness: 80, delay: index * 0.1 }}
              >
                {/* Accent glow on hover */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/10 transition-colors duration-300 pointer-events-none" />

                {/* Job Title / Role */}
                <h3 className="text-lg font-bold text-gray-100 group-hover:text-white transition-colors duration-200">
                  {exp.role}
                </h3>

                {/* Company & Details Row */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-2 text-sm text-gray-400">
                  <span className="font-semibold text-cyan-400">{exp.company}</span>
                  <span className="h-3 w-px bg-gray-800 hidden sm:inline" />
                  
                  {/* Location */}
                  <span className="flex items-center gap-1.5 text-xs text-gray-500">
                    <MapPin className="w-3.5 h-3.5" />
                    {exp.location}
                  </span>
                  
                  {/* Date (for mobile view, hidden on desktop) */}
                  <span className="flex items-center gap-1.5 text-xs text-gray-500 md:hidden">
                    <Calendar className="w-3.5 h-3.5" />
                    {exp.period}
                  </span>
                </div>

                {/* Bullet Points */}
                <ul className="mt-4 space-y-2.5">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx} className="text-sm text-gray-400 leading-relaxed flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-500/80 mt-1.5 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
