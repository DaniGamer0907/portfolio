import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { t, type Lang } from "@/components/portfolio/i18n";
import { EMAIL, GITHUB, LINKEDIN, featuredStack, projectMeta, stackGroups } from "@/components/portfolio/data";
import { ExtLink, Label, Reveal, Tag } from "@/components/portfolio/ui";
import { ArchDiagram, OrdersMock } from "@/components/portfolio/Visuals";
import { Header } from "@/components/portfolio/Header";

const TITLE = "Daniel Manjarres Herrera — Desarrollador Full Stack";
const DESC = "Desarrollador full stack en Cartagena, Colombia. Angular, Next.js, FastAPI y PostgreSQL. Disponible para oportunidades remotas.";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: TITLE }, { name: "description", content: DESC }, { property: "og:title", content: TITLE }, { property: "og:description", content: DESC }] }),
  component: Index,
});

// Habilita prerrenderizado estático de la ruta home para que el build emita
// index.html y el sitio pueda hospedarse en GitHub Pages (alojamiento estático).
export const Prerender = true;

function Index() {
  const [lang, setLang] = useState<Lang>("es");
  const d = t[lang];
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const mail = `mailto:${EMAIL}`;
  const f = d.featured;
  return (
    <div id="top" className="min-h-screen">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-primary focus:p-2 focus:text-primary-foreground">Skip</a>
      <Header d={d} lang={lang} setLang={setLang} />
      <main id="main">
        <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.2fr_1fr] md:py-24">
          <Reveal>
            <Label>{d.hero.tag}</Label>
            <h1 className="mt-6 font-serif text-5xl leading-[1.05] tracking-tight md:text-7xl">{d.hero.title}</h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">{d.hero.body}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#proyectos" className="focus-ring bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:bg-foreground">{d.hero.cta1}</a>
              <ExtLink href={mail} variant="outline">{d.hero.cta2}</ExtLink>
            </div>
          </Reveal>
          <Reveal><ArchDiagram label={d.hero.diagram} /></Reveal>
        </section>

        <section id="proyectos" className="scroll-mt-20 border-y border-border bg-card/50">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2">
            <Reveal>
              <Label>01 — {f.label}</Label>
              <h2 className="mt-4 font-serif text-4xl md:text-5xl">UTB Caseritos</h2>
              <p className="mt-5 text-lg">{f.desc}</p>
              <ul className="mt-6 space-y-3">{f.points.map((p) => (
                <li key={p} className="grid grid-cols-[auto_1fr] gap-3 border-t border-border pt-3 text-sm"><span className="font-mono text-primary">→</span>{p}</li>))}</ul>
              <div className="mt-6 flex flex-wrap gap-2">{featuredStack.map((s) => <Tag key={s}>{s}</Tag>)}</div>
              <div className="mt-8 flex flex-wrap gap-5">
                <ExtLink href="https://utb-caseritos.vercel.app">{f.app}</ExtLink>
                <ExtLink href="https://utb-caseritos.onrender.com/docs">{f.docs}</ExtLink>
                <ExtLink href="https://github.com/DaniGamer0907/utb-caseritos">{f.code}</ExtLink>
              </div>
            </Reveal>
            <Reveal className="md:pt-12"><OrdersMock d={f} /></Reveal>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-20">
          <Reveal><Label>02 — {d.projects.label}</Label><h2 className="mt-4 font-serif text-4xl">{d.projects.title}</h2></Reveal>
          <div className="mt-10 grid border-t border-foreground md:grid-cols-2">
            {d.projects.items.map((p, i) => {
              const m = projectMeta[i]!;
              return (
                <Reveal key={p.name} className="group border-b border-border p-6 transition-colors hover:bg-card md:odd:border-r">
                  <article>
                    <div className="flex items-baseline justify-between gap-4"><h3 className="font-serif text-2xl group-hover:text-primary">{p.name}</h3><span className="font-mono text-xs text-muted-foreground">0{i + 1}</span></div>
                    <dl className="mt-4 space-y-3 text-sm">
                      <div><dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{d.projects.problem}</dt><dd>{p.problem}</dd></div>
                      <div><dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{d.projects.solution}</dt><dd>{p.solution}</dd></div>
                    </dl>
                    {p.note && <p className="mt-3 text-sm text-primary">{p.note}</p>}
                    <div className="mt-4 flex flex-wrap gap-1.5">{m.tech.map((s) => <Tag key={s}>{s}</Tag>)}</div>
                    <div className="mt-5 flex gap-5">
                      {m.demo && <ExtLink href={m.demo}>{d.projects.demo}</ExtLink>}
                      <ExtLink href={m.code}>{d.projects.code}</ExtLink>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section id="sobre-mi" className="scroll-mt-20 border-t border-border">
          <Reveal className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2">
            <div><Label>03 — {d.about.label}</Label><h2 className="mt-4 font-serif text-4xl">{d.about.title}</h2><p className="mt-6 text-lg">{d.about.body}</p></div>
            <dl className="self-end border-t border-foreground">{d.about.facts.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-border py-4 text-sm"><dt className="font-mono text-xs uppercase text-muted-foreground">{k}</dt><dd>{v}</dd></div>))}</dl>
          </Reveal>
        </section>

        <section id="stack" className="scroll-mt-20 border-t border-border bg-card/50">
          <Reveal className="mx-auto max-w-6xl px-5 py-20">
            <Label>04 — {d.stack.label}</Label><h2 className="mt-4 font-serif text-4xl">{d.stack.title}</h2>
            <div className="mt-10 grid gap-x-10 border-t border-foreground md:grid-cols-[14rem_1fr]">
              {d.stack.groups.map((g, i) => (
                <div key={g} className="contents">
                  <h3 className="border-b border-border pt-4 font-mono text-xs uppercase tracking-wider text-muted-foreground md:py-4">{g}</h3>
                  <div className="flex flex-wrap gap-2 border-b border-border py-4">{stackGroups[i]!.map((s) => <Tag key={s}>{s}</Tag>)}</div>
                </div>))}
            </div>
          </Reveal>
        </section>

        <section id="contacto" className="scroll-mt-20 bg-foreground text-background">
          <Reveal className="mx-auto max-w-6xl px-5 py-24">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary-glow">05 — {d.contact.label}</p>
            <h2 className="mt-6 max-w-3xl font-serif text-4xl leading-tight md:text-6xl">{d.contact.title}</h2>
            <ul className="mt-10 flex flex-col gap-4 font-mono text-sm sm:flex-row sm:gap-10">
              <li><a className="focus-ring border-b border-background/40 pb-0.5 hover:border-primary-glow hover:text-primary-glow" href={mail}>{d.contact.email} · {EMAIL}</a></li>
              <li><a className="focus-ring border-b border-background/40 pb-0.5 hover:border-primary-glow hover:text-primary-glow" href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub ↗</a></li>
              <li><a className="focus-ring border-b border-background/40 pb-0.5 hover:border-primary-glow hover:text-primary-glow" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></li>
            </ul>
          </Reveal>
        </section>
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-5 py-6 font-mono text-xs text-muted-foreground sm:flex-row">
          <span>© {new Date().getFullYear()} Daniel Manjarres Herrera</span><span>{d.footer}</span>
        </div>
      </footer>
    </div>
  );
}
