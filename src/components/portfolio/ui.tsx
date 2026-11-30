import { useEffect, useRef, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { el.classList.add("is-visible"); io.disconnect(); } }, { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={cn("reveal", className)}>{children}</div>;
}
export const Label = ({ children }: { children: ReactNode }) => (
  <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">{children}</p>
);
export const Tag = ({ children }: { children: ReactNode }) => (
  <span className="inline-block border border-border bg-card px-2 py-0.5 font-mono text-xs text-foreground/80">{children}</span>
);
export function ExtLink({ href, children, variant = "line" }: { href: string; children: ReactNode; variant?: "line" | "solid" | "outline" }) {
  const ext = href.startsWith("http");
  return (
    <a href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn("focus-ring inline-flex items-center gap-1.5 text-sm font-medium transition-colors",
        variant === "line" && "border-b border-foreground/30 pb-0.5 hover:border-primary hover:text-primary",
        variant === "solid" && "bg-primary px-5 py-3 text-primary-foreground hover:bg-foreground",
        variant === "outline" && "border border-foreground px-5 py-3 hover:bg-foreground hover:text-background")}>
      {children}{ext && <ArrowUpRight className="size-3.5" aria-hidden />}
    </a>
  );
}
