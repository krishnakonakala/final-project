import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface TrustCoreInnerProps {
  score: number;
  variant: 'ambient' | 'hero';
  reduced: boolean;
}

function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  React.useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return isMobile;
}

function CoreGeometry({ score = 96, reduced, mobile }: { score?: number; reduced: boolean; mobile: boolean }) {
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Group>(null);
  const ring2Ref = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const color = useMemo(() => new THREE.Color('#3FD8E0'), []);
  const indigo = useMemo(() => new THREE.Color('#5C7CFA'), []);

  const particleGeo = useMemo(() => {
    // Mobile 3D degradation (Section 59): far fewer particles on small screens
    // to keep frame time low on mobile GPUs.
    const count = mobile ? 70 : 220;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 2.6 + Math.random() * 1.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [mobile]);

  useFrame((_, delta) => {
    if (reduced) return;
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.15;
      coreRef.current.rotation.x += delta * 0.04;
    }
    if (ringRef.current) ringRef.current.rotation.z += delta * 0.12;
    if (ring2Ref.current) ring2Ref.current.rotation.z -= delta * 0.08;
    if (particlesRef.current) particlesRef.current.rotation.y += delta * 0.03;
  });

  const ringFraction = Math.max(0, Math.min(1, score / 100));

  return (
    <group>
      {/* Icosahedral trust core */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.6}
          metalness={0.35}
          roughness={0.25}
          wireframe
          transparent
          opacity={0.85}
        />
      </mesh>
      <mesh scale={0.72}>
        <icosahedronGeometry args={[1.15, 0]} />
        <meshStandardMaterial
          color={indigo}
          emissive={indigo}
          emissiveIntensity={0.4}
          metalness={0.5}
          roughness={0.3}
          transparent
          opacity={0.18}
        />
      </mesh>

      {/* Posture completion ring */}
      <group ref={ringRef} rotation={[Math.PI / 2.3, 0, 0]}>
        <mesh>
          <torusGeometry args={[2.05, 0.014, 16, mobile ? 48 : 100]} />
          <meshBasicMaterial color={'#1D222B'} transparent opacity={0.5} />
        </mesh>
        <mesh rotation={[0, 0, -Math.PI / 2]}>
          <torusGeometry args={[2.05, 0.022, 16, mobile ? 48 : 100, ringFraction * Math.PI * 2]} />
          <meshBasicMaterial color={color} transparent opacity={0.95} />
        </mesh>
      </group>

      {/* Second orbital ring — skipped on mobile to cut draw calls (Section 59) */}
      {!mobile && (
        <group ref={ring2Ref} rotation={[Math.PI / 1.8, Math.PI / 6, 0]}>
          <mesh>
            <torusGeometry args={[2.5, 0.008, 16, 100]} />
            <meshBasicMaterial color={indigo} transparent opacity={0.28} />
          </mesh>
        </group>
      )}

      {/* Ambient particle shell */}
      <points ref={particlesRef} geometry={particleGeo}>
        <pointsMaterial size={0.028} color={color} transparent opacity={0.55} sizeAttenuation />
      </points>

      <ambientLight intensity={0.4} />
      <pointLight position={[4, 3, 4]} intensity={1} color={'#3FD8E0'} />
      <pointLight position={[-4, -2, -3]} intensity={0.6} color={'#5C7CFA'} />
    </group>
  );
}

const TrustCoreInner: React.FC<TrustCoreInnerProps> = ({ score, variant, reduced }) => {
  const mobile = useIsMobile();
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 42 }}
      dpr={[1, mobile ? 1 : variant === 'hero' ? 2 : 1.2]}
      gl={{ antialias: !mobile, alpha: true }}
    >
      <CoreGeometry score={score} reduced={reduced} mobile={mobile} />
    </Canvas>
  );
};

export default TrustCoreInner;
