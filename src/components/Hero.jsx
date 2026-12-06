import React, { useLayoutEffect, useMemo, useRef } from "react";
import { motion, useMotionValue, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Linkedin, Mail, MapPin } from "lucide-react";
import { EASE, useReduced } from "./MotionPrimitives";

const BASE_STAT_EXTRA = 118;
const MOBILE_STAT_EXTRA = 84;
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const lerp = (a, b, t) => a + (b - a) * t;

function splitLastWord(str = "") {
  const idx = str.lastIndexOf(" ");
  return idx > 0 ? [str.slice(0, idx), str.slice(idx + 1)] : [str];
}

function useCursorRevealEnabled() {
  return useMemo(() => {
    if (typeof window === "undefined") return false;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return finePointer && !reduced;
  }, []);
}

const BIG_WORD_CLS =
  "absolute block select-none whitespace-nowrap font-display font-900 uppercase leading-[0.8] tracking-[-0.045em]";

export default function Hero({ profile, started }) {
  const reduced = useReduced();
  const canReveal = useCursorRevealEnabled();

  const sectionRef = useRef(null);
  const desktopCardRef = useRef(null);
  const roleRef = useRef(null);
  const bottomLeftRef = useRef(null);
  const mobileCardRef = useRef(null);
  const mobileRoleRef = useRef(null);
  const mobileBarRef = useRef(null);
  const mobileBtnsRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const fadeWords = useTransform(scrollYProgress, [0, 0.28], [1, 0]);
  const topWordY = useTransform(scrollYProgress, [0, 0.32], [0, -90]);
  const botWordY = useTransform(scrollYProgress, [0, 0.32], [0, 90]);
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

  const imgLeft = useTransform(scrollYProgress, [0.12, 0.58], ["50%", "25%"]);
  const imgScale = useTransform(scrollYProgress, [0.12, 0.58], [1, 0.9]);

  const leftBlockLeft = useTransform(scrollYProgress, [0.12, 0.6], ["3%", "52%"]);
  const leftBlockBottom = useTransform(scrollYProgress, [0.45, 0.66], ["5%", "13%"]);
  const leftBlockScale = useTransform(scrollYProgress, [0.12, 0.6], [1.15, 1]);

  const statHeight = useTransform(scrollYProgress, [0.5, 0.72], [0, BASE_STAT_EXTRA]);
  const statOpacity = useTransform(scrollYProgress, [0.58, 0.74], [0, 1]);
  const mobileStatHeight = useTransform(scrollYProgress, [0.45, 0.68], [0, MOBILE_STAT_EXTRA]);
  const mobileLastMaxH = useTransform(scrollYProgress, [0.15, 0.45], ["30vw", "0vw"]);
  const mobileLastMb = useTransform(scrollYProgress, [0.15, 0.45], [16, 0]);

  const mobileDims = useMotionValue({ H: 0, top: 0 });
  const mobileImgEndScale = (d) =>
    d.H ? Math.min(1.05, Math.max(0.5, (d.top - d.H * 0.02 - 14) / (d.H * 0.54))) : 0.6;
  const mobileT = (p) => clamp01((p - 0.12) / 0.43);
  const mobileImgScale = useTransform([scrollYProgress, mobileDims], ([p, d]) =>
    lerp(1, mobileImgEndScale(d), mobileT(p))
  );
  const mobileImgTop = useTransform([scrollYProgress, mobileDims], ([p, d]) =>
    lerp(d.H * 0.14, d.H * 0.02, mobileT(p))
  );
  const mobileImgLeft = useTransform([scrollYProgress, mobileDims], ([p, d]) =>
    `${lerp(50, 50 - (1 - Math.min(1, mobileImgEndScale(d))) * 38, mobileT(p))}%`
  );

  const box = useMotionValue({ W: 0, H: 0, rw: 0, rh: 0, low: 0, firstRight: 0 });
  const roleStartScale = (d) =>
    Math.min(1.15, (d.W * 0.97 - Math.max(d.W * 0.63, d.firstRight + 28)) / (d.rw || 1));
  const roleEndScale = (d) => Math.min(1, (d.W * 0.45) / (d.rw || 1));
  const roleT = (p) => clamp01((p - 0.12) / 0.48);

  const roleScale = useTransform([scrollYProgress, box], ([p, d]) =>
    lerp(roleStartScale(d), roleEndScale(d), roleT(p))
  );
  const roleLeft = useTransform([scrollYProgress, box], ([p, d]) =>
    lerp(d.W * 0.97 - d.rw * roleStartScale(d), d.W * 0.52, roleT(p))
  );
  const roleTop = useTransform([scrollYProgress, box], ([p, d]) =>
    lerp(
      d.H * 0.05 + 44,
      d.H * 0.87 - d.low - 36 - d.rh * roleEndScale(d),
      clamp01((p - 0.12) / 0.54)
    )
  );

  useLayoutEffect(() => {
    const measureDesktop = () => {
      const card = desktopCardRef.current;
      const role = roleRef.current;
      const bl = bottomLeftRef.current;
      if (!card || !role || !bl || !card.clientWidth) return;
      const fw = card.querySelector("[data-firstword]");
      box.set({
        W: card.clientWidth,
        H: card.clientHeight,
        rw: role.offsetWidth,
        rh: role.offsetHeight,
        low: bl.offsetHeight - statHeight.get() + BASE_STAT_EXTRA,
        firstRight: fw ? fw.offsetLeft + fw.offsetWidth : 0,
      });
    };

    const measureMobile = () => {
      const mCard = mobileCardRef.current;
      if (!mCard || !mCard.clientHeight || !mobileRoleRef.current) return;
      const H = mCard.clientHeight;
      const stackH =
        mobileRoleRef.current.offsetHeight +
        12 +
        mobileBarRef.current.offsetHeight +
        MOBILE_STAT_EXTRA +
        16 +
        mobileBtnsRef.current.offsetHeight;
      mobileDims.set({ H, top: H - 20 - stackH });
    };

    const measureAll = () => {
      measureDesktop();
      measureMobile();
    };

    measureAll();
    const ro = new ResizeObserver(measureAll);
    if (desktopCardRef.current) ro.observe(desktopCardRef.current);
    if (mobileCardRef.current) ro.observe(mobileCardRef.current);
    document.fonts?.ready?.then(measureAll);
    return () => ro.disconnect();
  }, [box, mobileDims, statHeight]);

  const enterAnim = (delay = 0, y = 20) => ({
    initial: { opacity: 0, y: reduced ? 0 : y },
    animate: started ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.8, delay, ease: EASE },
  });

  const handleMouseMove = (e) => {
    const card = desktopCardRef.current;
    if (!card || !canReveal) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  const setRadius = (val) => {
    if (canReveal && desktopCardRef.current) {
      desktopCardRef.current.style.setProperty("--r", val);
    }
  };

  const headline = profile.headline || [];
  const roles = profile.roles || [];

  const BigWords = ({ white = false }) => (
    <>
      <motion.span
        aria-hidden="true"
        data-firstword={white ? undefined : ""}
        style={{ opacity: fadeWords, y: topWordY }}
        className={`${BIG_WORD_CLS} left-[2.5%] top-[5%] text-[clamp(7.5rem,15.5vw,16.5rem)] ${
          white ? "text-ink" : "text-accent"
        }`}
      >
        {profile.first}
      </motion.span>
      <motion.span
        aria-hidden="true"
        style={{ opacity: fadeWords, y: botWordY }}
        className={`${BIG_WORD_CLS} bottom-[2%] right-[2.5%] text-[clamp(7rem,14.5vw,15.5rem)] ${
          white ? "text-ink" : "text-accent"
        }`}
      >
        {profile.last}
      </motion.span>
    </>
  );

  const PortraitLayer = ({ color = false }) => (
    <motion.div
      style={{ left: imgLeft, x: "-50%", scale: imgScale }}
      className="absolute bottom-0 h-[126%] w-auto origin-bottom"
    >
      <div
        className="h-full w-full"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 76% 86% at 50% 62%, #000 58%, transparent 100%)",
          maskImage:
            "radial-gradient(ellipse 76% 86% at 50% 62%, #000 58%, transparent 100%)",
        }}
      >
        <img
          src={profile.avatarUrl}
          alt={color ? "" : `Portrait of ${profile.name}`}
          aria-hidden={color || undefined}
          draggable={false}
          className={`h-full w-auto max-w-none transition-all duration-300 ${
            canReveal && !color
              ? "grayscale contrast-115 brightness-90"
              : "grayscale-0 contrast-105 brightness-105"
          }`}
        />
      </div>
    </motion.div>
  );

  const ForegroundContent = ({ swap = false }) => {
    const primaryCls = swap ? "text-ink" : "text-accent";
    const secondaryCls = swap ? "text-accent" : "text-ink";
    return (
      <>
        <motion.div
          aria-hidden="true"
          style={{ opacity: scrollHintOpacity }}
          className={`mono absolute right-[3%] top-[5%] text-sm ${
            swap ? "text-accent" : "text-ink/60"
          }`}
        >
          scroll ↓
        </motion.div>

        <motion.p
          ref={swap ? undefined : roleRef}
          aria-hidden={swap || undefined}
          style={{ left: roleLeft, top: roleTop, scale: roleScale }}
          className="absolute w-max origin-top-left font-display text-[clamp(2.3rem,4.3vw,4.7rem)] font-900 uppercase leading-[1.06] tracking-[-0.035em]"
        >
          {splitLastWord(roles[0]).map((part) => (
            <span key={part} className={`block ${primaryCls}`}>
              {part}
            </span>
          ))}
          {splitLastWord(`& ${roles[1]}`).map((part) => (
            <span key={part} className={`block ${secondaryCls}`}>
              {part}
            </span>
          ))}
        </motion.p>

        <motion.div
          ref={swap ? undefined : bottomLeftRef}
          aria-hidden={swap || undefined}
          style={{ left: leftBlockLeft, bottom: leftBlockBottom, scale: leftBlockScale }}
          className="absolute w-[44%] max-w-[640px] origin-bottom-left"
        >
          <p
            className={`bar font-display text-[clamp(1.15rem,1.65vw,1.55rem)] font-800 uppercase leading-[1.28] tracking-[-0.01em] ${
              swap ? "border-ink" : ""
            }`}
          >
            <span className={`block ${primaryCls}`}>{headline[0]}</span>
            <span className={`block ${secondaryCls}`}>{headline[1]}</span>
            <span className={`block ${primaryCls}`}>{headline[2]}</span>
          </p>

          <motion.div style={{ height: statHeight, opacity: statOpacity }} className="overflow-hidden">
            <div className="pt-8">
              <p
                className={`font-display text-[clamp(1.5rem,2.3vw,2.3rem)] font-800 leading-none ${secondaryCls}`}
              >
                <span className={primaryCls}>{profile.statMetric}</span> {profile.statLabel}
              </p>
              <p
                className={`mt-3 flex items-center gap-2 text-base ${
                  swap ? "text-accent" : "text-ink/70"
                }`}
              >
                <MapPin size={16} className={primaryCls} /> {profile.location}
              </p>
            </div>
          </motion.div>

          <div className={`mt-8 flex flex-wrap gap-3 ${swap ? "invisible" : "pointer-events-auto"}`}>
            <a href="#journey" tabIndex={swap ? -1 : undefined} className="btn-primary">
              Explore journey <ArrowDown size={16} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              tabIndex={swap ? -1 : undefined}
              className="btn-ghost bg-bg/70"
            >
              <Mail size={15} /> Contact me
            </a>
          </div>
        </motion.div>
      </>
    );
  };

  return (
    <section id="top" ref={sectionRef} className="relative h-[230vh] lg:h-[260vh]">
      <h1 className="sr-only">
        {profile.name}, {roles.join(" and ")}
      </h1>

      <div className="sticky top-0 h-[100svh] px-3 pb-3 pt-[64px] sm:px-4">
        <motion.div
          {...enterAnim(0.05, 20)}
          ref={desktopCardRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setRadius("170px")}
          onMouseLeave={() => setRadius("0px")}
          className="reveal-host relative hidden h-full overflow-hidden rounded-[22px] border border-line bg-bg lg:block"
        >
          <div className="absolute inset-0">
            <PortraitLayer />
          </div>
          {canReveal && (
            <div aria-hidden="true" className="reveal-mask pointer-events-none absolute inset-0">
              <PortraitLayer color />
            </div>
          )}

          <div className="pointer-events-none absolute inset-0 z-10">
            <BigWords />
          </div>
          {canReveal && (
            <div aria-hidden="true" className="reveal-mask pointer-events-none absolute inset-0 z-10">
              <BigWords white />
            </div>
          )}

          <div className="pointer-events-none absolute inset-0 z-20">
            <ForegroundContent />
          </div>
          {canReveal && (
            <div aria-hidden="true" className="reveal-mask pointer-events-none absolute inset-0 z-20">
              <ForegroundContent swap />
            </div>
          )}
        </motion.div>

        <motion.div
          {...enterAnim(0.05, 20)}
          ref={mobileCardRef}
          className="relative h-full overflow-hidden rounded-[20px] border border-line bg-bg lg:hidden"
        >
          <motion.img
            src={profile.avatarUrl}
            alt={`Portrait of ${profile.name}`}
            draggable={false}
            style={{ left: mobileImgLeft, top: mobileImgTop, x: "-50%", scale: mobileImgScale }}
            className="absolute h-[76%] w-auto max-w-none origin-top object-cover object-bottom"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-bg/55 to-transparent" />

          <motion.span
            aria-hidden="true"
            style={{ opacity: fadeWords, y: topWordY }}
            className={`${BIG_WORD_CLS} left-4 top-4 z-10 text-[24vw] text-accent sm:text-[20vw]`}
          >
            {profile.first}
          </motion.span>

          <div className="absolute inset-x-5 bottom-5 z-20 sm:inset-x-8">
            <motion.p
              aria-hidden="true"
              style={{ opacity: fadeWords, maxHeight: mobileLastMaxH, marginBottom: mobileLastMb }}
              className="overflow-hidden whitespace-nowrap text-right font-display text-[20vw] font-900 uppercase leading-[0.8] tracking-[-0.045em] text-accent sm:text-[17vw]"
            >
              {profile.last}
            </motion.p>

            <p
              ref={mobileRoleRef}
              className="font-display text-[clamp(1.75rem,8.4vw,3.1rem)] font-900 uppercase leading-[1.02] tracking-[-0.035em]"
            >
              <span className="block text-accent">{roles[0]}</span>
              <span className="block text-ink">&amp; {roles[1]}</span>
            </p>

            <p
              ref={mobileBarRef}
              className="bar mt-3 font-display text-[clamp(1rem,4.4vw,1.45rem)] font-800 uppercase leading-[1.28]"
            >
              <span className="block text-accent">{headline[0]}</span>
              <span className="block text-ink">{headline[1]}</span>
              <span className="block text-accent">{headline[2]}</span>
            </p>

            <motion.div
              style={{ height: mobileStatHeight, opacity: statOpacity }}
              className="overflow-hidden"
            >
              <div className="pt-4">
                <p className="whitespace-nowrap font-display text-[clamp(1.05rem,4.9vw,2rem)] font-800 leading-none text-ink">
                  <span className="text-accent">{profile.statMetric}</span> {profile.statLabel}
                </p>
                <p className="mt-2 flex items-center gap-2 text-sm text-ink/70">
                  <MapPin size={15} className="text-accent" /> {profile.location}
                </p>
              </div>
            </motion.div>

            <div ref={mobileBtnsRef} className="mt-4 flex gap-3">
              <a
                href="#journey"
                className="btn-primary flex-1 justify-center whitespace-nowrap px-3 text-[13px]"
              >
                Journey <ArrowDown size={16} />
              </a>
              <a
                href={profile.linkedin_url}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost flex-1 justify-center whitespace-nowrap px-3 text-[13px]"
              >
                <Linkedin size={15} /> LinkedIn
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
