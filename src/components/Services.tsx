"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { HiCode, HiDocumentText, HiTrendingUp, HiColorSwatch } from "react-icons/hi";

const services = [
  {
    Icon: HiCode,
    title: "Web Development",
    desc: "Custom websites, web apps, and e-commerce platforms built with modern technologies and best practices.",
  },
  {
    Icon: HiDocumentText,
    title: "Content Automation",
    desc: "AI-powered content creation, scheduling, and distribution pipelines that scale your messaging.",
  },
  {
    Icon: HiTrendingUp,
    title: "SEO & Marketing",
    desc: "Data-driven strategies to increase visibility, drive traffic, and convert leads into customers.",
  },
  {
    Icon: HiColorSwatch,
    title: "Design & Branding",
    desc: "Compelling visual identities, UI/UX design, and brand strategies that resonate with your audience.",
  },
];

export default function Services() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="services" className="py-20 md:py-28 bg-ghost-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-electric-blue font-medium text-sm uppercase tracking-widest"
          >
            What We Offer
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="mt-3 text-3xl md:text-4xl font-bold text-phantom-black"
          >
            Our Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="mt-4 text-medium-gray max-w-2xl mx-auto"
          >
            We offer end-to-end digital solutions through our curated network of
            verified freelance professionals.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group bg-white rounded-2xl p-8 border border-gray-100 hover:border-electric-blue/50 hover:shadow-[0_0_30px_rgba(0,123,255,0.1)] hover:scale-[1.02] transition-all duration-300 cursor-pointer"
            >
              <div className="w-14 h-14 rounded-xl bg-electric-blue/10 flex items-center justify-center mb-6 group-hover:bg-electric-blue/20 transition-colors">
                <service.Icon className="text-electric-blue" size={28} />
              </div>
              <h3 className="text-phantom-black font-bold text-xl mb-3">
                {service.title}
              </h3>
              <p className="text-medium-gray text-sm leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
