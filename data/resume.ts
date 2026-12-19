/** 사이트 내용의 기준은 이력서 v40(2026-12-19)입니다. 여기에 없는 사실과 숫자는 넣지 않습니다. */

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
  "저는 한 번 배운 기술을 다른 분야로 이어 일을 자동화하고 사람들을 돕습니다. 그 연결의 가치를 아는 프론트엔드 개발자입니다.",
  "안드로이드 개발자로 시작했습니다. 그때 익힌 화면과 로직을 나누는 기준을 웹으로 가져와 2023년부터 그룹웨어 다우오피스 4.0의 프론트엔드를 만들고 운영하고 있습니다.",
  "사내망에 설치한 Bitbucket Server를 쓰고 있어 CodeRabbit 같은 외부 SaaS를 연동할 수 없었습니다. 그래서 AI 코드리뷰 서버와 CVE 감시 메일, 업무 자동화 스킬을 사내망 안에서 직접 만들어 팀과 함께 쓰고 있습니다.",
  "2023년 7월부터 프론트엔드 저장소에 커밋 5,010건을 남겨 기여자 가운데 가장 많습니다. 레거시 현대화와 웹 성능, 사용자 경험(UX), 서비스 안정성, AI 기반 개발 생산성(DX)을 함께 다뤄 왔습니다.",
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

