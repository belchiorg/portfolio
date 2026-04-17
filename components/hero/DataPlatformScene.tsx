"use client";

import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame, ThreeEvent } from "@react-three/fiber";
import { Html, Line } from "@react-three/drei";
import * as THREE from "three";

// ─── palette ─────────────────────────────────────────────────────────────────
const C = {
  ingress: "#4f9cf9",
  kafka:   "#7c6af4",
  spark:   "#f97316",
  elastic: "#2dd4bf",
  obs:     "#facc15",
  base:    "#0d0e18",
  baseEdge:"#1a1c2e",
};

// ─── always-visible zone label ────────────────────────────────────────────────
function ZoneLabel({ label, color, hovered, yOffset = 0 }: {
  label: string; color: string; hovered: boolean; yOffset?: number;
}) {
  return (
    <Html
      position={[0, yOffset, 0]}
      center
      distanceFactor={7}
      style={{ pointerEvents: "none" }}
    >
      <div style={{
        color,
        fontFamily: "monospace",
        fontSize: 9,
        letterSpacing: "0.12em",
        whiteSpace: "nowrap",
        opacity: hovered ? 1 : 0.45,
        textShadow: hovered ? `0 0 10px ${color}` : "none",
        transition: "opacity 0.2s, text-shadow 0.2s",
      }}>
        {label}
      </div>
    </Html>
  );
}

// ─── zone marker — small dot under each zone, no overlap ─────────────────────
function ZoneMarker({ color }: { color: string }) {
  return (
    <mesh position={[0, -0.06, 0]}>
      <cylinderGeometry args={[0.18, 0.18, 0.025, 6]} />
      <meshBasicMaterial color={color} transparent opacity={0.55} />
    </mesh>
  );
}

// ─── particle stream ──────────────────────────────────────────────────────────
function ParticleStream({ from, to, color, count = 13, speed = 0.3 }: {
  from: [number, number, number];
  to:   [number, number, number];
  color: string; count?: number; speed?: number;
}) {
  const mesh    = useRef<THREE.InstancedMesh>(null);
  const dummy   = useMemo(() => new THREE.Object3D(), []);
  const sv      = useMemo(() => new THREE.Vector3(...from), [from]);
  const ev      = useMemo(() => new THREE.Vector3(...to),   [to]);
  const offsets = useMemo(() => Array.from({ length: count }, () => Math.random()), [count]);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const t = clock.getElapsedTime();
    offsets.forEach((off, i) => {
      const p = ((t * speed + off) % 1 + 1) % 1;
      dummy.position.lerpVectors(sv, ev, p);
      dummy.scale.setScalar(p < 0.07 || p > 0.93 ? 0.4 : 1);
      dummy.updateMatrix();
      mesh.current!.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <sphereGeometry args={[0.028, 5, 5]} />
      <meshBasicMaterial color={color} transparent opacity={0.85} />
    </instancedMesh>
  );
}

// ─── platform base ────────────────────────────────────────────────────────────
function PlatformBase() {
  return (
    <group position={[0, -0.25, 0]}>
      <mesh>
        <cylinderGeometry args={[3.4, 3.6, 0.1, 6]} />
        <meshStandardMaterial color={C.base} roughness={0.9} metalness={0.3}
          emissive={C.baseEdge} emissiveIntensity={0.15} />
      </mesh>
      <mesh position={[0, 0.06, 0]}>
        <cylinderGeometry args={[3.42, 3.45, 0.015, 6]} />
        <meshBasicMaterial color={C.kafka} transparent opacity={0.2} />
      </mesh>
    </group>
  );
}

// ─── ingress gate ─────────────────────────────────────────────────────────────
function IngressGate({ hovered, onHover, onLeave, onClick }: ZoneProps) {
  const archRef = useRef<THREE.Mesh>(null);
  const beamRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (archRef.current) {
      (archRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity =
        0.5 + Math.sin(t * 1.4) * 0.2 + (hovered ? 0.5 : 0);
    }
    if (beamRef.current) {
      (beamRef.current.material as THREE.MeshBasicMaterial).opacity =
        0.28 + Math.sin(t * 2.2) * 0.1;
    }
  });

  return (
    <group position={[-2.1, 0, 0]} onPointerOver={onHover} onPointerOut={onLeave} onClick={onClick}>
      <ZoneMarker color={C.ingress} />
      {/* pillars */}
      <mesh position={[-0.28, 0.5, 0]}>
        <boxGeometry args={[0.1, 1.1, 0.1]} />
        <meshStandardMaterial color={C.ingress} emissive={C.ingress} emissiveIntensity={0.4} roughness={0.3} />
      </mesh>
      <mesh position={[0.28, 0.5, 0]}>
        <boxGeometry args={[0.1, 1.1, 0.1]} />
        <meshStandardMaterial color={C.ingress} emissive={C.ingress} emissiveIntensity={0.4} roughness={0.3} />
      </mesh>
      {/* top beam */}
      <mesh ref={archRef} position={[0, 1.06, 0]}>
        <boxGeometry args={[0.7, 0.08, 0.08]} />
        <meshStandardMaterial color={C.ingress} emissive={C.ingress} emissiveIntensity={0.5} />
      </mesh>
      {/* vertical light beam */}
      <mesh ref={beamRef} position={[0, 0.52, 0]}>
        <boxGeometry args={[0.02, 1.0, 0.02]} />
        <meshBasicMaterial color={C.ingress} transparent opacity={0.28} />
      </mesh>
      <ZoneLabel label="INGESTION" color={C.ingress} hovered={hovered} yOffset={1.4} />
    </group>
  );
}

