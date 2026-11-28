import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";

const Box: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight position={[3, 5, 4]} intensity={2} />
      <mesh rotation={[0.4, f * 0.03, 0.2]}>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial color="#ff2222" />
      </mesh>
    </>
  );
};

export const Test3D: React.FC = () => (
  <AbsoluteFill style={{ background: "#101020" }}>
    <ThreeCanvas width={1080} height={1920} camera={{ position: [0, 0, 6], fov: 50 }}>
      <Box />
    </ThreeCanvas>
  </AbsoluteFill>
);
