/** 사이트 내용의 기준은 이력서 v40(2026-12-24, text-final)입니다. 여기에 없는 사실과 숫자는 넣지 않습니다. */

export interface Award {
  title: string;
  prize: string;
  issuer: string;
  date: string;
  note?: string;
}

export interface Publication {
  title: string;
  date: string;
}

export interface ContactInfo {
  name: string;
  url: string;
}

export type DiagramKey =
  | "monorepo"
  | "webmail"
  | "performance"
  | "whitescreen"
  | "sentry"
  | "codereview"
  | "designmcp"
  | "orca"
  | "security";

export interface CareerSection {
  heading: string;
  paragraphs: string[];
  diagram?: DiagramKey;
}

/** 경력 카드 한 장. 위쪽 요약 카드와 아래쪽 상세 카드가 같은 데이터를 씁니다. */
export interface CareerItem {
  id: string;
  /** 요약 카드 제목 */
  title: string;
  /** 기술 스택. 쉼표로 구분 */
  stack: string;
  /** 한 줄 결과 */
  result: string;
  /** 소제목이 있는 문단 묶음. 문단 안의 {{글|주소}} 표기를 화면에서 풀어 씁니다 */
  sections: CareerSection[];
  /** 사이트 안 상세 페이지 */
  detailLink?: { label: string; href: string };
  /** 카드 아래에 보여 줄 화면 이미지 */
  images?: { src: string; alt: string }[];
  /** 제목 아래 움직이는 미리보기. detailLink 경로로 이동한다 */
  preview?: { src: string; alt: string };
}

export interface Experience {
  company: string;
  position: string;
  period: string;
  items: CareerItem[];
}

/** About me 위쪽 요약 카드. 경력 상세와 따로 두어 합치거나 앞세울 수 있다. */
export interface SummaryCard {
  id: string;
  title: string;
  stack: string;
  result: string;
  /** 누르면 이동할 곳. 같은 페이지의 #id 또는 사이트 안 경로 */
  href: string;
  /** 카드 위에 크게 보여 줄 근거 수치 */
  metrics?: { value: string; label: string }[];
  emphasis?: boolean;
}

/** 기술 세 축. 무엇을 어떻게 하는지 문장으로 먼저 보이고 쓰는 도구는 뒤에 붙는다. */
export interface SkillAxis {
  label: string;
  points: string[];
  tools: string;
}

export const INTRO = [
  "Learn Once, Write Anywhere를 모토로 삼고 있습니다. 한 번 배운 기술을 여러 분야에 적용하고 연결해 업무를 자동화하고 사람들에게 도움을 주는 연결의 가치를 아는 프론트엔드 개발자를 꿈꾸고 있습니다.",
];

/** About me 아래 "일하는 방식" 블록. 문안은 대인님이 확정했으므로 고치지 않는다. */
export const HOW_I_WORK_TITLE = "일하는 방식";

export const HOW_I_WORK: { label: string; text: string }[] = [
  {
    label: "장애 재현",
    text: "원인을 모르는 장애는 바로 고치지 않고 재현 방법부터 찾습니다. 오류 화면 문제는 Playwright로 세션 API 응답을 모킹하고 청크 요청을 차단해 재현했습니다. 요즘은 Playwright 대신 ego lite로 실제 브라우저를 직접 조작하며 재현하고 수정 결과를 확인합니다.",
  },
  {
    label: "성능 측정",
    text: "운영 중 화면이 무겁다는 피드백을 받아 먼저 메모리 누수를 의심했습니다. 앱별로 화면을 10회씩 오가며 힙 스냅샷을 비교했지만 누수는 아니었습니다. 그래서 Lighthouse로 화면별 LCP, FCP, CLS, TBT를 측정해 첫 방문과 재방문을 나눠 개선했습니다.",
  },
  {
    label: "안드로이드 경험을 웹으로",
    text: "안드로이드에서 ViewModel로 화면과 로직을 나누던 방식을 웹에서는 커스텀 훅과 Jotai, TanStack Query로 옮겼습니다.",
  },
  {
    label: "자동 판정과 AI의 역할 구분",
    text: "Sentry 에러 등급(P0~P3)과 CVE 영향 여부는 코드에 정한 규칙으로 판정합니다. Claude에게는 원인 추정과 설명 문장을 쓰는 일만 맡깁니다.",
  },
];

