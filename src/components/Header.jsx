import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Linkedin, Mail, Menu, MessageCircle, X } from "lucide-react";

const DESKTOP_LINKS = [
  { href: "/#about", label: "About" },
  { href: "/#journey", label: "Journey" },
  { href: "/#work", label: "SDC Project" },
  { href: "/#skills", label: "Stack" },
  { href: "/#contact", label: "Contact" },
];

const MOBILE_LINKS = [
  { href: "/#top", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#journey", label: "Journey (1 → 5)" },
  { href: "/#work", label: "SDC AI Advisory Project" },
  { href: "/#skills", label: "Technical Stack" },
  { href: "/#focus", label: "Core Expertise" },
  { href: "/#contact", label: "Contact" },
];

export default function Header({ profile }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const waHref = profile.whatsapp
    ? `https://wa.me/${String(profile.whatsapp).replace(/\D/g, "")}`
    : null;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 bg-bg/85 backdrop-blur-md md:right-[var(--dock)]">
        <div className="flex items-center justify-between px-4 py-3.5 sm:px-6 md:pl-7 md:pr-4">
          <Link
            to="/"
            className="font-display text-[19px] font-900 uppercase leading-none tracking-[-0.03em] text-ink sm:text-[21px]"
            aria-label="Home"
          >
            {profile.name}
          </Link>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
            {DESKTOP_LINKS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
            {profile.linkedin_url && (
              <a
                href={profile.linkedin_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-accent px-3.5 py-1.5 font-display text-[12px] font-700 uppercase text-accent transition-colors hover:bg-accent hover:text-black"
              >
                <Linkedin size={13} /> LinkedIn
              </a>
            )}
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="grid h-9 w-9 place-items-center rounded-full bg-accent text-black"
              >
                <Mail size={17} />
              </a>
            )}
            {waHref && (
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="grid h-9 w-9 place-items-center rounded-full bg-[#25D366] text-white"
              >
                <MessageCircle size={18} />
              </a>
            )}
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="ml-1 grid h-9 w-9 place-items-center text-ink"
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[80] flex flex-col bg-bg md:hidden">
          <div className="flex items-center justify-between px-4 py-3.5">
            <span className="font-display text-[19px] font-900 uppercase tracking-[-0.03em] text-ink">
              {profile.name}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid h-9 w-9 place-items-center text-ink"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 py-2" aria-label="Mobile">
            {MOBILE_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block border-b border-line py-3 font-display text-xl font-700 uppercase tracking-[-0.01em] text-ink active:text-accent"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="border-t border-line px-4 py-4">
            <a
              href={`mailto:${profile.email}`}
              onClick={() => setOpen(false)}
              className="btn-primary w-full justify-center"
            >
              <Mail size={16} /> Email Suraj
            </a>
            <div className="mt-4 flex gap-3">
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
              {waHref && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="icon-btn"
                  aria-label="WhatsApp"
                >
                  <MessageCircle size={16} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
