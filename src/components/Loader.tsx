import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const logSequences = [
  "INITIALIZING CONTROL ROOM ENGINE...",
  "SETTING UP JVM PARAMS: -Xms512m -Xmx2048m...",
  "SCANNING SPRING BEANS IN PATH 'com.gaurav.portfolio'...",
  "WIRING DEPENDENCY: IOCL-AI-GPT [PWA Module]...",
  "CONNECTING DATABASE DIALECTS: Oracle12c & PostgreSQL...",
  "PREPARING AWS S3 ATTACHMENTS (Visitor Gatepass System)...",
  "ESTABLISHING 3D WEBGL GRAPHICS PIPELINE...",
  "BINDING FRAMER MOTION ANIMATION MATRICES...",
  "STARTING COMPILER... OPTIMIZING BUNDLE...",
  "READY. LAUNCHING GAURAV BORA CONTROL DASHBOARD..."
];

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [currentLog, setCurrentLog] = useState("");
  const [logIndex, setLogIndex] = useState(0);

  useEffect(() => {
    // Fast progress ticker
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        // Increment by random values to feel realistic
        const increment = Math.floor(Math.random() * 4) + 1;
        return Math.min(prev + increment, 100);
      });
    }, 40);

    return () => clearInterval(progressInterval);
  }, []);

  useEffect(() => {
    // Log message update interval
    if (progress < 100) {
      const logStep = Math.floor(100 / logSequences.length);
      const currentStep = Math.floor(progress / logStep);
      const targetIndex = Math.min(currentStep, logSequences.length - 1);
      if (targetIndex !== logIndex) {
        setLogIndex(targetIndex);
        setCurrentLog(logSequences[targetIndex]);
      }
    } else {
      setCurrentLog(logSequences[logSequences.length - 1]);
    }
  }, [progress, logIndex]);

  useEffect(() => {
    if (progress === 100) {
      const timeout = setTimeout(() => {
        onComplete();
      }, 800); // Small pause for the final message
      return () => clearTimeout(timeout);
    }
  }, [progress, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-cyber-dark text-emerald-400 font-mono px-4"
    >
      {/* Background Matrix grid scan effect */}
      <div className="absolute inset-0 bg-cyber-dark tech-grid-bg opacity-10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/5 to-transparent animate-scanline pointer-events-none" />

      <div className="w-full max-w-xl glassmorphism border-emerald-500/20 p-8 rounded-lg shadow-neon-green/10 flex flex-col space-y-6 relative overflow-hidden">
        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b border-emerald-500/10 pb-3 text-xs text-emerald-500/60">
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-rose-500/70" />
            <span className="w-3 h-3 rounded-full bg-amber-500/70" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/70" />
            <span className="pl-2 font-semibold">GAURAV_SYSTEM_BOOT.sh</span>
          </div>
          <div>VITE v8.0.12 - REACT 19</div>
        </div>

        {/* Binary code streams or visual representation */}
        <div className="h-28 overflow-hidden text-xs text-emerald-500/50 flex flex-col space-y-1 select-none">
          <div className="text-emerald-500 font-semibold">&gt; npm run dev --host</div>
          <div className="text-emerald-500/60">System architecture: x86_64-apple-darwin26</div>
          <div className="h-[1px] bg-emerald-500/10 my-1" />
          <AnimatePresence mode="popLayout">
            <motion.div
              key={logIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="text-emerald-400"
            >
              [RUN] {currentLog || logSequences[0]}
            </motion.div>
          </AnimatePresence>
          {progress > 20 && (
            <div className="text-emerald-500/40">
              [OK] loaded resources: {Math.ceil(progress * 1.8)} assets compiled.
            </div>
          )}
          {progress > 50 && (
            <div className="text-emerald-500/40">
              [OK] database connections verified. SessionFactory built.
            </div>
          )}
          {progress > 80 && (
            <div className="text-emerald-500/40">
              [OK] server port configured at http://localhost:5173
            </div>
          )}
        </div>

        {/* Progress Display */}
        <div className="space-y-2">
          <div className="flex justify-between items-end text-xs font-bold">
            <span className="tracking-widest">COMPILING SYSTEM CORE</span>
            <span className="text-glow-green text-sm">{progress}%</span>
          </div>

          {/* Progress Bar Container */}
          <div className="w-full h-4 bg-cyber-dark border border-emerald-500/20 rounded overflow-hidden p-[2px]">
            <motion.div
              className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-sm shadow-neon-green"
              style={{ width: `${progress}%` }}
              transition={{ ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Decorative corner borders */}
        <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-emerald-500" />
        <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-emerald-500" />
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-emerald-500" />
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-emerald-500" />
      </div>
    </motion.div>
  );
}
