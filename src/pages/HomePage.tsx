import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Award, Download, Terminal } from "lucide-react";
import { Link } from "react-router-dom";
import { CaseStudyCard } from "@/components/portfolio/CaseStudyCard";
import { CaseStudyModal } from "@/components/portfolio/CaseStudyModal";
import { ProfileShowcase } from "@/components/portfolio/ProfileShowcase";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MotionFade } from "@/components/ui/MotionFade";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { PORTFOLIO_DATA, type CaseStudy } from "@/data/portfolio";

export function HomePage() {
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);
  const featuredStudies = PORTFOLIO_DATA.caseStudies.slice(0, 2);

  return (
    <>
      {/* Hero Section with Subtle Animated Dark Navy + Royal Blue Glows */}
      <section className="relative overflow-hidden border-b border-blue-950/80 bg-[#060b18] bg-navy-grid">
        <motion.div
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -20, 15, 0],
            opacity: [0.35, 0.55, 0.35],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -25, 20, 0],
            y: [0, 20, -15, 0],
            opacity: [0.25, 0.45, 0.25],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-32 right-0 h-[28rem] w-[28rem] rounded-full bg-indigo-600/15 blur-3xl"
        />

        <Container className="relative pb-20 pt-14 sm:pb-24 sm:pt-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Column: Introduction, CTAs, Socials */}
            <MotionFade className="lg:col-span-7">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-[#0b1329]/90 px-3.5 py-1.5 font-mono text-xs text-blue-300">
                <Terminal className="h-3.5 w-3.5 text-blue-400" />
                <span>
                  {PORTFOLIO_DATA.profile.role} ·{" "}
                  {PORTFOLIO_DATA.profile.location}
                </span>
              </div>

              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
                Hi, I&apos;m{" "}
                <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
                  {PORTFOLIO_DATA.profile.name}
                </span>
                .
              </h1>

              <p className="mt-4 text-xl font-medium tracking-tight text-slate-200 sm:text-2xl">
                {PORTFOLIO_DATA.profile.headline}
              </p>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
                {PORTFOLIO_DATA.profile.subheadline}
              </p>

              {/* Two Primary Buttons: View My Projects & Download Resume */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link to="/projects">
                  <Button variant="primary" size="lg">
                    View My Projects
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <a
                  href="/Yashvi_Indravadan_Dave_Resume.txt"
                  download="Yashvi_Indravadan_Dave_Resume.txt"
                >
                  <Button variant="secondary" size="lg">
                    <Download className="h-4 w-4 text-blue-400" />
                    Download Resume
                  </Button>
                </a>
              </div>

              {/* LinkedIn, GitHub, and Email Icons */}
              <div className="mt-8 flex items-center gap-3">
                <span className="mr-1 font-mono text-xs text-slate-500">
                  Connect:
                </span>
                {PORTFOLIO_DATA.profile.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.key === "email" ? undefined : "_blank"}
                    rel={social.key === "email" ? undefined : "noreferrer"}
                    aria-label={social.label}
                    title={social.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-blue-500/20 bg-[#0b1329] text-slate-300 transition-all hover:-translate-y-0.5 hover:border-blue-400/60 hover:bg-blue-600/15 hover:text-blue-300"
                  >
                    <SocialIcon kind={social.key} className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </MotionFade>

            {/* Right Column: Profile Image Placeholder */}
            <MotionFade delay={0.12} className="lg:col-span-5">
              <ProfileShowcase />
            </MotionFade>
          </div>

          {/* Core Engineering Pillars */}
          <div className="mt-16 grid gap-4 border-t border-blue-950/80 pt-10 sm:grid-cols-3">
            {PORTFOLIO_DATA.profile.interests.map((interest) => (
              <div
                key={interest.title}
                className="rounded-xl border border-blue-950/80 bg-[#0a1124]/80 p-5 transition-colors hover:border-blue-500/30"
              >
                <h3 className="text-sm font-semibold text-blue-300">
                  {interest.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                  {interest.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured Projects Preview */}
      <section className="border-b border-blue-950/80 bg-[#060b18] py-20">
        <Container>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              index="01"
              eyebrow="Projects"
              title="Featured Engineering Work"
              description="Real-world full-stack web applications and local-first AI software."
            />
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-blue-400 hover:text-blue-300"
            >
              View all {PORTFOLIO_DATA.caseStudies.length} projects
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {featuredStudies.map((study) => (
              <CaseStudyCard
                key={study.id}
                study={study}
                onSelect={setActiveStudy}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* Hackathon Highlights */}
      <section className="bg-[#060b18] py-20">
        <Container>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              index="02"
              eyebrow="Hackathons"
              title="National & Developer Hackathons"
            />
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-blue-400 hover:text-blue-300"
            >
              Education & Full Skills
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {PORTFOLIO_DATA.hackathons.map((hack) => (
              <div
                key={hack.title}
                className="rounded-xl border border-blue-950/80 bg-[#0b1329]/70 p-6"
              >
                <div className="flex items-center gap-2 font-mono text-xs text-blue-400">
                  <Award className="h-4 w-4" />
                  <span>{hack.venue}</span>
                </div>
                <h3 className="mt-3 text-base font-semibold text-slate-100">
                  {hack.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {hack.highlights[0]}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CaseStudyModal study={activeStudy} onClose={() => setActiveStudy(null)} />
    </>
  );
}
