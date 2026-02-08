"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";

const testimonials = [
  {
    type: "Client",
    name: "Sarah Johnson",
    role: "CEO, TechStart Inc.",
    quote:
      "FreelanceHub transformed our digital presence. The escrow system gave us confidence, and the freelancer matched to our project was exceptional.",
    avatar: "SJ",
  },
  {
    type: "Freelancer",
    name: "Michael Chen",
    role: "Full-Stack Developer",
    quote:
      "As a freelancer, this platform ensures I get paid on time every time. The project management tools and escrow protection are game-changers.",
    avatar: "MC",
  },
  {
    type: "Client",
    name: "Emily Rodriguez",
    role: "Marketing Director, GrowthCo",
    quote:
      "We needed a complete rebrand on a tight timeline. FreelanceHub connected us with a designer who delivered beyond expectations in record time.",
    avatar: "ER",
  },
  {
    type: "Freelancer",
    name: "David Park",
    role: "UI/UX Designer",
    quote:
      "The quality of clients on this platform is outstanding. Projects are well-scoped, communication is clear, and payment is always protected.",
    avatar: "DP",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () =>
    setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () =>
    setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-electric-blue font-medium text-sm uppercase tracking-widest">
            Testimonials
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-phantom-black">
            What People Say
          </h2>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="text-center"
            >
              {/* Type badge */}
              <div className="flex justify-center mb-6">
                <span
                  className={`px-4 py-1 rounded-full text-xs font-medium ${
                    testimonials[current].type === "Client"
                      ? "bg-electric-blue/10 text-electric-blue"
                      : "bg-neon-green/10 text-green-700"
                  }`}
                >
                  {testimonials[current].type}
                </span>
              </div>

              {/* Avatar */}
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-electric-blue to-neon-green flex items-center justify-center">
                  <span className="text-phantom-black font-bold text-lg">
                    {testimonials[current].avatar}
                  </span>
                </div>
              </div>

              {/* Quote */}
              <blockquote className="text-dark-gray text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-6">
                &ldquo;{testimonials[current].quote}&rdquo;
              </blockquote>

              {/* Name & Role */}
              <p className="text-phantom-black font-semibold">
                {testimonials[current].name}
              </p>
              <p className="text-medium-gray text-sm">
                {testimonials[current].role}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <div className="flex justify-center gap-4 mt-10">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-dark-gray hover:text-neon-green hover:border-neon-green transition-colors"
              aria-label="Previous testimonial"
            >
              <HiChevronLeft size={24} />
            </button>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-dark-gray hover:text-neon-green hover:border-neon-green transition-colors"
              aria-label="Next testimonial"
            >
              <HiChevronRight size={24} />
            </button>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === current
                    ? "w-8 bg-electric-blue"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
