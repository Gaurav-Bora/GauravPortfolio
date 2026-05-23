import { useState, useEffect, useRef } from 'react';
import { Terminal, Code, Cpu, Award } from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function TerminalWindow() {
  const [activeTab, setActiveTab] = useState<'education' | 'achievements'>('education');
  const [history, setHistory] = useState<string[]>([]);
  const [typing, setTyping] = useState(true);
  const [terminalText, setTerminalText] = useState<string>('');
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Generate formatting details
  const getEducationFormatted = () => {
    return resumeData.education.map((edu) => 
`{\n  "degree": "${edu.degree}",\n  "institution": "${edu.institution}",\n  "year": "${edu.year}",\n  "status": "${edu.grade || 'Completed'}"\n}`
    ).join(',\n');
  };

  const getAchievementsFormatted = () => {
    return resumeData.achievements.map((ach) => 
`{\n  "title": "${ach.title}",\n  "issuer": "${ach.issuer}",\n  "details": "${ach.details}"\n}`
    ).join(',\n');
  };

  const targetText = activeTab === 'education'
    ? `[\n${getEducationFormatted()}\n]`
    : `[\n${getAchievementsFormatted()}\n]`;

  useEffect(() => {
    setTyping(true);
    setTerminalText('');
    let idx = 0;
    
    // Typing simulation speed
    const interval = setInterval(() => {
      if (idx < targetText.length) {
        setTerminalText((prev) => prev + targetText.charAt(idx));
        idx++;
      } else {
        setTyping(false);
        clearInterval(interval);
      }
    }, 2); // Extremely fast so users don't wait too long, but visible typing animation

    return () => clearInterval(interval);
  }, [activeTab]);

  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalText]);

  const handleTabChange = (tab: 'education' | 'achievements') => {
    if (typing) return;
    setActiveTab(tab);
    setHistory((prev) => [...prev, `cat ${tab}.json`]);
  };

  return (
    <div className="w-full max-w-4xl mx-auto glassmorphism border-cyber-blue/20 rounded-lg overflow-hidden shadow-neon-blue/5">
      {/* Terminal Title Bar */}
      <div className="bg-cyber-dark/95 border-b border-cyber-blue/10 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="w-3 h-3 rounded-full bg-rose-500/70 inline-block" />
          <span className="w-3 h-3 rounded-full bg-amber-500/70 inline-block" />
          <span className="w-3 h-3 rounded-full bg-emerald-500/70 inline-block" />
          <span className="text-gray-400 font-mono text-xs pl-2 flex items-center">
            <Terminal className="w-3.5 h-3.5 mr-1.5 text-cyber-blue" />
            gaurav@control-room:~ (bash)
          </span>
        </div>
        <div className="text-[10px] font-mono text-gray-500">HOST: LOCALPORT_5173</div>
      </div>

      {/* Terminal Layout */}
      <div className="grid grid-cols-1 md:grid-cols-4 min-h-[350px] font-mono text-sm bg-cyber-dark/80">
        
        {/* Terminal Side Menu Buttons */}
        <div className="md:col-span-1 border-r border-white/5 p-4 flex flex-col space-y-2.5 bg-cyber-dark/95">
          <div className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold mb-2">
            // TERMINAL_CMD
          </div>
          
          <button
            onClick={() => handleTabChange('education')}
            disabled={typing}
            className={`flex items-center space-x-2 px-3 py-2 rounded text-left transition-all ${
              activeTab === 'education'
                ? 'bg-cyber-blue/10 text-cyber-blue border border-cyber-blue/20'
                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <Code className="w-4 h-4" />
            <span className="text-xs">education.json</span>
          </button>

          <button
            onClick={() => handleTabChange('achievements')}
            disabled={typing}
            className={`flex items-center space-x-2 px-3 py-2 rounded text-left transition-all ${
              activeTab === 'achievements'
                ? 'bg-cyber-blue/10 text-cyber-blue border border-cyber-blue/20'
                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <Award className="w-4 h-4" />
            <span className="text-xs">credentials.json</span>
          </button>
          
          <div className="pt-8 text-[9px] text-gray-600 hidden md:block leading-relaxed">
            * Click commands to query system matrices. Run node files dynamically.
          </div>
        </div>

        {/* Terminal Screen area */}
        <div className="md:col-span-3 p-5 flex flex-col justify-between relative overflow-hidden">
          {/* Subtle Scanlines effect overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,6px_100%] pointer-events-none opacity-40" />

          <div className="overflow-y-auto max-h-[320px] pr-2 space-y-4">
            {/* Command History */}
            <div className="space-y-1.5 text-xs text-gray-500">
              <p>Welcome to Gaurav Bora's Shell v2.1</p>
              <p>Type `/help` to view configuration flags.</p>
              {history.map((cmd, idx) => (
                <div key={idx} className="flex items-center space-x-1.5">
                  <span className="text-cyber-green">gaurav@control-room:~$</span>
                  <span className="text-white">{cmd}</span>
                </div>
              ))}
            </div>

            {/* Current Executing Prompt */}
            <div className="flex items-center space-x-1.5 text-xs">
              <span className="text-cyber-green">gaurav@control-room:~$</span>
              <span className="text-cyber-blue font-bold">cat {activeTab}.json</span>
            </div>

            {/* Output Panel */}
            <div className="text-xs text-cyber-blue whitespace-pre-wrap leading-relaxed">
              {terminalText}
              {typing && <span className="w-1.5 h-4 bg-cyber-blue inline-block animate-pulse ml-0.5" />}
            </div>
            
            <div ref={terminalEndRef} />
          </div>

          {/* Terminal Footer status bar */}
          <div className="border-t border-white/5 pt-3 mt-4 flex items-center justify-between text-[10px] text-gray-500">
            <div className="flex items-center space-x-2">
              <Cpu className="w-3.5 h-3.5 text-cyber-green" />
              <span>HEAP: 24.2MB / 1024MB</span>
            </div>
            <div>UTF-8</div>
          </div>
        </div>

      </div>
    </div>
  );
}
