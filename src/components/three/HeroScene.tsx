import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";
import { scenePalette, type SceneProps } from "./palette";

const PARTICLES = 520;

function usePointer() {
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return pointer;
}

/** Reports ready after the first frame has actually been drawn. */
function ReadySignal({ onReady }: { onReady: () => void }) {
  const done = useRef(false);
  useFrame(() => {
    if (done.current) return;
    done.current = true;
    onReady();
  });
  return null;
}

function Orb({ animate, dark }: { animate: boolean; dark: boolean }) {
  const c = dark ? scenePalette.dark : scenePalette.light;
  // Keep the whole composition inside the canvas, whatever its shape.
  const fit = useThree((s) => Math.min(1, Math.min(s.viewport.width, s.viewport.height) / 6.4));
  const rig = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const cloud = useRef<THREE.Points>(null);
  const moons = useRef<THREE.Group>(null);
  const pointer = usePointer();

  const positions = useMemo(() => {
    const arr = new Float32Array(PARTICLES * 3);
    for (let i = 0; i < PARTICLES; i++) {
      const r = 2.1 + Math.random() * 1.9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.cos(phi) * 0.75;
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    return arr;
  }, []);

  useFrame((state, rawDelta) => {
    if (!animate) return;
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    if (rig.current) {
      rig.current.rotation.y = THREE.MathUtils.lerp(
        rig.current.rotation.y,
        pointer.current.x * 0.45,
        0.04,
      );
      rig.current.rotation.x = THREE.MathUtils.lerp(
        rig.current.rotation.x,
        -pointer.current.y * 0.3,
        0.04,
      );
      rig.current.position.y = Math.sin(t * 0.7) * 0.12;
    }
    if (shell.current) {
      shell.current.rotation.y += delta * 0.12;
      shell.current.rotation.z += delta * 0.05;
    }
    if (ringA.current) ringA.current.rotation.z += delta * 0.25;
    if (ringB.current) ringB.current.rotation.z -= delta * 0.18;
    if (cloud.current) cloud.current.rotation.y += delta * 0.04;
    if (moons.current) moons.current.rotation.y = t * 0.5;
  });

  return (
    <group scale={fit}>
      <group ref={rig}>
        <mesh>
          <sphereGeometry args={[1.25, 96, 96]} />
          <MeshDistortMaterial
            color={c.core}
            metalness={0.78}
            roughness={0.26}
            distort={0.34}
            speed={animate ? 1.5 : 0}
            envMapIntensity={1.1}
          />
        </mesh>

        <mesh ref={shell}>
          <icosahedronGeometry args={[1.75, 1]} />
          <meshBasicMaterial color={c.cyan} wireframe transparent opacity={dark ? 0.16 : 0.22} />
        </mesh>

        <mesh ref={ringA} rotation={[Math.PI / 2.3, 0.25, 0]}>
          <torusGeometry args={[2.25, 0.008, 8, 160]} />
          <meshBasicMaterial color={c.violet} transparent opacity={0.7} />
        </mesh>
        <mesh ref={ringB} rotation={[Math.PI / 1.7, -0.5, 0.3]}>
          <torusGeometry args={[2.7, 0.006, 8, 160]} />
          <meshBasicMaterial color={c.cyan} transparent opacity={0.5} />
        </mesh>

        <group ref={moons} rotation={[0.35, 0, 0.2]}>
          <mesh position={[2.25, 0, 0]}>
            <sphereGeometry args={[0.07, 20, 20]} />
            <meshBasicMaterial color={c.cyan} />
          </mesh>
          <mesh position={[-1.6, 0.4, 1.7]}>
            <sphereGeometry args={[0.05, 20, 20]} />
            <meshBasicMaterial color={c.lavender} />
          </mesh>
          <mesh position={[-0.6, -0.5, -2.5]}>
            <sphereGeometry args={[0.06, 20, 20]} />
            <meshBasicMaterial color={c.violet} />
          </mesh>
        </group>

        <points ref={cloud}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          </bufferGeometry>
          <pointsMaterial
            color={c.particle}
            size={0.028}
            sizeAttenuation
            transparent
            opacity={dark ? 0.85 : 0.7}
            depthWrite={false}
          />
        </points>
      </group>
    </group>
  );
}

export default function HeroScene({ animate, active, dark, onReady }: SceneProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 7.2], fov: 40, near: 0.5, far: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={animate && active ? "always" : "demand"}
    >
      <ambientLight intensity={0.9} color="#b9a8ff" />
      <pointLight position={[4, 3, 4]} intensity={70} color="#a78bfa" />
      <pointLight position={[-4, -2, 3]} intensity={60} color="#22d3ee" />
      <pointLight position={[0, 4, -4]} intensity={30} color="#c4b5fd" />
      {/* Procedural reflections: no network fetch, so the sphere looks metallic offline too. */}
      <Environment resolution={128} frames={1}>
        <color attach="background" args={["#2a1f66"]} />
        <Lightformer form="circle" intensity={3} color="#a78bfa" position={[5, 3, 2]} scale={9} />
        <Lightformer form="circle" intensity={3} color="#22d3ee" position={[-6, -2, 1]} scale={8} />
        <Lightformer form="circle" intensity={2} color="#ede9fe" position={[0, 6, 3]} scale={7} />
        <Lightformer
          form="circle"
          intensity={1.5}
          color="#7c5cff"
          position={[0, 0, 8]}
          scale={10}
        />
      </Environment>
      <ReadySignal onReady={onReady} />
      <Orb animate={animate} dark={dark} />
    </Canvas>
  );
}