// ─── kafka hub ────────────────────────────────────────────────────────────────
function KafkaHub({ hovered, onHover, onLeave, onClick }: ZoneProps) {
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (coreRef.current) {
      (coreRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity =
        0.5 + Math.sin(t * 1.1) * 0.2 + (hovered ? 0.5 : 0);
    }
  });

  const satellites = useMemo(() =>
    Array.from({ length: 6 }, (_, i) => {
      const a = (i / 6) * Math.PI * 2;
      return { x: Math.cos(a) * 1.0, z: Math.sin(a) * 1.0, phase: i * 0.9 };
    }), []);

  return (
    <group position={[-0.6, 0, 0]} onPointerOver={onHover} onPointerOut={onLeave} onClick={onClick}>
      <ZoneMarker color={C.kafka} />
      {/* spokes from core to each satellite */}
      {satellites.map((s, i) => (
        <Line
          key={`spoke-${i}`}
          points={[[0, 0.28, 0], [s.x * 0.85, 0.2, s.z * 0.85]]}
          color={C.kafka}
          lineWidth={0.5}
          transparent
          opacity={0.22}
        />
      ))}
      <mesh ref={coreRef} position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.22, 0.26, 0.7, 6]} />
        <meshStandardMaterial color={C.kafka} emissive={C.kafka} emissiveIntensity={0.5} roughness={0.2} metalness={0.6} />
      </mesh>
      {satellites.map((s, i) => (
        <SatelliteNode key={i} x={s.x} z={s.z} phase={s.phase} color={C.kafka} hovered={hovered} />
      ))}
      <ZoneLabel label="STREAMING" color={C.kafka} hovered={hovered} yOffset={1.3} />
    </group>
  );
}

function SatelliteNode({ x, z, phase, color, hovered }: {
  x: number; z: number; phase: number; color: string; hovered: boolean;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.position.y = 0.18 + Math.sin(clock.getElapsedTime() * 0.9 + phase) * 0.06;
    (ref.current.material as THREE.MeshStandardMaterial).emissiveIntensity =
      0.3 + Math.sin(clock.getElapsedTime() * 1.3 + phase) * 0.15 + (hovered ? 0.3 : 0);
  });
  return (
    <mesh ref={ref} position={[x, 0.18, z]}>
      <cylinderGeometry args={[0.06, 0.08, 0.22, 5]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.3} roughness={0.3} />
    </mesh>
  );
}

