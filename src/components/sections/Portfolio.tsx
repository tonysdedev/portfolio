import Image from "next/image";
import { projects, type Project } from "@/data/site";
import { Container, Tag } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";

const themes: Record<Project["theme"], { card: string; preview: string; previewText: string }> = {
  blue: {
    card: "from-sky-50 via-indigo-50 to-violet-100",
    preview: "from-indigo-700 via-blue-600 to-violet-500",
    previewText: "text-white/80",
  },
  lavender: {
    card: "from-white via-violet-50 to-indigo-100",
    preview: "from-slate-100 via-violet-200 to-indigo-300",
    previewText: "text-ink/60",
  },
  sunset: {
    card: "from-violet-200 via-fuchsia-100 to-orange-100",
    preview: "from-indigo-950 via-violet-700 to-orange-400",
    previewText: "text-white/80",
  },
  ember: {
    card: "from-orange-50 via-white to-stone-100",
    preview: "from-white to-white",
    previewText: "text-ink/55",
  },
  rose: {
    card: "from-rose-50 via-white to-amber-50",
    preview: "from-rose-200 via-fuchsia-100 to-amber-100",
    previewText: "text-ink/55",
  },
};

function ProjectCard({ project }: { project: Project }) {
  const t = themes[project.theme];
  const name = [project.title, project.titleAccent].filter(Boolean).join(" ");
  const preview = project.image && project.imageIsLogo ? (
    <div className="grid aspect-[16/10] w-full place-items-center rounded-2xl bg-white p-10 shadow-lg ring-1 ring-ink/10">
      <Image src={project.image} alt={`${name} logo`} sizes="320px" className="h-auto max-h-full w-auto max-w-[70%] object-contain" />
    </div>
  ) : project.image ? (
    <Image
      src={project.image}
      alt={`${name} website`}
      sizes="(min-width: 768px) 45vw, 90vw"
      className="aspect-[16/10] w-full rounded-2xl object-cover object-top shadow-lg ring-1 ring-ink/10"
    />
  ) : (
    <div
      className={`flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 rounded-2xl bg-gradient-to-br ${t.preview} ${t.previewText}`}
    >
      <Icon name="image" className="size-8" />
      <span className="text-xs font-medium">[Add project screenshot]</span>
    </div>
  );

  return (
    <article className={`grid gap-6 rounded-3xl bg-gradient-to-br p-4 sm:p-6 md:grid-cols-2 md:items-center ${t.card}`}>
      <div className="p-2 sm:p-4">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink/45">Client · {project.client}</p>
        <h3 className="mt-3 whitespace-nowrap text-[clamp(1.6rem,7vw,2.25rem)] font-semibold leading-tight tracking-tight text-ink">
          {project.title}
          {project.titleAccent && <span className="font-serif font-normal italic"> {project.titleAccent}</span>}
        </h3>
        <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink/60">{project.description}</p>
        {project.tags.length > 0 && (
          <ul className="mt-6 flex max-w-sm flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag}>
                <Tag>{tag}</Tag>
              </li>
            ))}
          </ul>
        )}
        {project.href && (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline-offset-4 hover:underline"
          >
            Visit site <Icon name="arrow-up-right" className="size-4" />
          </a>
        )}
      </div>
      {preview}
    </article>
  );
}

export function Portfolio() {
  return (
    <section
      id="portfolio"
      className="relative mx-3 overflow-hidden rounded-[28px] bg-ink pb-10 sm:mx-4 sm:pb-14"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(70%_100%_at_50%_0%,rgba(249,115,22,0.55),rgba(236,72,153,0.15)_55%,transparent_80%)]"
      />
      <Container inPanel className="relative">
        <h2 className="pt-6 text-center text-[clamp(2.25rem,13.5vw,11.5rem)] font-display font-extrabold uppercase leading-none tracking-[-0.02em] text-white">
          Portfolio
        </h2>
        <div className="relative -mt-[clamp(0.75rem,3.5vw,2.75rem)] space-y-4 sm:space-y-5">
          {projects.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </Container>
    </section>
  );
}
