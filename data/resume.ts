/** 사이트 내용의 기준은 이력서 v40(2026-12-22 확정본, 일반판)입니다. 여기에 없는 사실과 숫자는 넣지 않습니다. */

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

/** 경력 카드 한 장. 위쪽 요약 카드와 아래쪽 상세 카드가 같은 데이터를 씁니다. */
export interface CareerItem {
  id: string;
  /** 요약 카드 제목 */
  title: string;
  /** 기술 스택. 쉼표로 구분 */
  stack: string;
  /** 한 줄 결과 */
  result: string;
  /** 상세 불릿. 상황, 행동, 결과 순서의 짧은 문장 */
  bullets: { text: string; subs?: string[] }[];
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
  /** 있으면 왼쪽에 이미지를 두는 넓은 카드 */
  image?: { src: string; alt: string };
  wide?: boolean;
  emphasis?: boolean;
}

/** 기술 세 축. 무엇을 어떻게 하는지 문장으로 먼저 보이고 쓰는 도구는 뒤에 붙는다. */
export interface SkillAxis {
  label: string;
  points: string[];
  tools: string;
}

export const INTRO = [
  "Learn Once, Write Anywhere를 모토로 삼고 있습니다. 한 번 배운 기술을 여러 분야에 적용해 일을 자동화하고 사람들을 도우며, 연결의 가치를 아는 프론트엔드 개발자가 되고자 합니다.",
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
    text: "운영 중에 화면이 무겁다는 피드백이 들어왔습니다. 힙 스냅샷을 비교해 보니 메모리 누수는 아니었습니다. 그래서 공통 리소스를 살펴 배포 후에도 구버전이 남는 캐시 문제를 찾았습니다.",
  },
  {
    label: "안드로이드 경험을 웹으로",
    text: "안드로이드에서 ViewModel로 화면과 로직을 나누던 방식을 웹에서는 커스텀 훅과 Jotai, TanStack Query로 옮겼습니다. Serial, TCP, UDP, BLE 장비 통신을 보여 주는 데스크톱 앱 Dr. Serial은 Electron으로 만들었습니다.",
  },
  {
    label: "자동 판정과 AI의 역할 구분",
    text: "Sentry 에러 등급(P0~P3)과 CVE 영향 여부는 코드에 정한 규칙으로 판정합니다. Claude에게는 원인 추정과 설명 문장을 쓰는 일만 맡깁니다.",
  },
];

