"use client";
import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

const M = THREE.MathUtils;

function stage() {
  const s = Array.from(document.querySelectorAll<HTMLElement>("[data-world]"));
  let i = 0;
  while (i < s.length - 1 && scrollY >= s[i + 1].offsetTop) i++;
  if (i >= s.length - 1) return i;
  return i + M.clamp((scrollY - s[i].offsetTop) / (s[i + 1].offsetTop - s[i].offsetTop), 0, 1);
}

// [x, y, scale, turn] for each of the 9 sections
const DESKTOP = [[0.18, 0, 0.95, 0], [0.25, 0, 0.95, 6.3], [-0.25, 0, 0.95, 12.6], [0.28, 0, 0.8, 18.8], [0.8, 0, 0.2, 25], [0.8, 0, 0.2, 25], [0.8, 0, 0.2, 31], [0.8, 0, 0.2, 31], [-0.24, 0, 0.95, 37.7]];
const MOBILE = [[0, 0.1, 0.55, 0], [0, -0.28, 0.45, 6.3], [0, -0.32, 0.4, 12.6], [0, -0.9, 0.01, 18.8], [0, -0.9, 0.01, 25], [0, -0.9, 0.01, 25], [0, -0.9, 0.01, 31], [0, -0.9, 0.01, 31], [0, -0.26, 0.45, 37.7]];

