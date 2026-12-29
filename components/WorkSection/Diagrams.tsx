import type { ReactNode } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Viz } from "@web/components/viz";
import type { DiagramKey } from "@web/data/resume";
import { cn } from "@web/lib/utils";

/** 경력 본문에 붙는 도표. 글자는 모두 실제 텍스트이고 좁은 화면에서는 세로로 쌓입니다. */

function Figure({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <figure className="rounded-2xl bg-muted p-4 sm:p-5">
      <figcaption className="mb-3 text-[13px] font-semibold text-foreground">{title}</figcaption>
      {children}
      {note && <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{note}</p>}
    </figure>
  );
}

function Box({ title, children, strong }: { title: string; children?: ReactNode; strong?: boolean }) {
  return (
    <div className={cn("rounded-xl px-3 py-2.5 text-xs leading-relaxed", strong ? "bg-primary text-primary-foreground" : "bg-card text-foreground")}>
      <p className="font-semibold">{title}</p>
      {children && <div className={strong ? "text-white/85" : "text-muted-foreground"}>{children}</div>}
    </div>
  );
}

/** 좁은 화면에서는 아래, 넓은 화면에서는 오른쪽을 가리키는 화살표 */
function Arrow() {
  return (
    <span aria-hidden className="flex items-center justify-center text-primary">
      <ArrowDown className="h-4 w-4 md:hidden" />
      <ArrowRight className="hidden h-4 w-4 md:block" />
    </span>
  );
}

function Monorepo() {
  return (
    <Figure title="4.0 마이크로 프론트엔드의 두 포털과 레거시 서비스">
      <div className="rounded-xl border-2 border-primary/40 p-3">
        <p className="mb-2 text-xs font-semibold text-primary">Next.js 마이크로 프론트엔드</p>
        <div className="grid gap-2 sm:grid-cols-2">
          <Box title="통합설정" strong>관리자 사이트와 시스템 관리자 사이트를 합쳤습니다.</Box>
          <Box title="경영업무포털" strong>경리회계와 일부 시스템 관리자 서비스를 불러옵니다.</Box>
        </div>
      </div>
      <p className="mb-2 mt-3 text-xs font-semibold text-muted-foreground">함께 운영하는 레거시 서비스</p>
      <div className="grid gap-2 sm:grid-cols-3">
        <Box title="그룹웨어">Backbone.js를 콘텐츠 영역에 마운트하는 런타임 통합</Box>
        <Box title="경리회계">Ext.js. React 화면이 마운트된 뒤 마이크로로더를 불러옵니다.</Box>
        <Box title="메일">JSP 기반 iframe</Box>
      </div>
    </Figure>
  );
}

const WEBMAIL = [
  ["JSP 레포 분석", "서버에서 내려주는 값, 조건 분기, 화면 스크립트의 이벤트와 요청 파라미터"],
  ["기능별 스펙 문서", "분석한 내용을 기능 단위로 정리"],
  ["컨텍스트", "스펙 문서와 팀 컨벤션, 화면을 추정하지 않는 지침"],
  ["구현", "JSP의 화면 로직과 API 호출부를 FSD 아키텍처에 맞춰 분리"],
  ["확인", "기획서와 기능별 대조, 테스트 코드와 E2E 테스트"],
];

function Webmail() {
  return (
    <Figure title="웹메일을 React로 옮긴 순서">
      <ol>
        {WEBMAIL.map(([name, detail], i) => (
          <li key={name} className="relative flex gap-3 pb-3 last:pb-0">
            {i < WEBMAIL.length - 1 && <span aria-hidden className="absolute bottom-0 left-[13px] top-7 w-0.5 bg-primary/30" />}
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{i + 1}</span>
            <p className="pt-1 text-xs leading-relaxed">
              <b className="mr-2 text-foreground">{name}</b>
              <span className="text-muted-foreground">{detail}</span>
            </p>
          </li>
        ))}
      </ol>
    </Figure>
  );
}

const CACHE = [
  ["HTML", "max-age, must-revalidate", "max-age가 지나면 서버에 다시 확인"],
  ["/_next/static의 JS·CSS", "immutable", "내용이 바뀌어 파일 이름의 해시가 바뀔 때"],
  ["해시가 없는 레거시 파일", "?rev=릴리스 버전", "버전이 바뀔 때"],
];

