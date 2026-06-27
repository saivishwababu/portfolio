"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { Mail, ArrowRight, Download } from "lucide-react";
import { Github, Linkedin } from "@/components/icons";
import { personalInfo } from "@/data/portfolio";

const skillBadges = [
  "Python",
  "PyTorch",
  "TensorFlow",
  "Computer Vision",
  "RAG",
  "LangChain",
  "Trustworthy AI"
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 100, damping: 15 }
  }
};

interface FloatingBadgeProps {
  skill: string;
  index: number;
  smoothX: any;
  smoothY: any;
  orbitRadius: number;
  totalBadges: number;
}

function FloatingBadge({ skill, index, smoothX, smoothY, orbitRadius, totalBadges }: FloatingBadgeProps) {
  // Calculate base angles for even distribution
  const baseAngle = (index * (360 / totalBadges) * Math.PI) / 180;

  // Add organic variation based on the index to make it feel natural and less circular
  const angleOffset = (((index * 17) % 24) - 12) * (Math.PI / 180); // +/- 12 degrees
  const radiusOffset = ((index * 23) % 40) - 20; // +/- 20px variation in radius

  const finalAngle = baseAngle + angleOffset;
  const finalRadius = orbitRadius + radiusOffset;

  const x = Math.cos(finalAngle) * finalRadius;
  const y = Math.sin(finalAngle) * finalRadius;

  // Determine custom depth parallax factor (background/different elements shift by different amounts)
  const depthFactor = 20 + ((index * 13) % 25); // 20px to 45px translation range

  // Map smoothX and smoothY (ranging from -0.5 to 0.5) to translate coordinates
  const finalX = useTransform(smoothX, (val: number) => `calc(${x + val * depthFactor}px - 50%)`);
  const finalY = useTransform(smoothY, (val: number) => `calc(${y + val * depthFactor}px - 50%)`);

  // Float keyframe variations
  const floatX = [0, ((index * 6) % 12) - 6, 0];
  const floatY = [0, ((index * 8) % 16) - 8, 0];

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        x: finalX,
        y: finalY,
        left: "50%",
        top: "50%",
        zIndex: 30 + (index % 3),
      }}
    >
      <motion.div
        className="pointer-events-auto px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl bg-gray-900/95 border border-[#1f2937] text-gray-300 hover:text-white shadow-lg backdrop-blur-sm cursor-default hover:bg-gray-900"
        animate={{
          x: floatX,
          y: floatY,
        }}
        transition={{
          duration: 4.5 + (index % 4),
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.15,
        }}
        whileHover={{
          scale: 1.12,
          borderColor: "rgba(34, 211, 238, 0.6)",
          boxShadow: "0 10px 25px -5px rgba(6, 182, 212, 0.25), 0 0 12px 2px rgba(6, 182, 212, 0.15)",
        }}
      >
        {skill}
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const [orbitRadius, setOrbitRadius] = useState(135);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 60, damping: 20 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 640) {
        setOrbitRadius(185);
      } else {
        setOrbitRadius(135);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-grid-pattern"
    >
      {/* Decorative Radial Lights */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-cyan-500/10 blur-[120px] animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 rounded-full bg-blue-500/10 blur-[120px] animate-pulse-slow pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Text Content */}
        <motion.div
          className="lg:col-span-7 flex flex-col justify-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Greeting Badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 bg-cyan-950/40 border border-cyan-800/30 px-4 py-1.5 rounded-full w-fit mb-6">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-xs font-semibold text-cyan-300 tracking-wider uppercase font-mono">Available for internships & RA roles</span>
          </motion.div>

          {/* Name & Title */}
          <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-4 leading-tight">
            Hi, I&apos;m <span className="text-gradient-primary">{personalInfo.name}</span>
          </motion.h1>

          <motion.h2 variants={itemVariants} className="text-xl sm:text-2xl font-semibold text-gray-200 mb-6 font-sans">
            {personalInfo.title}
          </motion.h2>

          {/* Subtitle / Intro */}
          <motion.p variants={itemVariants} className="text-base sm:text-lg text-gray-400 leading-relaxed mb-8 max-w-2xl">
            {personalInfo.subtitle}
          </motion.p>

          {/* Action Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-8">
            <button
              onClick={() => scrollToSection("projects")}
              className="flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-medium rounded-xl shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              View Projects
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={personalInfo.cvPath}
              download="Sai_Vishwa_Babu_CV.pdf"
              className="flex items-center justify-center gap-2 px-6 py-3.5 bg-gray-900 border border-gray-800 hover:bg-gray-800/80 hover:border-gray-700 text-white font-medium rounded-xl transition-all duration-300"
            >
              <Download className="w-4 h-4" />
              Download CV
            </a>

            <button
              onClick={() => scrollToSection("contact")}
              className="flex items-center justify-center gap-2 px-6 py-3.5 bg-transparent border border-gray-800 hover:bg-gray-900/40 hover:border-gray-700 text-gray-300 hover:text-white font-medium rounded-xl transition-all duration-300"
            >
              Contact Me
            </button>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={itemVariants} className="flex items-center gap-5">
            <span className="text-xs font-mono tracking-wider text-gray-500 uppercase">Connect:</span>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-gray-900 border border-gray-800 hover:border-cyan-500/50 hover:bg-cyan-950/20 text-gray-400 hover:text-cyan-400 transition-all duration-300"
              aria-label="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-gray-900 border border-gray-800 hover:border-cyan-500/50 hover:bg-cyan-950/20 text-gray-400 hover:text-cyan-400 transition-all duration-300"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-2.5 rounded-lg bg-gray-900 border border-gray-800 hover:border-cyan-500/50 hover:bg-cyan-950/20 text-gray-400 hover:text-cyan-400 transition-all duration-300"
              aria-label="Send Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </motion.div>
        </motion.div>

        {/* Right Animated Skill Cloud / Interactive Area */}
        <motion.div
          className="lg:col-span-5 flex items-center justify-center select-none"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", delay: 0.4, duration: 1.2 }}
        >
          {/* Main interactive tracking container */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] flex items-center justify-center cursor-default"
          >
            {/* Outer spinning dash border */}
            <div className="absolute inset-0 rounded-full border border-dashed border-gray-800 animate-[spin_60s_linear_infinite]" />
            <div className="absolute inset-10 sm:inset-12 rounded-full border border-dashed border-cyan-500/10 animate-[spin_40s_linear_infinite]" />
            <div className="absolute inset-20 sm:inset-24 rounded-full border border-solid border-white/5" />

            {/* Center Core - Profile Photo */}
            <motion.div
              className="absolute w-44 h-44 sm:w-52 sm:h-52 rounded-full p-1 bg-gradient-to-tr from-cyan-500 via-blue-500 to-indigo-500 shadow-2xl shadow-cyan-500/30 flex items-center justify-center glow-point z-20 cursor-pointer overflow-hidden group"
              whileHover={{ scale: 1.06 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
              <div className="w-full h-full rounded-full overflow-hidden bg-gray-950 relative border-2 border-gray-950/80">
                <Image
                  src="/profile-v2.png"
                  alt={personalInfo.name}
                  fill
                  sizes="(max-width: 640px) 176px, 208px"
                  className="object-cover object-center scale-[1.05] transition-transform duration-500 group-hover:scale-[1.12]"
                  priority
                />
                {/* Subtle premium glass overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/40 via-transparent to-transparent pointer-events-none" />
              </div>
            </motion.div>

            {/* Skill Badges Orbiting / Floating */}
            {skillBadges.map((skill, index) => (
              <FloatingBadge
                key={skill}
                skill={skill}
                index={index}
                smoothX={smoothX}
                smoothY={smoothY}
                orbitRadius={orbitRadius}
                totalBadges={skillBadges.length}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
