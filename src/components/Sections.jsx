import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Brain,
  Code,
  Database,
  Globe,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Satellite,
  Server,
  Sprout,
  X,
} from "lucide-react";
import {
  FOCUS_AREAS,
  JOURNEY,
  MODULES,
  STACK_GROUPS,
  matchModulesForSkill,
} from "../data/projectData";
import {
  EASE,
  FadeUp,
  ParallaxFrame,
  ScrollWordReveal,
  SplitHeading,
  useReduced,
} from "./MotionPrimitives";
import { KisanAIPreview } from "./ModuleVisual";

const initials = (title = "") =>
  title
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();

function StackList({ items = [], className = "", light = false }) {
  return (
    <ul
      className={`flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[15px] font-500 ${
        light ? "text-black/70" : "text-ink/70"
      } ${className}`}
    >
      {items.map((item, idx) => (
        <li key={item} className="flex items-center gap-2.5">
          {idx > 0 && (
            <span
              aria-hidden="true"
              className={`h-1 w-1 rounded-full ${light ? "bg-black/35" : "bg-accent"}`}
            />
          )}
          {item}
        </li>
      ))}
    </ul>
  );
}

/* ── 1. ABOUT ─────────────────────────────────────────────────────────────── */
export function AboutSection({ text, tldr }) {
  return (
    <section id="about" className="wrap py-24 sm:py-32">
      <ScrollWordReveal
        text={text}
        className="max-w-6xl font-display text-[clamp(1.75rem,4.2vw,3.8rem)] font-700 leading-[1.08] tracking-[-0.025em] text-ink"
      />
      <FadeUp className="mt-10 max-w-2xl">
        <p className="bar text-[15px] leading-relaxed text-ink/70 sm:text-base">{tldr}</p>
      </FadeUp>
    </section>
  );
}

