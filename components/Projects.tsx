"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X, Info, Layers } from "lucide-react";
import { Github } from "@/components/icons";
import { projects, Project } from "@/data/portfolio";

const filters = ["All", "Computer Vision", "LLM/RAG", "Deep Learning"];

export default function Projects() {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  // Filter projects based on choice
  const filteredProjects = selectedFilter === "All"
    ? projects
    : projects.filter((project) => project.category === selectedFilter);

  // Prevent scroll when modal is open
  useEffect(() => {
    if (activeProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [activeProject]);

  return (
    <section id="projects" className="py-24 bg-gray-950/40 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <motion.h2
            className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            Featured <span className="text-gradient-primary">Projects</span>
          </motion.h2>
          <motion.p
            className="text-gray-400 max-w-xl text-sm md:text-base mt-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            A compilation of machine learning, deep learning, computer vision, and local generative AI systems.
          </motion.p>
          <motion.div
            className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full mt-6"
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: 64 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-16">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 ${selectedFilter === filter
                  ? "bg-cyan-500 text-white shadow-lg shadow-cyan-500/20"
                  : "bg-gray-900/60 border border-gray-800 text-gray-400 hover:text-white hover:border-gray-700"
                }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="glass-panel glass-panel-hover p-6 rounded-2xl flex flex-col justify-between h-full border border-white/5 relative overflow-hidden group"
              >
                {/* Accent design */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/10 transition-colors duration-300 pointer-events-none" />

                <div>
                  {/* Category Header */}
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold tracking-widest text-cyan-400 uppercase mb-3">
                    <Layers className="w-3 h-3" />
                    {project.category}
                  </span>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-gray-100 group-hover:text-white mb-3 transition-colors duration-200">
                    {project.title}
                  </h3>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 text-[10px] font-mono rounded bg-gray-900 border border-gray-800 text-gray-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Short Summary */}
                  <p className="text-sm text-gray-400 leading-relaxed mb-6">
                    {project.summary}
                  </p>
                </div>

                {/* Footer Buttons */}
                <div className="flex items-center justify-between gap-4 mt-auto pt-4 border-t border-white/5">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    <Github className="w-4 h-4" />
                    Source Code
                  </a>

                  <button
                    onClick={() => setActiveProject(project)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-950/40 border border-cyan-800/30 text-xs font-semibold text-cyan-300 hover:bg-cyan-500 hover:text-white hover:border-transparent transition-all duration-300"
                  >
                    <Info className="w-3.5 h-3.5" />
                    Details
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Details Modal */}
        <AnimatePresence>
          {activeProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Overlay */}
              <motion.div
                className="absolute inset-0 bg-black/80 backdrop-blur-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveProject(null)}
              />

              {/* Modal Card */}
              <motion.div
                className="glass-panel w-full max-w-2xl rounded-3xl overflow-hidden relative z-10 border border-white/10 flex flex-col max-h-[85vh]"
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", duration: 0.5 }}
              >
                {/* Header */}
                <div className="p-6 border-b border-white/5 flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-semibold tracking-wider text-cyan-400 uppercase">
                      {activeProject.category}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                      {activeProject.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setActiveProject(null)}
                    className="p-1.5 rounded-lg bg-gray-900 border border-gray-800 text-gray-400 hover:text-white hover:border-gray-700 transition-colors duration-200"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Content Area (Scrollable) */}
                <div className="p-6 overflow-y-auto space-y-6 flex-1 custom-scrollbar">
                  {/* Tech stack */}
                  <div>
                    <h4 className="text-xs font-mono font-semibold text-gray-500 uppercase tracking-wider mb-2.5">
                      Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {activeProject.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 text-xs font-mono rounded-lg bg-gray-900 border border-gray-800 text-gray-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Problem */}
                  <div>
                    <h4 className="text-xs font-mono font-semibold text-gray-500 uppercase tracking-wider mb-2">
                      The Problem
                    </h4>
                    <p className="text-sm text-gray-300 leading-relaxed text-justify sm:text-left">
                      {activeProject.problem}
                    </p>
                  </div>

                  {/* Approach */}
                  <div>
                    <h4 className="text-xs font-mono font-semibold text-gray-500 uppercase tracking-wider mb-2">
                      Approach & Implementation
                    </h4>
                    <p className="text-sm text-gray-300 leading-relaxed text-justify sm:text-left">
                      {activeProject.approach}
                    </p>
                  </div>

                  {/* Key Features */}
                  <div>
                    <h4 className="text-xs font-mono font-semibold text-gray-500 uppercase tracking-wider mb-3">
                      Key Features
                    </h4>
                    <ul className="space-y-2">
                      {activeProject.features.map((feature, index) => (
                        <li key={index} className="text-sm text-gray-300 leading-relaxed flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0 animate-pulse" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="p-6 border-t border-white/5 bg-gray-950/40 flex items-center justify-end">
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 border border-gray-800 hover:border-cyan-400 hover:bg-cyan-950/15 text-white font-medium rounded-xl text-sm transition-all duration-300"
                  >
                    <Github className="w-4 h-4" />
                    Explore Repository
                    <ExternalLink className="w-3.5 h-3.5 text-gray-500" />
                  </a>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
