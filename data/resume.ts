/** 사이트 내용의 기준은 이력서 v55(2026-12-30)입니다. 여기에 없는 사실과 숫자는 넣지 않습니다. */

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
  "Learn Once, Write Anywhere를 모토로, 한 번 배운 기술을 여러 분야에 적용해 업무를 자동화하고 사람들에게 도움을 주는 프론트엔드 개발자를 지향합니다.",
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
    text: "운영 중 화면 로딩이 느리다는 피드백을 받아 먼저 메모리 누수를 의심했습니다. 앱별로 화면을 10회씩 오가며 힙 스냅샷을 비교했지만 누수는 아니었습니다. 그래서 Lighthouse로 화면별 LCP, FCP, CLS, TBT를 측정해 첫 방문과 재방문을 나눠 개선했습니다.",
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
    stack: "Next.js, TypeScript, Jotai, TanStack Query, Turborepo",
    result: "마이크로 프론트엔드 전환, JSP 웹메일의 React 전환, Web Vitals 측정과 캐싱 정책 수립",
    href: "#daouoffice",
    metrics: [
      { value: "17~26%", label: "LCP 감소(Brotli 테스트 결과)" },
      { value: "22~24%", label: "전송량 감소(Brotli 테스트 결과)" },
    ],
  },
  {
    id: "sentry",
    title: "Sentry Error Handling 개선과 버그 재현 및 원인 분석을 위한 Chrome 확장 프로그램 개발",
    stack: "Sentry, React ErrorBoundary, Claude API",
    result: "주간 에러 보고 자동 발송, QC와 고객지원용 재현 근거 zip 제공",
    href: "#sentry",
    metrics: [{ value: "2026.08~", label: "주간 에러 보고 자동 발송" }],
  },
  {
    id: "ai-tools",
    title: "사내망 환경을 위한 AI 개발 도구 개발 및 사내 전파",
    stack: "NestJS, Claude Code, RAG, Orca, Dependency-Track",
    result: "AI 코드 리뷰, 보안 취약점 매일 감시와 메일 알림",
    href: "#ai-tools",
    metrics: [
      { value: "약 4,800건", label: "18개 레포에서 남긴 리뷰 코멘트" },
      { value: "83.33%", label: "부서 설문 만족도" },
    ],
  },
  {
    id: "android-summary",
    title: "삐약삐약 안드로이드 앱 운영과 2차 개발",
    stack: "Kotlin, KMM, WebView",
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
        result: "마이크로 프론트엔드 전환, JSP 웹메일의 React 전환, Web Vitals 측정과 캐싱 정책 수립",
        sections: [
          {
            heading: "3.0 → 4.0 마이크로 프론트엔드 전환",
            paragraphs: [
              "10년간 유지보수된 다우오피스 3.0은 Backbone.js, Ext.js, JSP가 섞여 있었습니다. 그래서 전체를 Next.js로 옮기는 대신 여러 유관 부서와 기존 프레임워크를 함께 쓰는 마이크로 프론트엔드 구조로 전환했습니다.",
              "그룹웨어는 Backbone.js를 콘텐츠 영역에 마운트하는 런타임 통합으로, 관리자 사이트는 Next.js 통합설정으로, 경영업무포털은 경리회계 Ext.js 등을 불러오는 마이크로 프론트엔드로 구성했습니다. 경영업무포털에서는 Ext.js 로더인 마이크로로더와 React 화면이 뜨는 순서가 엇갈릴 때 흰 화면이 나오는 경쟁 상태가 있어, React 화면이 마운트된 뒤 마이크로로더를 불러오도록 로드 시점을 조정해 해결했습니다.",
              "공통 영역은 layout.tsx에 두어 화면 속도를 유지했고 Turborepo 태스크 캐싱으로 바뀐 패키지만 다시 빌드해 빌드 시간 단축을 추진했습니다. 현재 여러 프레임워크를 결합한 구조로 운영하고 있습니다.",
            ],
            diagram: "monorepo",
          },
          {
            heading: "다우오피스 JSP 웹메일 React 전환",
            paragraphs: [
              "JSP 레거시를 계속 유지하는 대신 여러 서비스 중 처음으로 웹메일을 React로 시범 전환했습니다. 기존에는 iframe으로 띄우다 보니 화면마다 URL이 따로 없어 다른 서비스에서 메일의 특정 화면으로 바로 이동하기 어려웠습니다.",
              "하네스 엔지니어링과 SDD(스펙 주도 개발)를 도입해 스펙 단위로 일을 나눴고 저는 메일 쓰기와 환경설정 개발을 담당했습니다. 초기에는 AI가 기존 웹메일의 맥락을 모른 채 화면을 옮기는 문제가 있어, JSP 레포부터 분석하고 화면 로직과 API 호출부를 FSD 아키텍처에 맞춰 분리하도록 개선했습니다.",
              "JSP의 응답 값과 조건 분기, 이벤트를 기능별 스펙 문서로 정리해 AI가 화면을 추정하지 않게 했습니다. 테스트 코드와 E2E 테스트로 검증해 화면 이동과 이벤트를 프론트엔드 파트에서 직접 처리할 기반을 마련했습니다.",
            ],
            diagram: "webmail",
          },
          {
            heading: "Web Vitals 측정과 성능 개선",
            paragraphs: [
              "화면 로딩이 느리다는 피드백을 받고 메모리 누수부터 의심했으나 힙 스냅샷에서 이상이 없었습니다. 그래서 Lighthouse로 첫 방문과 재방문의 로딩 속도를 측정해 비교 분석했습니다.",
              "첫 방문 로딩을 줄이고자 gzip(압축 레벨 9)과 Brotli를 비교 검토했습니다. 운영 파일을 로컬 Nginx에 올려 홈, 결재, Works 화면을 테스트한 결과 Brotli에서 LCP는 17~26%, 전송량은 22~24% 감소했습니다. IE는 Brotli를 지원하지 않지만 고객사 대상 IE 지원이 끝나 적용에 제약이 없음을 확인했고 현재 도입을 진행 중입니다.",
              "재방문 로딩을 줄이고자 해시가 붙은 정적 리소스는 immutable 캐싱으로 브라우저의 불필요한 재요청을 제거하고, HTML max-age와 레거시 파일 rev 쿼리 버전 구분으로 배포 시 예전 화면이 남지 않게 갱신 처리했습니다.",
            ],
            diagram: "performance",
          },
          {
            heading: "인증 만료 후 흰 화면 트러블슈팅",
            paragraphs: [
              "White Screen은 Backbone.js에서 에러가 나면 View를 렌더링하지 못해 DOM이 그려지지 않으면서 자주 발생하던 고질적인 문제였습니다. 그중 가장 많았던 것은 4.0으로 전환하는 동안 레거시 서비스마다 토큰 갱신 방식이 달라 인증이 만료된 뒤 요청이 실패하면 흰 화면만 남는 이슈였습니다. 특히 모바일 앱 웹뷰에서는 토큰이 갱신돼도 흰 화면이 남았습니다. 웹용 갱신 함수와 네이티브 브리지 호출이 섞여 있었고 레거시 jQuery deferred는 401에서 이미 reject되어 재시도한 응답이 원래 호출자로 가지 않았습니다.",
              "그래서 모바일에서는 갱신 경로를 네이티브 브리지 하나로 통일하고 401이 오면 바로 reject하지 않은 채 갱신 후 재시도한 결과로 deferred를 완료하도록 바꿨습니다. 이 로직을 React 공통 요청 계층에도 넣은 뒤로는 인증이 만료돼도 원래 요청이 이어지고 흰 화면이 나오지 않게 되었습니다.",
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
            heading: "에러 수집 기준과 주간 보고 자동 발송",
            paragraphs: [
              "고객사 계정으로 로그인할 수 없어 흰 화면(White Screen)이 생겨도 콘솔 오류를 볼 수 없었습니다. 고객 화면의 오류와 발생 위치를 원격으로 확인하고자 Sentry를 도입했습니다.",
              "원인이 불필요한 오류에 묻히지 않도록 beforeSend에서 흰 화면(White Screen)을 일으키는 오류와 API 5xx만 남기고, 렌더링 오류에는 componentStack을 함께 기록해 원인 컴포넌트를 파악했습니다. 개인정보 없이 companyId와 userId를 커스텀 태그로 붙여 고객사별로 추적합니다.",
              "매주 P0~P3 등급 리포트를 자동 발송하고 우선순위 높은 에러는 원인을 찾아 수정 PR까지 진행해, 흰 화면(White Screen) 관련 이슈가 더 이상 접수되지 않도록 개선했습니다.",
            ],
            diagram: "sentry",
          },
          {
            heading: "버그 재현 근거를 남기는 Chrome 확장 프로그램 Notwork",
            paragraphs: [
              "고객사에서 개발자 도구를 확인할 수 없어, QC팀과 고객지원팀이 재현 근거를 남길 확장 프로그램을 계획했습니다.",
              "화면 녹화, HAR, 네트워크·콘솔 로그를 한 타임라인에 기록하고 쿠키와 토큰을 마스킹해 zip으로 내려받는 기능을 개발했고, 2026년 9월 {{Chrome 웹 스토어|https://chromewebstore.google.com/detail/notwork/gpfgnliedioiefhkgmjbdkmempmjkdfc}}에 공개했습니다.",
            ],
          },
        ],
      },
      {
        id: "ai-tools",
        title: "사내망 환경을 위한 AI 개발 도구 개발 및 사내 전파",
        stack: "NestJS, Claude Code, Bitbucket 웹훅, RAG, MCP SDK, Orca, CVE JSON 5, CycloneDX, Dependency-Track, Grafana",
        result: "AI 코드 리뷰, 보안 취약점 매일 감시와 메일 알림",
        detailLink: { label: "AI 에이전트 팀 소개 영상 보기", href: "/office" },
        sections: [
          {
            heading: "AI 코드 리뷰 서버 구축",
            paragraphs: [
              "사내망이라 CodeRabbit 같은 외부 리뷰 SaaS를 붙일 수 없었고 리뷰 없이 승인만 받아 머지되는 PR도 발생해 AI 코드 리뷰 서버를 직접 구축했습니다.",
              "대시보드에 레포를 등록하면 Claude Code가 레포를 분석해 리뷰에 참고할 프롬프트를 자동 생성합니다. PR이 올라오면 팀 컨벤션과 RAG로 찾은 과거 리뷰에 비춰 해당 줄에 인라인 코멘트를 자동으로 작성합니다.",
              "동료들의 피드백으로 리뷰 품질을 개선하며 팀에서 부서 단위로 확산했습니다. 18개 레포에서 약 4,800건의 리뷰 코멘트를 작성했고 부서 설문 만족도 83.33%를 달성했습니다.",
              "2025년 11월 프로토타입 단계의 도입 이야기는 다우기술 TECH STORY에 {{LLM과 함께하는 코드리뷰 도입|https://blog.naver.com/daoustory/224087156631}}이라는 글로 실렸습니다.",
            ],
            diagram: "codereview",
          },
          {
            heading: "기획자용 디자인시스템 MCP 서버 구축",
            paragraphs: [
              "기획자분들이 AI로 기획 문서를 쓰면 실제 다우오피스와 다른 화면이 나왔습니다. AI가 다우오피스의 색상과 CSS 클래스 이름을 알지 못해 임의로 지어냈고 디자인팀에서도 기획서를 보며 도메인을 확인한 뒤 실제 규격에 다시 맞춰 작업해야 했습니다.",
              "그래서 디자인 토큰과 CSS 클래스, 페이지별 번들을 조회하는 기획자용 디자인시스템 MCP 서버를 만들었습니다. 디자인 토큰에는 화면마다 같아야 하는 색상, 간격, 모서리 둥글기 값을 담고 AI가 토큰 이름을 짐작하지 않고 조회해 쓰게 했습니다. 페이지별 번들에는 웹 화면 518개를 담아 AI가 실제 화면을 참고해 시안을 그리도록 구성했습니다.",
              "기획서에 실제 다우오피스와 같은 화면이 들어가면서 디자인팀이 규격을 다시 맞추던 작업이 줄었습니다.",
            ],
            diagram: "designmcp",
          },
          {
            heading: "Orca 멀티 에이전트 팀 구성과 사내 전파",
            paragraphs: [
              "맡는 업무가 넓어지면서 늘어난 이슈와 일정을 제때 챙기고자, SOUL.md에 페르소나를, MEMORY.md에 장기 기억을 넣은 멀티 에이전트 팀을 구성해 정해진 시간에 이슈 점검과 해결을 자동화했습니다.",
              "Orca 봇을 회사에 처음 도입해 팀에 전파했고, 팀원들도 각자의 업무에 맞게 봇별 자동화를 구성해 이슈 처리와 일정 알림에 활용합니다.",
            ],
            diagram: "orca",
          },
          {
            heading: "일일 보안 취약점 감시 메일 자동 발송",
            paragraphs: [
              "사내망이라 Dependabot 같은 알림 도구를 쓸 수 없어 CVE에 신속히 대응하지 못하는 경우가 있었습니다.",
              "CVE 변경분을 pnpm-lock.yaml의 설치 버전과 매일 대조하고, CVSS 7.0 이상인 취약점만 Claude가 실제 사용 여부를 확인해 오전에 메일로 자동 발송합니다.",
              "설치 구성요소 약 2,000개를 하루 주기로 점검하고, 프론트엔드 파트가 영향 여부를 메일로 확인해 심각도가 높은 취약점부터 바로 대응 가능한 환경을 구성했습니다.",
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
            heading: "KMM·WebView 개발",
            paragraphs: [
              "안드로이드 개발자로서 2차 개발에서 Kotlin과 KMM 기반의 공통 비즈니스 로직과 Android UI를 구현했습니다. 2차 개발 전에는 앱 운영을 6개월간 담당했습니다.",
              "WebView 브리지를 직접 구축해 웹 화면과 네이티브를 연결했고, 프론트엔드 전향 후에도 이 경험을 바탕으로 모바일개발팀과 브리지 설계를 협업합니다.",
            ],
          },
        ],
      },
    ],
  },
];

