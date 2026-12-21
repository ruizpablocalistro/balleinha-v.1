'use client';

import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { OrbitControls as ThreeOrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RotateCcw, Pause, Play, Move3d } from 'lucide-react';
import { cn } from '@/lib/utils';

class SceneErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: Error) {
    console.error('[BALLEINHA 3D Studio Error]', error);
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function NativeStudioEnv({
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
    envScene.background = new THREE.Color('#080810');
    const geo = new THREE.PlaneGeometry(1, 1);

    const panels: Array<{ pos: [number, number, number]; rot: [number, number, number]; scale: [number, number, number]; color: string; power: number }> = [
      { pos: [0, 5.5, 2.5], rot: [Math.PI / 2.2, 0, 0], scale: [10, 5, 1], color: '#ffffff', power: 3.6 },
      { pos: [-5.5, 1.2, 2], rot: [0, Math.PI / 2, 0], scale: [7, 7, 1], color: accentColor, power: 4.5 },
      { pos: [5.5, 0.5, 2], rot: [0, -Math.PI / 2, 0], scale: [7, 7, 1], color: secondaryColor, power: 4.0 },
      { pos: [0, -4.5, 1], rot: [-Math.PI / 2, 0, 0], scale: [8, 8, 1], color: '#bae6fd', power: 2.5 },
    ];

    for (const p of panels) {
      const m = new THREE.Mesh(
        geo,
        new THREE.MeshBasicMaterial({
          color: new THREE.Color(p.color).multiplyScalar(p.power),
          side: THREE.DoubleSide,
        })
      );
      m.position.set(...p.pos);
      m.rotation.set(...p.rot);
      m.scale.set(...p.scale);
      envScene.add(m);
    }

    const rt = pmrem.fromScene(envScene, 0.035);
    const prev = scene.environment;
    scene.environment = rt.texture;

    return () => {
      scene.environment = prev;
      rt.dispose();
      pmrem.dispose();
      geo.dispose();
      envScene.traverse((o) => {
        if (o instanceof THREE.Mesh && o.material instanceof THREE.Material) o.material.dispose();
      });
    };
  }, [gl, scene, accentColor, secondaryColor]);

  return null;
}

/**
 * Native three/examples/jsm OrbitControls — 100% version-matched to Three.js 0.188.
 */
