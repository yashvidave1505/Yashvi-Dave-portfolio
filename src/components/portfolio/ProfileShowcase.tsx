import { motion } from "framer-motion";
import { Code2, Cpu, Globe, User } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

/**
 * Framed developer profile image placeholder with subtle royal-blue ambient ring.
 * Replace the inner placeholder block with an <img> tag once a headshot is added to src/assets/.
 */
export function ProfileShowcase() {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      {/* Subtle royal-blue ambient glow */}
      <motion.div
        animate={{ opacity: [0.45, 0.7, 0.45], scale: [0.98, 1.02, 0.98] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-blue-600/25 via-indigo-500/10 to-sky-400/20 blur-2xl"
      />

      <div className="relative overflow-hidden rounded-2xl border border-blue-500/20 bg-[#0b1329]/90 p-5 shadow-2xl shadow-black/60 backdrop-blur-xl">
        {/* Top window bar */}
        <div className="flex items-center justify-between border-b border-blue-950/80 pb-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-blue-500/40" />
            <span className="h-2.5 w-2.5 rounded-full bg-blue-500/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-blue-500/15" />
          </div>
          <span className="font-mono text-[11px] text-blue-300/80">
            developer.profile
          </span>
        </div>

        {/* Profile Image Placeholder */}
        <div className="mt-5 flex flex-col items-center">
          <div className="relative flex h-44 w-44 items-center justify-center rounded-2xl border border-blue-500/30 bg-gradient-to-b from-[#101c3d] to-[#080f23] shadow-inner">
            <div className="absolute inset-2 rounded-xl border border-dashed border-blue-400/25" />
            <div className="flex flex-col items-center gap-2 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-blue-500/30 bg-blue-600/15 text-blue-400">
                <User className="h-8 w-8" />
              </div>
              <span className="font-mono text-xs font-semibold tracking-wider text-blue-200">
                {PORTFOLIO_DATA.profile.monogram}
              </span>
              <span className="font-mono text-[10px] text-slate-400">
                Profile Photo
              </span>
            </div>
          </div>

          <div className="mt-5 text-center">
            <p className="text-base font-semibold text-slate-100">
              {PORTFOLIO_DATA.profile.name}
            </p>
            <p className="mt-0.5 font-mono text-xs text-blue-400">
              {PORTFOLIO_DATA.profile.role}
            </p>
          </div>

          {/* Core focus badges */}
          <div className="mt-5 grid w-full grid-cols-3 gap-2 border-t border-blue-950/80 pt-4 text-center">
            <div className="rounded-lg border border-blue-900/50 bg-[#070d1d] p-2">
              <Code2 className="mx-auto h-4 w-4 text-blue-400" />
              <span className="mt-1 block font-mono text-[10px] text-slate-300">
                Software
              </span>
            </div>
            <div className="rounded-lg border border-blue-900/50 bg-[#070d1d] p-2">
              <Globe className="mx-auto h-4 w-4 text-blue-400" />
              <span className="mt-1 block font-mono text-[10px] text-slate-300">
                Full-Stack
              </span>
            </div>
            <div className="rounded-lg border border-blue-900/50 bg-[#070d1d] p-2">
              <Cpu className="mx-auto h-4 w-4 text-blue-400" />
              <span className="mt-1 block font-mono text-[10px] text-slate-300">
                AI / ML
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