/** About me 위쪽 요약 카드. 첫 장에서 가장 궁금하게 만들 순서로 둔다. */
export const summaryCards: SummaryCard[] = [
  {
    id: "orca",
    title: "Orca 봇을 활용한 AI Workflow 구성",
    stack: "Orca, Claude Code(Skills), Sentry MCP, Jira REST API, ego-browser",
    result: "역할이 다른 봇 일곱이 이슈 처리부터 검수와 보고까지 나눠 맡습니다. 저는 승인이 필요한 결정에 집중합니다.",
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
    id: "daouoffice",
    title: "다우오피스 3.0 → 4.0 프론트엔드 구축 및 운영",
    stack: "Next.js, TypeScript, Jotai, TanStack Query, pnpm Workspace, Turborepo, ego lite, Grafana",
    result:
      "Backbone.js 레거시 번들 233개를 React 모노레포로 단계적으로 이관하고 릴리스 41건과 담당 이슈 1,545건 중 1,497건을 처리했습니다. 고객사 하루 3,399건 뜨던 오류 화면도 없앴습니다.",
    href: "#daouoffice",
  },
  {
    id: "ux",
    title: "사용자 경험(UX) 개선",
    stack: "React, Skeleton UI, iframe 캐시, 지연 로딩",
    result:
      "빈 화면과 깜빡임을 줄이려고 Skeleton UI 공통 함수를 만들고 홈 가젯 17종이 갱신 때 이전 내용을 유지하게 했습니다. 통합설정 iframe 문서 재로드는 1회(리소스 224개, 28.5MB 재파싱)에서 0회가 됐습니다.",
    href: "#ux",
    metrics: [
      { value: "17종", label: "이전 내용을 유지하는 홈 가젯" },
      { value: "1회에서 0회", label: "통합설정 iframe 문서 재로드" },
    ],
  },
  {
    id: "sentry",
    title: "Sentry 수집 기준 재설계와 주간 에러 보고",
    stack: "@sentry/nextjs, React ErrorBoundary, Python, Claude API",
    result:
      "모든 JS 오류를 모았더니 고객에게 영향을 준 에러가 묻혔습니다. 흰 화면 에러와 API 5xx만 남기고 매주 목요일 7일치 에러를 등급별로 나눠 메일로 보냅니다.",
    href: "#sentry",
    metrics: [
      { value: "앱 3개", label: "수집 기준 적용" },
      { value: "2026.08~", label: "사람 손 없이 매주 발송" },
      { value: "약 14%", label: "집계 편향 보정" },
      { value: "P0~P3", label: "등급 자동 분류" },
    ],
    emphasis: true,
  },
  {
    id: "cve",
    title: "취약점 감시와 AI 코드리뷰",
    stack: "NestJS, Claude Code, CSP, CVE JSON 5, Dependency-Track",
    result: "AI PR 리뷰 서버가 저장소 18곳에서 리뷰 1,772건으로 결함 4,861건을 찾았습니다. 앱 4개의 구성요소를 매일 새 CVE와 대조하는 감시 메일도 만들었습니다.",
    href: "#cve",
  },
  {
    id: "notwork",
    title: "QC와 고객지원을 위한 버그 구간 녹화 Chrome 확장",
    stack: "WXT, Manifest V3, Chrome DevTools Protocol",
    result: "고객 환경의 네트워크 요청과 콘솔 로그를 HAR와 zip 하나로 남기는 원격 대응 도구를 Chrome 웹 스토어에 공개했습니다.",
    href: "#project",
  },
  {
    id: "android-summary",
    title: "삐약삐약 안드로이드 앱 운영과 2차 개발",
    stack: "Kotlin, KMM, WebView, Jenkins",
    result: "1.0.0.0부터 1.0.2.4까지 운영하고 구글플레이 배포를 자동화했습니다.",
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
        id: "orca",
        preview: { src: "/videos/kurimanju-office-16x9.gif", alt: "쿠리만쥬 오피스 소개 영상의 미리보기 GIF. 누르면 /office로 이동합니다." },
        images: [
          { src: "/images/work/orca-handbook.webp", alt: "쿠리만쥬 오피스 운영 수첩. 봇별 담당과 같이 일하는 규칙, 자동화 일정을 한 장에 정리했습니다." },
          { src: "/images/work/orca-library.webp", alt: "봇들이 만든 보고서를 모아 둔 만쥬 도서관 화면" },
        ],
        title: "Orca 봇을 활용한 AI Workflow 구성",
        stack: "Orca, Claude Code(Skills), Sentry MCP, Jira REST API, pnpm audit, ego-browser",
        result: "역할별 봇이 그룹 대화방 4곳에서 일하고 정기 자동화 9개가 봇을 깨웁니다",
        detailLink: { label: "자세히 보기", href: "/office" },
        bullets: [
          { text: "이슈 처리, 검수, 의존성 점검, 리뷰 요청, 보고는 담당이 다른 반복 업무인데 단계가 바뀔 때마다 제가 직접 일을 넘겼습니다." },
          {
            text: "흐름을 단계로 나누고 단계마다 맡을 봇과 사람이 승인할 지점을 먼저 정했습니다.",
            subs: [
              "되돌릴 수 없는 삭제, 비용이 드는 일, 외부 게시, 운영 배포와 원격 푸시만 제 승인을 거칩니다. 그 밖의 일은 봇이 마무리까지 처리합니다.",
              "봇 하나는 폴더 하나입니다. SOUL.md에 정체와 일하는 방식을, MEMORY.md에 제 지시를 날짜와 출처를 붙여 쌓아 다음 대화에서도 같은 기준으로 일하게 했습니다.",
              "반복 절차는 스킬로 고정했습니다. 이슈 해결 스킬은 브라우저 검증이 하나라도 실패하면 PR을 만들지 않습니다.",
            ],
          },
          {
            text: "기획자, 개발자, 테스터, 보안관, 집배원, 사서, 관리인 봇이 일을 나눕니다.",
            subs: [
              "개발자 봇은 이슈마다 워커를 띄워 구현, 브라우저 검증, PR, 개발·검수 배포까지 진행하고 테스터 봇이 검수 환경에서 다시 확인합니다. 결함이 나오면 재현 절차를 붙여 개발자 봇에게 돌려보냅니다.",
              "그룹방에서는 부른 봇이나 담당 봇 하나만 답합니다. 작업 무게에 따라 모델도 나눠 메시지 하나에 여러 봇이 답하던 낭비를 줄였습니다.",
            ],
          },
          {
            text: "이슈 등록, 구현, 리뷰 요청, 배포 절차를 Claude Code 스킬 38개로 만들어 설치 패키지로 사내에 공유했습니다(2026.10). 그중 19개를 업무 7단계에 연결했고 팀원들도 설치해 씁니다.",
            subs: [
              "직접 만든 측정 도구로 보면 AI가 생성한 코드 비중은 목표 60%를 넘은 65.6%입니다. 처리한 이슈의 95.6%에 AI를 썼습니다.",
            ],
          },
          { text: "기획자용 디자인 MCP에 화면 518개, CSS 클래스 3,012종, 디자인 토큰 624개를 담았습니다. 기획자가 실제 클래스와 토큰으로 AI 시안을 그립니다." },
        ],
      },
      {
        id: "sentry",
        images: [
          { src: "/images/work/sentry-weekly.webp", alt: "Sentry 주간 요약 메일. 에러를 P0부터 P3까지 등급으로 나눠 보여 줍니다." },
        ],
        title: "Sentry 수집 기준 재설계와 에러 트리아지 자동화",
        stack: "@sentry/nextjs, @sentry/react, React ErrorBoundary, Python, Claude API",
        result: "앱 3개에 수집 기준 적용, 2026.08 말부터 주간 보고를 사람 손 없이 발송, 집계 편향 약 14% 보정",
        bullets: [
          {
            text: "모든 JS 오류를 모으자 고객에게 영향을 준 에러가 묻히고 알림이 넘쳤습니다(alert fatigue). 그래서 수집 기준을 다시 설계하고 보고까지 만들었습니다.",
            subs: [
              "beforeSend에서 흰 화면 에러와 API 5xx만 남겼습니다. fingerprint로 같은 API 에러를 묶고 이벤트마다 고객사 태그를 달아 CS 문의 때 바로 찾게 했습니다. ErrorBoundary에서 잡은 렌더링 에러에는 componentStack을 함께 남겼습니다. 앱 3개에 적용했습니다.",
              "매주 목요일 7일치 에러를 발생량, 영향받은 사용자 수, 5xx 여부로 P0~P3로 나눠 메일로 보냅니다. 새로 생긴 이슈는 따로 표시합니다. 등급은 코드가 정하고 원인 추정 문장만 Claude가 씁니다. 요약이 실패해도 규칙으로 만든 문장으로 발송합니다.",
              "Sentry의 발생 횟수는 누적값이라 일별 데이터를 합산했습니다. 진행 중인 당일은 뺐습니다. 매주 약 14% 적게 집계되던 편향을 막았습니다.",
              "요약 호출 지연으로 생기던 발송 누락을 고쳐 2026년 8월 말부터 사람 손을 거치지 않고 매주 발송하고 있습니다.",
            ],
          },
        ],
      },
      {
        id: "cve",
        images: [
          { src: "/images/work/cve-report.webp", alt: "CVE 감시 보고 메일. 새로 해당하는 취약점과 판정을 구성요소별로 보여 줍니다." },
          { src: "/images/work/sbom-report.webp", alt: "SBOM 도입 보고서. 앱 4개의 구성요소 수와 생성 방식을 정리했습니다." },
        ],
        title: "매일 새 CVE를 확인해 메일로 알리는 취약점 감시 시스템",
        stack: "Python, CVE JSON 5, pnpm, Claude Code CLI, Dependency-Track, GitHub Actions",
        result: "앱 4개의 SBOM을 만들고 매일 새 CVE와 대조, 2026.11부터 운영",
        bullets: [
          {
            text: "새 취약점은 매일 공개되는데 프론트엔드 저장소에는 구성요소가 많이 설치돼 있어 사람이 일일이 확인하기 어려웠습니다. 우리 서비스에 해당하는 취약점만 골라 파트에 메일로 알리는 시스템을 설계했습니다. (2026.11~)",
            subs: [
              "pnpm sbom으로 앱 4개의 SBOM을 CycloneDX 1.6 형식으로 만들었습니다. 앱마다 구성요소 1,879~2,293개를 끊어진 참조 없이 담았습니다.",
              "매일 cve.org의 CVE JSON 5 변경분을 받아 pnpm 잠금 파일의 설치 버전과 대조합니다. 결과는 영향 있음, 확인 필요, 범위 밖으로 나눕니다. 이름만 같은 다른 생태계의 제품은 걸러 냅니다.",
              "의존성 목록을 외부 조회 서비스로 보내지 않도록 CVE 변경분을 내려받아 사내에서 버전을 대조합니다. 하루를 건너뛰어도 마지막으로 확인한 시점부터 이어받습니다.",
              "CVSS 7.0 이상은 Claude가 읽기 전용으로 소스를 확인해 실제 사용 여부와 근거를 적습니다. 영향 판정은 버전 대조 결과만 따릅니다.",
              "처음에는 15건을 한 번에 맡겨 25분 제한을 넘겼습니다. 구성요소별로 나눠 병렬로 실행하자 40초 안팎으로 줄었습니다.",
              "파트원은 메일에서 새로 해당하는 취약점과 사용 여부, 올려야 할 버전을 확인합니다. 이미 알린 취약점은 판정이 더 심각해졌을 때만 다시 알립니다.",
            ],
          },
          {
            text: "감시에 앞서 보안 이슈 259건을 소스와 대조하고 4xx 응답 43,083건을 전수조사해 우선순위 근거를 만들었습니다.",
            subs: [
              "4xx의 80.5%가 취약점 스캐너의 404임을 밝혀 실제 계정 탈취 시도와 구분했습니다. 조직은 이 보고서로 보안 작업 순서를 정했습니다.",
              "외부 보안 점검(DAST) 지적 82건 중 74건을 조치하고 남은 8건은 담당 부서로 넘겼습니다.",
              "CSP를 Report-Only로 먼저 배포하는 단계적 적용, X-Content-Type-Options: nosniff, 오픈 리다이렉트 검증을 도입했습니다. CSP 영향은 배포 전에 Chrome DevTools Protocol로 응답 헤더를 주입해 확인했습니다. 이 방법은 팀 절차로 남겼습니다.",
              "민감정보를 콘솔에 찍던 67개 파일은 하나씩 고치지 않고 빌드 단계에서 일괄 제거해 레거시 번들 233개에 적용했습니다.",
            ],
          },
        ],
      },
      {
        id: "code-review",
        images: [
          { src: "/images/work/review-architecture.webp", alt: "AI PR 코드리뷰 서버의 구성도. Bitbucket 웹훅을 받아 Claude CLI가 리뷰하고 실패하면 Ollama가 대신합니다." },
        ],
        title: "AI PR 코드리뷰 시스템",
        stack: "NestJS, TypeScript, Claude Code CLI, Ollama, PostgreSQL, React 19, TanStack Query",
        result: "사내망 Bitbucket Server 9에 붙인 AI PR 리뷰 서버, 전사에서 사용",
        bullets: [
          { text: "사내망에 설치한 Bitbucket Server 9을 쓰고 있어 CodeRabbit이나 Dependabot 같은 외부 SaaS를 연동할 수 없었습니다. 그래서 필요한 도구를 사내망 안에서 직접 만들었습니다. 10년 넘게 쌓인 서비스를 급히 이관한 뒤 결함 이슈가 수천 건 쌓였습니다. 리뷰 없이 승인만 누르고 머지되는 PR이 생겼습니다." },
          {
            text: "리뷰 서버를 직접 구현했습니다.",
            subs: [
              "Bitbucket 웹훅으로 PR 이벤트를 받는 NestJS 서버입니다. Claude Code CLI가 팀 컨벤션 문서와 같은 저장소의 과거 리뷰를 참고해 인라인 코멘트를 남깁니다.",
              "변경 규모, 핵심 경로, 테스트 부재 등 7가지 기준으로 위험한 PR을 가려 영향도를 100점 만점으로 계산하고 기준(기본 70점) 이상이면 NEEDS_WORK로 표시합니다.",
              "Claude 호출이 두 번 실패하면 Ollama 모델이 대신 리뷰합니다.",
            ],
          },
          {
            text: "전사로 퍼져 쓰였습니다. 반복되던 컨벤션 지적은 자동 리뷰가 맡습니다. 리뷰어는 로직 검토에 집중합니다.",
            subs: [
              "AI를 부르기 전에 정규식 사전 검사를 두어 PR 60건에 남아 있던 병합 충돌 표시 737곳을 걸러냈습니다.",
              "지적이 없는 PR 389건(47.1%)은 자동 승인해 리뷰어가 로직 검토에 집중하게 했습니다.",
              "저장소 18곳에서 리뷰 1,772건을 수행해 결함 4,861건(P1 1,644건)을 찾았습니다. 월간 리뷰 수는 4개월 만에 4.4배가 됐습니다.",
            ],
          },
        ],
      },
      {
        id: "daouoffice",
        images: [
          { src: "/images/work/daou-approval.webp", alt: "다우오피스 4.0 전자결재 문서 작성 화면" },
          { src: "/images/work/daou-board.webp", alt: "다우오피스 4.0 게시판 글쓰기 화면" },
        ],
        title: "다우오피스 4.0 프론트엔드 아키텍처와 대시보드",
        stack: "Next.js(App Router), TypeScript, Jotai, TanStack Query, Turborepo, Storybook, ECharts",
        result: "Backbone.js 레거시 번들 233개를 React 모노레포로 단계적으로 이관하고 릴리스 41건과 담당 이슈 1,545건 중 1,497건을 처리했습니다.",
        bullets: [
          {
            text: "Backbone.js 기반 3.0에서 React 모노레포 4.0으로 옮기며 여러 서비스를 스크립트로 불러오는 구조가 됐습니다.",
            subs: [
              "3.0은 레거시 번들이 233개였습니다. 어드민 설정 페이지 80여 개와 대시보드 가젯이 번들 하나에 얽혀 의존성 충돌이 잦았습니다. 빌드도 오래 걸렸습니다. 권한을 페이지마다 따로 관리해 새 메뉴를 추가할 때마다 처리가 누락됐습니다.",
              "전부 새로 쓰기는 어려워 기존 화면을 유지하면서 단계적으로 옮겼습니다. pnpm Workspace와 Turborepo로 모노레포를 구성하고 가젯 40여 개를 각각 독립 패키지로 분리해 변경된 패키지만 다시 빌드하는 증분 빌드 구조를 만들었습니다. 설정 페이지의 레이아웃, 훅, 권한 처리는 한 패턴으로 통일했습니다.",
              "가젯 단위로 개발하고 검증합니다. 새 설정 페이지를 만들면 권한 처리가 함께 붙습니다.",
            ],
          },
          { text: "사용자가 가젯을 드래그해서 배치하는 대시보드와 GNB, SNB 내비게이션을 새로 만들었습니다. 차트는 ECharts로 바꾸며 레거시 차트 로직을 함께 옮겼습니다. 여러 화면에서 쓰는 컴포넌트는 Radix UI 기반으로 공유 패키지에 모았습니다." },
          {
            text: "임직원포탈이 무겁다는 피드백은 측정으로 원인을 좁혔습니다.",
            subs: [
              "메모리 누수인지 리소스 문제인지 알 수 없어 홈과 메일함을 10회 오가며 힙 스냅샷을 비교해 누수가 아님을 먼저 확인했습니다.",
              "모든 화면의 공통 리소스를 줄 단위로 분석해 통합설정 iframe을 두 번 불러오던 6.35MB를 찾아 제거했습니다(웹 성능 최적화).",
              "리소스 URL에 revision 버전을 붙이는 캐시 버스팅과 Nginx Cache-Control 정리로 배포마다 캐시가 무효화되도록 바꿨습니다. 배포 뒤 구버전이 남던 문제를 해결했습니다.",
            ],
          },
          { text: "안드로이드에서 ViewModel로 화면과 로직을 나누던 기준을 웹에도 가져왔습니다. 로직은 커스텀 훅, Jotai, TanStack Query로 분리했습니다." },
          { text: "Jenkins 스테이징 빌드의 캐시 무효화 단계를 8.1분에서 1.2분으로 줄였습니다." },
          { text: "4.0.3부터 4.5.6.2까지 릴리스 41건을 맡았습니다. 2026년에는 정기 릴리스 22개 버전에 이슈 514건을 실었습니다." },
        ],
      },
      {
        id: "ux",
        title: "사용자 경험(UX) 개선",
        stack: "React, Skeleton UI, iframe 캐시, 지연 로딩, CSS 비동기 로딩",
        result: "홈 가젯 17종의 대기 화면 깜빡임을 없애고 통합설정 iframe 문서 재로드를 1회에서 0회로 줄였습니다",
        bullets: [
          {
            text: "사용자가 빈 화면과 깜빡임을 보지 않도록 화면 전환과 대기 경험을 고쳤습니다(체감 성능).",
            subs: [
              "레거시 화면을 바꿀 때 빈 화면이 먼저 보여 Skeleton UI 공통 함수를 만들어 주요 화면과 레이아웃에 적용했습니다. 외부 CSS에 의존하지 않도록 인라인으로 넣었습니다.",
              "홈 가젯 17종은 데이터를 다시 불러올 때마다 대기 화면이 번쩍여 이전 내용을 유지한 채 갱신되게 했습니다. 메일 목록도 탭을 바꿀 때 전체를 덮던 스켈레톤 범위를 줄이고 이전 목록을 남겼습니다.",
              "통합설정 iframe 중 방문한 3개를 캐시해 메뉴로 돌아올 때 문서 재로드를 1회(리소스 224개, 28.5MB 재파싱)에서 0회로 줄였습니다. 에디터 지연 로딩과 CSS 비동기 로딩도 적용했습니다.",
            ],
          },
          { text: "잘못된 경로로 들어오면 빈 화면 대신 홈으로 보내도록 했습니다." },
          { text: "웹메일 신규 화면(커밋 211건), 기념일 축하 표시 공통 기반, 프로필 사진 확대 뷰어 공통 컴포넌트, 보고자 카드 UI 등 사용성 개선 과제의 화면을 개발했습니다." },
        ],
      },
      {
        id: "hiring",
        title: "채용·온보딩 신규 서비스 풀스택 개발",
        stack: "Next.js, TypeScript, Spring Boot 3",
        result: "화면 4종과 AI 기능 3종을 혼자 만들고 첫 마일스톤(M0)을 마쳤습니다",
        bullets: [
          { text: "사내 신규 서비스의 프론트엔드와 Spring Boot 3 백엔드를 혼자 맡아 화면 4종과 AI 기능 3종을 만들고 첫 마일스톤(M0)을 마쳤습니다. 커밋은 프론트엔드 195건, 백엔드 127건입니다." },
        ],
      },
      {
        id: "legacy-incident",
        title: "레거시 화면 오류 해소와 운영 장애 원인 규명",
        stack: "JavaScript, ego lite, Playwright, Notwork, Grafana, Backbone, Next.js",
        result: "고객사 하루 3,399건 뜨던 오류 화면 제거, 실제 앱 점검 18건 통과",
        bullets: [
          {
            text: "서버는 200으로 정상 응답하는데 고객사 4곳에서 하루 3,399건 오류 화면이 떴습니다. 같은 시기 이관 핫픽스 뒤에는 캘린더와 전자결재 장애로 140개사 353명이 영향을 받았습니다.",
            subs: [
              "오류 화면은 레거시 프론트에 추가한 렌더 가드가 띄우고 있었습니다. Playwright로 세션 응답을 바꾸고 청크 요청을 막아 증상을 하나씩 재현하고 Grafana 운영 로그와 비교해 원인을 분리했습니다. 요즘은 ego lite로 실제 브라우저를 직접 조작하며 재현합니다.",
              "레거시 렌더 가드가 정상 화면을 빈 화면으로 오판하는(false positive) 경로가 세 가지였습니다. 판정을 다듬는 대신 오류 화면 자동 이동을 제거했고 실제 앱 점검 18건을 통과했습니다. 이후 흰 화면 장애 유형 6가지를 정리해 함께 고쳤습니다.",
              "원인을 찾는 과정에서 데이터를 재직렬화할 때 19자리 숫자가 오염되는 잠복 결함도 발견했습니다.",
            ],
          },
          {
            text: "운영 이슈는 브라우저 자동화 도구 ego lite와 버그 구간을 녹화하는 Chrome 확장 Notwork를 AI와 함께 써서 원인을 더 빨리 찾습니다.",
          },
          {
            text: "운영할 때 지키려는 방식은 두 가지입니다.",
            subs: [
              "재현으로 원인을 찾습니다. 오류 화면은 Playwright로 세션 응답을 바꾸고 청크 요청을 막아 재현했습니다. 요즘은 ego lite로 실제 브라우저를 직접 조작해 재현합니다.",
              "고객사 단위로 이슈를 모읍니다. Sentry 이벤트마다 고객사 태그를 달아 CS 문의가 오면 그 고객사의 에러를 바로 찾습니다.",
            ],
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
        images: [
          { src: "/images/work/bbiyak.webp", alt: "삐약삐약 앱 소개 이미지" },
        ],
        title: "삐약삐약 안드로이드 앱 운영과 2차 개발",
        stack: "Kotlin, KMM, WebView, Jenkins",
        result: "1.0.0.0부터 1.0.2.4까지 운영하고 구글플레이 배포를 자동화했습니다.",
        bullets: [
          { text: "웹과 네이티브를 오가는 화면을 WebView 브리지로 연결했습니다. Android와 iOS에 따로 있던 비즈니스 로직은 KMM으로 통합했습니다." },
          { text: "구글플레이 배포를 Jenkins 파이프라인으로 자동화해 출시노트까지 트랙별로 올라가게 했습니다." },
        ],
      },
    ],
  },
];


