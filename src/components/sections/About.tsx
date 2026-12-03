import Image from "next/image";
import portrait from "@/assets/portrait.webp";
import {
  aboutHeadline,
  aboutIntro,
  education,
  experience,
  site,
  skills,
  stats,
} from "@/data/site";
import {
  Container,
  SectionLabel,
  SplitHeading,
} from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";

export function About() {
  return (
    <section id="about" className="py-16 sm:py-20">
      <Container>
        <SectionLabel>About</SectionLabel>
        <SplitHeading parts={aboutHeadline} className="mt-6" />
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink/60">
          {aboutIntro}
        </p>

        {/* Highlights */}
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <article className="relative flex flex-col justify-between gap-8 overflow-hidden rounded-3xl bg-gradient-to-br from-pink-50 via-white to-violet-100 p-6 ring-1 ring-ink/5 md:min-h-56">
            <div className="flex items-center gap-3">
              <span className="bg-gradient-cta grid size-9 place-items-center rounded-xl text-white">
                <Icon name="spark" className="size-4" />
              </span>
              <span className="text-3xl font-semibold tracking-tight">
                {stats.experience.value}
              </span>
            </div>
            <p className="max-w-[18rem] text-sm leading-relaxed text-ink/60">
              {stats.experience.label}
            </p>
          </article>

          <div className="grid gap-4">
            <article className="flex items-center gap-4 rounded-3xl bg-ink p-6 text-white">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-orange to-pink">
                <Icon name="star" className="size-5" />
              </span>
              <div>
                <p className="text-sm font-semibold">{stats.award.title}</p>
                <p className="mt-0.5 text-xs text-white/60">
                  {stats.award.detail}
                </p>
              </div>
            </article>
            <article className="flex items-center gap-4 rounded-3xl bg-gradient-to-r from-pink-50 to-orange-50 p-6 ring-1 ring-ink/5">
              <span className="text-gradient-accent text-2xl font-bold tracking-tight">
                {stats.availability.value}
              </span>
              <span className="text-sm text-ink/65">
                {stats.availability.label}
              </span>
            </article>
          </div>

          <article className="relative min-h-72 overflow-hidden rounded-3xl bg-ink md:col-span-2 md:min-h-56 lg:col-span-1">
            <Image
              src={portrait}
              alt=""
              sizes="(min-width: 1024px) 33vw, 100vw"
              className="absolute inset-0 size-full object-cover object-[center_20%] md:object-[center_8%] lg:object-[center_20%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
            <p className="absolute inset-x-0 bottom-0 p-6 text-sm leading-relaxed text-white/90">
              <span className="sr-only">{site.name}: </span>
              {stats.highlight}
            </p>
          </article>
        </div>

        {/* Experience + skills */}
        <div className="mt-14 grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-6">
          <div className="rounded-3xl bg-gradient-to-br from-violet-50/80 via-white to-pink-50/60 p-6 ring-1 ring-ink/[0.06] sm:p-8 lg:p-10">
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-ink/45">
              Experience
            </h3>
            <ol className="mt-7 space-y-9 border-l border-ink/10 pl-6">
              {experience.map((job) => (
                <li key={job.company} className="relative">
                  <span
                    aria-hidden
                    className="bg-gradient-cta absolute -left-[1.85rem] top-1.5 size-2.5 rounded-full ring-4 ring-violet-50"
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <p className="font-semibold text-ink">{job.role}</p>
                    <p className="text-xs font-medium text-ink/45">
                      {job.period}
                    </p>
                  </div>
                  <p className="mt-0.5 text-sm text-ink/55">{job.company}</p>
                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-ink/65">
                    {job.points.map((pt) => (
                      <li key={pt} className="flex gap-2">
                        <span
                          aria-hidden
                          className="mt-2 size-1 shrink-0 rounded-full bg-ink/30"
                        />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col gap-5 lg:gap-6">
            <div className="rounded-3xl bg-surface p-6 ring-1 ring-ink/[0.06] sm:p-8 lg:p-10">
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-ink/45">
                Skills
              </h3>
              <dl className="mt-7 space-y-6">
                {skills.map((s) => (
                  <div key={s.group}>
                    <dt className="text-sm font-semibold text-ink">
                      {s.group}
                    </dt>
                    <dd className="mt-2 flex flex-wrap gap-2">
                      {s.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-white px-3 py-1 text-xs font-medium text-ink/70 shadow-[0_1px_2px_rgba(11,10,18,0.04)] ring-1 ring-ink/[0.06]"
                        >
                          {item}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded-3xl bg-gradient-to-br from-orange-50/70 via-white to-pink-50/60 p-6 ring-1 ring-ink/[0.06] sm:p-8 lg:px-10">
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-ink/45">
                Education
              </h3>
              <p className="mt-4 font-semibold text-ink">{education.degree}</p>
              <p className="mt-0.5 text-sm text-ink/55">{education.school}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