/** 기술 세 축. 근거는 이력서 v51의 경험 기술이다. */
export const skillAxes: SkillAxis[] = [
  {
    label: "프론트엔드 능력",
    points: [
      "Backbone.js를 쓰던 3.0에서 4.0 마이크로 프론트엔드로 옮기는 구축과 운영을 맡았습니다. Android ViewModel 방식을 커스텀 훅과 Jotai, TanStack Query로 전환했습니다.",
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
    tools: "Android, Kotlin, KMM, WebView, Electron, NestJS, Spring Boot, Chrome DevTools(CDP)",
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

/** 기타 활동 */
export const articles: { title: string; venue: string; date: string; url?: string }[] = [
  { title: "사내 AI 에반젤리스트 선정", venue: "사내 포털에 AI 관련 글 게시, AI 경진대회 참가", date: "2026 ~" },
  { title: "react-hook-form 오픈소스 기여, resetField로 바꾼 기본값이 구독 중인 화면에 반영되지 않던 버그 수정", venue: "PR #14293 병합", date: "2026.12", url: "https://github.com/react-hook-form/react-hook-form/pull/14293" },
  { title: "LLM과 함께하는 코드리뷰 도입", venue: "다우기술 TECH STORY 게재", date: "2025.11", url: "https://blog.naver.com/daoustory/224087156631" },
];

export const awards: Award[] = [
  {
    title: "제19회 임베디드 소프트웨어 경진대회 · 4차산업 기반 에너지 부문",
    prize: "우수상",
    issuer: "씨엔시티에너지",
    date: "2021.12",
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
