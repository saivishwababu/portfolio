"use client";

import { Mail } from "lucide-react";
import { Github, Linkedin } from "@/components/icons";
import { personalInfo } from "@/data/portfolio";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="bg-gray-950 py-12 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Logo / Name */}
        <div className="flex flex-col items-center md:items-start space-y-1">
          <a
            href="#home"
            onClick={scrollToTop}
            className="text-md font-bold tracking-tight text-white hover:text-cyan-400 transition-colors duration-300"
          >
            Sai <span className="text-gradient-primary">Vishwa Babu</span>
          </a>
          <p className="text-xs text-gray-500 font-mono">Saarbrücken, Germany</p>
        </div>

        {/* Short Text */}
        <p className="text-xs text-gray-500 text-center md:text-left max-w-xs font-sans leading-relaxed">
          M.Sc. Data Science and Artificial Intelligence Student at Saarland University. Focused on Computer Vision, Trustworthy AI, and LLM systems.
        </p>

        {/* Socials */}
        <div className="flex items-center gap-4">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-gray-900 border border-gray-800 hover:border-cyan-500/50 hover:bg-cyan-950/20 text-gray-400 hover:text-cyan-400 transition-all duration-300"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-gray-900 border border-gray-800 hover:border-cyan-500/50 hover:bg-cyan-950/20 text-gray-400 hover:text-cyan-400 transition-all duration-300"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="p-2 rounded-lg bg-gray-900 border border-gray-800 hover:border-cyan-500/50 hover:bg-cyan-950/20 text-gray-400 hover:text-cyan-400 transition-all duration-300"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 my-6 h-px bg-white/5" />

      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-gray-600 font-mono">
        <p>© {currentYear} Sai Vishwa Babu. All rights reserved.</p>
        <p>Built with Next.js, Tailwind CSS & Framer Motion</p>
      </div>
    </footer>
  );
}
