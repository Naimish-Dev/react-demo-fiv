"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";

const stats = [
  { value: 200, suffix: "+", label: "Projects Delivered" },
  { value: 50, suffix: "+", label: "Freelancers" },
  { value: 98, suffix: "%", label: "Satisfaction" },
];

const partnerLogos = [
  "TechCorp",
  "DesignLab",
  "GrowthCo",
  "MediaHive",
  "StartupX",
  "CloudNine",
];

export default function WhyChooseUs() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section className="relative py-20 md:py-28 overflow-hidden" ref={ref}>
      {/* Electric Blue gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-electric-blue via-blue-600 to-electric-blue" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(57,255,20,0.15)_0%,_transparent_50%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="text-3xl md:text-4xl font-bold text-white"
          >
            Why Choose FreelanceHub
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="mt-4 text-white/80 max-w-xl mx-auto"
          >
            Trusted by businesses worldwide for our quality, reliability, and
            transparency.
          </motion.p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="text-center"
            >
              <div className="text-5xl md:text-6xl font-bold text-white mb-2">
                {inView && (
                  <CountUp
                    end={stat.value}
                    duration={2.5}
                    suffix={stat.suffix}
                  />
                )}
              </div>
              <p className="text-white/70 text-lg">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Trusted Partners */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          <p className="text-center text-white/50 text-sm uppercase tracking-widest mb-8">
            Trusted Partners
          </p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            {partnerLogos.map((logo) => (
              <div
                key={logo}
                className="px-6 py-3 bg-white/10 backdrop-blur-sm rounded-lg border border-white/10 text-white/60 font-semibold text-sm hover:text-white hover:bg-white/20 transition-all duration-300"
              >
                {logo}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
