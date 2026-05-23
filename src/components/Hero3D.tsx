import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useRef, useState, useMemo, useEffect } from 'react';
import * as THREE from 'three';

// 3D Particles that ripple with a wave equation
function ParticleRipple() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 250;
  
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = THREE.MathUtils.randFloat(0, Math.PI * 2);
      const phi = THREE.MathUtils.randFloat(0, Math.PI);
      const r = THREE.MathUtils.randFloat(2.2, 4.5);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.03;
      const positionAttr = pointsRef.current.geometry.attributes.position;
      const time = state.clock.getElapsedTime();

      for (let i = 0; i < count; i++) {
        const x = positions[i * 3];
        const y = positions[i * 3 + 1];
        const z = positions[i * 3 + 2];
        const dist = Math.sqrt(x*x + y*y + z*z);
        
        // Simple wave motion pushing outwards
        const wave = Math.sin(dist * 2.5 - time * 2) * 0.08;
        
        positionAttr.setX(i, x + (x / dist) * wave);
        positionAttr.setY(i, y + (y / dist) * wave);
        positionAttr.setZ(i, z + (z / dist) * wave);
      }
      positionAttr.needsUpdate = true;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#00f2fe"
        sizeAttenuation
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// 3D Core representation (Torus Knot + Core Sphere)
interface InteractiveCoreProps {
  onClick: (point: THREE.Vector3) => void;
}

function InteractiveCore({ onClick }: InteractiveCoreProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    if (meshRef.current) {
      // Rotation combining constant speed and pointer skewing
      const targetY = state.pointer.x * 0.6;
      const targetX = -state.pointer.y * 0.6;
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetY + time * 0.15, 0.08);
      meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetX + time * 0.08, 0.08);
      
      // Subtly warp scale with mouse hover
      const scale = hovered ? 1.05 + Math.sin(time * 5) * 0.02 : 1.0;
      meshRef.current.scale.setScalar(THREE.MathUtils.lerp(meshRef.current.scale.x, scale, 0.1));
    }

    if (coreRef.current) {
      coreRef.current.rotation.y = -time * 0.2;
      coreRef.current.rotation.z = time * 0.1;
      const pulse = 1.0 + Math.sin(time * 3) * 0.05;
      coreRef.current.scale.setScalar(pulse);
    }
  });

  const handlePointerDown = (e: any) => {
    e.stopPropagation();
    onClick(e.point);
  };

  return (
    <group>
      {/* Outer Wireframe Torus Knot */}
      <mesh
        ref={meshRef}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto'; }}
        onPointerDown={handlePointerDown}
      >
        <torusKnotGeometry args={[1.3, 0.35, 120, 16, 2, 3]} />
        <meshBasicMaterial
          color={hovered ? "#00f2fe" : "#4facfe"}
          wireframe
          transparent
          opacity={hovered ? 0.7 : 0.45}
        />
      </mesh>

      {/* Inner Glowing Core Sphere */}
      <mesh ref={coreRef} onPointerDown={handlePointerDown}>
        <sphereGeometry args={[0.7, 16, 16]} />
        <meshBasicMaterial
          color="#10b981"
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>
    </group>
  );
}

// 3D Expandable wireframe ripple upon user clicks
interface RippleInstance {
  id: number;
  origin: THREE.Vector3;
  startTime: number;
}

function ClickRipples({ ripples, onRemove }: { ripples: RippleInstance[]; onRemove: (id: number) => void }) {
  return (
    <>
      {ripples.map((ripple) => (
        <SingleRipple
          key={ripple.id}
          ripple={ripple}
          onComplete={() => onRemove(ripple.id)}
        />
      ))}
    </>
  );
}

function SingleRipple({ ripple, onComplete }: { ripple: RippleInstance; onComplete: () => void }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const duration = 0.9; // seconds

  useFrame((state) => {
    if (meshRef.current) {
      const elapsed = state.clock.getElapsedTime() - ripple.startTime;
      if (elapsed >= duration) {
        onComplete();
      } else {
        const progress = elapsed / duration;
        // Expand scale outward
        meshRef.current.scale.setScalar(0.2 + progress * 5.5);
        // Fade opacity
        if (meshRef.current.material && !Array.isArray(meshRef.current.material)) {
          meshRef.current.material.opacity = (1 - progress) * 0.7;
        }
      }
    }
  });

  return (
    <mesh ref={meshRef} position={ripple.origin}>
      <sphereGeometry args={[1, 16, 16]} />
      <meshBasicMaterial
        color="#00f2fe"
        wireframe
        transparent
        opacity={0.7}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

export default function Hero3D() {
  const [isMobile, setIsMobile] = useState(false);
  const [ripples, setRipples] = useState<RippleInstance[]>([]);
  const rippleIdCounter = useRef(0);
  const clockRef = useRef(new THREE.Clock());

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleCanvasClick = (point: THREE.Vector3) => {
    const elapsed = clockRef.current.getElapsedTime();
    rippleIdCounter.current += 1;
    const newRipple: RippleInstance = {
      id: rippleIdCounter.current,
      origin: point || new THREE.Vector3(0, 0, 0),
      startTime: elapsed,
    };
    setRipples((prev) => [...prev, newRipple]);
  };

  const removeRipple = (id: number) => {
    setRipples((prev) => prev.filter((r) => r.id !== id));
  };

  // Graceful 2D Fallback for mobile devices
  if (isMobile) {
    return (
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
        <div className="relative w-72 h-72 flex items-center justify-center">
          {/* Animated Glowing Grid Circles */}
          <div className="absolute w-64 h-64 border border-cyber-teal/30 rounded-full animate-[spin_20s_linear_infinite]" />
          <div className="absolute w-48 h-48 border border-dashed border-cyber-blue/40 rounded-full animate-[spin_12s_linear_infinite_reverse]" />
          <div className="absolute w-32 h-32 border border-cyber-green/30 rounded-full animate-[spin_8s_linear_infinite]" />
          {/* Glowing central core */}
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyber-teal to-cyber-blue blur-sm opacity-55 animate-pulse" />
          <div className="absolute text-[10px] font-mono text-cyber-teal/60 bottom-0 tracking-widest uppercase">
            [2D RENDERING ACTIVE]
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 z-0 canvas-container">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.25} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#00f2fe" />
        <pointLight position={[-10, -10, -10]} intensity={0.8} color="#10b981" />
        <spotLight position={[0, 10, 0]} intensity={1} color="#ffffff" angle={0.3} penumbra={1} />
        
        <InteractiveCore onClick={handleCanvasClick} />
        <ParticleRipple />
        <ClickRipples ripples={ripples} onRemove={removeRipple} />
        
        <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 1.8} minPolarAngle={Math.PI / 2.2} />
      </Canvas>
    </div>
  );
}
