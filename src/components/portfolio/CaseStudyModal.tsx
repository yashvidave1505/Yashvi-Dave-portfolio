import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { CaseStudy } from "@/data/portfolio";

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
}

export function CaseStudyModal({ study, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!study) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [study, onClose]);

  return (
    <AnimatePresence>
      {study && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.2 }}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-5">
              <div>
                <div className="font-mono text-xs text-sky-400">
                  {study.index} · {study.client} · {study.year}
                </div>
                <h3 className="mt-1.5 text-2xl font-semibold text-zinc-100">
                  {study.title}
                </h3>
                <p className="mt-1 text-sm text-zinc-400">
                  {study.role} · {study.duration}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="rounded-md border border-zinc-800 bg-zinc-950 p-1.5 text-zinc-400 transition-colors hover:text-zinc-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 rounded-lg border border-zinc-800 bg-zinc-950 p-4">
              {study.impact.map((item) => (
                <div key={item.label}>
                  <div className="font-mono text-lg font-semibold text-zinc-100">
                    {item.value}
                  </div>
                  <div className="text-xs text-zinc-400">{item.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-5 text-sm leading-relaxed">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Overview
                </h4>
                <p className="mt-2 text-zinc-200">{study.overview}</p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  The Challenge
                </h4>
                <p className="mt-2 text-zinc-200">{study.challenge}</p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Key Decisions & Solution
                </h4>
                <ul className="mt-2 space-y-2 text-zinc-200">
                  {study.solution.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Deliverables
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {study.deliverables.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-zinc-800 bg-zinc-950 px-3 py-1 font-mono text-xs text-zinc-100"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
