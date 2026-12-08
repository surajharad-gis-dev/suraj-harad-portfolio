import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Mail } from "lucide-react";
import { JOURNEY, MODULES } from "../data/projectData";
import Header from "./Header";
import { DetailMarkdown, FadeUp, ParallaxFrame } from "./MotionPrimitives";
import { KisanAIPreview } from "./ModuleVisual";
import { Footer } from "./Sections";

function SectionBlock({ title, children, className = "" }) {
  return (
    <FadeUp className={className}>
      <h2 className="h-card text-2xl sm:text-3xl">{title}</h2>
      <div className="mt-4 text-base leading-relaxed text-ink/80">{children}</div>
    </FadeUp>
  );
}

export function ProjectDetailPage({ profile }) {
  const { id } = useParams();
  const idx = MODULES.findIndex((m) => m.id === id);
  const mod = idx >= 0 ? MODULES[idx] : null;
  const nextMod = idx >= 0 && MODULES.length > 1 ? MODULES[(idx + 1) % MODULES.length] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [id]);

  const metaCols = mod
    ? [
        ["Module", mod.year],
        ["Domain", mod.tag],
        ["Status", mod.status],
      ].filter(([, v]) => v)
    : [];

  return (
    <>
      <Header profile={profile} />
      <main className="wrap max-w-5xl pb-10 pt-28 sm:pt-32">
        <Link
          to="/#work"
          className="inline-flex items-center gap-2 font-display text-base font-800 uppercase tracking-[0.01em] text-ink transition-colors hover:text-accent sm:text-lg"
        >
          <ArrowLeft size={20} strokeWidth={2.5} className="text-accent" /> Back to SDC AI Crop Advisory
        </Link>

        {!mod ? (
          <div className="card mt-14 p-10 text-center">
            <p className="h-card text-4xl">404</p>
            <p className="mt-2 text-sm text-ink/65">Module not found.</p>
            <Link to="/#work" className="btn-primary mt-6">
              See all modules
            </Link>
          </div>
        ) : (
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="mt-8 font-display text-[clamp(2.2rem,6vw,5rem)] font-900 uppercase leading-[0.92] tracking-[-0.04em] text-ink">
              {mod.title}
            </h1>
            {mod.subtitle && (
              <p className="mt-5 max-w-2xl font-display text-xl font-600 text-ink/70 sm:text-2xl">
                {mod.subtitle}
              </p>
            )}
            {mod.summary && (
              <p className="mt-4 max-w-3xl text-[17px] leading-relaxed text-ink/80">
                {mod.summary}
              </p>
            )}

            {(mod.image_url || mod.visualType === "kisan-ai") && (
              <ParallaxFrame className="mx-auto mt-10 aspect-[4/3] max-w-4xl overflow-hidden rounded-2xl border border-line bg-graphite">
                {mod.visualType === "kisan-ai" ? (
                  <KisanAIPreview interactive />
                ) : (
                  <img
                    src={mod.image_url}
                    alt={mod.title}
                    className="h-full w-full object-cover object-center"
                  />
                )}
              </ParallaxFrame>
            )}

            {metaCols.length > 0 && (
              <dl className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
                {metaCols.map(([k, v]) => (
                  <div key={k} className="bg-bg p-4">
                    <dt className="date font-500 text-muted">{k}</dt>
                    <dd className="mt-1.5 font-display text-base font-700 uppercase text-ink">
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="mt-14 grid gap-10 sm:grid-cols-2">
              {mod.problem && (
                <SectionBlock title="Problem addressed">
                  <DetailMarkdown text={mod.problem} />
                </SectionBlock>
              )}
              {mod.built && (
                <SectionBlock title="Architecture">
                  <DetailMarkdown text={mod.built} />
                </SectionBlock>
              )}
            </div>

            {mod.long_desc && (
              <SectionBlock title="How it works" className="mt-12">
                <DetailMarkdown text={mod.long_desc} className="max-w-3xl" />
              </SectionBlock>
            )}

            <div className="mt-12 grid gap-10 sm:grid-cols-2">
              {mod.stack?.length > 0 && (
                <SectionBlock title="Technologies">
                  <ul className="flex flex-wrap gap-2">
                    {mod.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-line px-3 py-1.5 text-[13px] font-500 text-ink/80"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </SectionBlock>
              )}
              {mod.handled?.length > 0 && (
                <SectionBlock title="Key capabilities">
                  <DetailMarkdown text={mod.handled.map((h) => `- ${h}`).join("\n")} />
                </SectionBlock>
              )}
            </div>

            {mod.outcome && (
              <FadeUp className="mt-14 rounded-[22px] bg-accent p-7 text-black sm:p-10">
                <h2 className="font-display text-2xl font-900 uppercase tracking-[-0.03em] sm:text-3xl">
                  Impact &amp; outcome
                </h2>
                <DetailMarkdown
                  text={mod.outcome}
                  className="mt-3 text-lg font-500 leading-snug text-black/85 [&_strong]:text-black"
                />
              </FadeUp>
            )}

            <div className="card mt-14 flex flex-col items-start justify-between gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
              <div>
                <p className="h-card text-2xl">Interested in this architecture?</p>
                <p className="mt-1 max-w-md text-sm text-ink/65">
                  Reach out to discuss GeoAI pipelines, Spatial Data Cubes, or WebGIS engineering.
                </p>
              </div>
              {profile.email && (
                <a href={`mailto:${profile.email}`} className="btn-primary shrink-0">
                  <Mail size={16} /> Contact Suraj
                </a>
              )}
            </div>

            {nextMod && (
              <Link
                to={`/project/${nextMod.id}`}
                className="group mt-14 flex items-center justify-between gap-4 border-t border-line pt-8"
              >
                <div className="min-w-0">
                  <p className="mono text-muted">Next module</p>
                  <p className="h-card mt-2 text-[clamp(1.4rem,3.5vw,2.4rem)] transition-colors group-hover:text-accent">
                    {nextMod.title}
                  </p>
                </div>
                <ArrowUpRight
                  size={40}
                  className="shrink-0 text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                />
              </Link>
            )}
          </motion.article>
        )}
      </main>
      <Footer profile={profile} />
    </>
  );
}

export function JourneyDetailPage({ profile }) {
  const { id } = useParams();
  const item = JOURNEY.find((p) => p.id === id);
  const others = JOURNEY.filter((p) => p.id !== id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [id]);

  return (
    <>
      <Header profile={profile} />
      <main className="wrap max-w-5xl pb-10 pt-28 sm:pt-32">
        <Link
          to="/#journey"
          className="inline-flex items-center gap-2 font-display text-base font-800 uppercase tracking-[0.01em] text-ink transition-colors hover:text-accent sm:text-lg"
        >
          <ArrowLeft size={20} strokeWidth={2.5} className="text-accent" /> Back to journey
        </Link>

        {!item ? (
          <div className="card mt-14 p-10 text-center">
            <p className="h-card text-3xl">Not found</p>
            <Link to="/#journey" className="btn-primary mt-6">
              See journey
            </Link>
          </div>
        ) : (
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="mt-10 font-display text-[clamp(2.2rem,6vw,4.8rem)] font-900 uppercase leading-[0.92] tracking-[-0.04em] text-ink">
              {item.role}
            </h1>
            <p className="mt-3 font-display text-2xl font-700 tracking-[-0.02em] text-accent sm:text-3xl">
              @ {item.org}
            </p>
            <p className="date mt-4 text-ink/80">
              {item.step} · {item.period} · {item.location}
            </p>

            <p className="bar mt-10 max-w-2xl text-lg leading-relaxed text-ink/85">
              {item.desc}
            </p>

            <section className="mt-14">
              <h2 className="h-card text-2xl sm:text-3xl">Focus &amp; contributions</h2>
              <ol className="mt-6 space-y-3">
                {item.points.map((pt, idx) => (
                  <FadeUp key={pt} delay={idx * 0.04} as="li">
                    <div className="card flex gap-4 p-5">
                      <span
                        aria-hidden="true"
                        className="mt-[0.55em] h-2 w-2 shrink-0 rounded-full bg-accent"
                      />
                      <span className="text-base leading-relaxed text-ink/85">{pt}</span>
                    </div>
                  </FadeUp>
                ))}
              </ol>
            </section>

            <section className="mt-14">
              <h2 className="h-card text-2xl sm:text-3xl">Technologies &amp; skills</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {item.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-line px-3 py-1.5 text-[13px] font-500 text-ink/80"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-16 border-t border-line pt-8">
              <p className="mono text-muted">Other milestones</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {others.map((o) => (
                  <Link
                    key={o.id}
                    to={`/journey/${o.id}`}
                    className="card group flex items-center justify-between gap-4 p-5 transition-colors hover:border-accent/60"
                  >
                    <div className="min-w-0">
                      <p className="date text-accent">
                        {o.step} · {o.period}
                      </p>
                      <p className="h-card mt-2 text-lg transition-colors group-hover:text-accent">
                        {o.role}
                      </p>
                      <p className="mt-0.5 text-base text-ink/60">@ {o.org}</p>
                    </div>
                    <ArrowUpRight
                      size={22}
                      className="shrink-0 text-muted group-hover:text-accent"
                    />
                  </Link>
                ))}
              </div>
            </section>
          </motion.article>
        )}
      </main>
      <Footer profile={profile} />
    </>
  );
}