/* ── 2. CAREER & ACADEMIC JOURNEY (Exact 1 → 5 Progression) ────────────────── */
export function JourneySection({ items = JOURNEY }) {
  const reduced = useReduced();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.6"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [0, 1]);

  return (
    <section id="journey" className="wrap py-16 sm:py-24">
      <SplitHeading text="The journey so far" accent={[3]} />
      <p className="mt-5 max-w-2xl text-base text-ink/65">
        From Agricultural Engineering at DBSKKV Dapoli, to IIT Bombay, M.Tech in Geoinformatics,
        GIS Development at SoftTech Engineers Ltd., and building the independent SDC AI Crop Advisory
        platform.
      </p>

      <div ref={ref} className="relative mt-12 pl-10 sm:pl-12">
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-[11px] top-0 w-[2px] bg-line"
        />
        <motion.span
          aria-hidden="true"
          style={{ scaleY }}
          className="absolute bottom-0 left-[11px] top-0 w-[2px] origin-top bg-accent"
        />

        {items.map((item, idx) => (
          <FadeUp key={item.id} delay={idx * 0.05}>
            <article className="group relative border-b border-line py-7 last:border-b-0">
              <span
                aria-hidden="true"
                className="absolute -left-10 top-8 h-6 w-6 rounded-full border-[3px] border-accent bg-bg transition-colors group-hover:bg-accent sm:-left-12"
              />
              <div className="grid gap-3 sm:grid-cols-[230px_1fr] sm:gap-8">
                <div>
                  <p className="date text-accent">
                    {item.step} · {item.period}
                  </p>
                  <p className="date mt-1 font-500 text-ink/55">{item.location}</p>
                </div>
                <div>
                  <h3 className="h-card text-[clamp(1.35rem,2.4vw,1.9rem)]">{item.role}</h3>
                  <p className="mt-1.5 font-display text-lg font-600 tracking-[-0.01em] text-ink/60 sm:text-xl">
                    @ {item.org}
                  </p>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink/75">
                    {item.summary}
                  </p>
                  <Link
                    to={`/journey/${item.id}`}
                    className="mt-4 inline-flex items-center gap-1.5 font-display text-sm font-700 uppercase tracking-[0.02em] text-accent underline decoration-accent/40 decoration-2 underline-offset-[6px] transition-colors hover:decoration-accent"
                  >
                    View milestone details{" "}
                    <ArrowUpRight
                      size={16}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </div>
            </article>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

/* ── 3. SDC AI CROP ADVISORY MODULES (Alternating Dark & Light Theme) ───── */
function WorkRow({ mod, index }) {
  const reduced = useReduced();
  const reverse = index % 2 === 1;
  const light = mod.theme === "light";
  const meta = [mod.tag, mod.year].filter(Boolean).join(" · ");

  return (
    <article
      className={`grid items-center gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-16 ${
        light
          ? "my-8 -mx-5 rounded-[28px] bg-light px-5 py-10 text-black sm:-mx-8 sm:px-8 sm:py-14 lg:-mx-10 lg:px-10"
          : "border-t border-line py-12 sm:py-16"
      }`}
    >
      <div className={reverse ? "lg:order-2" : ""}>
        <FadeUp>
          {meta && <p className={`date ${light ? "text-black/60" : "text-accent"}`}>{meta}</p>}
          <Link to={`/project/${mod.id}`} className="group mt-3 block">
            <h3
              className={`h-card text-[clamp(1.8rem,3.3vw,2.9rem)] transition-colors ${
                light ? "text-black group-hover:text-black/65" : "group-hover:text-accent"
              }`}
            >
              {mod.title}
            </h3>
          </Link>
          <p
            className={`mt-5 max-w-xl text-[17px] leading-relaxed ${
              light ? "text-black/75" : "text-ink/80"
            }`}
          >
            {mod.summary}
          </p>
          {mod.stack?.length > 0 && (
            <StackList items={mod.stack.slice(0, 7)} className="mt-5" light={light} />
          )}
          <div className="mt-7 flex flex-wrap items-center gap-2 sm:gap-3">
            <Link to={`/project/${mod.id}`} className="btn-primary">
              View Architecture <ArrowUpRight size={16} />
            </Link>
          </div>
        </FadeUp>
      </div>

      {mod.visualType === "kisan-ai" ? (
        <div className={`group block ${reverse ? "lg:order-1" : ""}`}>
          <ParallaxFrame className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-graphite">
            <KisanAIPreview interactive />
          </ParallaxFrame>
        </div>
      ) : (
        <Link
          to={`/project/${mod.id}`}
          className={`group block ${reverse ? "lg:order-1" : ""}`}
          aria-label={`Open ${mod.title}`}
        >
          <ParallaxFrame
            className={`relative aspect-[4/3] overflow-hidden rounded-2xl border ${
              light ? "border-black/10 bg-light" : "border-line bg-graphite"
            }`}
          >
            {mod.image_url ? (
              <motion.img
                src={mod.image_url}
                alt={mod.title}
                loading="lazy"
                initial={reduced ? false : { scale: 1.18 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 1.2, ease: EASE }}
                className="h-full w-full object-cover object-center transition-[filter] duration-500 group-hover:brightness-110"
              />
            ) : (
              <div className="grid h-full w-full place-items-center">
                <span className="font-display text-7xl font-900 text-line">
                  {initials(mod.title)}
                </span>
              </div>
            )}
            <span className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-accent text-black opacity-0 transition-opacity group-hover:opacity-100">
              <ArrowUpRight size={18} />
            </span>
          </ParallaxFrame>
        </Link>
      )}
    </article>
  );
}

export function WorkSection({ projects = MODULES }) {
  return (
    <section id="work" className="wrap py-16 sm:py-24">
      <SplitHeading text="SDC AI Crop Advisory" accent={[2, 3]} />
      <FadeUp>
        <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-ink/70">
          Built by me with the help of AI, combining agricultural field knowledge, M.Tech
          Geoinformatics expertise, and full-stack GIS engineering — uniting multi-sensor
          satellite data cubes with vernacular Kisan AI.
        </p>
      </FadeUp>
      <div className="mt-10">
        {projects.map((mod, idx) => (
          <WorkRow key={mod.id} mod={mod} index={idx} />
        ))}
      </div>
    </section>
  );
}

/* ── 4. TECHNICAL STACK (Interactive Modal Mapping Skills to Modules) ─────── */
const ICON_MAP = {
  Globe,
  Database,
  Server,
  Brain,
  Code,
  Sprout,
};

function groupMatchedModules(group) {
  const seen = new Map();
  group.items.forEach((item) => {
    matchModulesForSkill(item).forEach((m) => seen.set(m.id, m));
  });
  return [...seen.values()];
}

function SkillModal({ view, setView, onClose }) {
  const { group, skill } = view;
  const matched = useMemo(() => {
    if (skill) {
      const target = group.items.find((i) => i.name === skill);
      return target ? matchModulesForSkill(target) : [];
    }
    return groupMatchedModules(group);
  }, [group, skill]);

  const filterableSkills = group.items.filter((i) => matchModulesForSkill(i).length > 0);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const tabCls = (active) =>
    `font-mono text-xs uppercase tracking-[0.1em] transition-colors ${
      active
        ? "font-600 text-accent underline decoration-2 underline-offset-4"
        : "text-muted hover:text-ink"
    }`;

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`Modules using ${skill || group.label}`}
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="flex max-h-[85vh] w-full max-w-2xl flex-col rounded-t-2xl border border-line bg-bg sm:rounded-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line p-5 sm:p-6">
          <div>
            <h3 className="h-card text-2xl sm:text-3xl">
              Modules using <span className="text-accent">{skill || group.label}</span>
            </h3>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
              <button
                type="button"
                className={tabCls(!skill)}
                onClick={() => setView({ group, skill: null })}
              >
                All
              </button>
              {filterableSkills.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  className={tabCls(skill === item.name)}
                  onClick={() => setView({ group, skill: item.name })}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="icon-btn shrink-0"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <ul className="overflow-y-auto p-3 sm:p-4">
          {matched.map((mod) => (
            <li key={mod.id}>
              <Link
                to={`/project/${mod.id}`}
                onClick={onClose}
                className="group flex items-center gap-4 rounded-lg p-3 transition-colors hover:bg-graphite"
              >
                <div className="aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-lg border border-line bg-graphite">
                  {mod.visualType === "kisan-ai" ? (
                    <KisanAIPreview compact interactive={false} />
                  ) : (
                    mod.image_url && (
                      <img
                        src={mod.image_url}
                        alt=""
                        className="h-full w-full object-cover object-center"
                        loading="lazy"
                      />
                    )
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="h-card text-base transition-colors group-hover:text-accent">
                    {mod.title}
                  </p>
                  <p className="mono mt-1.5 text-muted">
                    {[mod.tag, mod.year].filter(Boolean).join(" · ")}
                  </p>
                </div>
                <ArrowUpRight
                  size={18}
                  className="shrink-0 text-muted transition-colors group-hover:text-accent"
                />
              </Link>
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
}

export function StackSection() {
  const [modalView, setModalView] = useState(null);

  return (
    <section id="skills" className="wrap py-16 sm:py-24">
      <SplitHeading text="Technical stack" accent={[1]} />
      <p className="mt-5 max-w-lg text-base text-ink/65">
        Click any underlined technology to inspect the SDC AI Crop Advisory modules where it is used.
      </p>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {STACK_GROUPS.map((group, idx) => {
          const Icon = ICON_MAP[group.icon] || Layers;
          const count = groupMatchedModules(group).length;
          return (
            <FadeUp key={group.label} delay={(idx % 3) * 0.06} className="h-full">
              <div className="card flex h-full flex-col p-6 transition-colors duration-300 hover:border-accent/60">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-accent text-black">
                    <Icon size={18} />
                  </span>
                  <h3 className="h-card text-lg">{group.label}</h3>
                </div>

                <p className="mt-5 text-[15px] leading-8 text-ink/80">
                  {group.items.map((item, iIdx) => {
                    const hasMod = matchModulesForSkill(item).length > 0;
                    return (
                      <React.Fragment key={item.name}>
                        <span className="whitespace-nowrap">
                          {hasMod ? (
                            <button
                              type="button"
                              onClick={() => setModalView({ group, skill: item.name })}
                              className="underline decoration-ink/30 decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                            >
                              {item.name}
                            </button>
                          ) : (
                            <span>{item.name}</span>
                          )}
                          {iIdx < group.items.length - 1 && (
                            <span aria-hidden="true" className="pl-1.5 text-muted">
                              /
                            </span>
                          )}
                        </span>
                        {iIdx < group.items.length - 1 && " "}
                      </React.Fragment>
                    );
                  })}
                </p>

                {count > 0 && (
                  <div className="mt-auto pt-6">
                    <button
                      type="button"
                      onClick={() => setModalView({ group, skill: null })}
                      className="group inline-flex items-center gap-1.5 font-display text-sm font-700 uppercase text-accent"
                    >
                      View modules ({count})
                      <ArrowUpRight
                        size={16}
                        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </button>
                  </div>
                )}
              </div>
            </FadeUp>
          );
        })}
      </div>

      <AnimatePresence>
        {modalView && (
          <SkillModal
            view={modalView}
            setView={setModalView}
            onClose={() => setModalView(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

/* ── 5. CORE EXPERTISE (Accent Theme Section) ─────────────────────────────── */
const FOCUS_ICONS = [Satellite, Globe, Brain, Server];

export function FocusSection({ profile }) {
  return (
    <section id="focus" className="wrap py-16 sm:py-24">
      <div className="rounded-[22px] bg-accent p-7 text-black sm:p-12">
        <SplitHeading
          text="Core expertise"
          accent={[]}
          className="font-display text-[clamp(2.4rem,6.5vw,5.5rem)] font-900 uppercase leading-[0.9] tracking-[-0.04em] text-black"
        />
        <p className="mt-4 max-w-xl text-base font-500 text-black/75">
          Combining Geospatial AI, Remote Sensing, Agricultural Engineering, and Cloud Computing for
          sustainable development:
        </p>

        <div className="mt-9 grid gap-3 sm:grid-cols-2">
          {FOCUS_AREAS.map((area, idx) => {
            const Icon = FOCUS_ICONS[idx % FOCUS_ICONS.length];
            return (
              <FadeUp key={area.title} delay={idx * 0.05}>
                <div className="flex h-full items-start gap-4 rounded-2xl bg-black p-5 text-ink transition-transform duration-300 hover:-translate-y-1">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent text-black">
                    <Icon size={18} />
                  </span>
                  <div>
                    <h3 className="h-card text-lg">{area.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink/65">{area.desc}</p>
                  </div>
                </div>
              </FadeUp>
            );
          })}
        </div>

        <a
          href={`mailto:${profile.email}`}
          className="group mt-9 inline-flex flex-wrap items-center gap-2 font-display text-lg font-800 uppercase tracking-[-0.01em] text-black"
        >
          <span className="underline decoration-black/30 decoration-2 underline-offset-[6px] group-hover:decoration-black">
            Connect for GeoAI &amp; WebGIS collaborations
          </span>
          <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </section>
  );
}

/* ── 6. CONTACT & FOOTER ──────────────────────────────────────────────────── */
export function ContactSection({ profile }) {
  const reduced = useReduced();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.25"],
  });
  const letterSpacing = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? ["-0.04em", "-0.04em"] : ["0.18em", "-0.04em"]
  );

  const [userPart, domainPart] = String(profile.email).split("@");
  const waHref = profile.whatsapp
    ? `https://wa.me/${String(profile.whatsapp).replace(/\D/g, "")}`
    : null;

  return (
    <section id="contact" ref={ref} className="overflow-hidden border-t border-line">
      <div className="wrap py-20 sm:py-28">
        <motion.h2
          style={{ letterSpacing }}
          className="whitespace-nowrap font-display text-[clamp(3.1rem,12vw,11.5rem)] font-900 uppercase leading-[0.82] text-ink"
        >
          Let&apos;s <span className="text-accent">connect</span>
        </motion.h2>

        <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink/70">
          Open to discussing GeoAI systems, WebGIS development, remote sensing, and scalable
          agricultural technology.
        </p>

        <a href={`mailto:${profile.email}`} className="group mt-10 inline-block max-w-full">
          <span className="font-display text-[clamp(1.3rem,6vw,4.3rem)] font-800 leading-[1.05] tracking-[-0.03em] text-ink transition-colors group-hover:text-accent">
            <span className="whitespace-nowrap">{userPart}@</span>
            <wbr />
            <span className="whitespace-nowrap">{domainPart}</span>
          </span>
          <ArrowUpRight className="ml-1 inline-block h-[0.9em] w-[0.9em] align-[-0.05em] text-accent transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 sm:h-12 sm:w-12" />
        </a>

        <div className="mt-12 grid gap-6 border-t border-line pt-10 sm:grid-cols-2">
          <div className="space-y-3">
            {profile.phone && (
              <p className="flex items-center gap-3 text-base text-ink">
                <Phone size={17} className="text-accent" />
                <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="hover:text-accent">
                  {profile.phone}
                </a>
              </p>
            )}
            {profile.location && (
              <p className="flex items-center gap-3 text-base text-ink">
                <MapPin size={17} className="text-accent" /> {profile.location}
              </p>
            )}
          </div>
          <div className="flex flex-wrap gap-3 sm:justify-end">
            {profile.linkedin_url && (
              <a
                href={profile.linkedin_url}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
            )}
            {waHref && (
              <a href={waHref} target="_blank" rel="noreferrer" className="btn-ghost">
                <MessageCircle size={16} /> WhatsApp
              </a>
            )}
            <a href={`mailto:${profile.email}`} className="btn-ghost">
              <Mail size={16} /> Email
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-line pt-7 sm:flex-row sm:items-center">
          <p className="mono text-muted">
            © {new Date().getFullYear()} {profile.name} · GIS &amp; GeoAI Developer
          </p>
          <a href="#top" className="mono text-muted transition-colors hover:text-accent">
            Back to top ↑
          </a>
        </div>
      </div>
    </section>
  );
}

/* ── DETAIL PAGE FOOTER ───────────────────────────────────────────────────── */
export function Footer({ profile }) {
  return (
    <footer className="mt-10 border-t border-line">
      <div className="wrap py-14">
        <a
          href="/#contact"
          className="group inline-flex items-center gap-2 font-display text-[clamp(2.2rem,7vw,5rem)] font-900 uppercase leading-none tracking-[-0.04em] text-ink transition-colors hover:text-accent"
        >
          Let&apos;s <span className="text-accent">connect</span>
          <ArrowUpRight className="h-[0.8em] w-[0.8em] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
        </a>
        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="mono text-muted">
            © {new Date().getFullYear()} {profile.name}
          </p>
          <div className="flex items-center gap-3">
            {profile.linkedin_url && (
              <a
                href={profile.linkedin_url}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
            )}
            {profile.email && (
              <a href={`mailto:${profile.email}`} className="icon-btn" aria-label="Email">
                <Mail size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
