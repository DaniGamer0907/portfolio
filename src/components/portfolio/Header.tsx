import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import type { Dict, Lang } from "./i18n";

export function Header({ d, lang, setLang }: { d: Dict; lang: Lang; setLang: (l: Lang) => void }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  const links = [["#proyectos", d.nav.projects], ["#sobre-mi", d.nav.about], ["#stack", d.nav.stack], ["#contacto", d.nav.contact]] as const;
  const Toggle = () => (
    <div role="group" aria-label="Idioma / Language" className="flex border border-foreground font-mono text-xs">
      {(["es", "en"] as const).map((l) => (
        <button key={l} type="button" onClick={() => setLang(l)} aria-pressed={lang === l}
          className={`focus-ring px-2 py-1 uppercase ${lang === l ? "bg-foreground text-background" : "hover:text-primary"}`}>{l}</button>
      ))}
    </div>
  );
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#top" className="focus-ring font-serif text-lg">Daniel Manjarres</a>
        <nav aria-label="Principal" className="hidden items-center gap-7 md:flex">
          {links.map(([h, l]) => <a key={h} href={h} className="focus-ring text-sm hover:text-primary">{l}</a>)}
          <Toggle />
        </nav>
        <button type="button" className="focus-ring md:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? d.nav.close : d.nav.menu} onClick={() => setOpen(!open)}>
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Móvil" className="border-t border-border px-5 pb-5 md:hidden">
          <ul className="flex flex-col">{links.map(([h, l]) => (
            <li key={h}><a href={h} onClick={() => setOpen(false)} className="focus-ring block border-b border-border py-3">{l}</a></li>))}</ul>
          <div className="mt-4"><Toggle /></div>
        </nav>
      )}
    </header>
  );
}
