"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  HiUser,
  HiLockClosed,
  HiUserGroup,
  HiCheckCircle,
} from "react-icons/hi";

const steps = [
  {
    Icon: HiUser,
    title: "Client",
    desc: "Submit your project requirements and budget.",
  },
  {
    Icon: HiLockClosed,
    title: "Escrow",
    desc: "Funds are securely held in escrow.",
  },
  {
    Icon: HiUserGroup,
    title: "Freelancer",
    desc: "Matched freelancer begins working.",
  },
  {
    Icon: HiCheckCircle,
    title: "Delivery",
    desc: "Project delivered, funds released.",
  },
];

export default function EscrowWorkflow() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="escrow" className="py-20 md:py-28 bg-phantom-black" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-neon-green font-medium text-sm uppercase tracking-widest"
          >
            How It Works
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="mt-3 text-3xl md:text-4xl font-bold text-white"
          >
            Escrow-Protected Workflow
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="mt-6 flex flex-col sm:flex-row gap-4 justify-center text-gray-400 text-sm"
          >
            <p className="px-4 py-2 border border-white/10 rounded-full">
              Clients: &ldquo;Bring your freelancer, we Escrow for you.&rdquo;
            </p>
            <p className="px-4 py-2 border border-white/10 rounded-full">
              Freelancers: &ldquo;Bring your client, we Escrow for you.&rdquo;
            </p>
          </motion.div>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line - desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-electric-blue via-neon-green to-electric-blue opacity-20 -translate-y-1/2" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Step number */}
                <div className="absolute -top-3 right-4 text-5xl font-bold text-white/5">
                  0{i + 1}
                </div>

                <motion.div
                  animate={
                    inView
                      ? {
                          boxShadow: [
                            "0 0 0px rgba(0,123,255,0)",
                            "0 0 20px rgba(0,123,255,0.3)",
                            "0 0 0px rgba(0,123,255,0)",
                          ],
                        }
                      : {}
                  }
                  transition={{
                    duration: 2,
                    delay: i * 0.3,
                    repeat: Infinity,
                  }}
                  className="w-20 h-20 rounded-2xl bg-gradient-to-br from-electric-blue/20 to-neon-green/10 border border-white/10 flex items-center justify-center mb-6"
                >
                  <step.Icon className="text-electric-blue" size={36} />
                </motion.div>

                <h3 className="text-white font-bold text-lg mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-400 text-sm">{step.desc}</p>

                {/* Arrow for desktop */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 -right-4 text-electric-blue/30 text-2xl">
                    &rarr;
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Escrow badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 1 }}
          className="mt-16 flex justify-center"
        >
          <div className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-electric-blue/10 to-neon-green/10 border border-white/10 rounded-full">
            <HiLockClosed className="text-neon-green" size={20} />
            <span className="text-white text-sm font-medium">
              100% Escrow-Secured Transactions
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