/** About me 위쪽 요약 카드. 이력서의 경력 요약과 묶음·순서가 같습니다. */
export const summaryCards: SummaryCard[] = [
  {
    id: "daouoffice",
    title: "다우오피스 3.0에서 4.0으로 옮긴 프론트엔드 구축과 운영, 사용자 경험 개선",
    stack: "Next.js, TypeScript, Jotai, TanStack Query, pnpm Workspace, Turborepo, Playwright, Jenkins, Grafana, Skeleton UI",
    result: "JSP 웹메일의 React 전환, Web Vitals 측정과 캐시·압축 개선, 인증 만료 시 흰 화면 해결",
    href: "#daouoffice",
    metrics: [
      { value: "17~26%", label: "LCP 감소(로컬 nginx 비교)" },
      { value: "22~24%", label: "전송량 감소(로컬 nginx 비교)" },
    ],
  },
  {
    id: "sentry",
    title: "Sentry Error Handling 개선과 버그 재현 및 원인 분석을 위한 Chrome 확장 프로그램 개발",
    stack: "@sentry/nextjs, React ErrorBoundary, Python, Claude API, WXT, Manifest V3, Chrome DevTools Protocol",
    result: "주간 에러 보고 자동 발송, QC와 고객지원용 재현 근거 zip 제공",
    href: "#sentry",
    metrics: [{ value: "2026.08~", label: "주간 에러 보고 자동 발송" }],
  },
  {
    id: "ai-tools",
    title: "사내망 환경을 위한 AI 개발 도구와 사내 전파",
    stack: "NestJS, Claude Code, Bitbucket 웹훅, RAG, MCP SDK, Orca, CVE JSON 5, CycloneDX, Dependency-Track, Grafana",
    result: "AI 코드 리뷰, 보안 취약점 매일 감시와 메일 알림",
    href: "#ai-tools",
    metrics: [
      { value: "약 4,800건", label: "18개 레포에서 남긴 리뷰 코멘트" },
      { value: "약 83.33%", label: "부서 설문에서 만족하며 사용" },
    ],
  },
  {
    id: "android-summary",
    title: "삐약삐약 안드로이드 앱 운영과 2차 개발",
    stack: "Kotlin, KMM, WebView, Jenkins",
    result: "KMM·WebView 개발과 프론트엔드 전향",
    href: "#android",
  },
];