function NativeOrbitControls({
  autoRotate,
  resetSignal,
}: {
  autoRotate: boolean;
  resetSignal: number;
}) {
  const { camera, gl } = useThree();
  const controlsRef = useRef<ThreeOrbitControls | null>(null);

  useEffect(() => {
    const controls = new ThreeOrbitControls(camera, gl.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = 1.6;
    controls.minPolarAngle = Math.PI * 0.34;
    controls.maxPolarAngle = Math.PI * 0.58;
    controls.target.set(0, 0, 0);
    controls.saveState();
    controlsRef.current = controls;

    return () => {
      controls.dispose();
      controlsRef.current = null;
    };
  }, [camera, gl]);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  useEffect(() => {
    if (resetSignal > 0 && controlsRef.current) {
      controlsRef.current.reset();
    }
  }, [resetSignal]);

  useFrame(() => {
    controlsRef.current?.update();
  });

  return null;
}

/**
 * Real untouched BALLEINHA bottle cutout texture loaded cleanly via THREE.TextureLoader
 * inside useEffect (zero Suspense race, 100% unmodified original label pixels).
 */
function RealBottleShowcasePlane({
  bottleTextureUrl,
  accentColor,
}: {
  bottleTextureUrl: string;
  accentColor: string;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [texState, setTexState] = useState<{
    texture: THREE.Texture | null;
    width: number;
    height: number;
  }>({ texture: null, width: 1.04, height: 2.68 });

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();
    let loadedTex: THREE.Texture | null = null;

    loader.load(
      bottleTextureUrl,
      (tex) => {
        if (!active) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        tex.needsUpdate = true;
        loadedTex = tex;
        const img = tex.image as HTMLImageElement | undefined;
        const aspect = img && img.height > 0 ? img.width / img.height : 0.38;
        const height = 2.68;
        setTexState({ texture: tex, width: height * aspect, height });
      },
      undefined,
      (err) => {
        console.error('[BALLEINHA 3D Texture Load Error]', err);
      }
    );

    return () => {
      active = false;
      loadedTex?.dispose();
    };
  }, [bottleTextureUrl]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.position.y = 0.28 + Math.sin(t * 1.6) * 0.08;
  });

  return (
    <group ref={groupRef} position={[0, 0.28, 0]}>
      {texState.texture && (
        <mesh position={[0, 0, 0.01]}>
          <planeGeometry args={[texState.width, texState.height]} />
          <meshBasicMaterial
            map={texState.texture}
            transparent
            alphaTest={0.08}
            side={THREE.DoubleSide}
            toneMapped={false}
          />
        </mesh>
      )}

      {/* Subtle luminous studio rim aura right behind the real bottle */}
      <mesh position={[0, -0.05, -0.18]}>
        <planeGeometry args={[texState.width * 1.48, texState.height * 1.08]} />
        <meshBasicMaterial
          color={accentColor}
          transparent
          opacity={0.2}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

function ObsidianTurntablePlinth({
  accentColor,
  autoRotate,
}: {
  accentColor: string;
  autoRotate: boolean;
}) {
  const ringRef = useRef<THREE.Mesh>(null);
  const liquidOrbit1 = useRef<THREE.Mesh>(null);
  const liquidOrbit2 = useRef<THREE.Mesh>(null);

  const shadowTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 60);
      grad.addColorStop(0, 'rgba(0,0,0,0.85)');
      grad.addColorStop(0.55, 'rgba(0,0,0,0.38)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 128, 128);
    }
    const t = new THREE.CanvasTexture(canvas);
    return t;
  }, []);

  useEffect(() => {
    return () => shadowTex.dispose();
  }, [shadowTex]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const speed = autoRotate ? 1 : 0.2;
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.35 * speed;
    }
    if (liquidOrbit1.current) {
      liquidOrbit1.current.rotation.y = t * 0.48 * speed;
      liquidOrbit1.current.rotation.x = 1.15 + Math.sin(t * 0.5) * 0.14;
    }
    if (liquidOrbit2.current) {
      liquidOrbit2.current.rotation.y = -t * 0.34 * speed;
      liquidOrbit2.current.rotation.z = 0.6 + Math.cos(t * 0.45) * 0.18;
    }
  });

  return (
    <group>
      {/* Brushed Dark Obsidian Marble Pedestal */}
      <mesh position={[0, -1.28, 0]}>
        <cylinderGeometry args={[1.62, 1.74, 0.28, 64]} />
        <meshPhysicalMaterial
          color="#10101a"
          roughness={0.18}
          metalness={0.62}
          clearcoat={0.9}
          clearcoatRoughness={0.14}
          envMapIntensity={1.6}
        />
      </mesh>

      {/* Soft grounded shadow on plinth top */}
      <mesh position={[0, -1.135, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.3, 2.3]} />
        <meshBasicMaterial map={shadowTex} transparent depthWrite={false} />
      </mesh>

      {/* Gold Metallic Plinth Trim Ring */}
      <mesh ref={ringRef} position={[0, -1.14, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.63, 0.024, 16, 96]} />
        <meshStandardMaterial
          color="#f4b942"
          emissive="#f4b942"
          emissiveIntensity={1.0}
          metalness={0.92}
          roughness={0.18}
        />
      </mesh>

      {/* Glowing Flavor Underglow Ring */}
      <mesh position={[0, -1.42, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.76, 0.032, 16, 96]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={2.2}
          toneMapped={false}
        />
      </mesh>

      {/* Sculptural Glossy Liquid Orbit Rings */}
      <mesh ref={liquidOrbit1} position={[0, 0.1, 0]}>
        <torusGeometry args={[1.68, 0.026, 16, 110]} />
        <meshPhysicalMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={0.95}
          roughness={0.08}
          metalness={0.5}
          clearcoat={1}
          transparent
          opacity={0.76}
        />
      </mesh>

      <mesh ref={liquidOrbit2} position={[0, 0.25, 0]}>
        <torusGeometry args={[1.95, 0.018, 16, 110]} />
        <meshPhysicalMaterial
          color="#f4b942"
          emissive="#f4b942"
          emissiveIntensity={0.8}
          roughness={0.1}
          metalness={0.7}
          transparent
          opacity={0.56}
        />
      </mesh>
    </group>
  );
}

