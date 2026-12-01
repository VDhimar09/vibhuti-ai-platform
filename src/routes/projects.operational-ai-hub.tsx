import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Github,
  ShieldCheck,
  Workflow,
} from "lucide-react";

import { GradientBlobs } from "@/components/decor";
import { Section, Reveal } from "@/components/section";
import { TechBadgeList } from "@/components/tech-badge";
import {
  operationalAiHub,
  operationalAiHubCaseStudy,
  operationalAiHubGithubUrl,
} from "@/content/projects";

export const Route = createFileRoute("/projects/operational-ai-hub")({
  head: () => ({
    meta: [
      { title: "Operational AI Hub - Case Study - Vibhuti Dhimar" },
      { name: "description", content: operationalAiHubCaseStudy.overview },
      { property: "og:title", content: "Operational AI Hub - Case Study - Vibhuti Dhimar" },
      { property: "og:description", content: operationalAiHubCaseStudy.overview },
      { property: "og:url", content: "/projects/operational-ai-hub" },
      { name: "twitter:title", content: "Operational AI Hub - Case Study" },
      { name: "twitter:description", content: operationalAiHubCaseStudy.overview },
    ],
    links: [{ rel: "canonical", href: "/projects/operational-ai-hub" }],
  }),
  component: OperationalAiHubCaseStudyPage,
});

function OperationalAiHubCaseStudyPage() {
  const study = operationalAiHubCaseStudy;

  return (
    <div className="relative">
      <GradientBlobs />

      <Section className="!pb-0">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-mute transition hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden /> All projects
        </Link>
      </Section>

      <Section
        eyebrow={operationalAiHub.eyebrow}
        title={
          <>
            Operational <span className="italic gradient-text">AI Hub</span>.
          </>
        }
        subtitle={study.overview}
      >
        <Reveal>
          <div className="rounded-[32px] border border-rose/30 bg-gradient-to-br from-rose/10 via-elevated to-lavender/10 p-8 shadow-soft md:p-10">
            <div className="flex flex-wrap items-center gap-3">
              {[
                { icon: Workflow, label: "Workflow state" },
                { icon: ShieldCheck, label: "Human approval" },
                { icon: CheckCircle2, label: "Visible outcomes" },
              ].map(({ icon: Icon, label }, index, steps) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="flex items-center gap-2.5 rounded-2xl border border-border bg-elevated px-4 py-3 shadow-soft">
                    <Icon className="h-4 w-4 text-rose" strokeWidth={1.7} aria-hidden />
                    <span className="text-sm font-medium text-ink">{label}</span>
                  </div>
                  {index < steps.length - 1 && (
                    <ArrowRight className="h-4 w-4 text-mute/50" aria-hidden />
                  )}
                </div>
              ))}
            </div>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-mute">
              A workflow operations interface built around clear states, explicit human control and
              truthful simulation boundaries.
            </p>
          </div>
        </Reveal>
      </Section>

      <Section
        eyebrow="Overview"
        title={
          <>
            Control, not <span className="italic gradient-text">black boxes</span>.
          </>
        }
        className="!pt-0"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Panel label="The problem" text={study.problem} />
          <Panel label="Design approach" text={study.research} tone="rose" />
        </div>
      </Section>

      <Section
        eyebrow="My role"
        title={
          <>
            Solo <span className="italic gradient-text">build</span>.
          </>
        }
        className="!pt-0"
      >
        <Reveal>
          <p className="max-w-2xl text-base leading-relaxed text-mute md:text-lg">{study.myRole}</p>
        </Reveal>
      </Section>

      <Section
        eyebrow="Key features"
        title={
          <>
            Designed for <span className="italic gradient-text">operational clarity</span>.
          </>
        }
        className="!pt-0"
      >
        <FeatureList items={study.keyFeatures} />
      </Section>

      <Section
        eyebrow="System design"
        title={
          <>
            How it is <span className="italic gradient-text">architected</span>.
          </>
        }
        className="!pt-0"
      >
        <Reveal>
          <div className="rounded-3xl border border-border bg-elevated/70 p-7 text-base leading-relaxed text-mute backdrop-blur">
            {study.systemDesign}
          </div>
        </Reveal>
      </Section>

      <Section
        eyebrow="Workflow simulation"
        title={
          <>
            Human-governed <span className="italic gradient-text">by design</span>.
          </>
        }
        className="!pt-0"
      >
        <Reveal>
          <div className="rounded-3xl border border-rose/30 bg-rose/5 p-7 text-base leading-relaxed text-mute">
            {study.aiWorkflow}
          </div>
        </Reveal>
      </Section>

      <Section
        eyebrow="Engineering challenges"
        title={
          <>
            What was <span className="italic gradient-text">hard</span>.
          </>
        }
        className="!pt-0"
      >
        <FeatureList items={study.challenges} />
      </Section>

      <Section
        eyebrow="Trade-offs"
        title={
          <>
            Clear <span className="italic gradient-text">boundaries</span>.
          </>
        }
        className="!pt-0"
      >
        <FeatureList items={study.tradeoffs} dashed />
      </Section>

      <Section
        eyebrow="Technical stack"
        title={
          <>
            The <span className="italic gradient-text">stack</span>.
          </>
        }
        className="!pt-0"
      >
        <TechBadgeList
          items={operationalAiHub.techStack ?? []}
          ariaLabel="Operational AI Hub technologies"
        />
      </Section>

      <Section
        eyebrow="Future improvements"
        title={
          <>
            What comes <span className="italic gradient-text">next</span>.
          </>
        }
        className="!pt-0"
      >
        <FeatureList items={study.futureImprovements} numbered />
      </Section>

      <Section className="!pt-0">
        <Reveal>
          <a
            href={operationalAiHubGithubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-elevated px-6 py-3.5 text-sm font-medium text-ink shadow-soft transition hover:-translate-y-0.5 hover:border-rose/40 hover:shadow-luxe"
          >
            <Github className="h-4 w-4" aria-hidden /> View on GitHub{" "}
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
          </a>
        </Reveal>
      </Section>
    </div>
  );
}

function Panel({ label, text, tone }: { label: string; text: string; tone?: "rose" }) {
  return (
    <Reveal>
      <div
        className={`h-full rounded-3xl border p-7 backdrop-blur ${tone ? "border-rose/30 bg-rose/5" : "border-border bg-elevated/70"}`}
      >
        <div className="font-display text-xs uppercase tracking-[0.2em] text-rose">{label}</div>
        <p className="mt-4 text-base leading-relaxed text-mute">{text}</p>
      </div>
    </Reveal>
  );
}

function FeatureList({
  items,
  dashed,
  numbered,
}: {
  items: readonly string[];
  dashed?: boolean;
  numbered?: boolean;
}) {
  return (
    <ul className="grid gap-3" aria-label="Case study details">
      {items.map((item, index) => (
        <Reveal key={item} delay={index * 0.04}>
          <li
            className={`flex items-start gap-3 rounded-2xl border bg-elevated/70 p-5 text-sm leading-relaxed text-mute backdrop-blur ${dashed ? "border-dashed border-border" : "border-border"}`}
          >
            {numbered ? (
              <Circle className="mt-0.5 h-4 w-4 shrink-0 text-mute/50" aria-hidden />
            ) : (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-rose" aria-hidden />
            )}
            <span>{item}</span>
          </li>
        </Reveal>
      ))}
    </ul>
  );
}
