import { Award, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { MotionFade } from "@/components/ui/MotionFade";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function AboutPage() {
  const { education, bio, name, role, interestTags } = PORTFOLIO_DATA.profile;

  return (
    <section className="bg-[#060b18] py-16 sm:py-24">
      <Container>
        <MotionFade className="space-y-16">
          {/* Summary */}
          <div className="max-w-3xl">
            <SectionHeading index="02" eyebrow="About" title={`${name} — ${role}`} />
            <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
              {bio}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {interestTags.map((tag) => (
                <Badge key={tag} className="border-blue-500/25 bg-[#0b1329] text-blue-200">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Education & Hackathons */}
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-blue-400">
                <GraduationCap className="h-4 w-4" />
                <span>Education</span>
              </div>

              <div className="rounded-xl border border-blue-950/80 bg-[#0b1329]/75 p-6">
                <h3 className="text-base font-semibold text-slate-100">
                  {education.institution}
                </h3>
                <p className="mt-1.5 text-sm text-blue-300">{education.degree}</p>
                <p className="mt-1 font-mono text-xs text-slate-400">
                  {education.location}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-blue-950/80 pt-4 font-mono text-xs text-slate-300">
                  <span>{education.graduation}</span>
                  <span className="rounded bg-blue-600/15 px-2 py-0.5 text-blue-300">
                    CGPA: {education.cgpa}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-blue-400">
                <Award className="h-4 w-4" />
                <span>Hackathon Experience</span>
              </div>

              <div className="space-y-4">
                {PORTFOLIO_DATA.hackathons.map((hack) => (
                  <div
                    key={hack.title}
                    className="rounded-xl border border-blue-950/80 bg-[#0b1329]/75 p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-slate-100">
                        {hack.title}
                      </h3>
                      <span className="font-mono text-xs text-blue-400">
                        {hack.venue}
                      </span>
                    </div>
                    <ul className="mt-3 space-y-1.5 text-sm text-slate-400">
                      {hack.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Categorized Technical Skills */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-blue-400">
              Technical Skills
            </h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PORTFOLIO_DATA.skillGroups.map((group) => (
                <div
                  key={group.category}
                  className="rounded-xl border border-blue-950/80 bg-[#0b1329]/75 p-5"
                >
                  <h4 className="font-mono text-xs font-semibold text-blue-300">
                    {group.category}
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <Badge key={item}>{item}</Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </MotionFade>
      </Container>
    </section>
  );
}
