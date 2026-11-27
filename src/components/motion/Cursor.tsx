import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

/**
 * A soft sage ring that trails the pointer on fine-pointer devices.
 * The native cursor is intentionally kept — this is an aura, not a
 * replacement — so usability and text selection are untouched.
 */
export function Cursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const ringX = useSpring(x, { stiffness: 320, damping: 28, mass: 0.35 });
  const ringY = useSpring(y, { stiffness: 320, damping: 28, mass: 0.35 });

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setEnabled(true);

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);

      const target = event.target;
      const interactive =
        target instanceof Element &&
        Boolean(
          target.closest(
            'a, button, [role="button"], [data-cursor="grow"], summary',
          ),
        );
      setActive(interactive);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [reduce, x, y]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] hidden overflow-hidden lg:block"
    >
      <motion.span
        className="absolute left-0 top-0 rounded-full border border-moss/35"
        style={{
          x: ringX,
          y: ringY,
          width: 34,
          height: 34,
          marginLeft: -17,
          marginTop: -17,
          opacity: visible ? 1 : 0,
        }}
        animate={{
          scale: active ? 1.65 : 1,
          backgroundColor: active
            ? "rgba(139, 156, 131, 0.14)"
            : "rgba(139, 156, 131, 0)",
          borderColor: active
            ? "rgba(139, 156, 131, 0.55)"
            : "rgba(62, 82, 55, 0.28)",
        }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.span
        className="absolute left-0 top-0 h-[5px] w-[5px] rounded-full bg-forest/70"
        style={{
          x,
          y,
          marginLeft: -2.5,
          marginTop: -2.5,
          opacity: visible && !active ? 1 : 0,
        }}
        transition={{ duration: 0.2 }}
      />
    </div>
  );
}
