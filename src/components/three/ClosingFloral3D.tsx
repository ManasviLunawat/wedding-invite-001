import { FloatingPetals3D } from "@/components/three/FloatingPetals3D";

interface ClosingFloral3DProps {
  pointer: { x: number; y: number };
  reducedMotion: boolean;
}

/**
 * Closing section delicate Three.js floating rose & marigold petal atmosphere.
 */
export function ClosingFloral3D({
  pointer,
  reducedMotion,
}: ClosingFloral3DProps) {
  return (
    <FloatingPetals3D
      pointer={pointer}
      reducedMotion={reducedMotion}
      count={16}
      className="w-full h-full pointer-events-none"
    />
  );
}