/** 기술 세 축. 근거는 이력서 v37과 v36의 사실만 쓴다. */
export const skillAxes: SkillAxis[] = [
  {
    label: "프론트엔드 능력",
    points: [
      "Backbone 레거시를 React 모노레포로 단계 이관했습니다. 가젯 40여 개를 독립 패키지로 나눠 증분 빌드가 되게 했습니다.",
      "느리다는 피드백은 힙 스냅샷을 10회 비교해 누수가 아님을 확인한 뒤 리소스를 줄 단위로 분석합니다. 운영 장애는 재현해서 원인을 가립니다. 지난 사례는 Playwright로, 요즘은 ego lite로 실제 브라우저를 직접 조작해 재현합니다.",
      "Sentry와 Grafana로 고객사 단위 운영 이슈를 추적합니다.",
    ],
    tools: "TypeScript, React, Next.js(App Router), Jotai, TanStack Query, Radix UI, Storybook, ECharts, Backbone.js, ego lite, Vitest, Jest, Playwright, pnpm, Turborepo, Docker, Kubernetes, Nginx, Sentry, Grafana",
  },
  {
    label: "안드로이드 이해도",
    points: [
      "삐약삐약 안드로이드 앱을 1.0.0.0부터 1.0.2.4까지 운영하고 2차 개발을 했습니다.",
      "웹과 네이티브를 오가는 화면을 WebView 브리지로 연결했습니다. Android와 iOS에 따로 있던 비즈니스 로직은 KMM으로 통합했습니다. 구글플레이 배포는 Jenkins로 자동화했습니다.",
      "ViewModel로 화면과 로직을 나누던 기준을 웹의 커스텀 훅과 상태 관리로 이어 씁니다.",
    ],
    tools: "Android(Kotlin, KMM), WebView, Jenkins, Electron",
  },
  {
    label: "AI 활용 능력",
    points: [
      "외부 도구를 붙일 수 없는 사내망에 AI 코드리뷰 서버와 CVE 감시, Sentry 주간 보고를 직접 만들어 운영합니다. 등급과 영향 판정은 코드가 하고 Claude는 설명 문장과 사용 여부 확인에 씁니다.",
      "Orca 위에 역할별 봇 일곱을 두어 이슈 처리부터 검수와 보고까지 나눠 맡기고, 팀에는 Claude Code 스킬 패키지와 기획자용 디자인 MCP로 나눴습니다.",
      "ego lite와 Notwork를 AI와 함께 써서 운영 이슈의 원인을 더 빨리 찾습니다.",
    ],
    tools: "Claude Code(Skills, Hooks), MCP, Orca, Claude API, Ollama, NestJS",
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
