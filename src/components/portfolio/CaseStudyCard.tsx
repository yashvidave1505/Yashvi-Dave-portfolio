import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { CaseStudy } from "@/data/portfolio";
import { WireframePreview } from "./WireframePreview";

interface CaseStudyCardProps {
  study: CaseStudy;
  onSelect: (study: CaseStudy) => void;
}

export function CaseStudyCard({ study, onSelect }: CaseStudyCardProps) {
  return (
    <article
      onClick={() => onSelect(study)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(study);
        }
      }}
      className="group flex cursor-pointer flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 transition-all duration-200 hover:border-zinc-700 hover:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-sky-400"
    >
      <div>
        <div className="mb-4 flex items-center justify-between font-mono text-xs text-zinc-400">
          <span>
            {study.index} / {study.category}
          </span>
          <span>{study.year}</span>
        </div>

        <WireframePreview type={study.wireframeType} accent={study.accent} />

        <div className="mt-5">
          <h3 className="text-xl font-semibold tracking-tight text-zinc-100 transition-colors group-hover:text-sky-300">
            {study.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
            {study.subtitle}
          </p>
        </div>
      </div>

      <div className="mt-6 border-t border-zinc-800 pt-4">
        <div className="grid grid-cols-3 gap-3">
          {study.impact.map((item) => (
            <div key={item.label}>
              <div className="font-mono text-sm font-semibold text-zinc-100">
                {item.value}
              </div>
              <div className="text-[11px] text-zinc-400">{item.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {study.tags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-sky-400 opacity-85 transition-transform group-hover:translate-x-1 group-hover:opacity-100">
            Inspect
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
