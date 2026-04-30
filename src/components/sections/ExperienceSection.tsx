"use client";

import { motion } from "framer-motion";

interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  description: string;
  tech: string[];
}

const experiences: ExperienceItem[] = [
  {
    title: "Senior Full Stack Developer",
    company: "Tech Corp",
    period: "2023 - Present",
    description:
      "Leading development of scalable web applications, mentoring junior developers, and architecting cloud-native solutions.",
    tech: ["Next.js", "AWS", "GraphQL", "PostgreSQL"],
  },
  {
    title: "Full Stack Developer",
    company: "StartupXYZ",
    period: "2021 - 2023",
    description:
      "Built and deployed multiple client projects, implemented CI/CD pipelines, and optimized application performance.",
    tech: ["React", "Node.js", "MongoDB", "Docker"],
  },
  {
    title: "Frontend Developer",
    company: "WebAgency",
    period: "2019 - 2021",
    description:
      "Developed responsive web applications, collaborated with designers, and improved user experience metrics.",
    tech: ["React", "TypeScript", "Sass", "REST API"],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-4xl w-full">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
        >
          Experience
        </motion.h2>

        <div className="relative">
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-zinc-800" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className={`relative mb-12 md:w-1/2 ${index % 2 === 0 ? "md:pr-8 md:ml-0" : "md:pl-8 md:ml-auto"}`}
            >
              <div className="glass p-6 hover:border-blue-500/50 transition-colors">
                <div className="absolute -left-2 md:left-auto md:-right-2 top-6 w-4 h-4 bg-blue-500 rounded-full border-4 border-[#0a0a0f]" />
                <h3 className="text-xl font-semibold text-zinc-100 mb-1">{exp.title}</h3>
                <p className="text-blue-400 text-sm mb-2">
                  {exp.company} • {exp.period}
                </p>
                <p className="text-zinc-400 text-sm mb-4">{exp.description}</p>
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((tech) => (
                    <span key={tech} className="px-2 py-1 text-xs glass rounded border border-zinc-700/50">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
