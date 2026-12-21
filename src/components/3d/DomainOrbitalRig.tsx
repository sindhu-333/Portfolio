import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import {
  AdditiveBlending,
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  type Group,
  type InstancedMesh,
  Object3D,
  ShaderMaterial,
  Vector2,
} from 'three';
import {
  AURA_FRAGMENT_SHADER,
  AURA_VERTEX_SHADER,
  CORE_FRAGMENT_SHADER,
  CORE_VERTEX_SHADER,
} from './CoreShaders';

interface DomainOrbitalRigProps {
  still: boolean;
  primaryHex: string;
  secondaryHex: string;
  mode?: 'hero' | 'ambient';
}

const NODE_COUNT = 110;
const TICK_COUNT = 48;

export function DomainOrbitalRig({
  still,
  primaryHex,
  secondaryHex,
  mode = 'hero',
}: DomainOrbitalRigProps) {
  const rootRef = useRef<Group>(null);
  const coreRef = useRef<Group>(null);
  const ringARef = useRef<Group>(null);
  const ringBRef = useRef<Group>(null);
  const ringCRef = useRef<Group>(null);
  const cloudRef = useRef<InstancedMesh>(null);
  const ticksRef = useRef<InstancedMesh>(null);

  const { gl } = useThree();

  // Drag inertia state (refs only — zero React re-renders per frame)
  const dragRef = useRef({
    active: false,
    lastX: 0,
    lastY: 0,
    velX: 0,
    velY: 0,
    rotX: 0,
    rotY: 0,
  });

  const targetColorA = useMemo(() => new Color(primaryHex), [primaryHex]);
  const targetColorB = useMemo(() => new Color(secondaryHex), [secondaryHex]);

  const coreMaterial = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: CORE_VERTEX_SHADER,
        fragmentShader: CORE_FRAGMENT_SHADER,
        uniforms: {
          uTime: { value: 0 },
          uDistortion: { value: 1.0 },
          uPointer: { value: new Vector2(0, 0) },
          uColorA: { value: new Color(primaryHex) },
          uColorB: { value: new Color(secondaryHex) },
          uScrollMix: { value: 0 },
        },
        transparent: true,
        depthWrite: false,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const auraMaterial = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: AURA_VERTEX_SHADER,
        fragmentShader: AURA_FRAGMENT_SHADER,
        uniforms: {
          uColorA: { value: new Color(primaryHex) },
        },
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  // Deterministic pseudo-random helper so node positions stay stable across mounts
  const nodesData = useMemo(() => {
    const items: { x: number; y: number; z: number; scale: number; phase: number }[] = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      const seed = (i + 1) * 12.9898;
      const r1 = Math.sin(seed) * 43758.5453;
      const r2 = Math.sin(seed * 1.37) * 24634.6345;
      const r3 = Math.sin(seed * 2.13) * 15973.3141;
      const u = r1 - Math.floor(r1);
      const v = r2 - Math.floor(r2);
      const w = r3 - Math.floor(r3);

      const theta = u * Math.PI * 2;
      const phi = Math.acos(2 * v - 1);
      const radius = 2.45 + w * 2.35;

      items.push({
        x: radius * Math.sin(phi) * Math.cos(theta),
        y: radius * Math.sin(phi) * Math.sin(theta),
        z: radius * Math.cos(phi),
        scale: 0.018 + (i % 5) * 0.008,
        phase: u * Math.PI * 2,
      });
    }
    return items;
  }, []);

  // Constellation edges connecting selected nearby nodes
  const edgeGeometry = useMemo(() => {
    const positions: number[] = [];
    const subset = nodesData.slice(0, 42);
    for (let i = 0; i < subset.length; i++) {
      for (let j = i + 1; j < subset.length; j++) {
        const a = subset[i];
        const b = subset[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
        if (dist < 1.95) {
          positions.push(a.x, a.y, a.z, b.x, b.y, b.z);
        }
      }
    }
    const geo = new BufferGeometry();
    geo.setAttribute('position', new Float32BufferAttribute(positions, 3));
    return geo;
  }, [nodesData]);

  // Populate instanced ambient node cloud & calibration ring ticks once
  useEffect(() => {
    const dummy = new Object3D();
    if (cloudRef.current) {
      nodesData.forEach((n, i) => {
        dummy.position.set(n.x, n.y, n.z);
        dummy.scale.setScalar(n.scale);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        cloudRef.current!.setMatrixAt(i, dummy.matrix);
      });
      cloudRef.current.instanceMatrix.needsUpdate = true;
    }

    if (ticksRef.current) {
      const ringRadius = 2.08;
      for (let i = 0; i < TICK_COUNT; i++) {
        const angle = (i / TICK_COUNT) * Math.PI * 2;
        const isMajor = i % 6 === 0;
        dummy.position.set(Math.cos(angle) * ringRadius, Math.sin(angle) * ringRadius, 0);
        dummy.rotation.set(0, 0, angle);
        dummy.scale.set(isMajor ? 0.14 : 0.065, isMajor ? 0.018 : 0.011, 0.018);
        dummy.updateMatrix();
        ticksRef.current.setMatrixAt(i, dummy.matrix);
      }
      ticksRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [nodesData]);

  // Optional gentle click-and-drag inertia orbit on hero viewport
  useEffect(() => {
    if (mode !== 'hero') return;
    const dom = gl.domElement;

    const onDown = (e: PointerEvent) => {
      dragRef.current.active = true;
      dragRef.current.lastX = e.clientX;
      dragRef.current.lastY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragRef.current.active) return;
      const dx = e.clientX - dragRef.current.lastX;
      const dy = e.clientY - dragRef.current.lastY;
      dragRef.current.lastX = e.clientX;
      dragRef.current.lastY = e.clientY;
      dragRef.current.velY = dx * 0.0055;
      dragRef.current.velX = dy * 0.004;
      dragRef.current.rotY += dragRef.current.velY;
      dragRef.current.rotX += dragRef.current.velX;
    };
    const onUp = () => {
      dragRef.current.active = false;
    };

    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);

    return () => {
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [gl, mode]);

  // Clean GPU resource disposal
  useEffect(() => {
    return () => {
      coreMaterial.dispose();
      auraMaterial.dispose();
      edgeGeometry.dispose();
    };
  }, [coreMaterial, auraMaterial, edgeGeometry]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const scrollRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));

    // Smooth color transitions across domain switches
    coreMaterial.uniforms.uColorA.value.lerp(targetColorA, dt * 4.5);
    coreMaterial.uniforms.uColorB.value.lerp(targetColorB, dt * 4.5);
    auraMaterial.uniforms.uColorA.value.lerp(targetColorA, dt * 4.5);
    coreMaterial.uniforms.uScrollMix.value += (scrollRatio - coreMaterial.uniforms.uScrollMix.value) * dt * 3;
    coreMaterial.uniforms.uPointer.value.lerp(state.pointer, dt * 4);

    if (!still) {
      coreMaterial.uniforms.uTime.value += dt;
      coreMaterial.uniforms.uDistortion.value +=
        ((1 + scrollRatio * 0.45) - coreMaterial.uniforms.uDistortion.value) * dt * 3;
    }

    // Apply drag inertia decay
    const d = dragRef.current;
    if (!d.active) {
      d.velX *= 0.94;
      d.velY *= 0.94;
      d.rotX += d.velX;
      d.rotY += d.velY;
    }

    const root = rootRef.current;
    if (root) {
      const targetScale = mode === 'ambient' ? 0.92 + Math.sin(scrollRatio * Math.PI) * 0.14 : 1 - scrollRatio * 0.16;
      const targetX = mode === 'ambient' ? 0.8 - scrollRatio * 1.4 : state.pointer.x * 0.35;
      const targetY = mode === 'ambient' ? 0.25 - scrollRatio * 0.45 : state.pointer.y * 0.22;

      root.scale.x += (targetScale - root.scale.x) * dt * 3;
      root.scale.y += (targetScale - root.scale.y) * dt * 3;
      root.scale.z += (targetScale - root.scale.z) * dt * 3;
      root.position.x += (targetX - root.position.x) * dt * 3;
      root.position.y += (targetY - root.position.y) * dt * 3;

      if (!still) {
        const autoRotY = state.clock.elapsedTime * 0.14 + scrollRatio * Math.PI * 1.35 + d.rotY;
        const autoRotX = state.pointer.y * 0.18 + scrollRatio * 0.45 + d.rotX;
        root.rotation.y += (autoRotY - root.rotation.y) * dt * 3.5;
        root.rotation.x += (autoRotX - root.rotation.x) * dt * 3.5;
      }
    }

    if (!still) {
      if (coreRef.current) {
        coreRef.current.rotation.y -= dt * 0.16;
        coreRef.current.rotation.z += dt * 0.08;
      }
      if (ringARef.current) {
        ringARef.current.rotation.z += dt * 0.18;
      }
      if (ringBRef.current) {
        ringBRef.current.rotation.x += dt * 0.14;
        ringBRef.current.rotation.y -= dt * 0.2;
      }
      if (ringCRef.current) {
        ringCRef.current.rotation.y += dt * 0.24;
      }
    }
  });

  const satelliteRadii = [1.85, 2.28, 2.66];

  return (
    <group ref={rootRef}>
      {/* Custom GLSL sculpted core */}
      <group ref={coreRef}>
        <mesh material={coreMaterial}>
          <icosahedronGeometry args={[1.18, 5]} />
        </mesh>

        {/* Precision inner wireframe lattice */}
        <mesh scale={1.03}>
          <icosahedronGeometry args={[1.18, 2]} />
          <meshBasicMaterial
            color={primaryHex}
            wireframe
            transparent
            opacity={0.22}
          />
        </mesh>

        {/* Soft additive Fresnel halo */}
        <mesh scale={1.19} material={auraMaterial}>
          <sphereGeometry args={[1.18, 40, 40]} />
        </mesh>

        {/* Crisp inner kernel */}
        <mesh>
          <octahedronGeometry args={[0.38, 0]} />
          <meshBasicMaterial color={primaryHex} wireframe transparent opacity={0.6} />
        </mesh>
      </group>

      {/* Primary calibrated gimbal ring with instanced tick notches */}
      <group ref={ringARef} rotation={[0.42, -0.35, 0]}>
        <mesh>
          <torusGeometry args={[2.08, 0.008, 8, 128]} />
          <meshBasicMaterial color={primaryHex} transparent opacity={0.5} />
        </mesh>
        <instancedMesh ref={ticksRef} args={[undefined, undefined, TICK_COUNT]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial color={primaryHex} transparent opacity={0.55} />
        </instancedMesh>
        {/* Domain satellite beacon */}
        <mesh position={[2.08, 0, 0]}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshBasicMaterial color="#EEF2F7" />
        </mesh>
      </group>

      {/* Secondary tilted orbital ring */}
      <group ref={ringBRef} rotation={[1.15, 0.65, 0.2]}>
        <mesh>
          <torusGeometry args={[satelliteRadii[1], 0.007, 8, 128]} />
          <meshBasicMaterial color={secondaryHex} transparent opacity={0.45} />
        </mesh>
        <mesh position={[-satelliteRadii[1], 0, 0]}>
          <sphereGeometry args={[0.068, 16, 16]} />
          <meshBasicMaterial color={secondaryHex} />
        </mesh>
        <mesh position={[0, satelliteRadii[1], 0]}>
          <octahedronGeometry args={[0.065, 0]} />
          <meshBasicMaterial color="#F59E0B" />
        </mesh>
      </group>

      {/* Outer thin telemetry arc ring */}
      <group ref={ringCRef} rotation={[-0.78, 0.4, 0.55]}>
        <mesh>
          <torusGeometry args={[satelliteRadii[2], 0.005, 8, 128, Math.PI * 1.45]} />
          <meshBasicMaterial color={primaryHex} transparent opacity={0.3} />
        </mesh>
        <mesh position={[satelliteRadii[2], 0, 0]}>
          <sphereGeometry args={[0.055, 14, 14]} />
          <meshBasicMaterial color={primaryHex} />
        </mesh>
      </group>

      {/* Instanced ambient node field */}
      <instancedMesh ref={cloudRef} args={[undefined, undefined, NODE_COUNT]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial color={primaryHex} transparent opacity={0.48} />
      </instancedMesh>

      {/* Subtle constellation edges */}
      <lineSegments geometry={edgeGeometry}>
        <lineBasicMaterial color={secondaryHex} transparent opacity={0.14} />
      </lineSegments>

      {/*
        Optional Future Avatar Hook:
        When `public/models/character.glb` is added later, mount a GLTFLoader / useGLTF
        group right here with a Suspense fallback to the procedural shader core above.
      */}
    </group>
  );
}
