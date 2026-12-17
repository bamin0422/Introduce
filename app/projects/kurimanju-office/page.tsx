import type { Metadata } from "next";
import Link from "next/link";
import AutoVideo from "@web/components/AutoVideo";
import {
  automations,
  bots,
  goals,
  HIGGSFIELD_VIDEO_POSTER,
  HIGGSFIELD_VIDEO_SRC,
  lessons,
  specRows,
} from "@web/data/kurimanjuOffice";

export const metadata: Metadata = {
  title: "쿠리만쥬 오피스 | 프로젝트 | 민대인 포트폴리오",
  description: "Orca 위에서 봇마다 SOUL.md와 MEMORY.md로 페르소나를 주고, 프로젝트마다 그룹 대화방에서 일을 주고받는 AI 봇 팀.",
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-4 text-xl font-semibold tracking-tight sm:text-2xl">{children}</h2>;
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5">
      {items.map((item) => (
        <li
          key={item}
          className="relative pl-4 text-sm leading-relaxed text-muted-foreground before:absolute before:left-0 before:top-[0.7em] before:h-1 before:w-1 before:rounded-full before:bg-muted-foreground/50"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function VideoFrame({ src, poster, label }: { src: string; poster: string; label: string }) {
  return (
    <div className="glass overflow-hidden rounded-[var(--radius)]">
      <AutoVideo src={src} poster={poster} label={label} />
    </div>
  );
}

function TopVideo() {
  return (
    <div className="glass relative overflow-hidden rounded-[var(--radius)]">
      {HIGGSFIELD_VIDEO_SRC ? (
        <AutoVideo src={HIGGSFIELD_VIDEO_SRC} poster={HIGGSFIELD_VIDEO_POSTER} label="쿠리만쥬 오피스가 일하는 방식을 보여 주는 영상" />
      ) : (
        <>
          <img
            src={HIGGSFIELD_VIDEO_POSTER}
            alt="쿠리만쥬 오피스 그룹 방과 봇 8명을 보여 주는 화면"
            className="block aspect-video w-full object-cover"
          />
          <span className="absolute bottom-3 right-3 rounded-lg bg-[#191f28]/80 px-2.5 py-1 text-xs text-white">
            동작 방식 영상 준비 중
          </span>
        </>
      )}
    </div>
  );
}

export default function KurimanjuOfficePage() {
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
          ← Projects
        </Link>
        <p className="mt-6 text-sm text-muted-foreground">2026.12 — 현재</p>
        <h1 className="mt-2 break-words text-2xl font-bold tracking-tight sm:text-3xl">쿠리만쥬 오피스</h1>
        <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
          Orca 위에서 봇마다 SOUL.md(정체성과 일하는 방식)와 MEMORY.md(대인님의 결정과 교훈)로 페르소나를 주고, 프로젝트마다 그룹 대화방을 만들어 일을 주고받게 한 AI 봇 팀입니다.
        </p>

        <div className="mt-8">
          <TopVideo />
        </div>

        <div className="mt-14 space-y-16">
          <section>
            <SectionTitle>역할보다 목표를 먼저 정했습니다</SectionTitle>
            <p className="mb-5 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              여기서 에이전트는 터미널에서 한 번 띄워 일을 시키는 일회성 세션을 말합니다. 세션을 닫으면 대화와 결정이 사라지고, 사람이 불러야만 움직이고, 역할 경계가 없어 같은 일을 두 번 하기 쉽습니다. 봇에게 역할을 주기 전에 이 문제를 뒤집은 목표 네 가지를 먼저 잡았습니다.
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {goals.map((g) => (
                <div key={g.title} className="glass rounded-[var(--radius)] p-5">
                  <h3 className="font-semibold">{g.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{g.body}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <SectionTitle>프롬프팅 설계와 지금의 운영</SectionTitle>
            <p className="mb-5 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              목표를 이루려고 프롬프트에 넣은 기술과, 그 스펙이 지금 운영에서 보이는 모습을 짝지었습니다.
            </p>
            <div className="space-y-3">
              {specRows.map((row) => (
                <div key={row.name} className="glass grid gap-4 rounded-[var(--radius)] p-5 md:grid-cols-[13rem_1fr_1fr]">
                  <h3 className="font-semibold leading-snug">{row.name}</h3>
                  <div>
                    <p className="mb-1 text-xs font-semibold text-primary">스펙</p>
                    <p className="text-sm leading-relaxed text-muted-foreground">{row.spec}</p>
                  </div>
                  <div>
                    <p className="mb-1 text-xs font-semibold text-[#03a364]">운영에서</p>
                    <p className="text-sm leading-relaxed text-muted-foreground">{row.ops}</p>
                  </div>
                </div>
              ))}
            </div>
            <h3 className="mb-3 mt-8 font-semibold">운영하며 규칙이 늘어난 자리</h3>
            <div className="glass divide-y divide-border rounded-[var(--radius)]">
              {lessons.map((l) => (
                <div key={l.problem} className="grid gap-1 p-4 text-sm leading-relaxed sm:grid-cols-[4rem_1fr_1fr] sm:gap-4">
                  <span className="font-mono text-muted-foreground">{l.date}</span>
                  <span>{l.problem}</span>
                  <span className="text-muted-foreground">{l.fix}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <SectionTitle>요청이 보고가 되기까지</SectionTitle>
            <VideoFrame src="/videos/kmo-request.mp4" poster="/videos/kmo-request-poster.jpg" label="요청, 담당 봇, 워커, 검토, 보고로 이어지는 흐름 모션" />
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              대인님은 그룹 방에 한 번 말하고, 맡은 봇이 받아 처리합니다. 코드를 고치는 무거운 일은 봇이 별도 작업 공간의 워커를 띄워 맡기고, 결과는 항목에 남습니다. 대인님 판단이 필요한 것만 Needs you로 올라옵니다.
            </p>
          </section>

          <section>
            <SectionTitle>봇별 역할</SectionTitle>
            <p className="mb-5 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              프론트엔드 개발자 한 명의 일을 나눠 맡은 봇 8명입니다. 맡은 일만 하고 남의 일은 handoff로 넘깁니다.
            </p>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {bots.map((b) => (
                <div key={b.name} className="glass flex flex-col rounded-[var(--radius)] p-5">
                  <h3 className="text-base font-bold">{b.name}</h3>
                  <p className="mb-3 text-sm text-primary">{b.role}</p>
                  <Bullets items={b.works} />
                  <p className="mt-4 border-t border-border pt-3 text-sm leading-relaxed">{b.frontend}</p>
                </div>
              ))}
            </div>
          </section>

          {automations.map((a) => (
            <section key={a.id} id={a.id} className="scroll-mt-24">
              <SectionTitle>{a.title}</SectionTitle>
              <p className="mb-5 max-w-3xl text-sm leading-relaxed text-muted-foreground">{a.lead}</p>
              <VideoFrame src={a.video} poster={a.poster} label={a.videoLabel} />
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                <div className="glass rounded-[var(--radius)] p-5">
                  <p className="mb-2 text-xs font-semibold text-primary">트리거</p>
                  <Bullets items={a.trigger} />
                </div>
                <div className="glass rounded-[var(--radius)] p-5">
                  <p className="mb-2 text-xs font-semibold text-primary">하는 일</p>
                  <Bullets items={a.does} />
                </div>
                <div className="glass rounded-[var(--radius)] p-5">
                  <p className="mb-2 text-xs font-semibold text-[#03a364]">사람이 확인하는 곳</p>
                  <Bullets items={a.approval} />
                </div>
              </div>
              {a.note && <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">{a.note}</p>}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