export const experience: Experience[] = [
  {
    company: "다우오피스 4.0",
    position: "Frontend Developer",
    period: "2023.07 ~ 현재",
    items: [
      {
        id: "daouoffice",
        title: "다우오피스 3.0에서 4.0으로 옮긴 프론트엔드 구축과 운영, 사용자 경험 개선",
        stack: "Next.js, TypeScript, Jotai, TanStack Query, pnpm Workspace, Turborepo, Playwright, Jenkins, Grafana, Skeleton UI",
        result: "JSP 웹메일의 React 전환, Web Vitals 측정과 캐시·압축 개선, 인증 만료 시 흰 화면 해결",
        sections: [
          {
            heading: "서비스 대이동: 3.0 → 4.0 전환 과정에서 마주했던 트러블 슈팅",
            paragraphs: [
              "다우오피스 3.0은 Backbone.js와 여러 서비스가 결합된 형태로 10년 동안 유지보수되어 전체를 한 번에 4.0으로 통합하고 현대적인 프론트엔드 환경을 도입하기에는 무리가 있었습니다. 그룹웨어는 Backbone.js, 경리회계는 Ext.js, 메일은 JSP 기반 iframe으로 구성되어 있어 모든 서비스를 Next.js로 새로 만들기 어려웠기 때문입니다.",
              "그래서 관리자 사이트와 시스템 관리자 사이트는 통합설정으로 합치고 경영업무포털에서는 경리회계와 일부 시스템 관리자 서비스를 불러오도록 마이크로 프론트엔드를 구성했습니다. 또한 각 프레임워크의 특성에 맞춰 연동 문제를 해결하려고 노력했습니다. 경영업무포털에서는 경리회계의 Ext.js 로더인 마이크로로더와 React 화면이 뜨는 순서가 엇갈릴 때 흰 화면이 나오는 경쟁 상태가 있어 React 화면이 마운트된 뒤 마이크로로더를 불러오도록 로드 시점을 조정해 해결했습니다.",
              "여러 서비스가 함께 있는 마이크로 프론트엔드 프로젝트를 운영하면서 레거시와 현대 프론트엔드가 공존하는 상황에도 기술적으로 대응해 나가야겠다고 마음먹었습니다. 그 마음가짐은 웹메일 전환이라는 새로운 도전으로 이어졌습니다.",
            ],
            diagram: "monorepo",
          },
          {
            heading: "새로운 도전: 다우오피스 JSP 웹메일 React 전환",
            paragraphs: [
              "웹메일도 마찬가지로 오래 유지되어 온 JSP 기반 서비스였고 iframe으로 띄우다 보니 화면마다 URL이 따로 없었습니다. 커뮤니티에서 멤버에게 메일을 보내려 할 때 메일 쓰기 화면 대신 메일 홈이 열리는 것처럼, 다른 서비스에서 메일의 특정 화면으로 바로 이동하기 어려웠습니다.",
              "그래서 프론트엔드파트는 React로 옮기기로 결정했고 하네스 엔지니어링을 도입해 동료들과 SDD(스펙 주도 개발)로 진행했습니다. 스펙 단위로 일을 나눴고 저는 주로 메일 쓰기와 메일 환경설정 기능 개발에 참여했습니다. 처음에는 AI가 기존 웹메일의 컨텍스트를 모른 채 화면을 옮겨 문제가 있었습니다.",
              "이후 JSP 레포부터 분석하게 해 서버에서 내려주는 값과 조건 분기, 화면 스크립트의 이벤트와 요청 파라미터를 기능별 스펙 문서로 정리했습니다. 작업 전에는 이 문서와 팀 컨벤션을 컨텍스트로 넣었습니다. JSP의 화면 로직과 API 호출부는 기존 FSD 아키텍처에 맞춰 분리해 옮기도록 구성했습니다. 컨텍스트 범위가 넓어지면서 AI가 화면을 추정해 그리는 문제가 생겨 추정하지 않도록 지침을 두었습니다.",
              "기획서와 기능별로 대조한 뒤 테스트 코드와 E2E 테스트로 확인했습니다. 오랫동안 옮기지 못했던 웹메일을 전환해 팀의 자산으로 만들 수 있어 의미 있는 도전이었습니다.",
            ],
            diagram: "webmail",
          },
          {
            heading: "무거운 리소스 다이어트: Web Vitals 측정과 성능 개선",
            paragraphs: [
              "운영 중 화면이 무겁다는 피드백을 받아 먼저 메모리 누수를 의심했습니다. 앱별로 화면을 10회씩 오가며 Chrome 개발자 도구로 힙 스냅샷을 찍고 전후에 남은 객체를 비교했지만 누수는 아니었습니다. 그래서 화면을 불러오는 과정에 원인이 있는지 확인하려고 Lighthouse로 화면별 LCP, FCP, CLS, TBT를 측정했고, 리소스를 새로 받는 첫 방문과 캐시를 쓰는 재방문으로 나눠 개선했습니다.",
              "먼저 첫 방문에서는 용량이 큰 레거시 JS와 CSS가 부담이었기 때문에 gzip보다 파일이 21.8% 작아지는 Brotli를 적용했습니다. 요청마다 압축하지 않도록 빌드할 때 .br과 .gz 파일을 미리 만들고 nginx가 brotli_static으로 보내도록 구성했습니다. 그 결과 운영 파일을 로컬 nginx에 올려 홈, 결재, Works 화면을 비교했을 때 LCP는 17~26%, 전송량은 22~24% 줄었습니다.",
              "이어서 재방문에서는 이미 받은 파일을 다시 받지 않으면서도 배포한 내용은 바로 보이도록 파일이 바뀌는 시점에 맞춰 캐시 정책을 나눴습니다. HTML은 5분만 캐시한 뒤 서버에 다시 확인하고(max-age=300, must-revalidate), /_next/static의 JS와 CSS는 내용이 바뀌면 파일 이름의 해시도 바뀌므로 1년 immutable로 캐시했습니다. 해시가 없는 레거시 파일은 주소의 ?rev= 값을 릴리스 버전에 맞춰 버전이 바뀔 때만 새로 받게 했습니다. 이렇게 정책을 나눈 뒤로 배포 후 구버전이 남는 문제는 다시 생기지 않았습니다.",
            ],
            diagram: "performance",
          },
          {
            heading: "White Screen과의 전쟁: 인증 만료 후 흰 화면 트러블 슈팅",
            paragraphs: [
              "White Screen은 Backbone.js에서 에러가 나면 View를 렌더링하지 못해 DOM이 그려지지 않으면서 자주 발생하던 고질적인 문제였습니다. 그중 가장 많았던 것은 4.0으로 전환하는 동안 레거시 서비스마다 토큰 갱신 방식이 달라 인증이 만료된 뒤 요청이 실패하면 흰 화면만 남는 이슈였습니다. 특히 모바일 앱 웹뷰에서는 토큰이 갱신돼도 흰 화면이 남았습니다. 웹용 갱신 함수와 네이티브 브리지 호출이 섞여 있었고 레거시 jQuery deferred는 401에서 이미 reject되어 재시도한 응답이 원래 호출자로 가지 않았습니다.",
              "그래서 모바일에서는 갱신 경로를 네이티브 브리지 하나로 통일하고 401이 오면 바로 reject하지 않은 채 갱신 후 재시도한 결과로 deferred를 완료하도록 바꿨습니다. 이 로직을 React 공통 요청 계층에도 넣은 뒤로는 인증이 만료돼도 원래 요청이 이어지고 흰 화면이 나오지 않게 되었습니다.",
              "다른 원인으로 생기는 흰 화면도 막으려면 Sentry에서 관련 에러를 추적해야겠다고 생각했습니다.",
            ],
            diagram: "whitescreen",
          },
        ],
      },
      {
        id: "sentry",
        title: "Sentry Error Handling 개선과 버그 재현 및 원인 분석을 위한 Chrome 확장 프로그램 개발",
        stack: "@sentry/nextjs, React ErrorBoundary, Python, Claude API, WXT, Manifest V3, Chrome DevTools Protocol",
        result: "주간 에러 보고 자동 발송, QC와 고객지원용 재현 근거 zip 제공",
        sections: [
          {
            heading: "Sentry에는 단서가 있다: 에러 수집 기준과 주간 보고 자동 발송",
            paragraphs: [
              "고객사에서는 콘솔을 확인할 수 없어 흰 화면이 왜 나왔는지 알기 어려웠습니다. 그래서 Sentry를 흰 화면을 일으킨 콘솔 에러를 찾는 수단으로 삼았습니다. 처음에는 모든 JS 오류를 수집해 알림이 너무 많았으므로 beforeSend에서 화면 렌더링 오류와 처리되지 않은 오류만 남겼습니다. 에러마다 고객사 태그를 달아 어느 고객사에서 발생했는지 찾을 수 있게 하고 개인정보를 자동으로 수집하지 않도록 설정했습니다.",
              "또한 신고되지 않은 이슈까지 먼저 해결하려고 2026년 8월 말부터 매주 목요일에 7일치 에러를 모은 주간 리포트를 메일로 자동 발송합니다. 중요도는 P0~P3 등급으로 정하고 Claude에게는 원인 추정 문장만 맡겼습니다. 리포트에서 우선순위가 높은 에러는 직접 만든 스킬로 원인을 분석하고 Jira 이슈 등록과 수정 PR까지 진행합니다. 에러 원인의 단서를 찾는 수단이던 Sentry를 고객이 신고하기 전에 먼저 조치하는 워크플로로 발전시켰습니다.",
            ],
            diagram: "sentry",
          },
          {
            heading: "개발자 도구를 열 수 없는 고객을 위해: Chrome 확장 프로그램 Notwork",
            paragraphs: [
              "Sentry에는 비용 때문에 30만 건 정도만 쌓을 수 있었고 고객사에서는 개발자 도구를 열 수 없어 원격 대응에 필요한 재현 근거가 부족했습니다.",
              "재현 과정을 파일 하나로 남길 수 있으면 QC팀은 테스트 중에 결함을 찾기 쉬워지고 고객지원팀은 고객 지원이 편리해질 것이라고 생각해 Chrome 확장 프로그램 Notwork를 개발했습니다. 화면 녹화와 HAR, 네트워크 로그, 콘솔 로그를 한 타임라인에 기록하고 쿠키와 토큰은 마스킹한 뒤 zip으로 내려받게 했습니다. 이후 2026년 9월 {{Chrome 웹 스토어|https://chromewebstore.google.com/detail/notwork/gpfgnliedioiefhkgmjbdkmempmjkdfc}}에 공개했습니다.",
            ],
          },
        ],
      },
      {
        id: "ai-tools",
        title: "사내망 환경을 위한 AI 개발 도구와 사내 전파",
        stack: "NestJS, Claude Code, Bitbucket 웹훅, RAG, MCP SDK, Orca, CVE JSON 5, CycloneDX, Dependency-Track, Grafana",
        result: "AI 코드 리뷰, 보안 취약점 매일 감시와 메일 알림",
        images: [
          { src: "/images/work/review-architecture.webp", alt: "AI PR 코드리뷰 서버의 구성도. Bitbucket 웹훅을 받아 Claude CLI가 리뷰하고 실패하면 Ollama가 대신합니다." },
        ],
        detailLink: { label: "AI 에이전트 팀 소개 영상 보기", href: "/office" },
        sections: [
          {
            heading: "위험한 코드가 머지되기 전에: AI 코드 리뷰 서버 구축",
            paragraphs: [
              "사내망의 Bitbucket Server 9에는 CodeRabbit이나 Dependabot 같은 외부 SaaS를 붙일 수 없었습니다. 서비스 이전 뒤 결함 이슈가 쌓이면서 리뷰 없이 승인만 받아 머지되는 PR도 나왔습니다. 코드가 계속 머지되면 위험할 수 있겠다고 생각해 AI-driven Code Review 서버를 만들어 팀에 공유했습니다.",
              "Bitbucket 웹훅으로 PR이 들어오면 Claude Code CLI가 변경 코드를 팀 컨벤션, RAG로 찾은 과거 리뷰, 레포별 요약에 비춰 보고 문제가 있는 줄에 인라인 코멘트를 남깁니다. 큰 PR은 패키지 단위로 나눠 검토하게 했습니다.",
              "팀에서 쓰기 시작한 서버는 부서 단위로 사용이 넓어져 18개 레포에서 약 4,800건의 리뷰 코멘트를 남겼습니다. 전사 도입도 검토되었지만 필요한 장비를 지급받지 못해 무산된 점은 아쉬웠습니다. 그래도 운영 중 부서 동료들에게 받은 설문에서 약 83.33%가 만족하며 사용하고 있다고 답했습니다.",
              "2025년 11월 프로토타입 단계의 도입 이야기는 다우기술 TECH STORY에 {{LLM과 함께하는 코드리뷰 도입|https://blog.naver.com/daoustory/224087156631}}이라는 글로 실렸습니다.",
            ],
            diagram: "codereview",
          },
          {
            heading: "기획서에도 실제 다우오피스 화면을: 기획자용 디자인시스템 MCP 서버 구축",
            paragraphs: [
              "기획자분들이 AI로 기획 문서를 쓰면 실제 다우오피스와 다른 화면이 나왔습니다. AI가 다우오피스의 색상과 CSS 클래스 이름을 알지 못해 임의로 지어냈고 디자인팀에서도 기획서를 보며 도메인을 확인한 뒤 실제 규격에 다시 맞춰 작업해야 했습니다.",
              "그래서 디자인 토큰과 CSS 클래스, 페이지별 번들을 조회하는 기획자용 디자인시스템 MCP 서버를 만들었습니다. 디자인 토큰에는 화면마다 같아야 하는 색상, 간격, 모서리 둥글기 값을 담고 AI가 토큰 이름을 짐작하지 않고 조회해 쓰게 했습니다. 페이지별 번들에는 웹 화면 518개를 담아 AI가 실제 화면을 참고해 시안을 그리도록 구성했습니다.",
              "이후 기획자분들에게 공유했더니 기획서에 다우오피스와 같은 디자인의 화면이 들어가 기획서 품질이 높아졌다는 피드백을 들을 수 있었습니다.",
            ],
            diagram: "designmcp",
          },
          {
            heading: "똑똑한 팀원들과 일하기: Orca 멀티 에이전트 팀 구성",
            paragraphs: [
              "AI의 고도화로 맡는 업무가 많아지면서 가끔 이슈나 일정을 놓칠 때가 생겼습니다. 이를 보완해 줄 저만의 에이전트를 꾸준히 고민한 끝에 Orca의 Bot으로 개발자, 테스터, 보안전문가, 전산관리자, 메신저, 보고자 페르소나를 봇마다 맡겨 멀티 에이전트 팀을 구성했습니다. 봇마다 SOUL.md에 페르소나와 일하는 방식을, MEMORY.md에 역할과 장기 기억을 넣어 대화가 새로 시작돼도 같은 기준으로 일합니다.",
              "봇별로 자동화를 걸어 이슈를 처리하고 놓치기 쉬운 일정은 장기 기억에 남겨 미리 알리게 했습니다. 놓치는 일을 자동화로 보완하면서 업무 효율과 생산성을 높일 수 있었습니다.",
            ],
            diagram: "orca",
          },
          {
            heading: "쏟아지는 보안 취약점 속 우선순위 정하기: 일일 보안 메일 자동 발송",
            paragraphs: [
              "새로 공개되는 보안 취약점이 빠르게 늘어 다우오피스에 해당하는 취약점을 모두 대응하기 어려운 시기가 있었습니다. 사내망에 구축된 Dependency-Track으로 취약점을 확인하며 조치했지만 레거시 그룹웨어는 라이브러리 버전이 낮아 버전을 올릴 때마다 사이드 이펙트가 생겼습니다. 그래서 위험도가 높고 바로 해결할 수 있는 취약점부터 매일 찾아 없애야 한다고 판단했습니다.",
              "먼저 CVE 공식 저장소에 올라온 변경분을 받아 pnpm-lock.yaml에 적힌 실제 설치 버전, 레거시 라이브러리 목록과 대조하고 라이브러리 이름과 취약 버전 범위로 영향 여부를 가립니다. 이후 CVSS 7.0 이상인 신규 취약점만 고르고 Claude가 소스에서 실제로 사용하는지 확인해 요약합니다. 해당하는 취약점이 있으면 매일 오전 9시 이후 프론트엔드파트에 메일로 자동 발송합니다.",
              "새로운 취약점이 발견된 뒤 빠르게 대응할 수 있어 파트원들에게 편리하다는 평가를 받았습니다.",
            ],
            diagram: "security",
          },
        ],
      },
    ],
  },
  {
    company: "삐약삐약",
    position: "Android Developer",
    period: "2022.11 ~ 2023.07",
    items: [
      {
        id: "android",
        title: "삐약삐약 안드로이드 앱 운영과 2차 개발",
        stack: "Kotlin, KMM, WebView, Jenkins",
        result: "KMM·WebView 개발과 프론트엔드 전향",
        images: [
          { src: "/images/work/bbiyak.webp", alt: "삐약삐약 앱 소개 이미지" },
        ],
        sections: [
          {
            heading: "프론트엔드를 시작한 이유: KMM·WebView 개발과 Frontend Engineer 전향",
            paragraphs: [
              "안드로이드 개발은 클라이언트 개발을 보는 시야를 넓혀 준 좋은 경험이었습니다. 안드로이드 앱 삐약삐약을 운영하고 개발하면서 KMM으로 공통 비즈니스 로직을 Kotlin으로 작성하고 Android와 iOS 화면은 각각 네이티브로 개발했습니다. 이후 모바일 웹 화면은 WebView 브리지로 네이티브와 연결했습니다. 모바일 웹뷰의 설정과 브리지를 연결하는 과정에서 클라이언트 분야를 보는 제 시야가 부족하다는 것을 느꼈고 더 넓은 경험을 하고 싶어졌습니다.",
              "그래서 Frontend Engineer로 전향하게 되었고 안드로이드 개발 경험을 바탕으로 모바일개발팀과 소통하고 브리지도 직접 구축하면서 기술의 연결을 이뤄낸 것 같아 뿌듯했습니다.",
            ],
          },
        ],
      },
    ],
  },
];

