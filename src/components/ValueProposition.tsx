"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  HiShieldCheck,
  HiEye,
  HiBadgeCheck,
  HiLightningBolt,
} from "react-icons/hi";

const values = [
  {
    Icon: HiShieldCheck,
    title: "Escrow Secured",
    desc: "Payments held safely until project milestones are met.",
  },
  {
    Icon: HiEye,
    title: "Transparent Workflows",
    desc: "Track every step of your project in real-time.",
  },
  {
    Icon: HiBadgeCheck,
    title: "Top Freelancers, Verified",
    desc: "Every freelancer is vetted and skill-assessed.",
  },
  {
    Icon: HiLightningBolt,
    title: "Fast Turnaround",
    desc: "Get results quickly with our efficient pipeline.",
  },
];

export default function ValueProposition() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section className="py-16 md:py-20 bg-phantom-black" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="flex flex-col items-center text-center gap-3"
            >
              <div className="w-14 h-14 rounded-xl bg-electric-blue/10 flex items-center justify-center">
                <item.Icon className="text-electric-blue" size={28} />
              </div>
              <h3 className="text-white font-semibold text-lg">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