// ─── spark cluster ────────────────────────────────────────────────────────────
function SparkCluster({ hovered, onHover, onLeave, onClick }: ZoneProps) {
  const towers = useMemo(() => [
    { x: -0.36, z: -0.18, h: 0.9,  w: 0.22, phase: 0.0 },
    { x:  0.05, z: -0.38, h: 1.3,  w: 0.18, phase: 1.2 },
    { x:  0.4,  z: -0.12, h: 0.6,  w: 0.2,  phase: 2.1 },
    { x: -0.1,  z:  0.25, h: 1.05, w: 0.16, phase: 0.8 },
    { x:  0.36, z:  0.3,  h: 0.5,  w: 0.14, phase: 1.7 },
  ], []);

  return (
    <group position={[0.8, 0, -1.1]} onPointerOver={onHover} onPointerOut={onLeave} onClick={onClick}>
      <ZoneMarker color={C.spark} />
      {towers.map((t, i) => <Tower key={i} {...t} color={C.spark} hovered={hovered} />)}
      <ZoneLabel label="PROCESSING" color={C.spark} hovered={hovered} yOffset={1.7} />
    </group>
  );
}

function Tower({ x, z, h, w, phase, color, hovered }: {
  x: number; z: number; h: number; w: number; phase: number; color: string; hovered: boolean;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    (ref.current.material as THREE.MeshStandardMaterial).emissiveIntensity =
      0.25 + Math.sin(clock.getElapsedTime() * 1.1 + phase) * 0.18 + (hovered ? 0.3 : 0);
  });
  return (
    <mesh ref={ref} position={[x, h / 2, z]}>
      <boxGeometry args={[w, h, w]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.25} roughness={0.3} metalness={0.5} />
    </mesh>
  );
}

// ─── elasticsearch shards ─────────────────────────────────────────────────────
function ElasticShards({ hovered, onHover, onLeave, onClick }: ZoneProps) {
  const shards = useMemo(() => {
    const out = [];
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 4; col++) {
        out.push({
          x: (col - 1.5) * 0.3,
          z: (row - 1) * 0.3,
          h: 0.18 + ((row * 4 + col) % 5) * 0.06,
          phase: (row * 4 + col) * 0.37,
        });
      }
    }
    return out;
  }, []);

  return (
    <group position={[0.8, 0, 1.1]} onPointerOver={onHover} onPointerOut={onLeave} onClick={onClick}>
      <ZoneMarker color={C.elastic} />
      {shards.map((s, i) => <Shard key={i} {...s} color={C.elastic} hovered={hovered} />)}
      <ZoneLabel label="SEARCH & INDEX" color={C.elastic} hovered={hovered} yOffset={0.85} />
    </group>
  );
}

function Shard({ x, z, h, phase, color, hovered }: {
  x: number; z: number; h: number; phase: number; color: string; hovered: boolean;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    (ref.current.material as THREE.MeshStandardMaterial).emissiveIntensity =
      0.2 + Math.sin(clock.getElapsedTime() * 0.8 + phase) * 0.12 + (hovered ? 0.35 : 0);
  });
  return (
    <mesh ref={ref} position={[x, h / 2, z]}>
      <boxGeometry args={[0.18, h, 0.18]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.2} roughness={0.4} metalness={0.4} />
    </mesh>
  );
}

