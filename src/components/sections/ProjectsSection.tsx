"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface Project {
  title: string;
  description: string;
  image: string;
  tech: string[];
  link: string;
}

export const projects: Project[] = [
  {
    title: "E-Commerce Platform",
    description: "Modern e-commerce solution with real-time inventory and seamless checkout experience.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
    tech: ["Next.js", "Stripe", "PostgreSQL", "Tailwind"],
    link: "#",
  },
  {
    title: "AI Dashboard",
    description: "Interactive analytics dashboard with real-time data visualization and AI-powered insights.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    tech: ["React", "D3.js", "Node.js", "WebSocket"],
    link: "#",
  },
  {
    title: "Mobile Banking App",
    description: "Secure mobile banking application with biometric authentication and instant transfers.",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop",
    tech: ["React Native", "Firebase", "Node.js"],
    link: "#",
  },
  {
    title: "UI Component Library",
    description: "Reusable component library with 50+ modern UI components and comprehensive documentation.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
    tech: ["React", "Storybook", "TypeScript", "Tailwind"],
    link: "#",
  },
  {
    title: "Portfolio Redesign",
    description: "Complete portfolio redesign with modern aesthetics, smooth animations, and enhanced UX.",
    image: "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=800&h=600&fit=crop",
    tech: ["Next.js", "Framer Motion", "Three.js", "Vercel"],
    link: "#",
  },
  {
    title: "Dashboard UI Kit",
    description: "Comprehensive dashboard UI kit with 100+ screens, charts, and data visualization components.",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=600&fit=crop",
    tech: ["React", "D3.js", "Figma", "Sass"],
    link: "#",
  },
];

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-6xl w-full">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
        >
          Featured Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ 
                y: -10, 
                rotateY: 5,
                rotateX: -5,
                boxShadow: "0 20px 40px rgba(168,85,247,0.3)" 
              }}
              onClick={() => setSelectedProject(project)}
              className="glass p-6 cursor-pointer transition-all hover:border-purple-500/50 perspective-1000"
              style={{ transformStyle: "preserve-3d" }}
            >
                <div className="w-full h-48 rounded-lg mb-4 overflow-hidden bg-zinc-800 flex items-center justify-center transform-style-preserve-3d relative">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                />
              </div>
               <h3 className="text-xl font-semibold mb-2 text-zinc-100 transform transition-transform duration-300 hover:translate-z-10">{project.title}</h3>
              <p className="text-zinc-400 text-sm mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span key={tech} className="px-2 py-1 text-xs glass rounded border border-zinc-700/50">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="glass max-w-2xl w-full p-8 rounded-2xl"
            >
              <h3 className="text-2xl font-bold mb-4">{selectedProject.title}</h3>
              <p className="text-zinc-300 mb-6">{selectedProject.description}</p>
              <button
                onClick={() => setSelectedProject(null)}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
