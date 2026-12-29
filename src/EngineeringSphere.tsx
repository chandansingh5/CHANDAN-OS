import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { CanvasTexture, Group, MathUtils, SRGBColorSpace } from "three";

function SphereLabel({ theme }: { theme: "light" | "dark" }) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 192;
    const context = canvas.getContext("2d");
    if (context) {
      context.font = "700 64px system-ui, sans-serif";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.lineWidth = 4;
      context.lineJoin = "round";
      context.strokeStyle = theme === "dark" ? "rgba(25, 43, 53, .95)" : "rgba(242, 251, 255, .95)";
      context.fillStyle = theme === "dark" ? "#e2f3f8" : "#214d64";
      context.strokeText("My Engineering Ecosystem", 512, 96);
      context.fillText("My Engineering Ecosystem", 512, 96);
    }
    const label = new CanvasTexture(canvas);
    label.colorSpace = SRGBColorSpace;
    return label;
  }, [theme]);
  useEffect(() => () => texture.dispose(), [texture]);
  return <sprite position={[0, 0, 0]} scale={[1.65, .31, 1]} renderOrder={2}>
    <spriteMaterial map={texture} transparent depthWrite={false} />
  </sprite>;
}

function OrbitalScene({ active, theme }: { active: boolean; theme: "light" | "dark" }) {
  const group = useRef<Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    if (!active) return;
    const move = (event: PointerEvent) => {
      pointer.current = { x: event.clientX / window.innerWidth - 0.5, y: event.clientY / window.innerHeight - 0.5 };
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [active]);
  useFrame((_, delta) => {
    if (!active || !group.current) return;
    const step = Math.min(delta, 0.05);
    group.current.rotation.y += step * 0.16;
    group.current.rotation.x = MathUtils.damp(group.current.rotation.x, 0.12 + pointer.current.y * 0.18, 2, step);
    group.current.rotation.z = MathUtils.damp(group.current.rotation.z, pointer.current.x * 0.12, 2, step);
  });
  return <group ref={group} rotation={[0.12, 0.24, 0]}>
    <ambientLight intensity={1.3} />
    <directionalLight position={[3, 4, 5]} intensity={2.2} color="#d6f5ff" />
    <pointLight position={[-4, -2, 2]} intensity={15} color="#a884f3" />
    <mesh scale={0.82}>
      <sphereGeometry args={[1.04, 48, 32]} />
      <shaderMaterial
        transparent
        depthWrite={false}
        uniforms={{ dark: { value: theme === "dark" ? 1 : 0 } }}
        vertexShader={`varying vec3 vNormal; varying vec3 vPosition; void main() { vNormal = normalize(normalMatrix * normal); vPosition = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`}
        fragmentShader={`varying vec3 vNormal; varying vec3 vPosition; uniform float dark; void main() { float rim = pow(1.0 - abs(normalize(vNormal).z), 2.0); vec3 color = mix(vec3(0.70, 0.89, 0.98), vec3(0.12, 0.34, 0.42), dark); color = mix(color, vec3(0.55, 0.88, 1.0), rim * 0.55); gl_FragColor = vec4(color, mix(0.18, 0.24, dark) + rim * 0.20); }`}
      />
    </mesh>
    <mesh scale={0.82}>
      <icosahedronGeometry args={[0.83, 1]} />
      <meshBasicMaterial color={theme === "dark" ? "#8edcf0" : "#168ac5"} wireframe transparent opacity={theme === "dark" ? 0.58 : 0.72} depthWrite={false} />
    </mesh>
    {[0, 1, 2].map((index) => <mesh key={index} rotation={[Math.PI / 2 + index * 0.62, index * 0.7, 0]}>
      <torusGeometry args={[1.14 + index * 0.08, 0.006, 6, 128]} />
      <meshBasicMaterial color={["#18aec8", "#6098d0", "#66bdb9"][index]} transparent opacity={theme === "dark" ? 0.42 : 0.65} />
    </mesh>)}
  </group>;
}

export default function EngineeringSphere({ active, theme, onReady }: { active: boolean; theme: "light" | "dark"; onReady: () => void }) {
  return <Canvas aria-hidden="true" onCreated={onReady} frameloop={active ? "always" : "demand"} dpr={[1, 1.25]} camera={{ position: [0, 0, 4.5], fov: 40 }} gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}>
    <OrbitalScene active={active} theme={theme} />
    <SphereLabel theme={theme} />
  </Canvas>;
}
