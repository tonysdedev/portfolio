import Image from "next/image";
import portrait from "@/assets/portrait.webp";
import { clientLogos, site } from "@/data/site";
import { Container } from "@/components/ui/primitives";

const titleCase = (s: string) => s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

export function Hero() {
  return (
    <section id="home" className="relative bg-mist pt-24 sm:pt-28">
      <Container className="flex flex-col items-center text-center">
        {/* Arch portrait — shrinks into the header pill on scroll (see Header.tsx) */}
        <div id="hero-portrait" className="relative origin-top will-change-transform">
          <div className="h-[13.5rem] w-40 overflow-hidden rounded-t-full [mask-image:linear-gradient(to_bottom,black_72%,transparent)] sm:h-64 sm:w-48">
            <Image
              src={portrait}
              alt={`Portrait of ${site.name}`}
              priority
              sizes="(min-width: 640px) 12rem, 10rem"
              className="size-full object-cover object-[center_30%]"
            />
          </div>
          <span
            aria-label="Available for work"
            role="img"
            className="absolute right-3 top-6 size-3.5 rounded-full bg-emerald-500 ring-[3px] ring-mist sm:right-4 sm:top-8"
          />
        </div>

        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/45 sm:text-xs">
          {site.name} <span className="mx-1">·</span> {site.availability}
        </p>

        <h1 className="mt-5 text-ink">
          <span className="block font-display text-[clamp(3rem,13vw,8.5rem)] font-normal leading-[0.95] tracking-[-0.045em]">
            {titleCase(site.roleLines[0])}
          </span>
          <span className="block font-serif text-[clamp(3.5rem,15vw,10rem)] italic leading-[0.9] tracking-[-0.02em]">
            {site.roleLines[1].toLowerCase()}.
          </span>
        </h1>
      </Container>

      {/* Client strip */}
      <div className="mt-14 border-t border-ink/10 py-6 sm:mt-20">
        <Container>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5" aria-label="Clients">
            {clientLogos.map((c) => (
              <li key={c.name} className="flex min-w-0 items-center gap-2 sm:gap-3">
                <span className="grid size-8 shrink-0 place-items-center overflow-hidden rounded-lg bg-white p-1 ring-1 ring-ink/10 sm:size-9">
                  {c.logo ? (
                    <Image src={c.logo} alt="" sizes="36px" className="h-auto max-h-full w-auto max-w-full object-contain" />
                  ) : (
                    <span className="text-[11px] font-bold tracking-tight text-ink">{c.monogram}</span>
                  )}
                </span>
                <span className="min-w-0 text-left leading-tight">
                  <span className="block truncate text-[12px] font-medium text-ink min-[400px]:text-[13px] sm:text-sm">{c.name}</span>
                  <span className="mt-0.5 block truncate text-[10px] text-ink/45 sm:text-[11px]">{c.person}</span>
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
