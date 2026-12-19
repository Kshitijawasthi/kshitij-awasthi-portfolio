import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html, Line, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

type NodeSpec = { position: [number, number, number]; label: string; color: string; radius?: number };

const nodes: NodeSpec[] = [
  { position: [2.1, 1.05, -0.3], label: 'AGENTS', color: '#82e9ff' },
  { position: [-2.05, 0.9, 0.1], label: 'RAG', color: '#b6a0ff' },
  { position: [1.95, -1.1, 0.15], label: 'APIs', color: '#82e9ff' },
  { position: [-1.9, -1.2, -0.25], label: 'DATA', color: '#b6a0ff' },
  { position: [0.15, 2.0, -0.55], label: 'LLMs', color: '#d0f8ff' },
];

function Core() {
  const group = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Mesh>(null);
  useFrame(({ clock, pointer }) => {
    if (!group.current || reduceMotion) return;
    group.current.rotation.y = clock.elapsedTime * 0.12 + pointer.x * 0.12;
    group.current.rotation.x = Math.sin(clock.elapsedTime * 0.22) * 0.08 - pointer.y * 0.1;
    if (shell.current) shell.current.rotation.z = -clock.elapsedTime * 0.08;
  });
  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[0.78, 5]} />
        <meshPhysicalMaterial color="#82e9ff" roughness={0.16} metalness={0.18} transmission={0.14} thickness={0.6} clearcoat={1} clearcoatRoughness={0.12} />
      </mesh>
      <mesh ref={shell}>
        <icosahedronGeometry args={[1.02, 2]} />
        <meshBasicMaterial color="#82e9ff" wireframe transparent opacity={0.22} />
      </mesh>
      <mesh rotation={[0.5, 0.2, 0.7]}>
        <torusGeometry args={[1.23, 0.008, 12, 180]} />
        <meshBasicMaterial color="#a995ff" transparent opacity={0.55} />
      </mesh>
      <mesh rotation={[1.18, 0.2, -0.4]}>
        <torusGeometry args={[1.45, 0.006, 12, 180]} />
        <meshBasicMaterial color="#7ee8ff" transparent opacity={0.3} />
      </mesh>
      <pointLight color="#75ddff" intensity={3.2} distance={5} />
      <pointLight color="#9c85ff" intensity={2.2} distance={4} position={[1.2, -0.7, -0.5]} />
    </group>
  );
}

function OrbitNode({ node, index }: { node: NodeSpec; index: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current || reduceMotion) return;
    ref.current.position.y = node.position[1] + Math.sin(clock.elapsedTime * 0.7 + index) * 0.06;
    ref.current.rotation.y = Math.sin(clock.elapsedTime * 0.4 + index) * 0.16;
  });
  return (
    <group ref={ref} position={node.position}>
      <mesh>
        <sphereGeometry args={[node.radius ?? 0.105, 24, 24]} />
        <meshStandardMaterial color={node.color} emissive={node.color} emissiveIntensity={1.65} roughness={0.25} />
      </mesh>
      <mesh scale={1.8}>
        <sphereGeometry args={[node.radius ?? 0.105, 18, 18]} />
        <meshBasicMaterial color={node.color} transparent opacity={0.09} />
      </mesh>
      <Html distanceFactor={8} position={[0, -0.25, 0]} center className="scene-label">
        <span>{node.label}</span>
      </Html>
    </group>
  );
}

function SceneContents() {
  const group = useRef<THREE.Group>(null);
  const paths = useMemo(() => nodes.map((node) => [[0, 0, 0] as [number, number, number], node.position]), []);
  useFrame(({ clock, pointer }) => {
    if (!group.current || reduceMotion) return;
    group.current.rotation.y = pointer.x * 0.08 + Math.sin(clock.elapsedTime * 0.15) * 0.025;
    group.current.rotation.x = -pointer.y * 0.04;
  });
  return (
    <group ref={group}>
      <Core />
      {paths.map((points, i) => <Line key={i} points={points} color={i % 2 ? '#9f8aff' : '#78def6'} transparent opacity={0.5} lineWidth={1} dashed dashScale={3} dashSize={0.12} dashOffset={0.1} />)}
      {nodes.map((node, i) => <OrbitNode key={node.label} node={node} index={i} />)}
      <Float speed={0.8} rotationIntensity={0.2} floatIntensity={0.25}>
        <mesh position={[2.55, 0.1, -0.8]}>
          <octahedronGeometry args={[0.11, 0]} />
          <meshBasicMaterial color="#b49cff" wireframe />
        </mesh>
        <mesh position={[-2.55, -0.4, -0.8]}>
          <octahedronGeometry args={[0.1, 0]} />
          <meshBasicMaterial color="#80e5fa" wireframe />
        </mesh>
      </Float>
      {!reduceMotion && <Sparkles count={64} scale={6.5} size={1.3} speed={0.18} opacity={0.45} color="#a2dfff" />}
    </group>
  );
}

export default function NetworkScene() {
  return (
    <div className="network-scene" aria-label="Interactive 3D network representing AI agents, retrieval, APIs and data systems" role="img">
      <Canvas camera={{ position: [0, 0, 7.6], fov: 34 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}>
        <ambientLight intensity={0.65} />
        <directionalLight position={[4, 5, 4]} intensity={1.1} color="#e8fbff" />
        <SceneContents />
      </Canvas>
      <div className="scene-caption"><span className="pulse-dot" /> ORCHESTRATION / NETWORK MAP</div>
    </div>
  );
}
