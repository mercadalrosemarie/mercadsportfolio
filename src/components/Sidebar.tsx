import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";
import { projects } from "@/components/sections/ProjectsSection";
import profileImage from "@/images/mercafal.jpg";

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Sidebar({ activeSection, setActiveSection }: SidebarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedFolders, setExpandedFolders] = useState<string[]>(["skills", "projects"]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => { setIsMounted(true); }, []);

  const menuItems = [
    { id: "home", label: "home.jsx", icon: "📄", type: "file" as const },
    { id: "about", label: "about.md", icon: "📝", type: "file" as const },
    {
      id: "skills",
      label: "skills",
      icon: "📁",
      type: "folder" as const,
      children: [{ id: "toolkit", label: "toolkit.jsx", icon: "⚡", type: "file" as const }],
    },
    {
      id: "projects",
      label: "projects",
      icon: "📁",
      type: "folder" as const,
      children: projects.map((project, index) => ({
        id: `proj${String(index + 1).padStart(2, '0')}`,
        label: `proj${String(index + 1).padStart(2, '0')}.jsx`,
        icon: "📄",
        type: "file" as const
      })),
    },
    { id: "experience", label: "experience.md", icon: "📝", type: "file" as const },
    { id: "contact", label: "contact.jsx", icon: "📄", type: "file" as const },
  ];

  const toggleFolder = (folderId: string) => {
    setExpandedFolders((prev) =>
      prev.includes(folderId) ? prev.filter((id) => id !== folderId) : [...prev, folderId]
    );
  };

  const handleClick = (id: string, parentId?: string) => {
    const targetId = parentId || id;
    setActiveSection(targetId);
    document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
    if (window.innerWidth < 768) setIsMobileMenuOpen(false);
  };

  const isItemActive = (item: typeof menuItems[0]) => {
    if (item.type === "file") {
      return activeSection === item.id;
    }
    if (item.type === "folder") {
      if (activeSection === item.id) return true;
      if (item.children?.some(child => activeSection === child.id || activeSection === item.id)) return true;
      return false;
    }
    return false;
  };

  if (!isMounted) return null;

  return (
    <>
       <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="fixed top-4 left-4 z-50 md:hidden glass p-2 rounded-lg hover:border-blue-500/50 transition-colors"
        aria-label="Toggle menu"
      >
        <div className={`w-6 h-0.5 bg-zinc-200 mb-1 transition-transform ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
        <div className={`w-6 h-0.5 bg-zinc-200 mb-1 transition-opacity ${isMobileMenuOpen ? 'opacity-0' : ''}`} />
        <div className={`w-6 h-0.5 bg-zinc-200 transition-transform ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
      </button>

      <AnimatePresence>
        {(isMobileMenuOpen || window.innerWidth >= 768) && (
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed md:sticky top-0 left-0 h-screen w-64 glass-sidebar z-40 flex flex-col overflow-hidden"
          >
            <div className="p-6 border-b border-zinc-800/50">
              <div className="w-16 h-16 rounded-full mx-auto mb-3 overflow-hidden border-2 border-purple-500/50 bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-xl relative">
                <Image
                  src={profileImage}
                  alt="Rose Marie D. Mercadal"
                  width={64}
                  height={64}
                  className="object-cover w-full h-full"
                  priority
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                  }}
                />
              </div>
              <h2 className="text-center font-semibold text-zinc-100">Rose Marie D. Mercadal</h2>
              <p className="text-center text-xs text-zinc-500 mt-1 font-mono">PORTFOLIO</p>
            </div>

            <nav className="flex-1 overflow-y-auto p-3 scrollbar-thin">
              {menuItems.map((item) => (
                <div key={item.id}>
                  <motion.button
                    onClick={() => {
                      if (item.type === "folder") {
                        toggleFolder(item.id);
                      } else {
                        handleClick(item.id);
                      }
                    }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full text-left px-3 py-2 rounded-lg mb-1 flex items-center gap-2 transition-all ${
                      isItemActive(item)
                        ? "bg-blue-500/20 border-l-2 border-blue-500 text-blue-400"
                        : "hover:bg-white/5 text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    <span className="text-sm">{item.icon}</span>
                    <span className="text-sm font-mono">{item.label}</span>
                    {item.type === "folder" && (
                      <span className="ml-auto text-xs text-zinc-500">
                        {expandedFolders.includes(item.id) ? "▼" : "▶"}
                      </span>
                    )}
                  </motion.button>

                  {item.type === "folder" && expandedFolders.includes(item.id) && item.children && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="ml-4 border-l border-zinc-800/50 overflow-hidden"
                    >
                       {item.children.map((child) => (
                          <motion.button
                            key={child.id}
                            onClick={() => handleClick(item.id)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`w-full text-left px-3 py-1.5 rounded-lg mb-0.5 flex items-center gap-2 transition-all ${
                              activeSection === item.id
                                ? "bg-blue-500/20 text-blue-400"
                                : "hover:bg-white/5 text-zinc-500 hover:text-zinc-300"
                            }`}
                          >
                           <span className="text-sm">{child.icon}</span>
                           <span className="text-sm font-mono">{child.label}</span>
                         </motion.button>
                       ))}
                    </motion.div>
                  )}
                </div>
              ))}
            </nav>

            <div className="p-4 border-t border-zinc-800/50 text-center">
              <p className="text-xs text-zinc-600 font-mono">© 2026 Rose Marie</p>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
