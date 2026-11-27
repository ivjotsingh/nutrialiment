import {
  Children,
  Fragment,
  isValidElement,
  type ElementType,
  type ReactNode,
} from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "../../lib/motion";

/**
 * Splits children into word tokens and lifts each one out of a mask.
 *
 * Inline elements are kept as atomic tokens so italics, links and coloured
 * spans keep their styling. Whitespace is re-inserted between masks, which
 * preserves natural wrapping and selection behaviour.
 */

type Token = { kind: "word"; node: ReactNode } | { kind: "break" };

function tokenize(children: ReactNode): Token[] {
  const tokens: Token[] = [];

  const walk = (node: ReactNode) => {
    if (node === null || node === undefined || typeof node === "boolean") return;

    if (typeof node === "string" || typeof node === "number") {
      String(node)
        .split(/\s+/)
        .filter(Boolean)
        .forEach((word) => tokens.push({ kind: "word", node: word }));
      return;
    }

    if (Array.isArray(node)) {
      node.forEach(walk);
      return;
    }

    if (!isValidElement(node)) return;

    if (node.type === "br") {
      tokens.push({ kind: "break" });
      return;
    }

    if (node.type === Fragment) {
      Children.forEach(
        (node.props as { children?: ReactNode }).children,
        walk,
      );
      return;
    }

    tokens.push({ kind: "word", node });
  };

  Children.forEach(children, walk);
  return tokens;
}

export function WordReveal({
  children,
  as = "div",
  className,
  delay = 0,
  stagger = 0.045,
  duration = 0.82,
  once = true,
  amount = 0.35,
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  once?: boolean;
  amount?: number;
}) {
  const reduce = useReducedMotion();
  const Tag = as as ElementType;

  if (reduce) {
    return <Tag className={className}>{children}</Tag>;
  }

  const tokens = tokenize(children);
  let wordIndex = 0;

  return (
    <Tag className={className}>
      {tokens.map((token, i) => {
        if (token.kind === "break") {
          return <br key={`br-${i}`} />;
        }

        const index = wordIndex++;
        return (
          <Fragment key={`word-${i}`}>
            {index > 0 && " "}
            <span className="word-mask">
              <motion.span
                className="inline-block"
                initial={{ y: "118%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once, amount }}
                transition={{
                  duration,
                  delay: delay + index * stagger,
                  ease: EASE,
                }}
              >
                {token.node}
              </motion.span>
            </span>
          </Fragment>
        );
      })}
    </Tag>
  );
}
