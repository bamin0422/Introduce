/** 사이트 내용의 기준은 이력서 v40(2026-12-20, 일반판)입니다. 여기에 없는 사실과 숫자는 넣지 않습니다. */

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
  "Learn Once, Write Anywhere를 모토로, 한 번 배운 기술을 여러 분야에 이어 일을 자동화하고 사람들을 돕는 연결의 가치를 아는 프론트엔드 개발자입니다.",
  "안드로이드 개발자로 시작해 WebView로 웹과 네이티브 화면을 연결해 본 경험이 있어, 웹뷰 화면에 강점이 있습니다. 2023년부터 그룹웨어 다우오피스 4.0의 프론트엔드를 운영했습니다. 사내망이라 외부 툴을 못 붙여서 AI 코드리뷰와 취약점 감시 도구를 직접 만들었습니다. 프론트엔드 저장소에서는 커밋을 가장 많이 남긴 기여자입니다.",
];

/** About me 아래 "일하는 방식" 블록. 문안은 대인님이 확정했으므로 고치지 않는다. */
export const HOW_I_WORK_TITLE = "일하는 방식";

export const HOW_I_WORK: { label: string; text: string }[] = [
  {
    label: "장애 재현",
    text: "원인을 모르는 장애는 바로 고치지 않고 재현 방법부터 찾습니다. 오류 화면 문제는 Playwright로 세션 API 응답을 모킹하고 청크 요청을 차단해 재현했습니다. CSP 적용 영향은 Chrome DevTools Protocol로 응답 헤더를 바꿔 배포 전에 확인했습니다. 요즘은 Playwright 대신 ego lite로 실제 브라우저를 직접 조작하며 재현하고 수정 결과를 확인합니다.",
  },
  {
    label: "성능 측정",
    text: "느리다는 피드백을 받고 홈과 메일함을 10회 오가며 힙 스냅샷을 비교했습니다. 메모리 누수는 없었습니다. 그래서 모든 화면이 공통으로 불러오는 리소스를 하나씩 분석해 두 번 불러오던 6.35MB를 찾아 제거했습니다.",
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

/** About me 위쪽 요약 카드. 이력서 v40의 순서(큰 프로젝트, AI 코드리뷰, 보안, 운영)를 따른다. */
export const summaryCards: SummaryCard[] = [
  {
    id: "daouoffice",
    title: "다우오피스 3.0에서 4.0으로 옮긴 프론트엔드 구축과 운영",
    stack: "Next.js, TypeScript, Jotai, TanStack Query, pnpm Workspace, Turborepo, Playwright, Jenkins, Grafana",
    result: "스테이징 빌드의 캐시 무효화 단계를 약 7배 빠르게 했습니다.",
    href: "#daouoffice",
    metrics: [
      { value: "약 7배", label: "스테이징 빌드 캐시 무효화(8.1분에서 1.2분)" },
      { value: "6.35MB", label: "모든 화면에서 두 번 불러오던 리소스 제거" },
      { value: "3,399건", label: "고객사 4곳 하루 오류 화면 제거" },
    ],
  },
  {
    id: "ux",
    title: "사용자 경험 개선",
    stack: "React, Skeleton UI, iframe 캐시",
    result: "흰 화면과 입력 손실을 없앴습니다.",
    href: "#ux",
    metrics: [{ value: "1회에서 0회", label: "메뉴 복귀 시 문서 재로드" }],
  },
  {
    id: "code-review",
    title: "AI-driven Code Review 서버 구축",
    stack: "NestJS, Claude Code, Bitbucket 웹훅, RAG",
    result: "AI가 먼저 걸러 리뷰어가 로직 검토에 집중합니다.",
    href: "#code-review",
  },
  {
    id: "cve",
    title: "사내망 환경의 보안 감시",
    stack: "CSP, CVE JSON 5, CycloneDX, Dependency-Track, Grafana",
    result: "스캐너의 404와 탈취 시도를 구분해 작업 순서를 정했습니다.",
    href: "#cve",
    metrics: [{ value: "80.5%", label: "4xx 응답 중 .env 탐색 스캐너의 404" }],
  },
  {
    id: "sentry",
    title: "Sentry Error Handling 프로세스 개선",
    stack: "@sentry/nextjs, React ErrorBoundary, Python, Claude API",
    result: "주간 에러 보고를 사람 손 없이 발송합니다.",
    href: "#sentry",
    metrics: [
      { value: "2026.08~", label: "무인 주간 발송" },
      { value: "약 14%", label: "집계 편향 보정" },
      { value: "P0~P3", label: "등급 자동 분류" },
    ],
  },
  {
    id: "workflow",
    title: "AI 개발 워크플로 표준화",
    stack: "Claude Code, MCP SDK, Orca",
    result: "기획자가 실제 클래스로 AI 시안을 그립니다.",
    href: "#workflow",
    metrics: [{ value: "2026.10", label: "Claude Code 스킬을 사내에 공유" }],
  },
  {
    id: "orca",
    title: "AI 에이전트 팀 운영",
    stack: "Claude Code, Orca",
    result: "도입 사례를 팀에 공유해 팀 문화로 정착시켰습니다.",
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
    id: "notwork",
    title: "버그 재현 및 원인 분석을 위한 Chrome 확장 프로그램 개발",
    stack: "WXT, Manifest V3, Chrome DevTools Protocol",
    result: "직접 만들어 웹 스토어에 배포한 버그 재현 도구입니다.",
    href: "#project",
  },
  {
    id: "android-summary",
    title: "삐약삐약 안드로이드 앱 운영과 2차 개발",
    stack: "Kotlin, KMM, WebView, Jenkins",
    result: "구글플레이 배포 운영을 자동화했습니다.",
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
        title: "다우오피스 3.0에서 4.0으로 옮긴 프론트엔드 구축과 운영",
        stack: "Next.js, TypeScript, Jotai, TanStack Query, pnpm Workspace, Turborepo, Playwright, Jenkins, Grafana",
        result: "스테이징 빌드의 캐시 무효화 단계를 약 7배 빠르게 했습니다.",
        bullets: [
          { text: "문제: 설정 페이지와 대시보드 가젯이 번들 하나에 묶여 의존성 충돌 빈발, 빌드 지연" },
          { text: "판단: 점진 이전 선택, 가젯 단위로 변경분만 다시 빌드할 구조 필요" },
          { text: "해결: Backbone.js 3.0을 React 모노레포 4.0으로 이전" },
          { text: "해결: pnpm Workspace와 Turborepo로 가젯 독립 패키지화" },
          { text: "결과: 스테이징 빌드 캐시 무효화 8.1분에서 1.2분, 약 7배 단축" },
          { text: "문제: 화면이 무겁다는 피드백, 홈과 메일함 이동 반복 후 힙 스냅샷 비교로 메모리 누수 배제" },
          { text: "판단: 공통 리소스를 하나씩 분석" },
          { text: "판단: 배포 후에도 구버전이 남는 캐시 문제 확인" },
          { text: "해결: 리소스 URL에 revision을 붙이는 캐시 버스팅" },
          { text: "해결: Nginx Cache-Control 정리" },
          { text: "결과: 모든 화면에서 두 번 불러오던 6.35MB 제거" },
          { text: "문제: 200 응답인데도 오류 화면 노출" },
          { text: "판단: Playwright 네트워크 가로채기로 세션 응답 변조와 청크 요청 차단" },
          { text: "판단: 증상별 재현 후 Grafana 운영 로그와 대조해 원인 분리" },
          { text: "해결: 레거시 렌더 가드가 정상 화면을 빈 화면으로 오판하는 경로 세 가지 확인, 판정 보정을 접고 오류 화면 자동 이동 제거" },
          { text: "결과: 고객사 4곳 하루 3,399건 오류 화면 제거" },
          { text: "수정 후 실제 앱 점검 통과 확인" },
          { text: "이후 재현은 ego lite로 실제 브라우저 조작" },
        ],
      },
      {
        id: "ux",
        title: "사용자 경험 개선",
        stack: "React, Skeleton UI, iframe 캐시",
        result: "흰 화면과 입력 손실을 없앴습니다.",
        bullets: [
          { text: "문제: 레거시 화면 전환 시 빈 화면 선노출, 홈 가젯 갱신마다 대기 화면 깜빡임" },
          { text: "판단: 외부 CSS 로드 전에도 보이도록 인라인 방식 선택" },
          { text: "해결: 인라인 Skeleton UI 공통 함수 구현" },
          { text: "해결: 주요 화면과 레이아웃에 일괄 적용" },
          { text: "해결: 가젯은 이전 내용 유지 갱신" },
          { text: "해결: 방문한 통합설정 iframe 캐시" },
          { text: "결과: 메뉴 복귀 시 문서 재로드 1회에서 0회" },
          { text: "문제: 토큰 갱신 후 다시 그려지지 않는 화면" },
          { text: "문제: 모바일 토큰 만료 시 무한 로딩과 입력 손실" },
          { text: "문제: 화면 잠금 해제 후 이전 앱 화면 노출" },
          { text: "해결: 세 경로를 각각 수정" },
          { text: "결과: 흰 화면과 입력 손실 제거" },
          { text: "웹메일 신규 화면 개발, 기념일 축하 표시 공통 기반과 프로필 사진 확대 뷰어 공통 컴포넌트 구축" },
        ],
      },
      {
        id: "code-review",
        images: [
          { src: "/images/work/review-architecture.webp", alt: "AI PR 코드리뷰 서버의 구성도. Bitbucket 웹훅을 받아 Claude CLI가 리뷰하고 실패하면 Ollama가 대신합니다." },
        ],
        title: "AI-driven Code Review 서버 구축",
        stack: "NestJS, Claude Code, Bitbucket 웹훅, RAG",
        result: "AI가 먼저 걸러 리뷰어가 로직 검토에 집중합니다.",
        bullets: [
          { text: "문제: 사내망 Bitbucket Server 9에 CodeRabbit과 Dependabot 같은 외부 SaaS 연동 불가" },
          { text: "문제: 10년 넘은 서비스의 급한 이관으로 결함 이슈 누적" },
          { text: "문제: 리뷰 없이 승인만 받고 머지되는 PR 발생" },
          { text: "판단: 사내망이라 외부 툴을 못 붙여서 직접 구축, 팀 컨벤션을 아는 리뷰어 필요" },
          { text: "해결: Bitbucket 웹훅으로 PR 이벤트 수신" },
          { text: "해결: Claude Code CLI가 팀 컨벤션 문서와 RAG로 찾은 과거 리뷰 참고" },
          { text: "해결: 레포별 요약 컨텍스트를 함께 읽어 인라인 코멘트 작성" },
          { text: "결과: AI 선별로 리뷰어의 로직 검토 집중" },
          { text: "직접 만든 도구를 팀에 공유" },
        ],
      },
      {
        id: "cve",
        title: "사내망 환경의 보안 감시",
        stack: "CSP, CVE JSON 5, CycloneDX, Dependency-Track, Grafana",
        result: "스캐너의 404와 탈취 시도를 구분해 작업 순서를 정했습니다.",
        bullets: [
          { text: "문제: 외부 침해 사고 잇따름, KISA 점검과 모의해킹 결과 등에 흩어진 이슈, 우선순위 근거 필요" },
          { text: "판단: 막을 대상보다 먼저 실제 공격 양상 확인, 4xx 응답 분류가 근거라고 판단" },
          { text: "해결: AI로 Grafana 로그와 Sentry 이벤트 대조, 4xx 응답 분류" },
          { text: "결과: 4xx의 80.5%가 .env 탐색 스캐너의 404" },
          { text: "계정 탈취 시도와 구분해 실제 위험에 집중" },
          { text: "결과: 조직이 이 보고서로 보안 작업 순서 확정" },
          { text: "판단: 차단 전 영향 확인이 필요해 CSP Report-Only 선배포" },
          { text: "해결: X-Content-Type-Options nosniff와 오픈 리다이렉트 검증 도입" },
          { text: "해결: DAST 지적은 조치 또는 담당 부서 이관" },
          { text: "판단: 의존성 목록이 외부 조회 서비스로 나가지 않도록 사내에서 대조" },
          { text: "해결: pnpm sbom으로 CycloneDX 1.6 SBOM 생성, CVE JSON 5 변경분과 버전 대조" },
          { text: "해결: CVSS 7.0 이상은 Claude가 소스에서 실제 사용 여부 확인" },
          { text: "결과: 해당 건만 2026년 11월부터 매일 메일 통지" },
        ],
      },
      {
        id: "sentry",
        title: "Sentry Error Handling 프로세스 개선",
        stack: "@sentry/nextjs, React ErrorBoundary, Python, Claude API",
        result: "주간 에러 보고를 사람 손 없이 발송합니다.",
        bullets: [
          { text: "문제: 모든 JS 오류 수집으로 고객 영향 에러 매몰" },
          { text: "문제: 알림 과다" },
          { text: "해결: beforeSend에서 흰 화면 에러와 API 5xx만 선별" },
          { text: "해결: fingerprint로 같은 API 에러를 한 이슈로 병합, 고객사 태그 부여" },
          { text: "결과: CS 문의 때 즉시 조회" },
          { text: "해결: 매주 목요일 7일치 에러를 P0~P3로 분류해 메일 발송" },
          { text: "분담: 등급은 코드가 정하고 원인 추정 문장만 Claude 작성" },
          { text: "문제: 누적값인 발생 횟수 때문에 매주 약 14% 낮게 집계" },
          { text: "해결: 일별 합산과 진행 중인 당일 제외로 편향 보정" },
          { text: "해결: 토큰 만료와 요약 호출 지연으로 생기던 발송 누락 수정" },
          { text: "결과: 2026년 8월 말부터 무인 주간 발송" },
        ],
      },
      {
        id: "workflow",
        title: "AI 개발 워크플로 표준화",
        stack: "Claude Code, MCP SDK, Orca",
        result: "기획자가 실제 클래스로 AI 시안을 그립니다.",
        bullets: [
          { text: "문제: 이슈 등록, 구현, 리뷰 요청, 배포 절차가 사람마다 상이" },
          { text: "해결: 절차 전체를 Claude Code 스킬로 정리" },
          { text: "해결: 스킬을 업무 단계에 연결" },
          { text: "결과: 2026년 10월 사내에 공유" },
          { text: "문제: 기획자의 시안이 실제 화면 구성요소와 어긋남" },
          { text: "해결: 기획자용 디자인 MCP 서버 구축" },
          { text: "해결: 서버에 실제 화면 정보 탑재" },
          { text: "결과: 기획자가 실제 클래스와 토큰으로 AI 시안 작성" },
        ],
      },
      {
        id: "orca",
        preview: { src: "/videos/kurimanju-office-16x9.gif", alt: "쿠리만쥬 오피스 소개 영상의 미리보기 GIF. 누르면 /office로 이동합니다." },
        detailLink: { label: "소개 영상 보기", href: "/office" },
        title: "AI 에이전트 팀 운영",
        stack: "Claude Code, Orca",
        result: "도입 사례를 팀에 공유해 팀 문화로 정착시켰습니다.",
        bullets: [
          { text: "문제: 이슈 처리, 검수, 일일 보고의 반복 업무가 개발 시간 잠식" },
          { text: "해결: 역할별 AI 에이전트와 예약 작업으로 업무 위임" },
          { text: "판단: 본인은 승인이 필요한 결정에 집중" },
          { text: "결과: 업무 도입 사례의 팀 내 공유로 팀 문화 정착, 동료의 자체 AI 에이전트 팀 구성" },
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
        result: "구글플레이 배포 운영을 자동화했습니다.",
        bullets: [
          { text: "WebView 브리지로 웹과 네이티브 화면 연결" },
          { text: "Android와 iOS 비즈니스 로직의 KMM 통합" },
          { text: "구글플레이 배포 운영의 Jenkins 파이프라인 자동화, 출시 노트까지 트랙별 업로드" },
        ],
      },
    ],
  },
];

/** 기술 세 축. 근거는 이력서 v40의 경력과 경험 기술이다. */
export const skillAxes: SkillAxis[] = [
  {
    label: "프론트엔드 능력",
    points: [
      "Backbone.js 레거시를 React 모노레포로 이전하며 가젯을 독립 패키지로 나눠 변경분만 다시 빌드하게 했습니다.",
      "느리다는 피드백은 힙 스냅샷 비교로 누수를 배제한 뒤 공통 리소스를 하나씩 분석합니다. 운영 장애는 재현해서 원인을 가립니다. 요즘은 ego lite로 실제 브라우저를 직접 조작해 재현합니다.",
      "Sentry와 Grafana로 고객사 단위 운영 이슈를 추적합니다.",
    ],
    tools: "TypeScript, React, Next.js App Router, Jotai, TanStack Query, Radix UI, Storybook, ECharts, Backbone.js, ego lite, Vitest, Jest, Playwright, pnpm, Turborepo, Docker, Kubernetes, Nginx, Sentry, Grafana",
  },
  {
    label: "안드로이드 이해도",
    points: [
      "삐약삐약 안드로이드 앱을 운영하고 2차 개발을 했습니다.",
      "WebView 브리지로 웹과 네이티브 화면을 연결했고, Android와 iOS 비즈니스 로직은 KMM으로 통합했습니다. 구글플레이 배포 운영은 Jenkins 파이프라인으로 자동화했습니다.",
    ],
    tools: "Android, Kotlin, KMM, WebView, Jenkins, Electron",
  },
  {
    label: "AI 활용 능력",
    points: [
      "외부 도구를 붙일 수 없는 사내망에 AI 코드리뷰 서버와 CVE 감시, Sentry 주간 보고를 직접 만들었습니다. 등급은 코드가 정하고 Claude는 원인 추정 문장과 사용 여부 확인에 씁니다.",
      "절차를 Claude Code 스킬로 정리해 사내에 공유했고, 기획자용 디자인 MCP 서버를 만들었습니다.",
      "역할별 AI 에이전트 팀을 운영하며 도입 사례를 팀에 공유했습니다.",
    ],
    tools: "Claude Code, Skills, Hooks, MCP, Orca, Claude API, Ollama, NestJS, Spring Boot",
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
