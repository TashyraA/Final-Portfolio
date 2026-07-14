import { Canvas } from "@react-three/fiber";
import { Float, Sphere } from "@react-three/drei";

const BackgroundScene = () => {
  return (
    <div className="background-canvas">
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={1.2} color="#ff7adf" />
        <pointLight position={[-5, -3, -5]} intensity={0.8} color="#c7a4ff" />

        <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
          <Sphere args={[1.4, 32, 32]} position={[-2, 0.5, 0]}>
            <meshStandardMaterial
              color="#ff7adf"
              emissive="#ff7adf"
              emissiveIntensity={0.9}
              roughness={0.2}
              metalness={0.7}
            />
          </Sphere>
        </Float>

        <Float speed={2.5} rotationIntensity={1.2} floatIntensity={1.8}>
          <Sphere args={[1, 32, 32]} position={[2.5, -0.5, -1]}>
            <meshStandardMaterial
              color="#c7a4ff"
              emissive="#c7a4ff"
              emissiveIntensity={0.9}
              roughness={0.25}
              metalness={0.6}
            />
          </Sphere>
        </Float>

        <Float speed={1.8} rotationIntensity={0.8} floatIntensity={1.2}>
          <Sphere args={[0.7, 32, 32]} position={[0, 1.8, -2]}>
            <meshStandardMaterial
              color="#7dd3fc"
              emissive="#7dd3fc"
              emissiveIntensity={0.8}
              roughness={0.3}
              metalness={0.5}
            />
          </Sphere>
        </Float>
      </Canvas>
    </div>
  );
};

export default BackgroundScene;