/** About me 위쪽 요약 카드. 이력서 v40 확정본(2026-12-22)의 묶음과 순서를 따른다. */
export const summaryCards: SummaryCard[] = [
  {
    id: "daouoffice",
    title: "다우오피스 3.0에서 4.0으로 옮긴 프론트엔드 구축과 운영, 사용자 경험 개선",
    stack: "Next.js, TypeScript, Jotai, TanStack Query, pnpm Workspace, Turborepo, Playwright, Jenkins, Grafana, Skeleton UI",
    result: "Backbone.js 3.0 화면의 React 4.0 전환, 운영 중 캐시 정책 수립과 웹뷰 인증 만료 처리 개선",
    href: "#daouoffice",
  },
  {
    id: "ai-tools",
    title: "사내망 환경을 위한 AI 개발 도구와 사내 전파",
    stack: "NestJS, Claude Code, Bitbucket 웹훅, RAG, MCP SDK, Orca, CVE JSON 5, CycloneDX, Dependency-Track, Grafana",
    result: "AI 코드 리뷰, 보안 취약점 매일 감시와 메일 알림",
    href: "#ai-tools",
    metrics: [{ value: "약 4,800건", label: "18개 레포에서 남긴 리뷰 코멘트" }],
  },
  {
    id: "sentry",
    title: "Sentry Error Handling 개선과 버그 재현 및 원인 분석을 위한 Chrome 확장 프로그램 개발",
    stack: "@sentry/nextjs, React ErrorBoundary, Python, Claude API, WXT, Manifest V3, Chrome DevTools Protocol",
    result: "주간 에러 보고 자동 발송, QC와 고객지원용 재현 근거 zip 제공",
    href: "#sentry",
    metrics: [
      { value: "2026.08~", label: "주간 에러 보고 자동 발송" },
      { value: "약 14%", label: "집계 편향 보정" },
    ],
  },
  {
    id: "orca",
    title: "AI 에이전트 팀 운영",
    stack: "Claude Code, Orca",
    result: "이슈 처리와 검수, 일일 보고는 Orca의 역할별 AI 에이전트와 예약 작업에 맡겼습니다. 승인이 필요한 결정은 제가 내립니다.",
    href: "/office",
    metrics: [
      { value: "7", label: "역할별 봇" },
      { value: "4", label: "그룹 대화방" },
      { value: "9", label: "정기 자동화" },
    ],
    image: { src: "/videos/kurimanju-office-16x9.gif", alt: "쿠리만쥬 오피스 소개 영상의 미리보기 GIF" },
    wide: true,
  },
  {
    id: "android-summary",
    title: "삐약삐약 안드로이드 앱 운영과 2차 개발",
    stack: "Kotlin, KMM, WebView, Jenkins",
    result: "구글플레이 배포 자동화",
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
        result: "Backbone.js 3.0 화면의 React 4.0 전환, 운영 중 캐시 정책 수립과 웹뷰 인증 만료 처리 개선",
        bullets: [
          { text: "Backbone.js로 만든 3.0을 React 모노레포 4.0으로 점진적으로 옮겼습니다. 통합설정과 대시보드는 별도 React 페이지로 직접 개발했습니다." },
          { text: "운영 중에 화면이 무겁다는 피드백이 들어왔습니다. 힙 스냅샷을 비교해 보니 메모리 누수는 아니었습니다. 공통 리소스를 살피다가 배포 후에도 구버전이 남는 캐시 문제를 찾았습니다. 토스 기술 블로그의 웹 서비스 캐시 똑똑하게 다루기 등을 참고해 서비스에 맞는 캐시 정책을 만들었습니다. Next.js가 붙이던 Cache-Control 헤더를 제거해 새로 설정했고 nginx.conf의 HTML cache-control 값도 고쳤습니다. 리소스 URL에는 revision을 붙였습니다." },
          { text: "모바일 앱 웹뷰의 레거시 화면에서 인증이 만료되면 토큰은 갱신되는데 흰 화면이 남았습니다. 웹용 갱신 함수와 네이티브 브리지 호출이 섞여 있었습니다. 또 레거시 jQuery deferred가 만료 응답에서 이미 reject되어 브리지 갱신 뒤 재시도한 응답이 원래 호출자에게 닿지 않았습니다. 모바일의 갱신 경로를 네이티브 브리지 하나로 통일했습니다. 만료 응답이 오면 바로 reject하지 않고 갱신 후 재시도해 그 결과로 호출자의 deferred를 완료하게 바꿨습니다. 같은 모바일 분기를 React 공통 요청 계층에도 넣었습니다." },
          { text: "iframe으로 띄우던 JSP 기반 웹메일을 React로 옮기는 작업에 참여했습니다. 화면은 하네스 엔지니어링으로 AI가 옮기게 했습니다. AI가 다 했다고 해도 기존 화면의 실제 동작과 같은지 확인한 뒤에야 완료로 봤습니다. 운영에 올린 뒤 들어온 QC 지적도 같은 기준으로 처리해 메일 쓰기와 첨부, 수신자 입력, 자동분류를 기존 동작에 맞췄습니다." },
        ],
      },
      {
        id: "ai-tools",
        preview: { src: "/videos/kurimanju-office-16x9.gif", alt: "쿠리만쥬 오피스 소개 영상의 미리보기 GIF. 누르면 /office로 이동합니다." },
        detailLink: { label: "AI 에이전트 팀 소개 보기", href: "/office" },
        images: [
          { src: "/images/work/review-architecture.webp", alt: "AI PR 코드리뷰 서버의 구성도. Bitbucket 웹훅을 받아 Claude CLI가 리뷰하고 실패하면 Ollama가 대신합니다." },
        ],
        title: "사내망 환경을 위한 AI 개발 도구와 사내 전파",
        stack: "NestJS, Claude Code, Bitbucket 웹훅, RAG, MCP SDK, Orca, CVE JSON 5, CycloneDX, Dependency-Track, Grafana",
        result: "AI 코드 리뷰, 보안 취약점 매일 감시와 메일 알림",
        bullets: [
          { text: "사내망 안의 Bitbucket Server 9에는 CodeRabbit이나 Dependabot 같은 외부 SaaS를 붙일 수 없었습니다. 서비스 이전 후 결함 이슈가 쌓였고 리뷰 없이 승인만 받아 머지되는 PR도 있었습니다. 그래서 AI-driven Code Review 서버를 만들어 팀에 공유했습니다. Bitbucket 웹훅으로 PR이 들어오면 Claude Code CLI가 팀 컨벤션과 RAG로 찾은 과거 리뷰, 레포별 요약을 참고해 인라인 코멘트를 남깁니다. 사내에 공유한 뒤 18개 레포에서 약 4,800건의 리뷰 코멘트를 남겼습니다. 동료들에게서 코드리뷰를 잘 쓰고 있다는 평을 받았습니다." },
          { text: "다우오피스 디자인 시스템과 각 페이지를 번들링해 기획자용 디자인 MCP 서버를 개발했습니다. 기획자들이 이 MCP로 기획 문서를 쓰면 기획서에 다우오피스와 같은 화면이 나와 기획서 품질이 높아졌습니다." },
          { text: "이슈 처리와 검수, 일일 보고는 Orca의 역할별 AI 에이전트와 예약 작업에 맡겼습니다. 승인이 필요한 결정은 제가 내립니다." },
          { text: "pnpm sbom으로 CycloneDX 1.6 SBOM을 만들어 Dependency-Track 분석에 씁니다. 의존성 목록을 외부 조회 서비스에 보내지 않도록 pnpm-lock.yaml과 감시 목록을 CVE JSON 5 변경분과 사내에서 매일 대조합니다. 걸린 취약점은 Claude가 소스에서 실제 사용 여부를 확인합니다. 2026년 11월부터는 이 서비스에 해당하는 CVSS 7.0 이상 취약점이 새로 생기면 메일로 알립니다." },
        ],
      },
      {
        id: "sentry",
        title: "Sentry Error Handling 개선과 버그 재현 및 원인 분석을 위한 Chrome 확장 프로그램 개발",
        stack: "@sentry/nextjs, React ErrorBoundary, Python, Claude API, WXT, Manifest V3, Chrome DevTools Protocol",
        result: "주간 에러 보고 자동 발송, QC와 고객지원용 재현 근거 zip 제공",
        bullets: [
          { text: "모든 JS 오류를 수집하던 Sentry는 알림이 많아 고객에게 영향을 준 에러가 묻혔습니다. beforeSend에서 흰 화면 에러와 API 5xx만 남겼습니다. 같은 API 에러는 하나로 묶고 고객사 태그를 달았습니다. 지금은 CS 문의가 오면 고객사별 에러를 바로 찾습니다." },
          { text: "주간 보고는 발생 횟수가 누적값이라 집계가 약 14% 낮게 잡혔습니다. 일별로 합산하도록 고치고 발송 누락도 수정했습니다. 2026년 8월 말부터 매주 목요일 7일치 에러를 자동 발송합니다. P0~P3 등급은 코드로 정합니다. Claude에게는 원인 추정 문장만 맡깁니다." },
          { text: "Sentry에는 비용 때문에 필요한 로그만 쌓았습니다. 고객은 개발자 도구를 열 수 없어 원격 대응에 쓸 재현 근거가 부족했습니다. 그래서 QC와 고객지원이 쓸 Chrome 확장 프로그램 Notwork를 만들었습니다. 화면 녹화와 HAR, 네트워크 로그, 콘솔 로그를 한 타임라인에 기록합니다. 기록은 쿠키와 토큰을 마스킹해 zip으로 내려받습니다. 2026년 9월 Chrome 웹 스토어에 공개했고 운영 이슈 원인 분석에 쓰고 있습니다." },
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
        images: [
          { src: "/images/work/bbiyak.webp", alt: "삐약삐약 앱 소개 이미지" },
        ],
        title: "삐약삐약 안드로이드 앱 운영과 2차 개발",
        stack: "Kotlin, KMM, WebView, Jenkins",
        result: "구글플레이 배포 자동화",
        bullets: [
          { text: "웹과 네이티브 화면을 WebView 브리지로 연결했습니다. Android와 iOS에 따로 있던 비즈니스 로직은 KMM으로 통합했습니다. 구글플레이 배포는 Jenkins 파이프라인으로 자동화해 출시 노트가 트랙별로 등록됩니다." },
          { text: "이때 WebView로 웹과 네이티브를 연결해 본 경험을 지금 웹뷰 화면 개발에 쓰고 있습니다." },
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

export const resumeData = { awards, publications, experience, skillAxes };
