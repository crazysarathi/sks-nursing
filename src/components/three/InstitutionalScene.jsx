import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';

function InstitutionalGeometry() {
  const groupRef = useRef(null);
  const ringRef = useRef(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.12;
      groupRef.current.rotation.x = state.pointer.y * 0.12;
      groupRef.current.position.x = 1.8 + state.pointer.x * 0.25;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.08;
    }
  });

  return (
    <group>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1.1} color="#D8B465" />
      <pointLight position={[-4, -2, 3]} intensity={0.7} color="#2563A8" />

      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.55}>
        <group ref={groupRef} position={[1.8, 0.1, -1.2]}>
          {/* Outer refined gold orbital ring */}
          <mesh ref={ringRef} rotation={[Math.PI / 3, 0.2, 0]}>
            <torusGeometry args={[2.1, 0.018, 12, 64]} />
            <meshStandardMaterial
              color="#C59B43"
              metalness={0.7}
              roughness={0.25}
              transparent
              opacity={0.45}
            />
          </mesh>

          {/* Secondary royal academic ring */}
          <mesh rotation={[-Math.PI / 4, 0.5, 0.3]}>
            <torusGeometry args={[1.55, 0.014, 12, 64]} />
            <meshStandardMaterial
              color="#3B82F6"
              metalness={0.5}
              roughness={0.35}
              transparent
              opacity={0.35}
            />
          </mesh>

          {/* Low-poly institutional wireframe icosahedron */}
          <mesh>
            <icosahedronGeometry args={[1.05, 1]} />
            <meshStandardMaterial
              color="#D8B465"
              wireframe
              transparent
              opacity={0.22}
            />
          </mesh>
        </group>
      </Float>

      {/* Subtle gold & sapphire ambient particles */}
      <Sparkles
        count={42}
        scale={[10, 5, 4]}
        size={1.8}
        speed={0.25}
        opacity={0.4}
        color="#D8B465"
      />
    </group>
  );
}

export default function InstitutionalScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.5], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ pointerEvents: 'none' }}
    >
      <InstitutionalGeometry />
    </Canvas>
  );
}