function StudioIceCluster({
  accentColor,
  autoRotate,
}: {
  accentColor: string;
  autoRotate: boolean;
}) {
  const clusterRef = useRef<THREE.Group>(null);

  const geos = useMemo(() => {
    const box = new THREE.BoxGeometry(1, 1, 1);
    const octa = new THREE.OctahedronGeometry(0.72, 0);
    return {
      box,
      octa,
      boxEdges: new THREE.EdgesGeometry(box, 12),
      octaEdges: new THREE.EdgesGeometry(octa, 12),
    };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(geos).forEach((g) => g.dispose());
    };
  }, [geos]);

  const cubes = useMemo(
    () => [
      { pos: [-1.18, -0.92, 0.42] as [number, number, number], scale: 0.42, rot: [0.2, 0.5, 0.1] as [number, number, number], floating: false },
      { pos: [1.14, -0.94, 0.36] as [number, number, number], scale: 0.38, rot: [0.1, -0.6, 0.15] as [number, number, number], floating: false },
      { pos: [-0.88, -0.98, -0.78] as [number, number, number], scale: 0.36, rot: [0.3, 0.9, 0.2] as [number, number, number], floating: false },
      { pos: [0.98, -0.96, -0.68] as [number, number, number], scale: 0.44, rot: [0.15, 0.3, -0.1] as [number, number, number], floating: false },
      { pos: [-1.58, 0.65, -0.25] as [number, number, number], scale: 0.34, rot: [0.6, 0.4, 0.5] as [number, number, number], floating: true },
      { pos: [1.62, 0.95, -0.18] as [number, number, number], scale: 0.38, rot: [0.9, 0.2, 0.4] as [number, number, number], floating: true },
      { pos: [1.35, -0.15, 0.85] as [number, number, number], scale: 0.26, rot: [0.5, 1.1, 0.2] as [number, number, number], floating: true },
      { pos: [-1.32, 1.38, 0.4] as [number, number, number], scale: 0.24, rot: [0.4, 0.7, 0.8] as [number, number, number], floating: true },
    ],
    []
  );

  useFrame((state) => {
    if (!clusterRef.current) return;
    const t = state.clock.getElapsedTime();
    const speed = autoRotate ? 1 : 0.2;
    clusterRef.current.children.forEach((child, i) => {
      const def = cubes[i];
      if (!def?.floating) return;
      child.position.y = def.pos[1] + Math.sin(t * 0.9 * speed + i * 1.3) * 0.16;
      child.rotation.x = def.rot[0] + t * 0.38 * speed;
      child.rotation.y = def.rot[1] + t * 0.48 * speed;
    });
  });

  return (
    <group ref={clusterRef}>
      {cubes.map((c, idx) => {
        const isBox = idx % 3 === 0;
        const tint = idx % 2 === 0 ? accentColor : '#38bdf8';
        return (
          <group key={idx} position={c.pos} scale={c.scale} rotation={c.rot}>
            <mesh geometry={isBox ? geos.box : geos.octa}>
              <meshPhysicalMaterial
                color="#e2f5ff"
                emissive={tint}
                emissiveIntensity={0.3}
                roughness={0.06}
                metalness={0.14}
                clearcoat={1}
                clearcoatRoughness={0.04}
                envMapIntensity={2.8}
                transparent
                opacity={0.78}
              />
            </mesh>
            <lineSegments geometry={isBox ? geos.boxEdges : geos.octaEdges}>
              <lineBasicMaterial
                color={idx % 2 === 0 ? accentColor : '#bae6fd'}
                transparent
                opacity={0.85}
              />
            </lineSegments>
          </group>
        );
      })}
    </group>
  );
}

