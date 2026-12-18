import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import Reveal from "@web/components/motion/Reveal";
import SkillFlow from "@web/components/SkillFlow";
import { ParLabel } from "@web/components/ui/par";
import {
  automations,
  axes,
  bots,
  methodFlow,
  methodIntro,
  OFFICE_VIDEO,
  OFFICE_VIDEO_POSTER,
  officeIntro,
  persona,
  practices,
  processFlow,
  processNotes,
  setupSteps,
  techniques,
} from "@web/data/office";

export const metadata: Metadata = {
  title: "쿠리만쥬 오피스 | 민대인 포트폴리오",
  description: "Orca 위에서 봇마다 페르소나를 부여하고 프로젝트별 그룹방으로 오케스트레이션하는 업무 체계입니다.",
};

function Section({ title, lead, children }: { title: string; lead?: string; children: ReactNode }) {
  return (
    <Reveal>
      <section className="mt-16">
        <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
        {lead && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{lead}</p>}
        <div className="mt-6">{children}</div>
      </section>
    </Reveal>
  );
}

export default function OfficePage() {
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
        <Link href="/#project" className="text-sm text-muted-foreground hover:text-foreground">
          ← 포트폴리오로 돌아가기
        </Link>
        <h1 className="mt-6 font-display text-3xl font-bold tracking-tight sm:text-4xl">쿠리만쥬 오피스</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          한 번 배운 기술을 여러 분야에 활용해 일을 자동화하고 사람들을 돕는 연결의 가치로 만든 업무 체계입니다. Orca 위에서 봇마다 페르소나를 부여하고 프로젝트별 그룹 대화방으로 봇들을 오케스트레이션합니다.
        </p>

        <div className="glass mt-8 overflow-hidden rounded-[var(--radius)]">
          <video
            className="aspect-video w-full bg-muted object-cover"
            poster={OFFICE_VIDEO_POSTER}
            controls
            playsInline
            preload="none"
            aria-label="쿠리만쥬 오피스 소개 영상"
          >
            {OFFICE_VIDEO && <source src={OFFICE_VIDEO} type="video/mp4" />}
          </video>
        </div>

        <Section title="내가 이슈를 처리하는 방식">
          <p className="rounded-[var(--radius)] bg-secondary px-5 py-4 text-sm font-semibold leading-relaxed text-secondary-foreground">
            {persona}
          </p>
          <div className="mt-6 space-y-4">
            {methodIntro.map((p) => (
              <p key={p.slice(0, 12)} className="leading-relaxed">
                {p}
              </p>
            ))}
          </div>
          <div className="mt-6">
            <SkillFlow variant={methodFlow.variant} steps={methodFlow.steps} label={methodFlow.label} />
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {axes.map((axis, i) => (
              <div key={axis.title} className="glass rounded-[var(--radius)] p-5">
                <p className="text-xs font-semibold text-primary">축 {i + 1}</p>
                <h3 className="mt-1 font-semibold leading-snug">{axis.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{axis.claim}</p>
                <ul className="mt-3 space-y-1.5">
                  {axis.facts.map((f) => (
                    <li
                      key={f}
                      className="relative pl-4 text-sm leading-relaxed text-muted-foreground before:absolute before:left-0 before:top-[0.7em] before:h-1 before:w-1 before:rounded-full before:bg-muted-foreground/50"
                    >
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section title="쿠리만쥬 오피스란">
          <div className="space-y-4">
            {officeIntro.map((p) => (
              <p key={p.slice(0, 12)} className="leading-relaxed">
                {p}
              </p>
            ))}
          </div>
          <div className="glass mt-6 overflow-hidden rounded-[var(--radius)]">
            <video
              className="aspect-video w-full bg-muted object-cover"
              poster="/videos/office-office-poster.jpg"
              controls
              playsInline
              preload="none"
              aria-label="쿠리만쥬 오피스 그룹방과 봇 일곱의 전체 흐름 영상"
            >
              <source src="/videos/office-office.mp4" type="video/mp4" />
            </video>
          </div>
          <h3 className="mb-3 mt-8 text-lg font-semibold">일이 흘러가는 과정</h3>
          <SkillFlow variant={processFlow.variant} steps={processFlow.steps} label={processFlow.label} />
          <div className="glass mt-4 overflow-hidden rounded-[var(--radius)]">
            <video
              className="aspect-video w-full bg-muted object-cover"
              poster="/videos/office-request-poster.jpg"
              controls
              playsInline
              preload="none"
              aria-label="요청이 담당 봇, 워커, 검토를 거쳐 보고되는 과정 영상"
            >
              <source src="/videos/office-request.mp4" type="video/mp4" />
            </video>
          </div>
          <ul className="mt-5 space-y-2">
            {processNotes.map((n) => (
              <li key={n.slice(0, 12)} className="text-sm leading-relaxed text-muted-foreground">
                {n}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="봇 일곱의 역할" lead="프론트엔드 개발 업무에서 각 봇이 맡는 일입니다.">
          <ul className="grid gap-4 md:grid-cols-2">
            {bots.map((bot) => (
              <li key={bot.name} className="glass flex flex-col rounded-[var(--radius)] p-5">
                <div className="flex items-center gap-3">
                  <img src={bot.icon} alt="" width={48} height={48} loading="lazy" className="h-12 w-12 shrink-0 rounded-xl" />
                  <div className="min-w-0">
                    <h3 className="font-semibold">{bot.name} 만쥬</h3>
                    <p className="text-sm text-muted-foreground">{bot.role}</p>
                  </div>
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed">{bot.frontend}</p>
                {bot.schedule && <p className="mt-3 text-xs text-muted-foreground">{bot.schedule}</p>}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="봇에게 역할을 부여하는 과정" lead="목표를 정하고 SOUL.md에 일하는 방식을 적은 뒤 실제 운영에 붙여서 고칩니다.">
          <SkillFlow variant={setupSteps.variant} steps={setupSteps.steps} label={setupSteps.label} />
          <h3 className="mb-3 mt-8 text-lg font-semibold">SOUL.md에 넣는 기술</h3>
          <ul className="glass divide-y divide-border overflow-hidden rounded-[var(--radius)]">
            {techniques.map((t) => (
              <li key={t.name} className="px-5 py-4">
                <h4 className="font-semibold">{t.name}</h4>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t.what}</p>
                <p className="mt-2 text-sm leading-relaxed">{t.example}</p>
              </li>
            ))}
          </ul>
          <h3 className="mb-3 mt-8 text-lg font-semibold">설계가 운영으로 이어진 예</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {practices.map((p) => (
              <div key={p.title} className="glass rounded-[var(--radius)] p-5">
                <h4 className="font-semibold">{p.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="핵심 자동화 사례">
          <div className="space-y-10">
            {automations.map((a) => (
              <article key={a.id} id={a.id} className="scroll-mt-24">
                <h3 className="text-xl font-semibold tracking-tight">{a.title}</h3>
                <div className="mt-4">
                  <SkillFlow variant={a.flow.variant} steps={a.flow.steps} label={a.flow.label} />
                </div>
                {a.video && (
                  <div className="glass mt-4 overflow-hidden rounded-[var(--radius)]">
                    <video className="aspect-video w-full bg-muted object-cover" poster={a.video.poster} controls playsInline preload="none" aria-label={a.video.label}>
                      <source src={a.video.src} type="video/mp4" />
                    </video>
                  </div>
                )}
                <div className="glass mt-4 space-y-5 rounded-[var(--radius)] p-5">
                  <div>
                    <ParLabel kind="P" />
                    <p className="text-sm leading-relaxed text-muted-foreground">{a.problem}</p>
                  </div>
                  <div>
                    <ParLabel kind="A" />
                    <ul className="space-y-2">
                      {a.design.map((d) => (
                        <li
                          key={d.slice(0, 16)}
                          className="relative pl-4 text-sm leading-relaxed text-muted-foreground before:absolute before:left-0 before:top-[0.7em] before:h-1 before:w-1 before:rounded-full before:bg-muted-foreground/50"
                        >
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <ParLabel kind="R" />
                    <p className="text-sm leading-relaxed text-muted-foreground">{a.result}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Section>
      </div>
    </main>
  );
}
