import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { iconOf, skillGroups, skillStages, stageIndexOf, variantOf } from "@web/data/skills";
import { skillDetails } from "@web/data/skillDetails";
import SkillFlow from "@web/components/SkillFlow";

interface Params {
  slug: string;
}

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return Object.keys(skillDetails).map((slug) => ({ slug }));
}

const findSkill = (slug: string) =>
  skillGroups.flatMap((g) => g.skills.map((s) => ({ ...s, group: g.title }))).find((s) => s.name === slug);

export function generateMetadata({ params }: { params: Params }): Metadata {
  const skill = findSkill(params.slug);
  return {
    title: `${params.slug} | 업무 스킬 | 민대인 포트폴리오`,
    description: skill?.description,
  };
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-3 text-xl font-semibold tracking-tight">{children}</h2>;
}

export default function SkillDetailPage({ params }: { params: Params }) {
  const skill = findSkill(params.slug);
  const detail = skillDetails[params.slug];
  if (!skill || !detail) notFound();
  const stage = stageIndexOf(skill.name);
  const flowSteps = detail.parts.map((label) => ({ label }));

  return (
    <main className="min-h-screen">
      <header className="bg-card">
        <div className="mx-auto flex h-16 max-w-page items-center gap-6 px-6">
          <Link href="/" className="text-[17px] font-bold tracking-tight text-foreground">
            민대인
          </Link>
        </div>
      </header>
      <div className="mx-auto max-w-page px-6 pb-24 pt-16">
        <Link href="/skills" className="text-sm text-muted-foreground hover:text-foreground">
          ← 업무 스킬 목록
        </Link>
        <p className="mt-6 text-sm text-muted-foreground">
          {skill.group}
          {stage !== null && ` · ${skillStages[stage].title} 단계`}
        </p>
        <div className="mt-2 flex items-center gap-4">
          <img src={iconOf(skill.name)} alt="" width={64} height={64} className="h-14 w-14 shrink-0 rounded-2xl sm:h-16 sm:w-16" />
          <h1 className="min-w-0 break-words font-mono text-2xl font-bold tracking-tight sm:text-3xl">{skill.name}</h1>
        </div>
        {skill.description && <p className="mt-3 leading-relaxed text-muted-foreground">{skill.description}</p>}

        <div className="mt-8">
          <SkillFlow variant={variantOf(skill.name)} steps={flowSteps} label={`${skill.name}의 단계가 차례로 켜지는 흐름 애니메이션`} />
        </div>

        <div className="mt-12 space-y-12">
          <section>
            <SectionTitle>사용 상황</SectionTitle>
            <p className="leading-relaxed">{detail.situation}</p>
            {detail.triggers && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {detail.triggers.map((t) => (
                  <li key={t} className="glass glass-pill px-3 py-1 text-sm text-muted-foreground">
                    “{t}”
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section>
            <SectionTitle>예시</SectionTitle>
            <div className="space-y-4">
              {detail.examples.map((ex) => (
                <div key={ex.request} className="glass rounded-[var(--radius)] p-5">
                  <p className="text-sm text-muted-foreground">요청</p>
                  <p className="mt-1 font-medium">{ex.request}</p>
                  <p className="mt-4 text-sm text-muted-foreground">스킬이 하는 일</p>
                  <ol className="mt-2 space-y-2">
                    {ex.steps.map((step, i) => (
                      <li key={step} className="flex gap-3 text-sm leading-relaxed">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-secondary-foreground">
                          {i + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                  {ex.result && <p className="mt-4 text-sm text-muted-foreground">{ex.result}</p>}
                </div>
              ))}
            </div>
          </section>

          <section>
            <SectionTitle>구성</SectionTitle>
            <ol className="flex flex-wrap items-center gap-2">
              {detail.parts.map((part, i) => (
                <li key={part} className="flex items-center gap-2">
                  <span className="glass rounded-lg px-3 py-1.5 text-sm">{part}</span>
                  {i < detail.parts.length - 1 && <span className="text-muted-foreground">→</span>}
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">도구</span> {detail.tools}
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