// ─── observability zone (tower + beacons) ─────────────────────────────────────
function ObservabilityZone({ hovered, onHover, onLeave, onClick }: ZoneProps) {
  const beacons = useMemo<Array<{ pos: [number,number,number]; color: string }>>(() => [
    { pos: [-2.1, 1.35, 0],    color: C.ingress },
    { pos: [-0.6, 0.95, 0],    color: C.kafka   },
    { pos: [ 0.8, 1.65, -1.1], color: C.spark   },
    { pos: [ 0.8, 0.55,  1.1], color: C.elastic },
  ], []);

  const obsTowerTop: [number, number, number] = [2.2, 1.42, 0];

  return (
    <group onPointerOver={onHover} onPointerOut={onLeave} onClick={onClick}>
      {/* lines from each beacon to the obs tower */}
      {beacons.map((b, i) => (
        <Line
          key={`obs-wire-${i}`}
          points={[b.pos, obsTowerTop]}
          color={C.obs}
          lineWidth={0.5}
          transparent
          opacity={0.18}
        />
      ))}
      {/* monitoring tower at right edge of platform */}
      <ObservabilityTower hovered={hovered} />
      {/* per-zone health beacons */}
      {beacons.map((b, i) => (
        <Beacon key={i} position={b.pos} color={b.color} phase={i * 1.3} hovered={hovered} />
      ))}
    </group>
  );
}

function ObservabilityTower({ hovered }: { hovered: boolean }) {
  const topRef    = useRef<THREE.Mesh>(null);
  const ring1Ref  = useRef<THREE.Mesh>(null);
  const ring2Ref  = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (topRef.current) {
      topRef.current.rotation.y = t * 0.8;
      (topRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity =
        0.6 + Math.sin(t * 2.2) * 0.3 + (hovered ? 0.5 : 0);
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z = t * 0.6;
    if (ring2Ref.current) ring2Ref.current.rotation.x = t * -0.4;
  });

  return (
    <group position={[2.2, 0, 0]}>
      <ZoneMarker color={C.obs} />
      {/* mast */}
      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.03, 0.05, 1.3, 6]} />
        <meshStandardMaterial color={C.obs} emissive={C.obs} emissiveIntensity={0.3} roughness={0.4} />
      </mesh>
      {/* rotating diamond at top */}
      <mesh ref={topRef} position={[0, 1.42, 0]}>
        <octahedronGeometry args={[0.14]} />
        <meshStandardMaterial color={C.obs} emissive={C.obs} emissiveIntensity={0.6} roughness={0.1} metalness={0.7} />
      </mesh>
      {/* orbital rings */}
      <mesh ref={ring1Ref} position={[0, 1.42, 0]}>
        <torusGeometry args={[0.28, 0.012, 6, 32]} />
        <meshBasicMaterial color={C.obs} transparent opacity={0.35} />
      </mesh>
      <mesh ref={ring2Ref} position={[0, 1.42, 0]} rotation={[Math.PI / 2.5, 0, 0]}>
        <torusGeometry args={[0.22, 0.009, 6, 28]} />
        <meshBasicMaterial color={C.obs} transparent opacity={0.22} />
      </mesh>
      <ZoneLabel label="OBSERVABILITY" color={C.obs} hovered={hovered} yOffset={1.9} />
    </group>
  );
}

function Beacon({ position, color, phase, hovered }: {
  position: [number, number, number]; color: string; phase: number; hovered: boolean;
}) {
  const dotRef  = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() + phase;
    if (dotRef.current) {
      dotRef.current.position.y = position[1] + Math.sin(t * 1.5) * 0.07;
      (dotRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity =
        0.7 + Math.sin(t * 2) * 0.3 + (hovered ? 0.4 : 0);
    }
    if (ringRef.current) {
      const pulse = Math.sin(t * 1.5) * 0.5 + 0.5;
      ringRef.current.scale.setScalar(1 + pulse * 0.7);
      (ringRef.current.material as THREE.MeshBasicMaterial).opacity = 0.3 - pulse * 0.27;
    }
  });

  return (
    <group position={[position[0], 0, position[2]]}>
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]} position={[0, position[1], 0]}>
        <torusGeometry args={[0.1, 0.012, 6, 20]} />
        <meshBasicMaterial color={color} transparent opacity={0.25} />
      </mesh>
      <mesh ref={dotRef}>
        <sphereGeometry args={[0.042, 8, 8]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.7} />
      </mesh>
    </group>
  );
}

