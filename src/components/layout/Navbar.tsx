import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Check, Copy, Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { NAV_ITEMS } from "@/data/navigation";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PORTFOLIO_DATA.profile.email}`;
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-blue-950/80 bg-[#060b18]/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <NavLink
          to="/"
          className="group flex items-center gap-3 text-sm font-medium tracking-tight"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-500/30 bg-[#0b1329] font-mono text-xs font-semibold text-blue-400 transition-colors group-hover:border-blue-400">
            {PORTFOLIO_DATA.profile.monogram}
          </span>
          <span className="text-slate-100">
            {PORTFOLIO_DATA.profile.shortName}
          </span>
          <span className="hidden items-center gap-1.5 rounded-full border border-blue-500/25 bg-blue-600/10 px-2.5 py-0.5 font-mono text-[11px] text-blue-300 sm:inline-flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400" />
            {PORTFOLIO_DATA.profile.role}
          </span>
        </NavLink>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-7 md:flex">
          <nav className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `text-sm transition-colors ${
                    isActive
                      ? "font-medium text-blue-400"
                      : "text-slate-400 hover:text-slate-100"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-lg border border-blue-500/25 bg-[#0b1329] px-3 py-1.5 font-mono text-xs text-slate-200 transition-colors hover:border-blue-400/60 hover:bg-[#101b38]"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-blue-400" />
            )}
            <span>{copied ? "Copied!" : "Copy email"}</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex items-center justify-center rounded-lg border border-blue-900/60 bg-[#0b1329] p-2 text-slate-300 hover:text-white md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-blue-950/80 bg-[#060b18] md:hidden">
          <Container className="flex flex-col gap-2 py-4">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-sm transition-colors ${
                    isActive
                      ? "bg-[#0b1329] font-medium text-blue-400"
                      : "text-slate-400 hover:bg-[#0b1329]/60 hover:text-slate-100"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-blue-500/25 bg-[#0b1329] px-3 py-2 font-mono text-xs text-slate-100"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-blue-400" />
              )}
              <span>{copied ? "Copied email!" : PORTFOLIO_DATA.profile.email}</span>
            </button>
          </Container>
        </div>
      )}
    </header>
  );
}
