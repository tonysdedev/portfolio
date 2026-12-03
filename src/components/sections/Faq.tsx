import Image from "next/image";
import portrait from "@/assets/portrait.webp";
import { faqs, site, type HeadlinePart } from "@/data/site";
import { Container, SectionLabel, SplitHeading } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";

const heading: HeadlinePart[] = [
  { text: "Got Questions?", tone: "accent" },
  { text: " Here Are Answers To The Ones I Hear Most Often.", tone: "strong" },
];

export function Faq() {
  return (
    <section
      id="faq"
      className="relative mx-3 overflow-hidden rounded-[28px] bg-[linear-gradient(180deg,#120a1c,#2a1240)] py-16 text-white sm:mx-4 sm:py-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_85%_0%,rgba(168,85,247,0.35),transparent_70%)]"
      />
      <Container inPanel className="relative">
        <SectionLabel dark>Frequently Asked Questions</SectionLabel>
        <SplitHeading parts={heading} dark className="mt-6" />

        <div className="mt-10 grid gap-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.5fr)]">
          <aside className="flex flex-col rounded-3xl bg-gradient-to-br from-white via-violet-50 to-violet-200 p-6 text-ink sm:p-8">
            <Image
              src={portrait}
              alt=""
              sizes="48px"
              className="size-12 rounded-full object-cover object-top ring-2 ring-white"
            />
            <h3 className="mt-10 text-lg font-bold uppercase tracking-tight">Book a 15 min call</h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink/60">
              If you have any questions, book a 15-minute call with me before we get started.
            </p>
            <a
              href={site.bookingUrl}
              className="bg-gradient-cta mt-6 inline-flex w-fit items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-pink/25 transition-opacity hover:opacity-90"
            >
              Book a Free Call <Icon name="arrow-up-right" className="size-3.5" />
            </a>
          </aside>

          <div className="space-y-3">
            {faqs.map((f, i) => (
              <details
                key={f.q}
                name="faq"
                open={i === 0}
                className="group rounded-2xl bg-white text-ink shadow-sm open:ring-2 open:ring-lilac"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-medium [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Icon name="plus" className="size-4 shrink-0 text-ink/60 group-open:hidden" />
                  <Icon name="minus" className="hidden size-4 shrink-0 text-ink/60 group-open:block" />
                </summary>
                <p className="border-t border-ink/10 px-5 py-4 text-sm leading-relaxed text-ink/60">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
