import React, { useEffect, useState } from "react";
import { ArrowUp, Linkedin, Mail, MessageCircle } from "lucide-react";

const DOCK_SECTIONS = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "journey", label: "Journey" },
  { id: "work", label: "SDC Project" },
  { id: "skills", label: "Stack" },
  { id: "focus", label: "Expertise" },
  { id: "contact", label: "Contact" },
];

export default function VerticalDock({ profile }) {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 180;
      let current = "top";
      for (const sec of DOCK_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= y) {
          current = sec.id;
        }
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const waHref = profile.whatsapp
    ? `https://wa.me/${String(profile.whatsapp).replace(/\D/g, "")}`
    : null;

  return (
    <aside
      aria-label="Quick navigation dock"
      className="fixed bottom-0 right-0 top-0 z-50 hidden w-[var(--dock)] flex-col items-center justify-between border-l border-line bg-bg/95 py-5 backdrop-blur-md md:flex"
    >
      <a
        href="/#top"
        title={`${profile.name} · ${profile.role}`}
        className="group flex flex-col items-center gap-1.5"
      >
        <span className="relative flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-accent" />
        </span>
        <span className="mono text-[9px] tracking-[0.2em] text-muted group-hover:text-accent">
          SH
        </span>
      </a>

      <nav className="flex flex-col items-center gap-3.5" aria-label="Section progress">
        {DOCK_SECTIONS.map((s, idx) => {
          const isCurrent = active === s.id;
          return (
            <a
              key={s.id}
              href={`/#${s.id}`}
              title={s.label}
              className="group relative flex items-center justify-center p-1"
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isCurrent
                    ? "h-6 w-2 bg-accent shadow-[0_0_12px_rgba(140,255,46,0.6)]"
                    : "h-2 w-2 bg-line group-hover:bg-ink/70"
                }`}
              />
              <span className="pointer-events-none absolute right-10 whitespace-nowrap rounded-md border border-line bg-graphite px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                0{idx + 1} · {s.label}
              </span>
            </a>
          );
        })}
      </nav>

      <div className="flex flex-col items-center gap-2.5">
        {profile.linkedin_url && (
          <a
            href={profile.linkedin_url}
            target="_blank"
            rel="noreferrer"
            title="LinkedIn"
            className="icon-btn h-9 w-9 bg-graphite"
          >
            <Linkedin size={15} />
          </a>
        )}
        {waHref && (
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            title="WhatsApp"
            className="icon-btn h-9 w-9 bg-graphite"
          >
            <MessageCircle size={15} />
          </a>
        )}
        {profile.email && (
          <a
            href={`mailto:${profile.email}`}
            title={profile.email}
            className="icon-btn h-9 w-9 bg-graphite"
          >
            <Mail size={15} />
          </a>
        )}
        <a
          href="/#top"
          title="Back to top"
          className="mt-1 grid h-9 w-9 place-items-center rounded-full bg-accent text-black transition-transform hover:-translate-y-0.5"
        >
          <ArrowUp size={16} />
        </a>
      </div>
    </aside>
  );
}
