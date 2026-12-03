import { navLinks, projects, site, socials } from "@/data/site";
import { Container } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { Logo, resumeHref } from "./Header";

function Column({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h3 className="text-sm font-semibold text-orange">{title}</h3>
      <div className="mt-4 text-sm text-ink/70">{children}</div>
    </div>
  );
}

const linkCls = "underline-offset-4 transition-colors hover:text-ink hover:underline";

export function Footer() {
  return (
    <footer id="contact" className="pt-16 sm:pt-20">
      <Container>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <Logo className="text-ink" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink/60">{site.description}</p>
            <p className="mt-8 text-sm font-semibold text-orange">Follow me</p>
            <ul className="mt-3 flex gap-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-orange to-pink text-white transition-opacity hover:opacity-85"
                  >
                    <Icon name={s.icon} className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <Column title="Quick Links">
            <ul className="space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={linkCls}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </Column>

          <Column title="Project Links">
            <ul className="space-y-2.5">
              {projects.map((p) => (
                <li key={p.title}>
                  <a href="#portfolio" className={linkCls}>
                    {[p.title, p.titleAccent].filter(Boolean).join(" ")}
                  </a>
                </li>
              ))}
            </ul>
          </Column>

          <Column title="Email" className="col-span-2 lg:col-span-1">
            <a href={`mailto:${site.email}`} className={`${linkCls} break-all`}>
              {site.email}
            </a>
            <a href={resumeHref} download className={`${linkCls} mt-3 flex items-center gap-1.5`}>
              <Icon name="download" className="size-4" /> Download resume
            </a>
            <h3 className="mt-8 text-sm font-semibold text-orange">Phone</h3>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className={`${linkCls} mt-4 block`}>
              {site.phone}
            </a>
            <h3 className="mt-8 text-sm font-semibold text-orange">Address</h3>
            <p className="mt-4">{site.address}</p>
          </Column>
        </div>
      </Container>

      <div className="mx-3 mt-14 overflow-hidden rounded-t-[28px] bg-gradient-to-b from-violet-500 to-plum pt-6 sm:mx-4">
        <p
          aria-hidden
          className="translate-y-[0.1em] select-none whitespace-nowrap bg-gradient-to-b from-white via-white to-violet-300 bg-clip-text text-center text-[clamp(2.75rem,13.5vw,15rem)] font-display font-extrabold uppercase leading-[0.85] tracking-[-0.02em] text-transparent"
        >
          {site.name}
        </p>
      </div>
      <div className="mx-3 mb-3 rounded-b-[28px] bg-ink px-6 py-4 text-center text-xs text-white/60 sm:mx-4 sm:mb-4">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