// ─── types ────────────────────────────────────────────────────────────────────
type ZoneProps = {
  hovered: boolean;
  onHover: (e: ThreeEvent<PointerEvent>) => void;
  onLeave: (e: ThreeEvent<PointerEvent>) => void;
  onClick: (e: ThreeEvent<MouseEvent>) => void;
};

const ZONE_HREF: Record<string, string> = {
  ingress: "#systems-map",
  kafka:   "#systems-map",
  spark:   "#case-studies",
  elastic: "#case-studies",
  obs:     "#reliability",
};

// ─── connection lines ─────────────────────────────────────────────────────────
const DATA_CONNECTIONS: Array<[[number,number,number],[number,number,number],string]> = [
  [[-1.85, 0.12, 0],   [-0.88, 0.12, 0],    C.ingress],
  [[-0.32, 0.12, 0],   [ 0.60, 0.12,-0.95], C.kafka  ],
  [[-0.32, 0.12, 0],   [ 0.60, 0.12, 0.95], C.kafka  ],
];

// ─── main scene ───────────────────────────────────────────────────────────────
function Scene() {
  const [hovered, setHovered] = useState<string | null>(null);
  const platformRef = useRef<THREE.Group>(null);

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "default";
    return () => { document.body.style.cursor = "default"; };
  }, [hovered]);

  useFrame(({ clock }) => {
    if (!platformRef.current) return;
    const t = clock.getElapsedTime();
    platformRef.current.rotation.y = Math.sin(t * 0.1) * 0.18;
    platformRef.current.position.y = Math.sin(t * 0.35) * 0.06;
  });

  const makeProps = (zone: string): ZoneProps => ({
    hovered: hovered === zone,
    onHover: (e) => { e.stopPropagation(); setHovered(zone); },
    onLeave: (e) => { e.stopPropagation(); setHovered(null); },
    onClick: (e) => {
      e.stopPropagation();
      document.querySelector(ZONE_HREF[zone])?.scrollIntoView({ behavior: "smooth" });
    },
  });

  return (
    <>
      <ambientLight intensity={0.12} />
      <pointLight position={[0, 5, 3]}   intensity={2.5} color="#4a6fa5" />
      <pointLight position={[-5, 2, 1]}  intensity={1.0} color={C.kafka}   />
      <pointLight position={[ 4, 1, 2]}  intensity={0.8} color={C.elastic} />

      <group ref={platformRef} position={[1.8, -0.5, 0]}>
        <PlatformBase />

        {DATA_CONNECTIONS.map(([a, b, c], i) => (
          <Line key={`d${i}`} points={[a, b]} color={c} lineWidth={0.6} transparent opacity={0.18} />
        ))}

        <ParticleStream from={[-1.85,0.12,0]} to={[-0.88,0.12,0]}    color={C.ingress} count={11} speed={0.36} />
        <ParticleStream from={[-0.32,0.12,0]} to={[0.60, 0.12,-0.95]} color={C.kafka}   count={10} speed={0.29} />
        <ParticleStream from={[-0.32,0.12,0]} to={[0.60, 0.12, 0.95]} color={C.elastic} count={10} speed={0.25} />

        <IngressGate          {...makeProps("ingress")} />
        <KafkaHub             {...makeProps("kafka")}   />
        <SparkCluster         {...makeProps("spark")}   />
        <ElasticShards        {...makeProps("elastic")} />
        <ObservabilityZone    {...makeProps("obs")}     />
      </group>
    </>
  );
}

export default function DataPlatformScene() {
  return (
    <Canvas
      camera={{ position: [1, 5.5, 8], fov: 46 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <Scene />
    </Canvas>
  );
}
