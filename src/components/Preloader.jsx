import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useReduced } from "./MotionPrimitives";

export default function Preloader({ first = "BEED", last = "GEOAI", onDone }) {
  const reduced = useReduced();
  const [split, setSplit] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (reduced) {
      setDone(true);
      onDone?.();
      return;
    }
    const t1 = setTimeout(() => setSplit(true), 950);
    const t2 = setTimeout(() => {
      setDone(true);
      onDone?.();
    }, 1850);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [reduced, onDone]);

  if (done) return null;

  const ease = [0.76, 0, 0.24, 1];
  const wordCls =
    "px-4 text-center font-display text-[21vw] font-900 uppercase leading-[0.8] tracking-[-0.05em] text-accent md:text-[14vw]";

  return (
    <div className="fixed inset-0 z-[10000]" aria-hidden="true">
      <motion.div
        className="absolute inset-x-0 top-0 flex h-1/2 items-end justify-center overflow-hidden bg-bg"
        initial={{ y: 0 }}
        animate={{ y: split ? "-100%" : 0 }}
        transition={{ duration: 0.85, ease }}
      >
        <motion.p
          className={`${wordCls} translate-y-[0.06em]`}
          initial={{ y: "100%" }}
          animate={{ y: "6%" }}
          transition={{ duration: 0.65, ease: [0.2, 0.7, 0.1, 1] }}
        >
          {first}
        </motion.p>
      </motion.div>

      <motion.div
        className="absolute inset-x-0 bottom-0 flex h-1/2 items-start justify-center overflow-hidden bg-bg"
        initial={{ y: 0 }}
        animate={{ y: split ? "100%" : 0 }}
        transition={{ duration: 0.85, ease }}
      >
        <motion.p
          className={wordCls}
          initial={{ y: "-100%" }}
          animate={{ y: "-6%" }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.2, 0.7, 0.1, 1] }}
        >
          {last}
        </motion.p>
      </motion.div>
    </div>
  );
}

