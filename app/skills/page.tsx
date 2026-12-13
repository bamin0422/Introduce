import type { Metadata } from "next";
import Link from "next/link";
import { skillGroups } from "@web/data/skills";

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
        <div className="mt-12 space-y-10">
          {skillGroups.map((group) => (
            <section key={group.title}>
              <h2 className="mb-4 text-xl font-semibold tracking-tight">{group.title}</h2>
              <ul className="glass divide-y divide-border overflow-hidden rounded-[var(--radius)]">
                {group.skills.map((skill) => (
                  <li key={skill.name} className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:gap-6">
                    <code className="shrink-0 font-mono text-sm font-medium text-primary sm:w-60">{skill.name}</code>
                    {skill.description && (
                      <p className="text-sm leading-relaxed text-muted-foreground">{skill.description}</p>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
