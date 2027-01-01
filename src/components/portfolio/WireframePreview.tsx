import type { CaseStudy } from "@/data/portfolio";

export function WireframePreview({
  type,
  accent,
}: {
  type: CaseStudy["wireframeType"];
  accent: string;
}) {
  if (type === "analytics") {
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: accent }}
            />
            <span className="font-mono text-[10px] text-zinc-400">
              TRACE_STREAM // P99: 42ms
            </span>
          </div>
          <span className="rounded border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
            ⌘K
          </span>
        </div>

        <div className="flex h-20 items-end gap-1.5 pt-2">
          {[35, 58, 42, 75, 92, 64, 48, 84, 52, 38, 68, 44].map((h, idx) => (
            <div
              key={idx}
              className="flex-1 rounded-t-sm transition-all duration-300"
              style={{
                height: `${h}%`,
                backgroundColor: idx === 4 ? accent : "#27272a",
                opacity: idx === 4 ? 0.95 : 0.8,
              }}
            />
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-zinc-800 pt-2 font-mono text-[10px] text-zinc-400">
          <span>span: auth.verifyToken</span>
          <span style={{ color: accent }}>200 OK</span>
        </div>
      </div>
    );
  }

  if (type === "tokens") {
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950 p-4">
        <div className="flex items-center justify-between font-mono text-[10px] text-zinc-400">
          <span>TOKENS // SEMANTIC_V3</span>
          <span style={{ color: accent }}>64 COMPONENTS</span>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {[
            { name: "bg.0", hex: "#09090B" },
            { name: "bg.1", hex: "#18181B" },
            { name: "border", hex: "#27272A" },
            { name: "accent", hex: accent },
          ].map((swatch) => (
            <div
              key={swatch.name}
              className="rounded border border-zinc-800 bg-zinc-900 p-1.5"
            >
              <div
                className="h-7 w-full rounded-sm border border-white/5"
                style={{ backgroundColor: swatch.hex }}
              />
              <div className="mt-1 font-mono text-[9px] text-zinc-400">
                {swatch.name}
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 font-mono text-[10px] text-zinc-400">
          <span className="rounded border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-zinc-100">
            Button / Primary
          </span>
          <span className="rounded border border-zinc-800 bg-zinc-900 px-2 py-0.5">
            WCAG AAA
          </span>
        </div>
      </div>
    );
  }

  if (type === "workflow") {
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950 p-4">
        <div className="flex items-center justify-between font-mono text-[10px] text-zinc-400">
          <span>CANVAS // PIPELINE_04</span>
          <span style={{ color: accent }}>● LIVE</span>
        </div>

        <div className="flex items-center justify-between gap-2 py-2">
          <div className="w-24 rounded border border-zinc-700 bg-zinc-900 p-2">
            <div className="font-mono text-[9px] text-zinc-400">TRIGGER</div>
            <div className="mt-1 text-[11px] font-medium text-zinc-100">
              Webhook
            </div>
          </div>
          <div className="h-px flex-1 bg-zinc-700" />
          <div
            className="w-24 rounded border bg-zinc-900 p-2"
            style={{ borderColor: accent }}
          >
            <div className="font-mono text-[9px]" style={{ color: accent }}>
              AGENT
            </div>
            <div className="mt-1 text-[11px] font-medium text-zinc-100">
              Classify
            </div>
          </div>
          <div className="h-px flex-1 bg-zinc-700" />
          <div className="w-24 rounded border border-zinc-700 bg-zinc-900 p-2">
            <div className="font-mono text-[9px] text-zinc-400">OUTPUT</div>
            <div className="mt-1 text-[11px] font-medium text-zinc-100">
              Slack
            </div>
          </div>
        </div>

        <div className="font-mono text-[10px] text-zinc-400">
          snap: 8px · 3 nodes connected
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-44 w-full items-center justify-between overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950 px-6 py-4">
      <div className="space-y-2">
        <div className="font-mono text-[10px] text-zinc-400">
          IOS // BIOMETRIC
        </div>
        <div className="text-sm font-medium text-zinc-100">Wire Approval</div>
        <div
          className="inline-block rounded px-2 py-0.5 font-mono text-[10px]"
          style={{
            backgroundColor: `${accent}18`,
            color: accent,
          }}
        >
          FaceID Ready · 4.2s
        </div>
      </div>

      <div className="flex h-34 w-28 flex-col justify-between rounded-xl border border-zinc-700 bg-zinc-900 p-2.5">
        <div className="mx-auto h-1 w-8 rounded-full bg-zinc-700" />
        <div className="space-y-1.5">
          <div className="h-2 w-12 rounded bg-zinc-800" />
          <div className="font-mono text-xs font-semibold text-zinc-100">
            $48,500
          </div>
        </div>
        <div
          className="rounded py-1 text-center font-mono text-[9px] font-semibold text-zinc-950"
          style={{ backgroundColor: accent }}
        >
          Approve
        </div>
      </div>
    </div>
  );
}
