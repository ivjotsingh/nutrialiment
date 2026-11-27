import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { motion, useReducedMotion, useSpring } from "framer-motion";

/**
 * Pointer-reactive card: a restrained 3D tilt plus a spotlight that tracks
 * the cursor. Both are disabled for touch and reduced-motion visitors.
 */
export function TiltCard({
  children,
  className,
  max = 6,
  spotlight = "rgba(139, 156, 131, 0.22)",
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  spotlight?: string | false;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const rotateX = useSpring(0, { stiffness: 180, damping: 20, mass: 0.5 });
  const rotateY = useSpring(0, { stiffness: 180, damping: 20, mass: 0.5 });

  useEffect(() => {
    if (reduce) return;
    setEnabled(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, [reduce]);

  const onMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rotateX.set((0.5 - py) * max * 2);
    rotateY.set((px - 0.5) * max * 2);
    ref.current.style.setProperty("--spot-x", `${px * 100}%`);
    ref.current.style.setProperty("--spot-y", `${py * 100}%`);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={`group/tilt relative ${className ?? ""}`}
      style={
        enabled
          ? {
              rotateX,
              rotateY,
              transformPerspective: 1000,
              transformStyle: "preserve-3d",
            }
          : undefined
      }
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {children}
      {spotlight && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/tilt:opacity-100"
          style={{
            background: `radial-gradient(260px circle at var(--spot-x, 50%) var(--spot-y, 50%), ${spotlight}, transparent 72%)`,
          }}
        />
      )}
    </motion.div>
  );
}
