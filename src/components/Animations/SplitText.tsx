import { motion } from "motion/react";
import { EASE } from "../../lib/content";

/** Word-by-word masked reveal. Pass one string per visual line. */
export default function SplitText({ lines, className, delay = 0 }: { lines: string[]; className?: string; delay?: number }) {
  let n = 0;
  return (
    <span className={className} aria-label={lines.join(" ")}>
      {lines.map((line, li) => (
        <span key={li} className="block overflow-hidden pb-[0.1em]" aria-hidden="true">
          {line.split(" ").map((word, wi) => {
            const d = delay + n++ * 0.09;
            return (
              <motion.span
                key={wi}
                className="mr-[0.22em] inline-block"
                initial={{ y: "110%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.9, delay: d, ease: EASE }}
              >
                {word}
              </motion.span>
            );
          })}
        </span>
      ))}
    </span>
  );
}
