"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const projects = [
  {
    title: "E-Commerce Platform",
    category: "Web Development",
    color: "from-electric-blue to-blue-800",
  },
  {
    title: "Brand Identity Suite",
    category: "Design & Branding",
    color: "from-purple-600 to-electric-blue",
  },
  {
    title: "SEO Growth Strategy",
    category: "SEO & Marketing",
    color: "from-neon-green/80 to-teal-700",
  },
  {
    title: "Content Automation Pipeline",
    category: "Content Automation",
    color: "from-orange-500 to-red-600",
  },
];

export default function Portfolio() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="portfolio" className="py-20 md:py-28 bg-ghost-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-electric-blue font-medium text-sm uppercase tracking-widest"
          >
            Our Work
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="mt-3 text-3xl md:text-4xl font-bold text-phantom-black"
          >
            Featured Projects
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="mt-4 text-medium-gray max-w-2xl mx-auto"
          >
            A showcase of successful collaborations delivered through our
            freelancer network.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group relative h-64 md:h-80 rounded-2xl overflow-hidden cursor-pointer"
            >
              {/* Gradient background as placeholder */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.color}`}
              />

              {/* Mockup pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-6 left-6 right-6 h-4 bg-white/30 rounded" />
                <div className="absolute top-14 left-6 w-1/2 h-3 bg-white/20 rounded" />
                <div className="absolute top-20 left-6 w-2/3 h-3 bg-white/15 rounded" />
                <div className="absolute bottom-16 left-6 right-6 h-20 bg-white/10 rounded-lg" />
              </div>

              {/* Parallax slow float effect */}
              <motion.div
                className="absolute inset-0"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
              />

              {/* Dark overlay on hover */}
              <div className="absolute inset-0 bg-phantom-black/0 group-hover:bg-phantom-black/70 transition-all duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
                  <h3 className="text-white font-bold text-2xl mb-2">
                    {project.title}
                  </h3>
                  <span className="text-electric-blue text-sm font-medium">
                    {project.category}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
