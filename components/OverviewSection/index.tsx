import Reveal from "@web/components/motion/Reveal";
import OfficeCards from "./OfficeCards";
import { Viz, type Visual } from "@web/components/viz";

/**
 * 프론트엔드 역량을 근거 수치로 보여 주는 요약.
 * 수치 출처는 2026년 Claude Code 회고(2026-11-16)와 아래 경력 항목이다.
 */
type Area = {
  icon: string;
  title: string;
  headline: string;
  metric: { value: string; label: string };
  claim: string;
  visual: Visual;
  facts: { label: string; value: string }[];
};

const AREAS: Area[] = [
  {
    icon: "layers",
    title: "성능",
    headline: "리소스 크기 분해",
    metric: { value: "6.35MB", label: "제거한 이중 로드" },
    claim: "\"느리다\"는 피드백을 번들과 리소스 크기 단위로 나눠 이중 로드부터 제거했습니다.",
    visual: {
      kind: "bars",
      title: "모든 화면에 실리던 리소스",
      unit: "MB",
      items: [
        { label: "이중 로드(제거)", value: 6.35, exact: "6.35MB", detail: "통합설정 iframe 이중 로드 등" },
        { label: "ESS ExtJS", value: 5.8, exact: "5.8MB" },
        { label: "레거시 CSS 9개", value: 2.45, display: "2.4MB", exact: "2,448KB" },
        { label: "Dext5", value: 0.35, exact: "352KB" },
      ],
    },
    facts: [
      { label: "이중 로드", value: "통합설정 iframe, 열지 않은 다이얼로그 청크 등 6.35MB 제거" },
      { label: "남은 리소스", value: "크기순 개선 목록으로 정리" },
      { label: "배포 뒤 남는 구버전", value: "revision 버전과 Nginx Cache-Control 정리로 캐시 무효화" },
      { label: "메모리 누수", value: "10회 왕복 측정에서 누수가 없었습니다" },
    ],
  },
  {
    icon: "security",
    title: "보안",
    headline: "CVE 감시 리포트",
    metric: { value: "259건", label: "대조한 보안 이슈" },
    claim: "CVE 감시 리포트를 구성해 새 취약점에 먼저 대응했습니다.",
    visual: {
      kind: "flow",
      title: "새 CVE가 메일로 오기까지",
      steps: [
        { label: "cve.org 변경분 수집" },
        { label: "설치 버전에 해당하는가?", kind: "decision", branch: "알리지 않음" },
        { label: "소스에서 사용 여부 확인", sub: "CVSS 7.0 이상" },
        { label: "프론트 파트에 메일", kind: "end" },
      ],
    },
    facts: [
      { label: "CVE 감시 리포트", value: "매일 cve.org 변경분을 설치 버전과 대조해 메일로 알림 (2026.11~)" },
      { label: "대조한 보안 이슈", value: "259건 · 소스 12,542개" },
      { label: "운영 로그 4xx 전수조사", value: "43,083건, 80.5%가 스캐너 정찰" },
      { label: "넣은 방어", value: "CSP, nosniff, DOMPurify 상향" },
    ],
  },
  {
    icon: "multiplatform",
    title: "아키텍처",
    headline: "모노레포 증분 빌드",
    metric: { value: "40여 개", label: "독립 패키지로 분리한 가젯" },
    claim: "pnpm Workspace와 Turborepo로 바뀐 곳만 빌드되게 했습니다.",
    visual: {
      kind: "flow",
      title: "다우오피스 4.0 모노레포 빌드",
      steps: [
        { label: "코드 변경" },
        { label: "바뀐 패키지인가?", kind: "decision", branch: "캐시 사용" },
        { label: "그 패키지만 빌드" },
        { label: "가젯 단위 배포", kind: "end" },
      ],
    },
    facts: [
      { label: "모노레포", value: "pnpm Workspace + Turborepo" },
      { label: "대시보드 가젯", value: "40여 개를 독립 패키지로 분리" },
      { label: "빌드", value: "Turborepo가 바뀐 패키지만 다시 빌드" },
      { label: "어드민 설정 페이지", value: "80개 이상, 한 패턴으로 통일" },
      { label: "릴리스", value: "4.0.3 ~ 4.5.6.2, 버전 작업 41건" },
    ],
  },
  {
    icon: "automation",
    title: "개발 생산성",
    headline: "AI 코드 리뷰",
    metric: { value: "1~2분", label: "PR 리뷰 응답 시간" },
    claim: "AI 코드리뷰 서버를 구현해 리뷰 대기 시간을 줄였습니다.",
    visual: {
      kind: "compare",
      title: "PR 리뷰 응답 시간",
      before: { value: "4~8시간", label: "사람 리뷰 대기" },
      after: { value: "1~2분", label: "AI 리뷰 서버" },
    },
    facts: [
      { label: "서버", value: "NestJS 서버가 Bitbucket 웹훅으로 PR을 받습니다" },
      { label: "리뷰", value: "Claude Code CLI가 인라인 댓글로 남김, 두 번 실패하면 Ollama로 대체" },
      { label: "영향도 점수", value: "7가지 기준 100점, 70점 이상이면 NEEDS_WORK" },
      { label: "퇴근 뒤 무인 처리 PR", value: "11건" },
      { label: "직접 만든 Claude Code 스킬", value: "28개" },
    ],
  },
  {
    icon: "admin",
    title: "운영",
    headline: "재현 기반 원인 분석",
    metric: { value: "54곳", label: "먼저 확인한 위험 고객사" },
    claim: "재현으로 원인을 찾았고 고객사 단위로 위험한 곳부터 봤습니다.",
    visual: {
      kind: "flow",
      title: "이슈에서 위험 고객사를 찾는 과정",
      steps: [
        { label: "이슈 19,911건" },
        { label: "고객사 1,765곳", sub: "표기 정규화" },
        { label: "장애·재발 이력" },
        { label: "위험 54곳", kind: "end" },
      ],
    },
    facts: [
      { label: "원인 찾기", value: "재현으로 확인한 뒤에 고쳤습니다. 오류 화면 하루 3,399건과 140개사 353명 장애의 원인을 분리했습니다" },
      { label: "위험한 곳부터", value: "이슈를 고객사 단위로 모아 위험 54곳을 먼저 확인" },
      { label: "리오픈", value: "수정이 머지됐는지와 배포 번들에 들어갔는지부터 확인" },
      { label: "결함 판정", value: "웹메일 결함 44건, 결함 아님으로 제외된 10건 중 5건이 실제 결함이었습니다" },
      { label: "되살린 회귀 테스트", value: "메일 목록 테스트 126개" },
    ],
  },
];

