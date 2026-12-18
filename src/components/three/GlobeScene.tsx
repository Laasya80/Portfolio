import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scenePalette, type SceneProps } from "./palette";

const DOTS = 1500;
const RADIUS = 2;
// Hyderabad, India
const LAT = 17.385;
const LON = 78.4867;

function latLonToVec(lat: number, lon: number, r: number): [number, number, number] {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return [
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  ];
}

function Globe({ animate, dark }: { animate: boolean; dark: boolean }) {
  const c = dark ? scenePalette.dark : scenePalette.light;
  const group = useRef<THREE.Group>(null);
  const pulse = useRef<THREE.Mesh>(null);

  const positions = useMemo(() => {
    // Fibonacci sphere: evenly spread dots without randomness.
    const arr = new Float32Array(DOTS * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < DOTS; i++) {
      const y = 1 - (i / (DOTS - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      arr[i * 3] = Math.cos(t) * r * RADIUS;
      arr[i * 3 + 1] = y * RADIUS;
      arr[i * 3 + 2] = Math.sin(t) * r * RADIUS;
    }
    return arr;
  }, []);

  const marker = useMemo(() => latLonToVec(LAT, LON, RADIUS * 1.01), []);
  const markerQuat = useMemo(() => {
    const q = new THREE.Quaternion();
    q.setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(...marker).normalize());
    return q;
  }, [marker]);

  useFrame((state, rawDelta) => {
    if (!animate) return;
    const delta = Math.min(rawDelta, 0.05);
    if (group.current) group.current.rotation.y += delta * 0.08;
    if (pulse.current) {
      const s = 1 + ((state.clock.elapsedTime * 0.6) % 1) * 2.2;
      pulse.current.scale.setScalar(s);
      const m = pulse.current.material as THREE.MeshBasicMaterial;
      m.opacity = 0.8 * (1 - (s - 1) / 2.2);
    }
  });

  return (
    <group ref={group} rotation={[0.35, -2.2, 0.1]}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial color={c.violet} size={0.03} transparent opacity={0.8} depthWrite={false} />
      </points>
      <mesh>
        <sphereGeometry args={[RADIUS * 0.995, 24, 16]} />
        <meshBasicMaterial color={c.cyan} wireframe transparent opacity={dark ? 0.07 : 0.12} />
      </mesh>
      <group position={marker} quaternion={markerQuat}>
        <mesh>
          <circleGeometry args={[0.045, 24]} />
          <meshBasicMaterial color={c.cyan} side={THREE.DoubleSide} />
        </mesh>
        <mesh ref={pulse}>
          <ringGeometry args={[0.06, 0.075, 40]} />
          <meshBasicMaterial color={c.cyan} transparent opacity={0.8} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
}

export default function GlobeScene({ animate, active, dark, onReady }: SceneProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6], fov: 40, near: 0.5, far: 30 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      frameloop={animate && active ? "always" : "demand"}
      onCreated={onReady}
    >
      <Globe animate={animate} dark={dark} />
    </Canvas>
  );
}
