"use client";

import { motion } from "framer-motion";
import { Award, Trophy, BookOpen, FileCode, Lightbulb } from "lucide-react";
import { achievements } from "@/data/portfolio";

const achievementIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "AgriTech Hackathon": Trophy,
  "NPTEL": Award,
  "Udemy": BookOpen,
  "SQL": FileCode,
  "Patent": Lightbulb
};

const getIcon = (title: string) => {
  if (title.includes("Hackathon")) return Trophy;
  if (title.includes("NPTEL")) return Award;
  if (title.includes("Udemy") || title.includes("Bootcamp")) return BookOpen;
  if (title.includes("SQL")) return FileCode;
  if (title.includes("Patent")) return Lightbulb;
  return Award;
};

const cardVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 80, damping: 12 }
  }
};

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 bg-gray-950/20 relative">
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
            Achievements & <span className="text-gradient-primary">Certifications</span>
          </motion.h2>
          <motion.p
            className="text-gray-400 max-w-xl text-sm md:text-base mt-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Extra-curricular successes, standardized certifications, and research publication milestones.
          </motion.p>
          <motion.div
            className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full mt-6"
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: 64 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((item, index) => {
            const IconComponent = getIcon(item.title);
            const isPatent = item.title.includes("Patent");
            const isHackathon = item.title.includes("Hackathon");

            return (
              <motion.div
                key={item.title}
                className={`glass-panel glass-panel-hover p-6 rounded-2xl flex flex-col h-full border relative overflow-hidden group ${
                  isPatent
                    ? "border-amber-500/10 hover:border-amber-500/30"
                    : isHackathon
                    ? "border-cyan-500/10 hover:border-cyan-500/30"
                    : "border-white/5"
                }`}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.08 }}
              >
                {/* Background light */}
                <div
                  className={`absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl pointer-events-none transition-colors duration-300 ${
                    isPatent
                      ? "bg-amber-500/5 group-hover:bg-amber-500/10"
                      : "bg-cyan-500/5 group-hover:bg-cyan-500/10"
                  }`}
                />

                {/* Icon & Title */}
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className={`p-3 rounded-xl bg-gray-900 border transition-all duration-300 ${
                      isPatent
                        ? "border-amber-500/20 text-amber-400 group-hover:border-amber-500/40"
                        : "border-gray-800 text-cyan-400 group-hover:text-cyan-300 group-hover:border-cyan-500/30"
                    }`}
                  >
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-gray-200 group-hover:text-white transition-colors duration-200 leading-snug">
                      {item.title}
                    </h3>
                    {item.issuer && (
                      <span className="inline-block text-xs font-semibold text-gray-500 font-mono mt-1">
                        {item.issuer}
                      </span>
                    )}
                  </div>
                </div>

                {/* Description */}
                {item.description && (
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mt-auto pt-2 text-justify sm:text-left">
                    {item.description}
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