export default function OverviewSection() {
  return (
    <section id="overview" className="scroll-mt-24">
      <Reveal>
        
        <h2 className="section-title">2026 Highlights</h2>
      </Reveal>
      <OfficeCards />
      <div className="grid gap-4 md:grid-cols-2">
        {AREAS.map((a, i) => (
          <Reveal key={a.title} className={`h-full${i === AREAS.length - 1 && AREAS.length % 2 === 1 ? " md:col-span-2" : ""}`}>
            <article className="glass flex h-full flex-col rounded-[var(--radius)] p-6">
              <header className="mb-4 flex items-start gap-3">
                <img src={`/images/icons/${a.icon}.webp`} alt="" width={44} height={44} loading="lazy" className="h-11 w-11" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-muted-foreground">{a.title}</p>
                  <h3 className="text-xl font-bold tracking-tight text-foreground">{a.headline}</h3>
                  <p className="mt-1 text-[13px] text-muted-foreground">{a.claim}</p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-2xl font-extrabold leading-none tracking-tight text-primary">{a.metric.value}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{a.metric.label}</p>
                </div>
              </header>
              <Viz v={a.visual} />
              <dl className="mt-4 divide-y divide-border">
                {a.facts.map((f) => (
                  <div key={f.label} className="flex items-baseline justify-between gap-4 py-2.5 text-[13px]">
                    <dt className="shrink-0 text-muted-foreground">{f.label}</dt>
                    <dd className="text-right font-semibold text-foreground">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
