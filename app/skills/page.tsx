import type { Metadata } from "next";
import Link from "next/link";
import { commonFlow, groupIconOf, iconOf, skillGroups } from "@web/data/skills";
import Reveal from "@web/components/motion/Reveal";
import { skillDetails } from "@web/data/skillDetails";
import SkillFlow from "@web/components/SkillFlow";

export const metadata: Metadata = {
  title: "업무 스킬 목록 | 민대인 포트폴리오",
  description: "이슈 등록부터 보고까지 업무 단계별로 만든 Claude Code 스킬 목록입니다.",
};

export default function SkillsPage() {
  return (
    <main className="min-h-screen">
      <header className="bg-card">
        <div className="mx-auto flex h-16 max-w-5xl items-center gap-6 px-6">
          <Link href="/" className="text-[17px] font-bold tracking-tight text-foreground">
            민대인
          </Link>
        </div>
      </header>
      <div className="mx-auto max-w-5xl px-6 pb-24 pt-16">
        <Link href="/#work" className="text-sm text-muted-foreground hover:text-foreground">
          ← 포트폴리오로 돌아가기
        </Link>
        <h1 className="mt-6 font-display text-3xl font-bold tracking-tight">업무 스킬 목록</h1>
        <p className="mt-3 text-sm text-muted-foreground">스킬 이름을 누르면 사용 상황과 예시, 구성이 나옵니다.</p>
        <div className="mt-8">
          <SkillFlow steps={commonFlow} label="등록, 개발, 리뷰, 배포, 검수, 보고 순서로 스킬이 이어지는 흐름 애니메이션" />
        </div>
        <div className="mt-12 space-y-10">
          {skillGroups.map((group) => (
            <Reveal key={group.title}>
            <section>
              <h2 className="mb-4 flex items-center gap-3 text-xl font-semibold tracking-tight">
                <img src={groupIconOf(group.title)} alt="" width={40} height={40} loading="lazy" className="h-10 w-10 rounded-xl" />
                {group.title}
              </h2>
              <ul className="glass divide-y divide-border overflow-hidden rounded-[var(--radius)]">
                {group.skills.map((skill) => (
                  <li key={skill.name} className="flex flex-col gap-1 px-5 py-4 transition-colors hover:bg-muted sm:flex-row sm:items-center sm:gap-6">
                    <img src={iconOf(skill.name)} alt="" width={28} height={28} loading="lazy" className="hidden h-7 w-7 shrink-0 rounded-lg sm:block" />
                    {skillDetails[skill.detailSlug ?? skill.name] ? (
                      <Link
                        href={`/skills/${skill.detailSlug ?? skill.name}`}
                        className="shrink-0 font-mono text-sm font-medium text-primary hover:underline sm:w-60"
                      >
                        {skill.name} →
                      </Link>
                    ) : (
                      <code className="shrink-0 font-mono text-sm font-medium text-foreground sm:w-60">{skill.name}</code>
                    )}
                    {skill.description && (
                      <p className="text-sm leading-relaxed text-muted-foreground">{skill.description}</p>
                    )}
                  </li>
                ))}
              </ul>
            </section>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}
