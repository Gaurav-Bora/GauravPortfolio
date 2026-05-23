import { useState, useEffect } from 'react';
import { Menu, X, Terminal, Briefcase, Code, FolderGit2, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: "Core", href: "#hero", icon: Terminal },
  { name: "Timeline", href: "#experience", icon: Briefcase },
  { name: "Mission Control", href: "#projects", icon: FolderGit2 },
  { name: "Skills", href: "#skills", icon: Code },
  { name: "Credentials", href: "#credentials", icon: GraduationCap }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple active section detection
      const sections = navLinks.map(link => link.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "py-3 bg-cyber-dark/80 backdrop-blur-md border-b border-cyber-teal/10 shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
          : "py-5 bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Logo / Profile Anchor */}
          <a
            href="#hero"
            onClick={(e) => handleClick(e, "#hero")}
            className="flex items-center space-x-2 group focus:outline-none"
          >
            <div className="relative w-8 h-8 rounded-lg bg-gradient-to-br from-cyber-teal to-cyber-blue flex items-center justify-center font-mono font-bold text-cyber-dark text-lg shadow-neon-teal/40 group-hover:scale-105 transition-transform duration-300">
              GB
              <div className="absolute -inset-[1px] bg-gradient-to-br from-cyber-teal to-cyber-blue rounded-lg blur-sm opacity-50 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="hidden sm:block">
              <span className="font-mono text-sm font-semibold tracking-wider text-glow-teal text-cyber-teal">
                GAURAV_BORA
              </span>
              <span className="font-mono text-[10px] text-gray-500 block leading-none">
                SYSTEMS_DEV_v2.0
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md font-mono text-xs tracking-wider uppercase transition-all duration-300 ${
                    isActive
                      ? "text-cyber-teal bg-cyber-teal/5 border border-cyber-teal/20 shadow-neon-teal/10"
                      : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? "text-cyber-teal" : "text-gray-400"}`} />
                  <span>{link.name}</span>
                </a>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/5 border border-transparent hover:border-cyber-teal/20 transition-all focus:outline-none"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden border-b border-cyber-teal/10 bg-cyber-dark/95 backdrop-blur-lg overflow-hidden"
          >
            <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleClick(e, link.href)}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-md font-mono text-sm tracking-wider uppercase transition-all ${
                      isActive
                        ? "text-cyber-teal bg-cyber-teal/10 border-l-2 border-cyber-teal"
                        : "text-gray-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{link.name}</span>
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
