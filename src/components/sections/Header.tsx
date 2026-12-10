"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import portrait from "@/assets/portrait.webp";
import { site } from "@/data/site";
import { Icon } from "@/components/ui/Icon";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const resumeHref = `${basePath}/Shiv_Singh_Resume.pdf`;

/** Monogram used in the header and footer. */
export function Logo({ className = "" }: { className?: string }) {
  const initials = site.name
    .split(" ")
    .map((w) => w[0])
    .join("");
  return (
    <a
      href="#home"
      aria-label={`${site.name}, back to top`}
      className={`font-display text-2xl font-extrabold leading-none tracking-[-0.06em] ${className}`}
    >
      {initials}
    </a>
  );
}

function LocalTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      timeZone: site.timeZone,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time ?? "--:--"}</span>;
}

/**
 * Fixed header. As the page scrolls, the large hero portrait (#hero-portrait)
 * shrinks and fades while the "Let's partner up" pill grows in at the top.
 */
export function Header() {
  const pillRef = useRef<HTMLAnchorElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const pill = pillRef.current;
    const hero = document.getElementById("hero-portrait");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const update = () => {
      frame = 0;
      const p = Math.min(Math.max(window.scrollY / 260, 0), 1);
      if (hero) {
        hero.style.transform = reduce ? "" : `translateY(${-p * 90}px) scale(${1 - p * 0.65})`;
        hero.style.opacity = String(1 - p);
      }
      if (pill) {
        const q = Math.min(Math.max((p - 0.35) / 0.65, 0), 1);
        pill.style.opacity = String(q);
        pill.style.transform = reduce ? "" : `translateY(${(1 - q) * -8}px) scale(${0.85 + q * 0.15})`;
        pill.style.pointerEvents = q > 0.5 ? "auto" : "none";
        pill.tabIndex = q > 0.5 ? 0 : -1;
      }
      setScrolled(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled ? "bg-mist/85 shadow-[0_1px_0_rgba(11,10,18,0.06)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto grid h-16 max-w-[120rem] grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 sm:h-20 sm:px-6 lg:px-8">
        <Logo className="justify-self-start text-ink" />

        <a
          ref={pillRef}
          href={`mailto:${site.email}?subject=${encodeURIComponent("Let's work together")}`}
          style={{ opacity: 0, pointerEvents: "none" }}
          tabIndex={-1}
          className="flex items-center gap-2 rounded-full bg-ink py-1.5 pl-1.5 pr-4 text-white shadow-lg shadow-ink/20 transition-colors hover:bg-ink-soft sm:gap-3 sm:py-2 sm:pl-2 sm:pr-6"
        >
          <Image src={portrait} alt="" sizes="40px" className="size-7 rounded-full object-cover object-top sm:size-9" />
          <span className="whitespace-nowrap font-display text-[11px] font-bold uppercase tracking-wide sm:text-sm">
            Let&apos;s partner up
          </span>
          <Icon name="arrow-right" className="size-3.5 sm:size-4" />
        </a>

        <div className="flex items-center gap-2 justify-self-end font-sans text-[13px]">
          <p className="hidden items-center gap-2 rounded-full bg-white/80 px-3.5 py-2 font-medium text-ink/70 shadow-[0_1px_2px_rgba(11,10,18,0.05)] ring-1 ring-ink/[0.07] backdrop-blur lg:inline-flex">
            <span aria-hidden className="size-1.5 rounded-full bg-emerald-500" />
            {site.address}
            <span aria-hidden className="text-ink/25">
              ·
            </span>
            <span className="text-ink">
              <LocalTime /> {site.timeZoneLabel}
            </span>
          </p>
          <a
            href={resumeHref}
            download
            className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1.5 text-xs font-semibold sm:gap-1.5 sm:px-3.5 sm:py-2 sm:text-[13px] text-ink shadow-[0_1px_2px_rgba(11,10,18,0.05)] ring-1 ring-ink/10 transition-colors hover:bg-ink hover:text-white"
          >
            <Icon name="download" className="size-3.5 sm:size-4" /> Resume
          </a>
        </div>
      </div>
    </header>
  );
}