function StudioSparkleDroplets({
  accentColor,
  autoRotate,
}: {
  accentColor: string;
  autoRotate: boolean;
}) {
  const ref = useRef<THREE.Group>(null);
  const items = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => {
        const a = i * 2.39996;
        const r = 1.15 + (i % 7) * 0.24;
        return {
          pos: [Math.cos(a) * r, -0.8 + (i / 28) * 2.7, Math.sin(a) * r] as [number, number, number],
          radius: 0.028 + (i % 3) * 0.015,
          isGold: i % 2 === 0,
        };
      }),
    []
  );

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.getElapsedTime() * (autoRotate ? 0.18 : 0.03);
  });

  return (
    <group ref={ref}>
      {items.map((item, idx) => (
        <mesh key={idx} position={item.pos}>
          <sphereGeometry args={[item.radius, 10, 10]} />
          <meshStandardMaterial
            color={item.isGold ? '#fde19c' : accentColor}
            emissive={item.isGold ? '#f4b942' : accentColor}
            emissiveIntensity={1.9}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}

export interface Interactive3DProductStageProps {
  bottleCutoutUrl: string;
  productName: string;
  accentColor: string;
  secondaryColor?: string;
  className?: string;
}

export function Interactive3DProductStage({
  bottleCutoutUrl,
  productName,
  accentColor,
  secondaryColor = '#f4b942',
  className,
}: Interactive3DProductStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [resetSignal, setResetSignal] = useState(0);
  const [webglReady, setWebglReady] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => setInView(Boolean(entries[0]?.isIntersecting)),
      { rootMargin: '180px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative h-full w-full overflow-hidden rounded-3xl bg-[#06060b]',
        className
      )}
      style={{
        background: `radial-gradient(65% 65% at 50% 42%, ${accentColor}30, #06060b 75%)`,
      }}
    >
      <SceneErrorBoundary
        fallback={
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-xs text-[#c6c3d8]">
            <p className="font-semibold text-white">Modo 3D WebGL indisponível neste dispositivo</p>
            <p className="mt-1">Alterne para as abas 2.5D Estúdio ou Campanha para visualizar a embalagem.</p>
          </div>
        }
      >
        <Canvas
          dpr={[1, 1.75]}
          frameloop={inView ? 'always' : 'demand'}
          camera={{ position: [0, 0.35, 5.1], fov: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          onCreated={() => setWebglReady(true)}
          className="cursor-grab active:cursor-grabbing"
        >
          <NativeStudioEnv accentColor={accentColor} secondaryColor={secondaryColor} />

          <ambientLight intensity={0.8} />
          <directionalLight position={[4, 6, 5]} intensity={1.8} color="#ffffff" />
          <pointLight position={[-3.5, 1.5, 2.5]} intensity={7} color={accentColor} distance={12} />
          <pointLight position={[3.5, -0.5, 2.5]} intensity={5.5} color={secondaryColor} distance={12} />

          <RealBottleShowcasePlane
            bottleTextureUrl={bottleCutoutUrl}
            accentColor={accentColor}
          />

          <ObsidianTurntablePlinth accentColor={accentColor} autoRotate={autoRotate} />
          <StudioIceCluster accentColor={accentColor} autoRotate={autoRotate} />
          <StudioSparkleDroplets accentColor={accentColor} autoRotate={autoRotate} />

          <NativeOrbitControls autoRotate={autoRotate} resetSignal={resetSignal} />
        </Canvas>
      </SceneErrorBoundary>

      {/* Top Live 3D Status Overlay */}
      <div className="pointer-events-none absolute inset-x-4 top-4 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-[#06060a]/82 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-200 backdrop-blur-md">
          <span
            className={cn(
              'h-2 w-2 rounded-full',
              webglReady ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-amber-300'
            )}
            aria-hidden="true"
          />
          <Move3d className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{webglReady ? 'WebGL 3D Ativo · Arraste 360°' : 'Iniciando WebGL 3D...'}</span>
        </span>

        <span className="rounded-full border border-white/15 bg-[#06060a]/78 px-3 py-1 font-mono text-[11px] text-[#e6e3f5] backdrop-blur-md">
          BALLEINHA {productName}
        </span>
      </div>

      {/* Bottom Interactive Controls */}
      <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2">
        <span className="hidden rounded-full border border-white/10 bg-[#06060a]/75 px-3 py-1.5 text-[11px] text-[#c6c3d8] backdrop-blur-md sm:inline-block">
          Clique e arraste para girar o estúdio em 3D
        </span>
        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAutoRotate((prev) => !prev)}
            aria-label={autoRotate ? 'Pausar rotação 3D' : 'Retomar rotação 3D'}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/18 bg-[#06060a]/85 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition hover:border-[#f4b942]/50 hover:text-[#fde19c] cursor-pointer"
          >
            {autoRotate ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
            <span>{autoRotate ? 'Pausar' : 'Girar'}</span>
          </button>
          <button
            type="button"
            onClick={() => setResetSignal((n) => n + 1)}
            aria-label="Centralizar câmera 3D"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/18 bg-[#06060a]/85 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition hover:border-[#f4b942]/50 hover:text-[#fde19c] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resetar</span>
          </button>
        </div>
      </div>
    </div>
  );
}
