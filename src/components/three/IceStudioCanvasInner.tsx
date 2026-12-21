'use client';

import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Pure Three.js 0.188 procedural HDR studio environment using PMREMGenerator.
 * Zero external HDR fetches and zero React portal ref races.
 */
function ProceduralStudioEnv({
  accentColor,
  secondaryColor,
}: {
  accentColor: string;
  secondaryColor: string;
}) {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    pmrem.compileEquirectangularShader();

    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color('#090912');

    const panelGeo = new THREE.PlaneGeometry(1, 1);

    // Overhead pure white studio softbox
    const topLight = new THREE.Mesh(
      panelGeo,
      new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffffff').multiplyScalar(3.5), side: THREE.DoubleSide })
    );
    topLight.position.set(0, 5, 2);
    topLight.rotation.set(Math.PI / 2.2, 0, 0);
    topLight.scale.set(12, 6, 1);
    envScene.add(topLight);

    // Left flavor accent rim softbox
    const leftLight = new THREE.Mesh(
      panelGeo,
      new THREE.MeshBasicMaterial({ color: new THREE.Color(accentColor).multiplyScalar(4.2), side: THREE.DoubleSide })
    );
    leftLight.position.set(-6, 1, 1);
    leftLight.rotation.set(0, Math.PI / 2, 0);
    leftLight.scale.set(8, 8, 1);
    envScene.add(leftLight);

    // Right gold rim softbox
    const rightLight = new THREE.Mesh(
      panelGeo,
      new THREE.MeshBasicMaterial({ color: new THREE.Color(secondaryColor).multiplyScalar(3.8), side: THREE.DoubleSide })
    );
    rightLight.position.set(6, 0, 1);
    rightLight.rotation.set(0, -Math.PI / 2, 0);
    rightLight.scale.set(8, 8, 1);
    envScene.add(rightLight);

    // Cool glacial lower bounce
    const bottomLight = new THREE.Mesh(
      panelGeo,
      new THREE.MeshBasicMaterial({ color: new THREE.Color('#7dd3fc').multiplyScalar(2.4), side: THREE.DoubleSide })
    );
    bottomLight.position.set(0, -5, 1);
    bottomLight.rotation.set(-Math.PI / 2, 0, 0);
    bottomLight.scale.set(10, 10, 1);
    envScene.add(bottomLight);

    const renderTarget = pmrem.fromScene(envScene, 0.035);
    const prevEnv = scene.environment;
    scene.environment = renderTarget.texture;

    return () => {
      scene.environment = prevEnv;
      renderTarget.dispose();
      pmrem.dispose();
      panelGeo.dispose();
      envScene.traverse((obj) => {
        if (obj instanceof THREE.Mesh && obj.material instanceof THREE.Material) {
          obj.material.dispose();
        }
      });
    };
  }, [gl, scene, accentColor, secondaryColor]);

  return null;
}

interface CrystalSpec {
  position: [number, number, number];
  scale: [number, number, number];
  rotation: [number, number, number];
  speed: number;
  phase: number;
  kind: 'cube' | 'octa' | 'prism';
}

function PointerParallaxCamera({ motionScale }: { motionScale: number }) {
  const { camera } = useThree();
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const targetX = pointer.current.x * 0.72 * motionScale + Math.sin(t * 0.25) * 0.14 * motionScale;
    const targetY = pointer.current.y * 0.42 * motionScale + Math.cos(t * 0.2) * 0.08 * motionScale;
    const lerp = Math.min(1, delta * 3.2);
    camera.position.x += (targetX - camera.position.x) * lerp;
    camera.position.y += (targetY - camera.position.y) * lerp;
    camera.lookAt(0, 0, -0.5);
  });

  return null;
}

