"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="glass max-w-4xl w-full p-8 md:p-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          About Me
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <p className="text-zinc-300 leading-relaxed mb-4">
              I'm a passionate Frontend Developer and UI Designer with 6+ years of experience creating stunning web applications. My expertise lies in translating complex design concepts into clean, functional code while maintaining pixel-perfect accuracy.
            </p>
            <p className="text-zinc-400 leading-relaxed">
              I bridge the gap between design and development, ensuring that every user interface is both beautiful and performant across all devices.
            </p>
          </div>
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-zinc-400 mb-2">CORE TECHNOLOGIES</h3>
              <div className="flex flex-wrap gap-2">
                {["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Node.js", "Git", "Figma"].map(
                  (skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 glass text-sm rounded-full border border-zinc-700/50"
                    >
                      {skill}
                    </span>
                  )
                )}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-zinc-400 mb-2">LOCATION</h3>
              <p className="text-zinc-300">San Francisco, CA</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
