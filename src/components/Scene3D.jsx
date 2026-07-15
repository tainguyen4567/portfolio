import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial, Trail } from '@react-three/drei';
import * as THREE from 'three';

/* ========== Floating Nature Orb ========== */
const NatureOrb = ({ position = [0, 0, 0], color = '#4f772d', speed = 1, size = 1 }) => {
  const meshRef = useRef();
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.15 * speed;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2 * speed;
    }
  });
  return (
    <Float speed={speed * 2} rotationIntensity={0.5} floatIntensity={1.5}>
      <Sphere ref={meshRef} args={[size, 64, 64]} position={position}>
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.1}
          metalness={0.5}
          emissive={color}
          emissiveIntensity={0.3}
          transparent
          opacity={0.7}
        />
      </Sphere>
    </Float>
  );
};

/* ========== Orbiting Ring ========== */
const OrbitRing = ({ radius = 3, speed = 0.5, color = '#4f772d', tilt = 0 }) => {
  const ringRef = useRef();
  const points = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 128; i++) {
      const angle = (i / 128) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius));
    }
    return pts;
  }, [radius]);

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.y = state.clock.elapsedTime * speed;
    }
  });

  return (
    <group ref={ringRef} rotation={[tilt, 0, 0]}>
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={points.length}
            array={new Float32Array(points.flatMap(p => [p.x, p.y, p.z]))}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color={color} transparent opacity={0.4} linewidth={1.5} />
      </line>
    </group>
  );
};

/* ========== Floating Light Dust (Daylight sparkles) ========== */
const FloatingParticles = ({ count = 100, color = '#4f772d' }) => {
  const mesh = useRef();
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.03;
      mesh.current.rotation.x = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.06} color={color} transparent opacity={0.7} sizeAttenuation />
    </points>
  );
};

/* ========== Hero 3D Scene (Bright Forest Theme) ========== */
export const HeroScene = () => (
  <Canvas camera={{ position: [0, 0, 6], fov: 60 }} style={{ position: 'absolute', inset: 0, zIndex: 2 }}>
    <ambientLight intensity={0.7} />
    <directionalLight position={[5, 10, 5]} intensity={1.2} color="#fef08a" />
    <pointLight position={[-3, 2, 4]} intensity={1.0} color="#86efac" />
    <pointLight position={[3, -2, 2]} intensity={0.8} color="#7dd3fc" />

    <NatureOrb position={[2.5, 0.5, 0]} color="#4f772d" speed={0.8} size={0.8} />
    <NatureOrb position={[-2.8, -0.8, -1]} color="#0ea5e9" speed={0.6} size={0.5} />
    <NatureOrb position={[0.5, 2, -2]} color="#fbbf24" speed={1} size={0.35} />
    <NatureOrb position={[-1.5, 1.5, -1.5]} color="#90a955" speed={0.7} size={0.25} />

    <OrbitRing radius={3.5} speed={0.15} color="#4f772d" tilt={Math.PI / 4} />
    <OrbitRing radius={4} speed={-0.1} color="#0ea5e9" tilt={-Math.PI / 6} />
    <OrbitRing radius={3} speed={0.2} color="#fbbf24" tilt={Math.PI / 3} />

    <FloatingParticles count={150} color="#4f772d" />
    <FloatingParticles count={100} color="#fbbf24" />
  </Canvas>
);

/* ========== Skills 3D Scene ========== */
const SkillNode = ({ position, color }) => {
  const meshRef = useRef();
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.3;
    }
  });
  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.8}>
      <Sphere ref={meshRef} args={[0.2, 32, 32]} position={position}>
        <MeshDistortMaterial color={color} distort={0.3} speed={3} metalness={0.2} roughness={0.2}
          emissive={color} emissiveIntensity={0.4} />
      </Sphere>
    </Float>
  );
};

export const SkillsScene = () => {
  const nodes = [
    { pos: [-2, 1, 0], color: '#4f772d' }, { pos: [2, 1.5, -1], color: '#90a955' },
    { pos: [-1, -1, 1], color: '#0ea5e9' }, { pos: [1.5, -0.5, 0.5], color: '#fbbf24' },
    { pos: [0, 2, -1.5], color: '#f472b6' }, { pos: [-2.5, 0, -0.5], color: '#a78bfa' },
    { pos: [2.5, -1.5, -1], color: '#4f772d' }, { pos: [-0.5, -2, 0], color: '#0ea5e9' },
    { pos: [0.8, 0.5, 1.5], color: '#fbbf24' }, { pos: [-1.5, 1.8, 0.5], color: '#90a955' },
  ];
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 55 }} style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[0, 5, 5]} intensity={1.0} color="#ffffff" />
      <pointLight position={[0, 0, 3]} intensity={0.8} color="#4f772d" />
      {nodes.map((n, i) => <SkillNode key={i} position={n.pos} color={n.color} />)}
      <OrbitRing radius={2.5} speed={0.12} color="#4f772d" tilt={Math.PI / 5} />
      <OrbitRing radius={3} speed={-0.08} color="#0ea5e9" tilt={-Math.PI / 4} />
      <FloatingParticles count={80} color="#90a955" />
    </Canvas>
  );
};

/* ========== Contact 3D Scene ========== */
export const ContactScene = () => (
  <Canvas camera={{ position: [0, 0, 5], fov: 50 }} style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
    <ambientLight intensity={0.6} />
    <directionalLight position={[2, 4, 3]} intensity={1.0} color="#fef08a" />
    <pointLight position={[2, 2, 3]} intensity={0.6} color="#fbbf24" />
    <pointLight position={[-2, -1, 2]} intensity={0.5} color="#4f772d" />
    <NatureOrb position={[2.5, 1, -1]} color="#fbbf24" speed={0.5} size={0.4} />
    <NatureOrb position={[-2, -1, 0]} color="#4f772d" speed={0.7} size={0.3} />
    <NatureOrb position={[0, 2.5, -2]} color="#0ea5e9" speed={0.4} size={0.25} />
    <FloatingParticles count={60} color="#fbbf24" />
  </Canvas>
);