// smooth curves instead of straight segments
const curve = (p: number[][]) => new THREE.SplineCurve(p.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(160);
const CUP = curve([[0,-1],[0.45,-1],[0.68,-0.99],[0.82,-0.93],[0.98,-0.7],[1.09,-0.25],[1.14,0.35],[1.16,0.9],[1.155,0.98],[1.11,1.03],[1.06,1.01],[1.04,0.94],[1.03,0.5],[0.98,0],[0.85,-0.55],[0.55,-0.82],[0,-0.86]]);
const SAUCER = curve([[0,-1.13],[0.8,-1.13],[1.25,-1.11],[1.65,-0.99],[1.82,-0.9],[1.84,-0.86],[1.78,-0.845],[1.65,-0.9],[1.3,-0.995],[1,-1.005],[0,-1.005]]);
const PLINTH = curve([[0,-1.135],[1,-1.135],[1.9,-1.135],[2.2,-1.135],[2.27,-1.15],[2.3,-1.2],[2.3,-1.3],[2.27,-1.38],[2.2,-1.4],[1.9,-1.4],[1,-1.4],[0,-1.4]]);
const HANDLE = new THREE.CatmullRomCurve3([[1.08,0.62],[1.55,0.66],[1.8,0.25],[1.65,-0.25],[0.98,-0.48]].map(([x, y]) => new THREE.Vector3(x, y, 0)));
const LOGO = CUP.slice(0, 80).filter((p) => p.y > -0.4 && p.y < 0.22).map((p) => new THREE.Vector2(p.x * 1.006, p.y));

function paint(draw: (c: CanvasRenderingContext2D) => void) {
  const el = document.createElement("canvas");
  el.width = el.height = 1024;
  draw(el.getContext("2d")!);
  const t = new THREE.CanvasTexture(el);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

const Ceramic = ({ color }: { color: string }) => (
  <meshPhysicalMaterial color={color} roughness={0.3} clearcoat={0.8} clearcoatRoughness={0.15} side={THREE.DoubleSide} />
);

function Cup({ accent }: { accent: string }) {
  const lift = useRef<THREE.Group>(null);
  const root = useRef<THREE.Group>(null);
  const steam = useRef<THREE.Group>(null);
  const mouse = useRef(0);
  const { width, height } = useThree((s) => s.viewport);
  const size = useThree((s) => s.size);

  const latte = useMemo(() => paint((c) => {
    const g = c.createRadialGradient(512, 512, 40, 512, 512, 512);
    g.addColorStop(0, "#9a5526"); g.addColorStop(0.75, "#6b3315"); g.addColorStop(0.95, "#b87a42"); g.addColorStop(1, "#7a4420");
    c.fillStyle = g; c.fillRect(0, 0, 1024, 1024);
    // rosetta leaf
    c.strokeStyle = "#f6e3c5"; c.lineCap = "round"; c.shadowColor = "#f6e3c5"; c.shadowBlur = 14;
    for (let i = 0; i < 9; i++) {
      const y = 760 - i * 55, w = 270 - i * 24;
      c.lineWidth = 34 - i * 1.5;
      c.beginPath();
      c.moveTo(512 - w, y - 70);
      c.quadraticCurveTo(512 - w * 0.6, y + 40, 512, y);
      c.quadraticCurveTo(512 + w * 0.6, y + 40, 512 + w, y - 70);
      c.stroke();
    }
    c.lineWidth = 12;
    c.beginPath(); c.moveTo(512, 860); c.lineTo(512, 230); c.stroke();
  }), []);

  const logo = useMemo(() => paint((c) => {
    c.fillStyle = "#2a1f5c";
    c.beginPath(); c.arc(512, 512, 330, 0, Math.PI * 2); c.fill();
    c.globalCompositeOperation = "destination-out";
    c.beginPath(); c.arc(660, 420, 290, 0, Math.PI * 2); c.fill();
  }), []);

  const puff = useMemo(() => paint((c) => {
    const g = c.createRadialGradient(512, 512, 0, 512, 512, 512);
    g.addColorStop(0, "rgba(255,255,255,0.6)"); g.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = g; c.fillRect(0, 0, 1024, 1024);
  }), []);

  useEffect(() => {
    const move = (e: PointerEvent) => { mouse.current = (e.clientX / innerWidth) * 2 - 1; };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useFrame(({ clock }, dt) => {
    const g = root.current;
    if (!g || !lift.current) return;
    const keys = width > height ? DESKTOP : MOBILE;
    const s = stage();
    const i = Math.min(Math.floor(s), keys.length - 2);
    const t = M.smoothstep(s - i, 0, 1);
    const [x, y, scale, turn] = keys[i].map((n, k) => M.lerp(n, keys[i + 1][k], t));
    g.position.x = M.damp(g.position.x, x * width, 5, dt);
    g.position.y = M.damp(g.position.y, y * height, 5, dt);
    g.scale.setScalar(M.damp(g.scale.x, scale, 5, dt));
    g.rotation.y = M.damp(g.rotation.y, turn + mouse.current * 0.4, 5, dt);

    // move up with the footer so it never slices the mug
    const footer = document.querySelector("footer");
    const covered = footer ? Math.max(0, size.height - footer.getBoundingClientRect().top) : 0;
    lift.current.position.y = (covered / size.height) * height;

    steam.current?.children.forEach((p, k) => {
      const life = (clock.elapsedTime * 0.18 + k / 10) % 1;
      p.position.set(Math.sin(life * 6 + k) * 0.22, 1.1 + life * 1.8, 0);
      p.scale.setScalar(0.3 + life * 0.9);
      (p as THREE.Sprite).material.opacity = Math.sin(life * Math.PI) * 0.18;
    });
  });

  return (
    <group ref={lift}>
      <group rotation-x={0.35}>
        <group ref={root}>
          <mesh castShadow receiveShadow><latheGeometry args={[CUP, 160, Math.PI]} /><Ceramic color="#f4ede2" /></mesh>
          <mesh castShadow receiveShadow><tubeGeometry args={[HANDLE, 128, 0.125, 48]} /><Ceramic color="#f4ede2" /></mesh>
          <mesh receiveShadow position-y={0.84} rotation-x={-Math.PI / 2}>
            <circleGeometry args={[1.038, 160]} /><meshStandardMaterial map={latte} roughness={0.35} />
          </mesh>
          <mesh>
            <latheGeometry args={[LOGO, 48, -0.28, 0.56]} />
            <meshStandardMaterial map={logo} transparent roughness={0.3} />
          </mesh>
          <mesh castShadow receiveShadow><latheGeometry args={[SAUCER, 160]} /><Ceramic color={accent} /></mesh>
          <mesh receiveShadow><latheGeometry args={[PLINTH, 160]} /><meshStandardMaterial color="#3b3248" roughness={0.8} side={THREE.DoubleSide} /></mesh>
          <group ref={steam}>
            {Array.from({ length: 10 }, (_, k) => (
              <sprite key={k}><spriteMaterial map={puff} transparent depthWrite={false} /></sprite>
            ))}
          </group>
        </group>
      </group>
    </group>
  );
}

function BeanStorm() {
  const ref = useRef<THREE.InstancedMesh>(null);
  const dummy = useRef(new THREE.Object3D());

  const bean = useMemo(() => {
    const g = new THREE.SphereGeometry(1, 48, 48);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const groove = z > 0 ? 0.35 * Math.exp(-((x - 0.15 * Math.sin(y * 3)) ** 2) / 0.012) : 0;
      p.setXYZ(i, x, y * 1.4, (z - groove * z) * 0.65);
    }
    g.computeVertexNormals();
    return g;
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const time = clock.elapsedTime, p = stage() / 8, d = dummy.current;
    for (let i = 0; i < 36; i++) {
      const a = i * 2.4 + time * 0.08 + p * 6;
      const r = 3 + (i % 9) * 0.8;
      d.position.set(Math.cos(a) * r, Math.sin(i * 7.3) * 4, -4 - (i % 5) + Math.sin(a));
      d.rotation.set(time * 0.3 + i, time * 0.2 + i, i);
      d.scale.setScalar(0.14);
      d.updateMatrix();
      ref.current.setMatrixAt(i, d.matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[bean, undefined, 36]} frustumCulled={false}>
      <meshStandardMaterial color="#6f3a1c" roughness={0.45} />
    </instancedMesh>
  );
}

export default function Scene({ accent }: { accent: string }) {
  return (
    <Canvas shadows="percentage" camera={{ position: [0, 0, 8], fov: 40 }} dpr={[1, 2]}>
      <ambientLight intensity={0.45} />
      <directionalLight castShadow position={[-4, 6, 4]} intensity={2} shadow-mapSize={[1024, 1024]} shadow-radius={8}
        shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={8} shadow-camera-bottom={-8}
        shadow-bias={-0.0004} shadow-normalBias={0.04} />
      <Cup accent={accent} />
      <BeanStorm />
      <Environment resolution={256}>
        <Lightformer form="circle" position={[0, 4, 3]} scale={5} intensity={2} />
        <Lightformer form="circle" position={[-5, 0, 2]} scale={4} intensity={1} color="#ffd0e8" />
        <Lightformer form="circle" position={[5, 0, 2]} scale={4} intensity={1} color="#cfefff" />
      </Environment>
    </Canvas>
  );
}