function SculptedIceField({
  accentColor,
  secondaryColor,
  isCompact,
  motionScale,
}: {
  accentColor: string;
  secondaryColor: string;
  isCompact: boolean;
  motionScale: number;
}) {
  const groupRef = useRef<THREE.Group>(null);

  const geometries = useMemo(() => {
    const cube = new THREE.BoxGeometry(0.92, 0.92, 0.92);
    const octa = new THREE.OctahedronGeometry(0.68, 0);
    const prism = new THREE.DodecahedronGeometry(0.58, 0);
    return {
      cube,
      octa,
      prism,
      cubeEdges: new THREE.EdgesGeometry(cube, 12),
      octaEdges: new THREE.EdgesGeometry(octa, 12),
      prismEdges: new THREE.EdgesGeometry(prism, 12),
    };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
    };
  }, [geometries]);

  const crystals = useMemo<CrystalSpec[]>(() => {
    const all: CrystalSpec[] = [
      { position: [-3.3, 1.35, -0.6], scale: [0.68, 0.82, 0.68], rotation: [0.45, 0.65, 0.2], speed: 0.45, phase: 0.2, kind: 'cube' },
      { position: [3.25, 1.45, -0.8], scale: [0.76, 0.76, 0.76], rotation: [0.8, 0.25, 0.5], speed: 0.38, phase: 1.4, kind: 'octa' },
      { position: [-2.75, -1.45, 0.2], scale: [0.56, 0.62, 0.56], rotation: [0.3, 1.1, 0.4], speed: 0.52, phase: 2.3, kind: 'prism' },
      { position: [2.85, -1.25, 0.1], scale: [0.64, 0.7, 0.64], rotation: [1.0, 0.5, 0.15], speed: 0.42, phase: 3.6, kind: 'cube' },
      { position: [0.65, 2.05, -1.4], scale: [0.48, 0.56, 0.48], rotation: [0.55, 0.85, 0.9], speed: 0.36, phase: 4.8, kind: 'octa' },
      { position: [-1.15, -2.0, -1.1], scale: [0.46, 0.52, 0.46], rotation: [0.9, 0.4, 0.3], speed: 0.48, phase: 5.5, kind: 'cube' },
      { position: [1.85, 0.35, -1.7], scale: [0.42, 0.62, 0.42], rotation: [0.25, 1.2, 0.7], speed: 0.4, phase: 0.9, kind: 'prism' },
    ];
    return isCompact ? all.slice(0, 4) : all;
  }, [isCompact]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * motionScale;
    if (!groupRef.current) return;
    groupRef.current.children.forEach((child, i) => {
      const spec = crystals[i];
      if (!spec) return;
      child.position.y = spec.position[1] + Math.sin(t * spec.speed + spec.phase) * 0.22;
      child.rotation.x = spec.rotation[0] + t * spec.speed * 0.32;
      child.rotation.y = spec.rotation[1] + t * spec.speed * 0.42;
    });
  });

  return (
    <group ref={groupRef}>
      {crystals.map((c, idx) => {
        const edgeTint = idx % 2 === 0 ? accentColor : secondaryColor;
        const geo =
          c.kind === 'cube'
            ? geometries.cube
            : c.kind === 'octa'
            ? geometries.octa
            : geometries.prism;
        const edgeGeo =
          c.kind === 'cube'
            ? geometries.cubeEdges
            : c.kind === 'octa'
            ? geometries.octaEdges
            : geometries.prismEdges;

        return (
          <group key={idx} position={c.position} scale={c.scale} rotation={c.rotation}>
            <mesh geometry={geo}>
              <meshPhysicalMaterial
                color="#d8f2ff"
                emissive={edgeTint}
                emissiveIntensity={0.26}
                roughness={0.08}
                metalness={0.18}
                clearcoat={1}
                clearcoatRoughness={0.05}
                envMapIntensity={2.4}
                transparent
                opacity={0.72}
              />
            </mesh>
            <lineSegments geometry={edgeGeo}>
              <lineBasicMaterial color={edgeTint} transparent opacity={0.78} />
            </lineSegments>
          </group>
        );
      })}
    </group>
  );
}