/** 기술 세 축. 근거는 이력서 v40 확정본의 경험 기술이다. */
export const skillAxes: SkillAxis[] = [
  {
    label: "프론트엔드 능력",
    points: [
      "Backbone.js 3.0에서 React 모노레포 4.0으로 이전했습니다. Android ViewModel 방식을 커스텀 훅과 Jotai, TanStack Query로 전환했습니다.",
      "Playwright로 세션 응답 모킹과 청크 차단을 재현했습니다. 지금은 ego lite로 브라우저에서 재현과 수정 결과를 확인합니다.",
      "pnpm Workspace와 Turborepo로 가젯을 패키지화하고 Nginx Cache-Control을 정리했습니다. Sentry와 Grafana로 고객사별 운영 이슈를 추적합니다.",
    ],
    tools: "TypeScript, React, Next.js App Router, Jotai, TanStack Query, Radix UI, Storybook, ECharts, Backbone.js, ego lite, Vitest, Jest, Playwright, pnpm, Turborepo, Docker, Kubernetes, Nginx, Sentry, Grafana",
  },
  {
    label: "안드로이드 이해도",
    points: [
      "삐약삐약에서 WebView 브리지를 만들고 KMM으로 로직을 통합했습니다.",
      "Electron Portfolio 앱과 NestJS AI 코드리뷰 서버를 개발했습니다.",
    ],
    tools: "Android, Kotlin, KMM, WebView, Electron, NestJS, Spring Boot",
  },
  {
    label: "AI 활용 능력",
    points: [
      "Claude Code 스킬을 공유했습니다. 기획자용 디자인 MCP 서버와 Orca AI 에이전트 팀을 운영합니다.",
      "Sentry의 P0~P3 등급은 코드로 판정합니다. 원인 추정 문장은 Claude API가 씁니다. CVE 영향 여부는 Claude가 소스에서 확인합니다.",
    ],
    tools: "Claude Code, Skills, Hooks, MCP, RAG, Orca, Claude API, Ollama",
  },
];

/** 외부에 실은 글 */
export const articles = [
  { title: "LLM과 함께하는 코드리뷰 도입", venue: "다우기술 TECH STORY 게재", date: "2025.11", url: "https://blog.naver.com/daoustory/224087156631" },
];

export const awards: Award[] = [
  {
    title: "제19회 임베디드 소프트웨어 경진대회 · 4차산업 기반 에너지 부문",
    prize: "우수상",
    issuer: "씨엔시티에너지",
    date: "2021.12",
    note: "팀 KOBOTBOARD",
  },
  {
    title: "정보통신 공공데이터 활용 아이디어 경진대회",
    prize: "우수상",
    issuer: "한국방송통신전파진흥원",
    date: "2020.11",
  },
];

export const publications: Publication[] = [
  { title: "자필 원고지 인식률 향상을 위한 원고지 특화 OCR 모델에 관한 연구", date: "2021.12" },
  { title: "딥러닝 기반 장애인 이동편의시설 인식을 통한 시각장애인 보행 보조 시스템에 관한 연구", date: "2021.06" },
];

export const resumeData = { articles, awards, publications, experience, skillAxes };
