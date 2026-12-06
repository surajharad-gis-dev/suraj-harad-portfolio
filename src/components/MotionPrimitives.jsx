import React from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

export const EASE = [0.2, 0.7, 0.1, 1];

export function useReduced() {
  return !!useReducedMotion();
}

export function FadeUp({ children, className = "", delay = 0, as = "div" }) {
  const reduced = useReduced();
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      className={className}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </Tag>
  );
}

export function SplitHeading({
  text,
  as = "h2",
  className = "h-sec",
  accent = [],
  accentClass = "text-accent",
  delay = 0,
}) {
  const reduced = useReduced();
  const words = text.split(" ");
  const Tag = motion[as] || motion.h2;

  return (
    <Tag
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.55 }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.07, delayChildren: delay } },
      }}
    >
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span aria-hidden="true" className="inline-block overflow-hidden pb-[0.06em] align-bottom">
            <motion.span
              className={`inline-block ${accent.includes(idx) ? accentClass : ""}`}
              variants={{
                hidden: { y: reduced ? 0 : "105%" },
                show: { y: 0, transition: { duration: 0.75, ease: EASE } },
              }}
            >
              {word}
            </motion.span>
          </span>
          {idx < words.length - 1 && " "}
        </React.Fragment>
      ))}
    </Tag>
  );
}

function ScrollWord({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <>
      <motion.span aria-hidden="true" style={{ opacity }}>
        {children}
      </motion.span>{" "}
    </>
  );
}

export function ScrollWordReveal({ text, className = "" }) {
  const reduced = useReduced();
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.5"],
  });
  const words = text.split(" ");

  if (reduced) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((word, idx) => (
        <ScrollWord
          key={`${word}-${idx}`}
          progress={scrollYProgress}
          range={[idx / words.length, (idx + 1) / words.length]}
        >
          {word}
        </ScrollWord>
      ))}
    </p>
  );
}

export function ParallaxFrame({ children, className = "" }) {
  const reduced = useReduced();
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-14, 14]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}

function inlineBold(str) {
  return str.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-600 text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded border border-line bg-graphite px-1.5 py-0.5 font-mono text-[0.86em] text-accent"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

export function DetailMarkdown({ text = "", className = "" }) {
  const blocks = String(text)
    .replace(/\r/g, "")
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <div className={`space-y-4 ${className}`}>
      {blocks.map((block, bIdx) => {
        const lines = block
          .split("\n")
          .map((l) => l.trim())
          .filter(Boolean);
        const isList = lines.every((l) => /^[-*•]\s+/.test(l));
        if (isList) {
          return (
            <ul key={bIdx} className="space-y-2.5">
              {lines.map((line, lIdx) => (
                <li key={lIdx} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-[0.58em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  />
                  <span>{inlineBold(line.replace(/^[-*•]\s+/, ""))}</span>
                </li>
              ))}
            </ul>
          );
        }
        return <p key={bIdx}>{inlineBold(lines.join(" ").replace(/^#+\s*/, ""))}</p>;
      })}
    </div>
  );
}