function LiquidBokehDroplets({
  accentColor,
  secondaryColor,
  count,
  motionScale,
}: {
  accentColor: string;
  secondaryColor: string;
  count: number;
  motionScale: number;
}) {
  const groupRef = useRef<THREE.Group>(null);

  const droplets = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const angle = i * 2.399963229728653;
      const radius = 1.65 + (i % 11) * 0.34;
      return {
        x: Math.cos(angle) * radius * 1.45,
        y: ((i / count) - 0.5) * 4.8,
        z: -0.4 - (i % 7) * 0.55,
        size: 0.045 + (i % 4) * 0.024,
        accent: i % 3 === 0,
      };
    });
  }, [count]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime() * motionScale;
    groupRef.current.rotation.y = t * 0.07;
    groupRef.current.position.y = Math.sin(t * 0.45) * 0.16;
  });

  return (
    <group ref={groupRef}>
      {droplets.map((d, idx) => (
        <mesh key={idx} position={[d.x, d.y, d.z]}>
          <sphereGeometry args={[d.size, 12, 12]} />
          <meshStandardMaterial
            color={d.accent ? accentColor : secondaryColor}
            emissive={d.accent ? accentColor : secondaryColor}
            emissiveIntensity={1.55}
            roughness={0.12}
            metalness={0.35}
            transparent
            opacity={0.85}
          />
        </mesh>
      ))}
    </group>
  );
}

function StudioRibbonRing({
  accentColor,
  motionScale,
}: {
  accentColor: string;
  motionScale: number;
}) {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ringRef.current) return;
    const t = state.clock.getElapsedTime() * motionScale;
    ringRef.current.position.y = -0.1 + Math.sin(t * 0.9) * 0.18;
    ringRef.current.rotation.x = 1.22 + Math.sin(t * 0.35) * 0.12;
    ringRef.current.rotation.z = t * 0.18;
  });

  return (
    <mesh ref={ringRef} position={[1.3, -0.1, -2.1]}>
      <torusGeometry args={[2.15, 0.026, 16, 120]} />
      <meshStandardMaterial
        color={accentColor}
        emissive={accentColor}
        emissiveIntensity={1.7}
        roughness={0.15}
        metalness={0.8}
        transparent
        opacity={0.68}
      />
    </mesh>
  );
}

interface IceStudioCanvasInnerProps {
  accentColor: string;
  secondaryColor: string;
  active: boolean;
  isCompact: boolean;
  motionScale: number;
  density?: 'hero' | 'studio';
  onReady?: () => void;
}

export default function IceStudioCanvasInner({
  accentColor,
  secondaryColor,
  active,
  isCompact,
  motionScale,
  density = 'studio',
  onReady,
}: IceStudioCanvasInnerProps) {
  return (
    <Canvas
      dpr={isCompact ? [1, 1.25] : [1, 1.75]}
      frameloop={active ? 'always' : 'demand'}
      camera={{ position: [0, 0, 6.0], fov: 44 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      onCreated={() => onReady?.()}
      style={{ width: '100%', height: '100%', pointerEvents: 'none' }}
    >
      <ProceduralStudioEnv accentColor={accentColor} secondaryColor={secondaryColor} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 5]} intensity={1.9} color="#ffffff" />
      <pointLight position={[-4.5, 1.8, 2.5]} intensity={6.5} color={accentColor} distance={14} />
      <pointLight position={[4.5, -1.6, 2.5]} intensity={5.2} color={secondaryColor} distance={14} />

      <PointerParallaxCamera motionScale={motionScale} />
      <SculptedIceField
        accentColor={accentColor}
        secondaryColor={secondaryColor}
        isCompact={isCompact}
        motionScale={motionScale}
      />
      <LiquidBokehDroplets
        accentColor={accentColor}
        secondaryColor={secondaryColor}
        count={isCompact ? 22 : density === 'hero' ? 36 : 44}
        motionScale={motionScale}
      />
      <StudioRibbonRing accentColor={accentColor} motionScale={motionScale} />
    </Canvas>
  );
}
