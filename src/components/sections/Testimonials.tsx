import Image from "next/image";
import { clientLogos, testimonials, type HeadlinePart, type Testimonial } from "@/data/site";
import { Container, SectionLabel, SplitHeading } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";

const heading: HeadlinePart[] = [
  { text: "Kind Words", tone: "accent" },
  { text: " From The People I've Worked With.", tone: "strong" },
  { text: " Real Feedback, Real Projects.", tone: "muted" },
];

function ClientMark({ client }: { client: string }) {
  const c = clientLogos.find((l) => l.name === client);
  return (
    <span
      aria-hidden
      className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-white p-1.5 ring-1 ring-ink/10"
    >
      {c?.logo ? (
        <Image src={c.logo} alt="" sizes="44px" className="h-auto max-h-full w-auto max-w-full object-contain" />
      ) : (
        <span className="text-xs font-bold tracking-tight text-ink">{c?.monogram ?? client.slice(0, 2)}</span>
      )}
    </span>
  );
}

function QuoteCard({ t, featured }: { t: Testimonial; featured?: boolean }) {
  return (
    <figure
      className={`flex flex-col rounded-3xl p-6 ring-1 sm:p-8 ${
        featured
          ? "bg-gradient-to-br from-violet-50 via-white to-pink-50 ring-violet/15 md:col-span-2"
          : "bg-white shadow-[0_1px_2px_rgba(11,10,18,0.04)] ring-ink/[0.06]"
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex gap-1 text-orange" aria-label="5 out of 5 stars" role="img">
          {Array.from({ length: 5 }, (_, i) => (
            <Icon key={i} name="star" className="size-4" />
          ))}
        </div>
        <span aria-hidden className="font-serif text-6xl leading-[0.5] text-lilac">
          &rdquo;
        </span>
      </div>
      <blockquote
        className={`mt-5 flex-1 leading-relaxed text-ink/75 ${featured ? "text-base sm:text-lg" : "text-sm"}`}
      >
        {t.quote}
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-ink/[0.06] pt-5">
        <ClientMark client={t.client} />
        <div className="min-w-0">
          <p className="text-sm font-semibold text-ink">{t.name}</p>
          <p className="text-xs text-ink/50">{t.role}</p>
        </div>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 sm:py-20">
      <Container>
        <SectionLabel>Trusted Feedback</SectionLabel>
        <SplitHeading parts={heading} className="mt-6" />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {testimonials.map((t, i) => (
            <QuoteCard key={t.name} t={t} featured={i === 0} />
          ))}
        </div>
      </Container>
    </section>
  );
}
