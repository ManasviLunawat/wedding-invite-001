import { useState } from "react";
import { motion } from "framer-motion";
import { WEDDING_RESPONSIVE_IMAGES } from "@/config/wedding";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

interface DoliOpeningStageProps {
  parted: boolean;
  pointer: { x: number; y: number };
  reducedMotion: boolean;
  onPartCurtains: () => void;
}

/**
 * Shaped luxury silk drapery panel that folds cleanly inside the Doli window
 * with subtle golden zari trim and pleated shading matching the illustration.
 */
function SilkCurtainSvg({ side }: { side: "left" | "right" }) {
  const isLeft = side === "left";
  return (
    <svg
      viewBox="0 0 100 180"
      preserveAspectRatio="none"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`silk-${side}`}
          x1={isLeft ? "0%" : "100%"}
          y1="0%"
          x2={isLeft ? "100%" : "0%"}
          y2="0%"
        >
          <stop offset="0%" stopColor="#B83B52" />
          <stop offset="30%" stopColor="#E4647B" />
          <stop offset="62%" stopColor="#C13F58" />
          <stop offset="88%" stopColor="#EC7A8F" />
          <stop offset="100%" stopColor="#9E2D43" />
        </linearGradient>
      </defs>
      <path
        d={
          isLeft
            ? "M 0 0 L 100 0 C 96 58, 92 115, 98 180 L 0 180 Z"
            : "M 0 0 L 100 0 L 100 180 L 2 180 C 8 115, 4 58, 0 0 Z"
        }
        fill={`url(#silk-${side})`}
        fillOpacity="0.96"
      />
      <path
        d={isLeft ? "M 28 0 Q 34 90 25 180" : "M 72 0 Q 66 90 75 180"}
        stroke="#F7A9B8"
        strokeWidth="2.5"
        opacity="0.35"
        fill="none"
      />
      <path
        d={isLeft ? "M 58 0 Q 62 90 55 180" : "M 42 0 Q 38 90 45 180"}
        stroke="#7E1E32"
        strokeWidth="3"
        opacity="0.35"
        fill="none"
      />
      <path
        d={isLeft ? "M 98 0 C 94 58, 90 115, 96 180" : "M 2 0 C 6 58, 10 115, 4 180"}
        stroke="#F5C85B"
        strokeWidth="3.2"
        fill="none"
      />
      <path d="M 4 176 L 96 176" stroke="#F5C85B" strokeWidth="3" />
    </svg>
  );
}

/**
 * Interactive animated Bridal Doli & Dancing Baraatis centerpiece.
 * Priority-loaded with AVIF/WebP responsive sources, animated silk window curtains
 * for the bridal peek, and gentle festive shimmer accents around the musicians.
 */
