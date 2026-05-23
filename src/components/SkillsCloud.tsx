import { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import { resumeData } from '../data/resumeData';

// Flatten the skill list for the 3D tag cloud
const allSkills = resumeData.skills.flatMap((cat) =>
  cat.skills.map((skill) => {
    let color = "#00f2fe"; // teal
    if (cat.accentColor === "green") color = "#10b981"; // green
    if (cat.accentColor === "blue") color = "#4facfe"; // blue
    return { name: skill, color };
  })
);

function CloudGroup({ skills }: { skills: typeof allSkills }) {
  const groupRef = useRef<THREE.Group>(null);

  // Compute spherical coordinates using Fibonacci lattice
  const positions = useMemo(() => {
    const count = skills.length;
    const temp: THREE.Vector3[] = [];
    const radius = 2.4;

    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;

      const x = Math.cos(theta) * Math.sin(phi) * radius;
      const y = Math.sin(theta) * Math.sin(phi) * radius;
      const z = Math.cos(phi) * radius;

      temp.push(new THREE.Vector3(x, y, z));
    }
    return temp;
  }, [skills.length]);

  useFrame((state) => {
    if (groupRef.current) {
      // Rotate cloud slowly over time
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.12;
      groupRef.current.rotation.x = state.clock.getElapsedTime() * 0.06;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Center glowing core */}
      <mesh>
        <sphereGeometry args={[0.5, 12, 12]} />
        <meshBasicMaterial color="#00f2fe" wireframe transparent opacity={0.12} />
      </mesh>
      
      {skills.map((skill, index) => (
        <SkillNode
          key={skill.name}
          name={skill.name}
          position={positions[index]}
          color={skill.color}
        />
      ))}
    </group>
  );
}

function SkillNode({ name, position, color }: { name: string; position: THREE.Vector3; color: string }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Html
      position={position}
      center
      distanceFactor={5.5}
      className="pointer-events-none select-none"
    >
      <motion.div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="px-2.5 py-1 rounded bg-cyber-dark/90 border font-mono text-[10px] tracking-wide whitespace-nowrap cursor-default pointer-events-auto transition-all duration-200"
        style={{
          color: hovered ? "#ffffff" : color,
          borderColor: hovered ? color : `${color}40`,
          boxShadow: hovered 
            ? `0 0 15px ${color}`
            : `0 0 6px ${color}10`,
          transform: hovered ? 'scale(1.15)' : 'scale(1.0)',
        }}
      >
        {name}
      </motion.div>
    </Html>
  );
}

export default function SkillsCloud() {
  const [isMobile, setIsMobile] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Left panel: Organized categorizations */}
      <div className="lg:col-span-6 flex flex-col space-y-6">
        <div className="flex space-x-2 border-b border-white/5 pb-3">
          {resumeData.skills.map((cat, idx) => (
            <button
              key={cat.category}
              onClick={() => setActiveTab(idx)}
              className={`px-4 py-2 font-mono text-xs uppercase tracking-wider rounded border transition-all duration-300 ${
                activeTab === idx
                  ? "bg-cyber-teal/5 text-cyber-teal border-cyber-teal/30 shadow-neon-teal/10"
                  : "text-gray-400 hover:text-white border-transparent hover:bg-white/5"
              }`}
            >
              {cat.category.split(' & ')[0]}
            </button>
          ))}
        </div>

        {/* Selected Skill Category Panel */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="glassmorphism p-6 rounded-lg border-white/5 relative overflow-hidden"
        >
          {/* Neon side accent line */}
          <div
            className={`absolute top-0 left-0 w-[3px] h-full ${
              resumeData.skills[activeTab].accentColor === 'teal'
                ? 'bg-cyber-teal'
                : resumeData.skills[activeTab].accentColor === 'green'
                ? 'bg-cyber-green'
                : 'bg-cyber-blue'
            }`}
          />

          <h3 className="font-mono text-sm text-gray-400 uppercase tracking-widest mb-4 pl-2">
            // LISTING_{resumeData.skills[activeTab].category.toUpperCase().replace(' & ', '_')}
          </h3>

          <div className="grid grid-cols-2 gap-3 pl-2">
            {resumeData.skills[activeTab].skills.map((skill, idx) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="flex items-center space-x-2.5 p-3 rounded bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all duration-300"
              >
                <div
                  className={`w-1.5 h-1.5 rounded-full ${
                    resumeData.skills[activeTab].accentColor === 'teal'
                      ? 'bg-cyber-teal shadow-neon-teal'
                      : resumeData.skills[activeTab].accentColor === 'green'
                      ? 'bg-cyber-green shadow-neon-green'
                      : 'bg-cyber-blue shadow-neon-blue'
                  }`}
                />
                <span className="font-sans text-sm text-gray-200 font-medium">
                  {skill}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right panel: 3D interactive tag cloud */}
      <div className="lg:col-span-6 h-[400px] w-full flex items-center justify-center relative bg-white/[0.01] border border-white/5 rounded-lg overflow-hidden">
        {/* Border corner decorations */}
        <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-gray-700" />
        <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-gray-700" />
        <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-gray-700" />
        <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-gray-700" />

        {isMobile ? (
          /* Mobile alternative visual grid list */
          <div className="flex flex-wrap items-center justify-center gap-2 p-6 max-w-md select-none text-center">
            {allSkills.map((skill, idx) => (
              <span
                key={idx}
                className="px-2 py-1 bg-white/[0.03] border border-white/10 rounded font-mono text-xs uppercase"
                style={{ color: skill.color }}
              >
                {skill.name}
              </span>
            ))}
          </div>
        ) : (
          /* Full 3D canvas on desktop viewports */
          <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} color="#00f2fe" />
            <CloudGroup skills={allSkills} />
          </Canvas>
        )}
      </div>
    </div>
  );
}
