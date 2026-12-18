import Reveal from "@web/components/motion/Reveal";

const DEFINITION =
  "한 번 배운 기술을 다음 문제로 잇고, 원인은 재현과 실측으로 확정하며, 고친 방법은 고객과 동료가 편해지는 도구로 남기는 프론트엔드 개발자";

const WAYS = [
  {
    icon: "security",
    keyword: "재현 기반 원인 분석",
    title: "실측으로 끝까지 팝니다",
    metrics: [
      { value: "140개사", label: "재현해 원인을 분리한 장애" },
      { value: "259건", label: "전수조사한 보안 이슈" },
    ],
    facts: [
      "ego lite와 Playwright 같은 E2E 테스트 도구로 140개사 장애를 재현해 원인을 분리했습니다.",
      "Jest, Vitest 같은 테스트 코드로 고친 결과를 검증하고 회귀 테스트 126개를 되살렸습니다.",
    ],
  },
  {
    icon: "components",
    keyword: "공통 패턴과 설치 패키지",
    title: "고친 것을 쌓이는 속도로 바꿉니다",
    metrics: [{ value: "80여 개", label: "공통 패턴으로 묶은 설정 페이지" }],
    facts: ["설정 페이지 80여 개를 공통 패턴으로 묶었습니다.", "스킬을 설치 패키지로 묶어 사내에 공유했습니다."],
  },
  {
    icon: "automation",
    keyword: "AI 코드 리뷰",
    title: "AI를 먼저 일에 붙여 봅니다",
    metrics: [{ value: "1~2분", label: "리뷰 대기 4~8시간에서 단축" }],
    facts: ["AI 리뷰로 대기 시간을 4~8시간에서 1~2분으로 줄였습니다.", "판정은 코드가 내립니다. 승인은 사람이 합니다."],
  },
];

const CHIPS = ["연결의 가치", "재현과 실측", "도구화", "AI 먼저 적용"];

/** 2026 Highlights 앞에서 "나라는 사람"을 한눈에 보여 주는 짧은 소개 */
export default function AboutMeSection() {
  return (
    <section id="about" className="scroll-mt-24">
      <Reveal>
        <h2 className="section-title">About me</h2>
        <p className="mb-3 text-sm text-muted-foreground md:text-base">
          기술을 서로 잇는 연결의 가치를 가장 중요하게 여깁니다. 저는 이런 개발자입니다.
        </p>
        <p className="mb-4 max-w-3xl text-xl font-bold leading-relaxed tracking-tight text-foreground md:text-2xl">
          {DEFINITION}
        </p>
        <ul className="mb-8 flex flex-wrap gap-2">
          {CHIPS.map((c) => (
            <li key={c} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              {c}
            </li>
          ))}
        </ul>
      </Reveal>
      <div className="grid gap-4 md:grid-cols-3">
        {WAYS.map((w) => (
          <Reveal key={w.title} className="h-full">
            <article className="glass flex h-full flex-col rounded-[var(--radius)] p-6">
              <img src={`/images/icons/${w.icon}.webp`} alt="" width={44} height={44} loading="lazy" className="mb-3 h-11 w-11" />
              <h3 className="text-xl font-bold tracking-tight text-foreground">{w.keyword}</h3>
              <p className="text-xs font-semibold text-muted-foreground">{w.title}</p>
              <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                {w.metrics.map((m) => (
                  <div key={m.label}>
                    <dd className="text-2xl font-extrabold leading-none tracking-tight text-primary">{m.value}</dd>
                    <dt className="mt-1 text-xs text-muted-foreground">{m.label}</dt>
                  </div>
                ))}
              </dl>
              <ul className="mt-3 space-y-1.5">
                {w.facts.map((f) => (
                  <li
                    key={f}
                    className="relative pl-4 text-[13px] leading-relaxed text-muted-foreground before:absolute before:left-0 before:top-[0.7em] before:h-1 before:w-1 before:rounded-full before:bg-muted-foreground/50"
                  >
                    {f}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
