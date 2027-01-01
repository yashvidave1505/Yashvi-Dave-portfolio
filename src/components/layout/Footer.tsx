import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PORTFOLIO_DATA.profile.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="border-t border-blue-950/80 bg-[#050914] py-16"
    >
      <Container>
        <div className="rounded-2xl border border-blue-500/20 bg-[#0b1329]/75 p-8 sm:p-10">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-blue-400">
                <span className="h-2 w-2 rounded-full bg-blue-400" />
                {PORTFOLIO_DATA.profile.availability}
              </div>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-100 sm:text-3xl">
                Let&apos;s build something impactful together.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Interested in software engineering internships, full-stack web
                collaborations, and applied AI projects.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
              <a
                href={`mailto:${PORTFOLIO_DATA.profile.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-blue-600/20 transition-colors hover:bg-blue-500"
              >
                <Mail className="h-4 w-4" />
                {PORTFOLIO_DATA.profile.email}
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-blue-500/25 bg-[#060b18] px-5 py-2.5 font-mono text-xs text-slate-200 transition-colors hover:border-blue-400/60"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-blue-400" />
                )}
                <span>{copied ? "Copied to clipboard" : "Copy email address"}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-blue-950/80 pt-8 text-xs text-slate-500 sm:flex-row">
          <p className="font-mono">
            © 2026 {PORTFOLIO_DATA.profile.name}. Built with React, TypeScript &
            Tailwind CSS.
          </p>
          <div className="flex items-center gap-5">
            {PORTFOLIO_DATA.profile.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.key === "email" ? undefined : "_blank"}
                rel={social.key === "email" ? undefined : "noreferrer"}
                aria-label={social.label}
                className="inline-flex items-center gap-1.5 font-mono text-slate-400 transition-colors hover:text-blue-400"
              >
                <SocialIcon kind={social.key} className="h-4 w-4" />
                <span>{social.label}</span>
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
