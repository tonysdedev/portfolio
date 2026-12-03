import type { HeadlinePart } from "@/data/site";

/**
 * Shared content grid. Every section's content starts and ends on the same
 * vertical lines. Panels (dark rounded cards) are inset from the page by
 * mx-3 / sm:mx-4, so `inPanel` subtracts that inset from padding and max-width
 * to keep the content edges identical to the white sections.
 */
export function Container({
  className = "",
  inPanel = false,
  children,
}: {
  className?: string;
  inPanel?: boolean;
  children: React.ReactNode;
}) {
  const size = inPanel
    ? "max-w-[70rem] px-4 sm:px-6 lg:px-10 2xl:max-w-[78rem]"
    : "max-w-[72rem] px-7 sm:px-10 lg:px-14 2xl:max-w-[80rem]";
  return <div className={`mx-auto w-full ${size} ${className}`}>{children}</div>;
}

export function SectionLabel({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-4 py-1.5 text-xs font-medium ${
        dark ? "border-white/25 bg-white/5 text-white/85" : "border-pink/40 bg-white text-ink/80"
      }`}
    >
      {children}
    </span>
  );
}

const toneClass: Record<HeadlinePart["tone"], { light: string; dark: string }> = {
  accent: { light: "text-gradient-accent", dark: "text-gradient-accent" },
  strong: { light: "text-ink", dark: "text-white" },
  muted: { light: "text-muted/70", dark: "text-white/45" },
};

export function SplitHeading({
  parts,
  dark = false,
  as: Tag = "h2",
  className = "",
}: {
  parts: HeadlinePart[];
  dark?: boolean;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <Tag className={`max-w-3xl text-2xl font-medium leading-snug tracking-tight sm:text-3xl lg:text-[2.1rem] ${className}`}>
      {parts.map((p, i) => (
        <span key={i} className={toneClass[p.tone][dark ? "dark" : "light"]}>
          {p.text}
        </span>
      ))}
    </Tag>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-white/70 bg-white/55 px-3 py-1 text-[11px] font-medium text-ink/70 backdrop-blur-sm">
      {children}
    </span>
  );
}