export function DoliOpeningStage({
  parted,
  pointer,
  reducedMotion,
  onPartCurtains,
}: DoliOpeningStageProps) {
  const [hovered, setHovered] = useState(false);

  const leftCurtainX = parted ? "-88%" : hovered ? "-48%" : "-20%";
  const rightCurtainX = parted ? "88%" : hovered ? "48%" : "20%";

  const curtainTransition = reducedMotion
    ? { duration: 0.2 }
    : { duration: parted ? 0.85 : 0.45, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <motion.button
      type="button"
      onClick={onPartCurtains}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      aria-label="Part the doli curtains to open the wedding invitation"
      animate={
        reducedMotion
          ? undefined
          : {
              rotateY: pointer.x * 2.5,
              rotateX: -pointer.y * 1.8,
            }
      }
      transition={{ duration: 0.25 }}
      className="group relative mx-auto w-full max-w-[540px] sm:max-w-[640px] aspect-[1024/682] cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4E1E22] rounded-2xl"
    >
      {/* Unified soft warm ground shadow + sunlit Doli aura */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 bottom-3 h-7 rounded-full bg-[#4E1E22]/12 blur-md"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-14 inset-y-4 rounded-full bg-[#FFF7EA]/70 blur-2xl"
      />

      {/* Subtle drifting celebratory gold music & sparkle motes beside Dhol & Shehnai players */}
      {!reducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
          <motion.span
            animate={{ y: [0, -10, 0], opacity: [0.45, 0.95, 0.45] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-[5%] top-[40%] font-serif text-base sm:text-lg text-[#C98E2B]"
          >
            ♪
          </motion.span>
          <motion.span
            animate={{ y: [-3, -12, -3], opacity: [0.35, 0.9, 0.35] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute right-[6%] top-[38%] font-serif text-base sm:text-lg text-[#C8553D]"
          >
            ✦
          </motion.span>
        </div>
      )}

      {/* Layer 1: Left Dancing Baraatis (Dhol Player & Pink Lehenga Dancer) */}
      <motion.div
        aria-hidden="true"
        animate={
          reducedMotion
            ? undefined
            : {
                y: [0, -5, 0],
                rotate: [-0.9, 1.1, -0.9],
              }
        }
        transition={{
          duration: 0.72,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          transformOrigin: "12% 92%",
          clipPath:
            "polygon(0% 45%, 19.5% 45%, 23% 65%, 24.5% 86%, 22% 96%, 0% 96%)",
        }}
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <ResponsiveImage
          asset={WEDDING_RESPONSIVE_IMAGES.doliProcession}
          alt=""
          ariaHidden
          priority
          className="h-full w-full object-contain"
        />
      </motion.div>

      {/* Layer 2: Right Dancing Baraati (Purple Lehenga Dancer) */}
      <motion.div
        aria-hidden="true"
        animate={
          reducedMotion
            ? undefined
            : {
                y: [-4.5, 1, -4.5],
                rotate: [1.2, -0.9, 1.2],
              }
        }
        transition={{
          duration: 0.76,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          transformOrigin: "92% 92%",
          clipPath:
            "polygon(86.5% 47%, 100% 47%, 100% 96%, 84.5% 94%, 86.2% 68%)",
        }}
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <ResponsiveImage
          asset={WEDDING_RESPONSIVE_IMAGES.doliProcession}
          alt=""
          ariaHidden
          priority
          className="h-full w-full object-contain"
        />
      </motion.div>

      {/* Layer 3: Center Bridal Doli, Bearers, Umbrellas & Shehnai Musician */}
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                y: parted ? -2 : [0, -3.5, 0],
                rotate: parted ? 0 : [-0.4, 0.4, -0.4],
              }
        }
        transition={
          parted
            ? { duration: 0.5 }
            : { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
        }
        style={{ transformOrigin: "50% 65%" }}
        className="relative h-full w-full"
      >
        <ResponsiveImage
          asset={WEDDING_RESPONSIVE_IMAGES.doliProcession}
          alt="Wedding procession carrying Dulhan Meera in a floral Doli surrounded by dancing baraatis with dhol, shehnai, and royal umbrellas"
          priority
          style={{
            clipPath:
              "polygon(0% 0%, 100% 0%, 100% 47%, 86.5% 47%, 86.2% 68%, 84.5% 94%, 84.5% 100%, 22% 100%, 22% 96%, 24.5% 86%, 23% 65%, 19.5% 45%, 0% 45%)",
          }}
          className="h-full w-full object-contain"
        />

        {/* Silk Peeking Curtains tucked neatly inside the Doli's golden arch */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute overflow-hidden rounded-t-[44%]"
          style={{
            left: "42.2%",
            top: "23.2%",
            width: "17.8%",
            height: "22.2%",
          }}
        >
          <motion.div
            initial={false}
            animate={
              !parted && !hovered && !reducedMotion
                ? { x: ["-18%", "-32%", "-18%"] }
                : { x: leftCurtainX }
            }
            transition={
              !parted && !hovered && !reducedMotion
                ? { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
                : curtainTransition
            }
            className="absolute inset-y-0 left-0 w-[53%]"
          >
            <SilkCurtainSvg side="left" />
          </motion.div>

          <motion.div
            initial={false}
            animate={
              !parted && !hovered && !reducedMotion
                ? { x: ["18%", "32%", "18%"] }
                : { x: rightCurtainX }
            }
            transition={
              !parted && !hovered && !reducedMotion
                ? { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
                : curtainTransition
            }
            className="absolute inset-y-0 right-0 w-[53%]"
          >
            <SilkCurtainSvg side="right" />
          </motion.div>
        </div>
      </motion.div>
    </motion.button>
  );
}
