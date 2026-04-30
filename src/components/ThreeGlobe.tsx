"use client";

import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { OrbitControls, Stars, Html, Billboard } from "@react-three/drei";
import * as THREE from "three";

interface SkillNodeProps {
  position: [number, number, number];
  skill: string;
  textureUrl: string;
}

function SkillNode({ position, skill, textureUrl }: SkillNodeProps) {
  const texture = useLoader(THREE.TextureLoader, textureUrl);
  const [hovered, setHovered] = useState(false);

  return (
    <Billboard position={position}>
      <mesh
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
        onPointerOut={(e) => { e.stopPropagation(); setHovered(false); }}
        scale={hovered ? 1.5 : 1}
      >
        <planeGeometry args={[0.6, 0.6]} />
        <meshStandardMaterial
          map={texture}
          transparent
          emissive={hovered ? "#ffffff" : "#000000"}
          emissiveIntensity={hovered ? 0.5 : 0}
        />
      </mesh>
      {hovered && (
        <Html center distanceFactor={8}>
          <div className="glass px-3 py-1.5 rounded text-xs whitespace-nowrap border border-zinc-600/50 bg-zinc-900/90">
            {skill}
          </div>
        </Html>
      )}
    </Billboard>
  );
}

function fibonacciSphere(numPoints: number, radius: number) {
  const points = [];
  const phi = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < numPoints; i++) {
    const y = 1 - (i / (numPoints - 1)) * 2;
    const radiusAtY = Math.sqrt(1 - y * y);
    const theta = phi * i;
    const x = Math.cos(theta) * radiusAtY;
    const z = Math.sin(theta) * radiusAtY;
    points.push([x * radius, y * radius, z * radius] as [number, number, number]);
  }
  return points;
}

const skills = [
  { name: "HTML", textureUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS", textureUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "JavaScript", textureUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "TypeScript", textureUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "React", textureUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Next.js", textureUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
  { name: "Tailwind CSS", textureUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "Node.js", textureUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "Git", textureUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "Figma", textureUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
];

function Globe() {
  const meshRef = useRef<THREE.Mesh>(null);
  const positions = fibonacciSphere(skills.length, 2.5);
  const [showHint, setShowHint] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowHint(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color="#a855f7" />
      <pointLight position={[0, 0, 0]} intensity={0.5} color="#a855f7" />
      <Stars radius={50} depth={50} count={1000} factor={4} saturation={0} fade speed={1} />
      
      {/* Glowing core */}
      <mesh position={[0,0,0]}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={2}
          transparent
          opacity={0.8}
        />
      </mesh>
      
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[2, 2]} />
        <meshStandardMaterial
          color="#a855f7"
          wireframe
          transparent
          opacity={0.15}
        />
      </mesh>

      {skills.map((skill, index) => (
        <SkillNode
          key={skill.name}
          skill={skill.name}
          position={positions[index]}
          textureUrl={skill.textureUrl}
        />
      ))}

      {showHint && (
        <Html center position={[0, -3, 0]}>
          <div className="glass px-4 py-2 rounded-full text-xs text-zinc-300 animate-pulse">
            ← Drag to explore →
          </div>
        </Html>
      )}

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        rotateSpeed={0.5}
        autoRotate
        autoRotateSpeed={0.5}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI * 3 / 4}
      />
    </>
  );
}

export default function ThreeGlobe() {
  return (
    <div className="w-full h-[500px] md:h-[600px] relative">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Globe />
      </Canvas>
    </div>
  );
}
