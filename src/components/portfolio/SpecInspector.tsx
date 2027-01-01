import { useState } from "react";
import { motion } from "framer-motion";

type SpecTab = "tokens" | "grid" | "a11y";

const TABS: { id: SpecTab; label: string }[] = [
  { id: "tokens", label: "01 Tokens" },
  { id: "grid", label: "02 Spatial" },
  { id: "a11y", label: "03 Contrast" },
];

export function SpecInspector() {
  const [activeTab, setActiveTab] = useState<SpecTab>("tokens");

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/90 p-5 shadow-2xl shadow-black/60 backdrop-blur">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="ml-2 font-mono text-xs text-zinc-400">
            system.spec.json
          </span>
        </div>
        <span className="rounded bg-sky-500/10 px-2 py-0.5 font-mono text-[10px] text-sky-400">
          v3.0
        </span>
      </div>

      <div className="mt-4 flex gap-1 rounded-lg border border-zinc-800 bg-zinc-950 p-1">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`relative flex-1 rounded-md px-2.5 py-1.5 font-mono text-xs transition-colors ${
              activeTab === tab.id
                ? "bg-zinc-900 text-sky-400"
                : "text-zinc-400 hover:text-zinc-100"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="mt-4 min-h-[168px] rounded-lg border border-zinc-800 bg-zinc-950 p-4 font-mono text-xs"
      >
        {activeTab === "tokens" && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-zinc-400">surface.canvas</span>
              <span className="flex items-center gap-2 text-zinc-100">
                <span className="h-3 w-3 rounded border border-zinc-700 bg-zinc-950" />
                #09090B
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-zinc-400">surface.elevated</span>
              <span className="flex items-center gap-2 text-zinc-100">
                <span className="h-3 w-3 rounded border border-zinc-700 bg-zinc-900" />
                #18181B
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-zinc-400">accent.primary</span>
              <span className="flex items-center gap-2 text-sky-400">
                <span className="h-3 w-3 rounded bg-sky-400" />
                #38BDF8
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-zinc-400">radius.control</span>
              <span className="text-emerald-400">8px / 0.5rem</span>
            </div>
          </div>
        )}

        {activeTab === "grid" && (
          <div className="space-y-3">
            <div className="flex justify-between text-zinc-400">
              <span>columns: 12</span>
              <span>gutter: 24px</span>
              <span>base: 4px</span>
            </div>
            <div className="grid grid-cols-12 gap-1 pt-2">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="h-14 rounded-sm border border-sky-500/20 bg-sky-500/10"
                />
              ))}
            </div>
            <p className="text-[11px] text-zinc-400">
              4px baseline rhythm · fluid container max-w-6xl
            </p>
          </div>
        )}

        {activeTab === "a11y" && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-zinc-400">fg / canvas</span>
              <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-emerald-400">
                17.8:1 · AAA
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-zinc-400">muted / canvas</span>
              <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-emerald-400">
                6.4:1 · AA+
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-zinc-400">focus.ring</span>
              <span className="text-sky-400">2px solid #38BDF8</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-zinc-400">keyboard.nav</span>
              <span className="text-zinc-100">Full Roving TabIndex</span>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
