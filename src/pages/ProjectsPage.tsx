import { useState } from "react";
import { CaseStudyCard } from "@/components/portfolio/CaseStudyCard";
import { CaseStudyModal } from "@/components/portfolio/CaseStudyModal";
import { Container } from "@/components/ui/Container";
import { MotionFade } from "@/components/ui/MotionFade";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  PORTFOLIO_DATA,
  type CaseStudy,
  type ProjectCategory,
} from "@/data/portfolio";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Artificial Intelligence",
  "Full-Stack Web",
  "Frontend Engineering",
];

export function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);

  const filtered =
    selectedCategory === "All"
      ? PORTFOLIO_DATA.caseStudies
      : PORTFOLIO_DATA.caseStudies.filter(
        (item) => item.category === selectedCategory
      );

  return (
    <section className="bg-[#060b18] py-16 sm:py-24">
      <Container>
        <MotionFade>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              index="01"
              eyebrow="Projects"
              title="Selected Software & AI Work"
              description="Filter by domain or click any project to inspect the architecture, technical decisions, and outcomes."
            />

            <div className="flex flex-wrap gap-1.5 rounded-lg border border-blue-950/80 bg-[#0b1329] p-1">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-md px-3 py-1.5 font-mono text-xs transition-colors ${selectedCategory === category
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:text-slate-100"
                    }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {filtered.map((study) => (
              <CaseStudyCard
                key={study.id}
                study={study}
                onSelect={setActiveStudy}
              />
            ))}
          </div>
        </MotionFade>
      </Container>

      <CaseStudyModal study={activeStudy} onClose={() => setActiveStudy(null)} />
    </section>
  );
}
