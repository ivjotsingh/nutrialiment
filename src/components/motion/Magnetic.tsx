import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { motion, useReducedMotion, useSpring } from "framer-motion";

/**
 * A small magnetic pull toward the pointer. Wraps (never transforms) the
 * child, so existing hover/press effects on buttons keep working.
 */
export function Magnetic({
  children,
  className,
  strength = 0.22,
  max = 9,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const x = useSpring(0, { stiffness: 230, damping: 18, mass: 0.45 });
  const y = useSpring(0, { stiffness: 230, damping: 18, mass: 0.45 });

  useEffect(() => {
    if (reduce) return;
    setEnabled(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, [reduce]);

  const onMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-max, Math.min(max, dx * strength)));
    y.set(Math.max(-max, Math.min(max, dy * strength)));
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={enabled ? { x, y } : undefined}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.div>
  );
}
