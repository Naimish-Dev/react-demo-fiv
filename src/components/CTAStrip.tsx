"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Link from "next/link";

export default function CTAStrip() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section id="cta" className="relative py-20 md:py-28 overflow-hidden" ref={ref}>
      {/* Gradient background: Electric Blue → Neon Green */}
      <div className="absolute inset-0 bg-gradient-to-r from-electric-blue to-neon-green" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_30%,_rgba(0,0,0,0.2)_100%)]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6"
        >
          Work with us — Freelancers & Clients welcome.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="text-white/80 text-lg mb-10 max-w-xl mx-auto"
        >
          Whether you need expert freelancers or want to join our network, we
          have a place for you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="#"
            className="px-8 py-4 bg-white text-phantom-black font-semibold rounded-full text-lg hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all duration-300 hover:scale-105"
          >
            Hire Now
          </Link>
          <Link
            href="#"
            className="px-8 py-4 bg-phantom-black/20 backdrop-blur-sm border-2 border-white text-white font-semibold rounded-full text-lg hover:bg-phantom-black/40 transition-all duration-300 hover:scale-105"
          >
            Apply as Freelancer
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
