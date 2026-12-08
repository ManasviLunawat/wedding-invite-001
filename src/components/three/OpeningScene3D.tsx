import { FloatingPetals3D } from "@/components/three/FloatingPetals3D";

interface OpeningScene3DProps {
  parted: boolean;
  pointer: { x: number; y: number };
  reducedMotion: boolean;
  onRingClick?: () => void;
}

/**
 * Interactive Three.js sunlit floating floral petal stage for the Opening Experience.
 */
export function OpeningScene3D({
  parted,
  pointer,
  reducedMotion,
}: OpeningScene3DProps) {
  return (
    <FloatingPetals3D
      pointer={pointer}
      reducedMotion={reducedMotion}
      flutterBoost={parted}
      count={22}
      className="w-full h-full pointer-events-none"
    />
  );
}
