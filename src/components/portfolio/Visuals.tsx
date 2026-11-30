import type { Dict } from "./i18n";

export function ArchDiagram({ label }: { label: string }) {
  const nodes = [
    { x: 20, y: 30, t: "client", s: "Angular · Next.js" },
    { x: 20, y: 170, t: "api", s: "FastAPI · REST" },
    { x: 20, y: 310, t: "db", s: "PostgreSQL" },
    { x: 230, y: 170, t: "auth", s: "JWT · OIDC" },
    { x: 230, y: 310, t: "realtime", s: "WebSocket" },
  ];
  return (
    <figure className="relative border border-border bg-card p-4">
      <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-muted-foreground">
        <span>~/system.arch</span><span>● ● ●</span>
      </div>
      <svg viewBox="0 0 420 400" role="img" aria-label={label} className="w-full">
        <defs><pattern id="g" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" className="stroke-border" strokeWidth="0.6" /></pattern></defs>
        <rect width="420" height="400" fill="url(#g)" />
        <g className="stroke-primary" strokeWidth="1.2" fill="none">
          <path d="M95 90V170" className="flow" /><path d="M95 230V310" className="flow" />
          <path d="M170 200H230" className="flow" /><path d="M170 215Q200 340 230 340" className="flow" />
        </g>
        {nodes.map((n) => (
          <g key={n.t}>
            <rect x={n.x} y={n.y} width="150" height="60" className="fill-background stroke-foreground" strokeWidth="1" />
            <circle cx={n.x + 12} cy={n.y + 14} r="3" className="fill-primary" />
            <text x={n.x + 22} y={n.y + 18} className="fill-foreground font-mono" fontSize="12">{n.t}</text>
            <text x={n.x + 12} y={n.y + 44} className="fill-muted-foreground font-mono" fontSize="11">{n.s}</text>
          </g>
        ))}
      </svg>
      <pre className="mt-3 overflow-x-auto border-t border-border pt-3 font-mono text-[11px] leading-5 text-muted-foreground"><span className="text-primary">$</span> deploy --web vercel --api render{"\n"}✓ ready</pre>
    </figure>
  );
}

export function OrdersMock({ d }: { d: Dict["featured"] }) {
  const rows = [
    ["#0142", "Cliente A", "Nequi", "pending"], ["#0141", "Cliente B", d.cash, "prep"],
    ["#0140", "Cliente C", "Nequi", "done"], ["#0139", "Cliente D", d.cash, "done"],
  ] as const;
  const style = { pending: "border-foreground/40 text-foreground", prep: "border-primary text-primary", done: "bg-foreground text-background border-foreground" };
  return (
    <figure aria-label={d.mockNote}>
      <div className="border border-foreground bg-card shadow-[8px_8px_0_0_var(--primary)]">
        <div className="flex items-center gap-2 border-b border-border px-3 py-2 font-mono text-[11px] text-muted-foreground">
          <span className="size-2 rounded-full bg-border" /><span className="size-2 rounded-full bg-border" /><span className="size-2 rounded-full bg-border" />
          <span className="ml-2 truncate">utb-caseritos / admin</span>
        </div>
        <div className="p-4">
          <div className="mb-4 flex items-baseline justify-between"><p className="font-serif text-xl">{d.mockTitle}</p><span className="font-mono text-[11px] text-muted-foreground">admin</span></div>
          <div className="mb-4 grid grid-cols-3 gap-2 font-mono text-[11px]">
            {(["pending", "prep", "done"] as const).map((s, i) => (
              <div key={s} className="flex items-center gap-1.5 border border-border px-2 py-1.5"><span className="text-muted-foreground">0{i + 1}</span><span className="truncate">{d.status[s]}</span></div>
            ))}
          </div>
          <table className="w-full text-left text-xs">
            <thead className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground"><tr>{d.cols.map((c) => <th key={c} className="border-b border-border pb-2 font-normal">{c}</th>)}</tr></thead>
            <tbody>{rows.map(([id, c, p, s]) => (
              <tr key={id} className="border-b border-border last:border-0">
                <td className="py-2 font-mono">{id}</td><td>{c}</td><td>{p}</td>
                <td><span className={`inline-block border px-1.5 py-0.5 font-mono text-[10px] ${style[s]}`}>{d.status[s]}</span></td>
              </tr>))}</tbody>
          </table>
        </div>
      </div>
      <figcaption className="mt-4 font-mono text-[11px] text-muted-foreground">* {d.mockNote}</figcaption>
    </figure>
  );
}
