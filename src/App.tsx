import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Briefcase, ChevronRight, Cpu, Network, ShieldCheck, Terminal as TerminalIcon } from 'lucide-react';
import { resumeData } from './data/resumeData';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero3D from './components/Hero3D';
import ProjectCard from './components/ProjectCard';
import SkillsCloud from './components/SkillsCloud';
import TerminalWindow from './components/TerminalWindow';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [systemUptime, setSystemUptime] = useState(0);

  useEffect(() => {
    // Simulating system uptime ticks
    const interval = setInterval(() => {
      setSystemUptime((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Format uptime to standard MM:SS
  const formatUptime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <Loader key="loader" onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <div className="relative min-h-screen bg-cyber-dark text-gray-100 overflow-x-hidden tech-grid-bg select-none animate-matrix-fade">
          
          {/* Neon Horizontal Scanlines & Radial Vignette overlay */}
          <div className="fixed inset-0 pointer-events-none z-30 opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[size:100%_4px]" />
          <div className="fixed inset-0 pointer-events-none z-10 radial-vignette opacity-60 bg-[radial-gradient(circle_at_center,transparent_30%,#03050a_95%)]" />

          {/* Glowing background matrix elements */}
          <div className="absolute top-[20%] left-[10%] w-72 h-72 rounded-full bg-cyber-teal/5 blur-[120px] pointer-events-none" />
          <div className="absolute top-[60%] right-[10%] w-80 h-80 rounded-full bg-cyber-blue/5 blur-[130px] pointer-events-none" />
          <div className="absolute bottom-[10%] left-[20%] w-72 h-72 rounded-full bg-cyber-green/5 blur-[120px] pointer-events-none" />

          <Navbar />

          {/* HEADER METADATA OVERLAY (Control Room Dashboard Uptime details) */}
          <div className="hidden lg:flex fixed bottom-6 left-6 z-40 items-center space-x-4 font-mono text-[10px] text-gray-500 bg-cyber-dark/80 backdrop-blur-md px-3.5 py-2 rounded border border-white/5 shadow-md">
            <div className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyber-teal animate-ping" />
              <span>SYS_STATUS: ONLINE</span>
            </div>
            <span className="w-[1px] h-3 bg-white/10" />
            <div>UPTIME: {formatUptime(systemUptime)}</div>
            <span className="w-[1px] h-3 bg-white/10" />
            <div>SECURE_CONN: SSL_AES_256</div>
          </div>

          <div className="hidden lg:flex fixed bottom-6 right-6 z-40 items-center space-x-2.5 font-mono text-[10px] text-gray-500 bg-cyber-dark/80 backdrop-blur-md px-3.5 py-2 rounded border border-white/5 shadow-md">
            <Cpu className="w-3.5 h-3.5 text-cyber-teal animate-pulse" />
            <span>CORE: JAVA_JVM_19.0.2</span>
          </div>

          {/* MAIN CONTAINER */}
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
            
            {/* HERO SECTION */}
            <section
              id="hero"
              className="min-h-[calc(100vh-80px)] flex flex-col justify-center items-center py-12 relative overflow-hidden"
            >
              {/* Interactive 3D Canvas Canvas container */}
              <Hero3D />

              {/* Text Overlays */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full items-center relative z-10">
                
                {/* Left Text Dashboard */}
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="flex flex-col space-y-6 max-w-xl"
                >
                  <div className="inline-flex items-center space-x-2 bg-cyber-teal/10 border border-cyber-teal/30 px-3 py-1 rounded-full w-fit">
                    <TerminalIcon className="w-3.5 h-3.5 text-cyber-teal" />
                    <span className="text-[10px] font-mono text-cyber-teal uppercase tracking-widest font-bold">
                      // INITIALIZING_FULLSTACK_SHELL
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h1 className="text-4xl sm:text-6xl font-bold font-sans tracking-tight text-white leading-none">
                      {resumeData.personalInfo.name}
                    </h1>
                    <h2 className="text-xl sm:text-3xl font-mono text-transparent bg-clip-text bg-gradient-to-r from-cyber-teal via-cyber-blue to-cyber-green font-medium">
                      {resumeData.personalInfo.title}
                    </h2>
                  </div>

                  <p className="text-sm sm:text-base text-gray-400 font-sans leading-relaxed">
                    Java Full-Stack Software Engineer specializing in enterprise architecture, microservice orchestration, and secure PWA portals. Owned and executed complete SDLCs for critical sectors, including deployment at Indian Oil Corporation (IOCL).
                  </p>

                  {/* Metadata Dashboard Chips */}
                  <div className="grid grid-cols-2 gap-3 pt-2 font-mono text-xs">
                    <div className="flex items-center space-x-2.5 p-3 rounded bg-white/[0.02] border border-white/5">
                      <MapPin className="w-4 h-4 text-cyber-teal" />
                      <span className="text-gray-300">{resumeData.personalInfo.location}</span>
                    </div>
                    <div className="flex items-center space-x-2.5 p-3 rounded bg-white/[0.02] border border-white/5">
                      <Briefcase className="w-4 h-4 text-cyber-blue" />
                      <span className="text-gray-300">{resumeData.personalInfo.experienceYears} Years Exp.</span>
                    </div>
                  </div>

                  {/* Social links & Buttons */}
                  <div className="flex flex-wrap items-center gap-4 pt-4">
                    <a
                      href={`mailto:${resumeData.personalInfo.email}`}
                      className="px-6 py-3 rounded-lg font-mono text-xs uppercase tracking-wider font-bold bg-gradient-to-r from-cyber-teal to-cyber-blue text-cyber-dark flex items-center space-x-2 hover:scale-105 hover:shadow-neon-teal/30 active:scale-95 transition-all duration-300"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Establish Link</span>
                    </a>
                    
                    <a
                      href={resumeData.personalInfo.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3 rounded-lg border border-white/10 hover:border-cyber-teal/40 hover:bg-cyber-teal/5 text-gray-400 hover:text-white transition-all duration-300"
                      title="GitHub"
                    >
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                      </svg>
                    </a>

                    <a
                      href={resumeData.personalInfo.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3 rounded-lg border border-white/10 hover:border-cyber-blue/40 hover:bg-cyber-blue/5 text-gray-400 hover:text-white transition-all duration-300"
                      title="LinkedIn"
                    >
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </a>
                  </div>
                </motion.div>

                {/* Right Interactive Mesh Space placeholder (Mesh handles display dynamically) */}
                <div className="hidden lg:block h-[500px]" />
              </div>
            </section>

            {/* SEPARATOR */}
            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent my-12" />

            {/* PROFESSIONAL SUMMARY & EXPERIENCE: "The Interactive Timeline" */}
            <section id="experience" className="py-12 scroll-mt-20">
              <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
                <span className="font-mono text-xs uppercase text-cyber-teal tracking-widest font-semibold">// HISTORY_LOGS</span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
                  The Interactive Timeline
                </h2>
                <p className="text-sm text-gray-400">
                  Tracking professional assignments, PSU integration scopes, and application deployments over time.
                </p>
              </div>

              {/* Timeline Grid Container */}
              <div className="relative max-w-4xl mx-auto">
                {/* Vertical Central Line Beam */}
                <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyber-teal via-cyber-blue to-transparent transform -translate-x-1/2" />

                {/* Timeline Cards */}
                <div className="space-y-12">
                  {resumeData.experiences.map((exp, idx) => {
                    const isLeft = idx % 2 === 0;
                    return (
                      <div key={idx} className="relative flex flex-col md:flex-row items-start md:items-center">
                        {/* Timeline Connector node */}
                        <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-cyber-dark border-2 border-cyber-teal transform -translate-x-1/2 z-10 flex items-center justify-center">
                          <div className="w-1.5 h-1.5 rounded-full bg-cyber-teal animate-ping" />
                        </div>

                        {/* Timeline Card Wrapper */}
                        <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12 md:ml-auto'}`}>
                          <motion.div
                            initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6 }}
                            className="glassmorphism p-6 rounded-lg border-white/5 relative hover:border-cyber-teal/30 transition-all duration-300"
                          >
                            <span className="font-mono text-[10px] text-cyber-teal uppercase tracking-wider block mb-1">
                              {exp.duration}
                            </span>
                            
                            <h3 className="text-lg font-bold text-white font-sans">
                              {exp.role}
                            </h3>
                            
                            <h4 className="text-sm font-mono text-cyber-blue font-medium mt-0.5">
                              {exp.company}
                            </h4>

                            {exp.client && (
                              <div className={`inline-flex items-center space-x-1.5 bg-cyber-green/10 border border-cyber-green/20 px-2 py-0.5 rounded text-[10px] font-mono text-cyber-green mt-2 ${isLeft ? 'md:flex-row-reverse md:space-x-reverse' : ''}`}>
                                <ShieldCheck className="w-3.5 h-3.5 text-cyber-green" />
                                <span>CLIENT: {exp.client}</span>
                              </div>
                            )}

                            {/* Bullet descriptions */}
                            <ul className={`text-xs text-gray-400 mt-4 space-y-2 leading-relaxed ${isLeft ? 'md:text-right list-none' : 'list-none'}`}>
                              {exp.description.map((bullet, idx) => (
                                <li key={idx} className="flex items-start md:inline-block">
                                  {!isLeft && <ChevronRight className="w-3 h-3 text-cyber-teal inline mr-1.5 shrink-0 mt-0.5" />}
                                  <span>{bullet}</span>
                                  {isLeft && <ChevronRight className="w-3 h-3 text-cyber-teal inline ml-1.5 shrink-0 mt-0.5 max-md:hidden" />}
                                </li>
                              ))}
                            </ul>

                            {/* Skills Tag footer */}
                            <div className={`flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-white/5 ${isLeft ? 'md:justify-end' : 'justify-start'}`}>
                              {exp.skills.map((skill) => (
                                <span key={skill} className="text-[9px] font-mono bg-white/[0.03] border border-white/5 px-2 py-0.5 rounded text-gray-300">
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </motion.div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* SEPARATOR */}
            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent my-12" />

            {/* PROJECTS DASHBOARD: "The Mission Control Room" */}
            <section id="projects" className="py-12 scroll-mt-20">
              <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
                <span className="font-mono text-xs uppercase text-cyber-blue tracking-widest font-semibold">// MISSION_CONTROL</span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
                  Projects Dashboard
                </h2>
                <p className="text-sm text-gray-400">
                  Hover over the control nodes to inspect repository integrations, active telemetry, and architecture details.
                </p>
              </div>

              {/* Projects Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                {resumeData.projects.map((project) => (
                  <motion.div
                    key={project.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5 }}
                  >
                    <ProjectCard project={project} />
                  </motion.div>
                ))}
              </div>
            </section>

            {/* SEPARATOR */}
            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent my-12" />

            {/* SKILLS CONSTELLATION: "The Tech Constellation" */}
            <section id="skills" className="py-12 scroll-mt-20">
              <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
                <span className="font-mono text-xs uppercase text-cyber-green tracking-widest font-semibold">// SKILLS_CONSTELLATION</span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
                  The Tech Constellation
                </h2>
                <p className="text-sm text-gray-400">
                  Interactive floating skills cluster. Orbit controls enabled. Grab and rotate the tag coordinates on the right panel.
                </p>
              </div>

              <div className="max-w-5xl mx-auto">
                <SkillsCloud />
              </div>
            </section>

            {/* SEPARATOR */}
            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent my-12" />

            {/* EDUCATION & ACHIEVEMENTS: "The Credentials" */}
            <section id="credentials" className="py-12 mb-20 scroll-mt-20">
              <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
                <span className="font-mono text-xs uppercase text-cyber-blue tracking-widest font-semibold">// CREDENTIALS_QUERY</span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
                  Education & Achievements
                </h2>
                <p className="text-sm text-gray-400">
                  Query our command prompt directly. Querying `education` and `achievements` outputs formatted JSON arrays.
                </p>
              </div>

              <div className="max-w-4xl mx-auto">
                <TerminalWindow />
              </div>
            </section>

          </main>

          {/* FOOTER */}
          <footer className="border-t border-white/5 bg-cyber-dark/95 py-8 mt-12 font-mono text-[10px] text-gray-600">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
              <div className="flex items-center space-x-2">
                <Network className="w-4.5 h-4.5 text-cyber-teal" />
                <span>© {new Date().getFullYear()} GAURAV BORA. ALL RIGHTS RESERVED.</span>
              </div>
              <div className="flex items-center space-x-4">
                <span>STACK: REACT + TS + R3F + TAILWIND v4</span>
                <span className="hidden md:inline-block text-gray-700">|</span>
                <span className="text-cyber-green font-bold">SYSTEM: SECURE</span>
              </div>
            </div>
          </footer>

        </div>
      )}
    </>
  );
}