function Performance() {
  return (
    <Figure title="첫 방문과 재방문을 나눈 개선">
      <div className="rounded-xl bg-card p-3">
        <p className="text-xs font-semibold text-primary">첫 방문: Brotli 도입 진행 중</p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">gzip(압축 레벨 9)과 Brotli를 비교한 테스트 결과입니다.</p>
        <dl className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
          {[["17~26%", "LCP 감소"], ["22~24%", "전송량 감소"]].map(([v, l]) => (
            <div key={l}>
              <dd className="text-2xl font-extrabold text-primary">{v}</dd>
              <dt className="text-xs text-muted-foreground">{l}</dt>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-xs text-muted-foreground">운영 파일을 로컬 nginx에 올려 홈, 결재, Works 화면을 비교한 값입니다.</p>
      </div>
      <div className="mt-2 rounded-xl bg-card p-3">
        <p className="mb-2 text-xs font-semibold text-primary">재방문: 파일별 캐시 정책</p>
        <table className="w-full text-left text-xs leading-relaxed">
          <thead className="hidden text-muted-foreground sm:table-header-group">
            <tr><th className="py-1 pr-3 font-medium">파일</th><th className="py-1 pr-3 font-medium">정책</th><th className="py-1 font-medium">새로 받는 시점</th></tr>
          </thead>
          <tbody>
            {CACHE.map(([file, policy, when]) => (
              <tr key={file} className="block border-t border-border py-2 sm:table-row sm:py-0">
                <th scope="row" className="block font-semibold text-foreground sm:table-cell sm:py-2 sm:pr-3">{file}</th>
                <td className="block font-mono text-foreground sm:table-cell sm:py-2 sm:pr-3">{policy}</td>
                <td className="block text-muted-foreground sm:table-cell sm:py-2">{when}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Figure>
  );
}

const WHITE_BEFORE = ["API 요청에 401 응답", "레거시 jQuery deferred가 바로 reject", "토큰을 갱신하고 재시도", "응답이 원래 호출자에게 가지 않음", "흰 화면"];
const WHITE_AFTER = ["API 요청에 401 응답", "reject하지 않고 대기", "네이티브 브리지로 토큰 갱신", "재시도한 결과로 deferred 완료", "원래 요청이 이어짐"];

function WhiteScreen() {
  return (
    <Figure title="모바일 웹뷰에서 401 이후의 요청 흐름">
      <div className="grid gap-3 sm:grid-cols-2">
        {([["수정 전", WHITE_BEFORE], ["수정 후", WHITE_AFTER]] as const).map(([label, steps], side) => (
          <div key={label}>
            <p className={cn("mb-2 text-xs font-semibold", side ? "text-primary" : "text-muted-foreground")}>{label}</p>
            <ol>
              {steps.map((step, i) => (
                <li key={step}>
                  {i > 0 && <ArrowDown aria-hidden className="mx-auto my-1 h-3.5 w-3.5 text-muted-foreground" />}
                  <p
                    className={cn(
                      "rounded-lg px-3 py-2 text-center text-xs",
                      i < steps.length - 1 ? "bg-card text-foreground" : side ? "bg-primary font-semibold text-primary-foreground" : "border border-dashed border-muted-foreground bg-card font-semibold text-foreground"
                    )}
                  >
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </Figure>
  );
}

function Sentry() {
  return (
    <Viz
      v={{
        kind: "flow",
        title: "에러 수집에서 수정 PR까지",
        steps: [
          { label: "수집", sub: "흰 화면(White Screen)을 일으키는 오류와 API 5xx" },
          { label: "필터와 태그", sub: "beforeSend, companyId와 userId" },
          { label: "주간 리포트", sub: "매주 자동 발송, P0~P3" },
          { label: "원인 분석", sub: "직접 만든 스킬" },
          { label: "조치", sub: "Jira 이슈와 수정 PR", kind: "end" },
        ],
      }}
    />
  );
}

function CodeReview() {
  return (
    <Figure title="PR 하나가 리뷰되는 과정" note="큰 PR은 패키지 단위로 나눠 검토합니다.">
      <div className="grid gap-2 md:grid-cols-[1fr_auto_1.4fr_auto_1fr] md:items-center">
        <Box title="Bitbucket 웹훅">PR이 들어옵니다.</Box>
        <Arrow />
        <div className="rounded-xl border-2 border-primary/40 p-3">
          <p className="mb-2 text-xs font-semibold text-primary">Claude Code CLI가 함께 읽는 것</p>
          <ul className="space-y-1.5">
            {["팀 컨벤션", "RAG로 찾은 과거 리뷰", "레포별 요약"].map((x) => (
              <li key={x} className="rounded-lg bg-card px-3 py-1.5 text-xs text-foreground">{x}</li>
            ))}
          </ul>
        </div>
        <Arrow />
        <Box title="인라인 코멘트" strong>문제가 있는 줄에 남깁니다.</Box>
      </div>
    </Figure>
  );
}

function DesignMcp() {
  return (
    <Figure title="기획서에 실제 화면이 들어가는 경로">
      <div className="grid gap-2 md:grid-cols-[1.2fr_auto_1fr_auto_1fr] md:items-center">
        <div className="space-y-2">
          <Box title="디자인 토큰">색상, 간격, 모서리 둥글기</Box>
          <Box title="CSS 클래스">실제 클래스 이름</Box>
          <Box title="페이지별 번들">웹 화면 518개</Box>
        </div>
        <Arrow />
        <Box title="디자인시스템 MCP 서버" strong>AI가 값을 조회합니다.</Box>
        <Arrow />
        <Box title="기획자의 AI 기획서">실제 다우오피스와 같은 디자인의 화면</Box>
      </div>
    </Figure>
  );
}

function Orca() {
  return (
    <Figure title="봇 팀의 역할과 인계" note="봇마다 SOUL.md에 페르소나와 일하는 방식을, MEMORY.md에 역할과 장기 기억을 둡니다.">
      <div className="grid gap-2 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
        <Box title="개발자" strong>이슈를 처리합니다.</Box>
        <div className="text-center text-xs leading-relaxed text-muted-foreground">
          <p><span aria-hidden className="sm:hidden">↓ </span><span aria-hidden className="hidden sm:inline">→ </span>끝낸 일을 검수 요청</p>
          <p><span aria-hidden className="sm:hidden">↑ </span><span aria-hidden className="hidden sm:inline">← </span>결함은 다시 전달</p>
        </div>
        <Box title="테스터" strong>검수합니다.</Box>
      </div>
      <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {["보안전문가", "전산관리자", "메신저", "보고자"].map((x) => (
          <li key={x} className="rounded-full bg-card px-3 py-1.5 text-center text-xs font-semibold text-foreground">{x}</li>
        ))}
      </ul>
    </Figure>
  );
}

const SECURITY = [
  ["CVE 공식 저장소의 변경분", "w-full"],
  ["pnpm-lock.yaml의 설치 버전, 레거시 라이브러리 목록과 대조", "w-[94%]"],
  ["CVSS 7.0 이상인 신규 취약점", "w-[88%]"],
  ["Claude가 소스에서 실제 사용 여부 확인", "w-[82%]"],
  ["매일 오전 9시 이후 프론트엔드파트에 메일", "w-[76%]"],
];

function Security() {
  return (
    <Figure title="보안 메일이 만들어지는 과정">
      <ol className="space-y-1.5">
        {SECURITY.map(([step, width], i) => (
          <li
            key={step}
            className={cn("mx-auto rounded-lg px-3 py-2 text-center text-xs", width, i === SECURITY.length - 1 ? "bg-primary font-semibold text-primary-foreground" : "bg-card text-foreground")}
          >
            {step}
          </li>
        ))}
      </ol>
    </Figure>
  );
}

const DIAGRAMS: Record<DiagramKey, () => JSX.Element> = {
  monorepo: Monorepo,
  webmail: Webmail,
  performance: Performance,
  whitescreen: WhiteScreen,
  sentry: Sentry,
  codereview: CodeReview,
  designmcp: DesignMcp,
  orca: Orca,
  security: Security,
};

export default function Diagram({ name }: { name: DiagramKey }) {
  const Body = DIAGRAMS[name];
  return <Body />;
}
