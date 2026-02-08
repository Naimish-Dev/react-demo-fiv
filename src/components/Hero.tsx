"use client";

import { motion } from "framer-motion";
import {
  HiCode,
  HiPencilAlt,
  HiSpeakerphone,
  HiColorSwatch,
} from "react-icons/hi";
import Link from "next/link";

const floatingIcons = [
  { Icon: HiCode, label: "Development", x: "10%", y: "20%" },
  { Icon: HiColorSwatch, label: "Design", x: "80%", y: "15%" },
  { Icon: HiSpeakerphone, label: "Marketing", x: "75%", y: "70%" },
  { Icon: HiPencilAlt, label: "Writing", x: "15%", y: "75%" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 md:pt-20"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-phantom-black">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,123,255,0.15)_0%,_transparent_70%)]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-electric-blue/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-green/5 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Floating service icons */}
      {floatingIcons.map(({ Icon, label, x, y }, i) => (
        <motion.div
          key={label}
          className="absolute hidden md:flex flex-col items-center gap-1 text-white/20"
          style={{ left: x, top: y }}
          animate={{
            y: [0, -15, 0],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5,
          }}
        >
          <Icon size={36} />
          <span className="text-xs">{label}</span>
        </motion.div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight"
        >
          Your On-Demand{" "}
          <span className="bg-gradient-to-r from-electric-blue to-neon-green bg-clip-text text-transparent">
            Freelancer Agency
          </span>
          .
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-6 text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto"
        >
          We unite top freelancers under one roof — flexible, fast,
          escrow-protected.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="#cta"
            className="px-8 py-4 bg-electric-blue text-white font-semibold rounded-full text-lg hover:shadow-[0_0_30px_rgba(0,123,255,0.4)] transition-all duration-300 hover:scale-105"
          >
            Start Your Project
          </Link>
          <Link
            href="#cta"
            className="px-8 py-4 border border-white/20 text-white font-semibold rounded-full text-lg hover:border-neon-green hover:text-neon-green transition-all duration-300"
          >
            Apply as Freelancer
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex items-start justify-center p-1.5">
          <div className="w-1.5 h-3 bg-electric-blue rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
