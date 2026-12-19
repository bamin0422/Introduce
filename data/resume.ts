/** 사이트 내용의 기준은 이력서 v37(2026-12-18)입니다. 여기에 없는 사실과 숫자는 넣지 않습니다. */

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
  "외부 도구를 붙이기 어려운 사내망에서는 필요한 도구를 직접 만들어 팀에 나눴습니다. AI 코드리뷰와 취약점 감시, 업무 자동화 도구가 그렇게 나왔습니다.",
];

/** About me 아래 "이렇게 배우고 일합니다" 블록. 근거는 이력서 v36의 사실만 쓴다. */
export const HOW_I_WORK: { label: string; text: string }[] = [
  {
    label: "재현부터 만듭니다",
    text: "원인을 모르는 장애는 추측으로 고치기 전에 재현할 방법부터 만듭니다. 오류 화면은 Playwright로 세션 응답을 바꿔서, 첨부 드롭은 실제 Chrome 드래그 로그로, CSP 영향은 CDP로 응답 헤더를 주입해 배포 전에 재현했습니다.",
  },
  {
    label: "측정으로 가설을 가릅니다",
    text: "느리다는 피드백은 홈과 메일함을 10회 오가며 힙을 재서 누수가 아님을 확인한 뒤 공통 리소스를 줄 단위로 봤습니다. 두 번 불러오던 6.35MB도 이렇게 찾았습니다.",
  },
  {
    label: "배운 개념을 옮깁니다",
    text: "안드로이드 ViewModel의 화면과 로직 분리는 웹의 커스텀 훅, Jotai, TanStack Query로 이었습니다. Electron으로 장비 통신을 보여 주는 데스크톱 앱 Dr. Serial을 만들었습니다.",
  },
  {
    label: "판정은 코드가 합니다",
    text: "Sentry 등급과 CVE 영향 판정은 코드 규칙이 정합니다. Claude는 원인 추정과 설명 문장만 씁니다.",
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
    image: { src: "/videos/kurimanju-office-poster.webp", alt: "쿠리만쥬 오피스 소개 영상의 정지 화면" },
    wide: true,
  },
  {
    id: "daouoffice",
    title: "다우오피스 3.0 → 4.0 프론트엔드 구축 및 운영",
    stack: "Next.js, TypeScript, Jotai, TanStack Query, Turborepo, Playwright, Grafana",
    result:
      "Backbone 레거시 번들 233개를 모노레포로 단계 이관, 릴리스 41건, 담당 이슈 1,545건 중 1,497건 종결, 고객사 하루 3,399건 뜨던 오류 화면 제거, 웹메일 React 전환 결함 44건 처리",
    href: "#daouoffice",
  },
  {
    id: "sentry",
    title: "Sentry 도입과 주간 에러 보고",
    stack: "@sentry/nextjs, React ErrorBoundary, Python, Claude API",
    result:
      "모든 JS 오류를 모았더니 고객에게 영향을 준 에러가 묻혔습니다. 흰 화면 에러와 API 5xx만 남기고 매주 목요일 7일치 에러를 등급별로 나눠 메일로 보냅니다.",
    href: "#sentry",
    metrics: [
      { value: "앱 3개", label: "수집 기준 적용" },
      { value: "6주 연속", label: "주간 보고 누락 없음" },
      { value: "약 14%", label: "집계 편향 보정" },
      { value: "P0~P3", label: "등급 자동 분류" },
    ],
    emphasis: true,
  },
  {
    id: "cve",
    title: "취약점 감시와 AI 코드리뷰",
    stack: "NestJS, Claude Code CLI, CVE JSON 5, pnpm, Dependency-Track",
    result: "설치 구성요소 2,000개 가까이를 매일 새 CVE와 대조해 메일로 알립니다. Bitbucket 웹훅으로 받은 PR에는 AI가 인라인 댓글을 답니다. AI 리뷰 서버는 전사에서 쓰입니다.",
    href: "#cve",
  },
  {
    id: "notwork",
    title: "QC와 고객지원을 위한 버그 구간 녹화 Chrome 확장",
    stack: "WXT, Manifest V3, Chrome DevTools Protocol",
    result: "고객 환경의 요청, 응답, 콘솔을 zip 하나로 남기는 원격 대응 도구. Chrome 웹 스토어에 공개했습니다.",
    href: "#project",
  },
  {
    id: "android-summary",
    title: "삐약삐약 안드로이드 앱 운영과 2차 개발",
    stack: "Kotlin, KMM, WebView, Jenkins",
    result: "1.0.0.0부터 1.0.2.4까지 운영, 구글플레이 배포 자동화",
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
          { text: "이슈 등록, 구현, 리뷰 요청, 배포 절차를 Claude Code 스킬로 만들어 설치 패키지로 사내에 공유했습니다. 팀원들도 설치해 씁니다." },
          { text: "기획자용 디자인 MCP에 화면 518개, CSS 클래스 3,012종, 디자인 토큰 624개를 담았습니다. 기획자가 실제 클래스와 토큰으로 AI 시안을 그립니다." },
        ],
      },
      {
        id: "sentry",
        title: "Sentry 직접 도입과 수집 기준·주간 보고 고도화",
        stack: "@sentry/nextjs, @sentry/react, React ErrorBoundary, Python, Claude API",
        result: "앱 3개에 수집 기준 적용, 주간 보고 6주 연속 누락 없이 발송, 집계 편향 약 14% 보정",
        bullets: [
          {
            text: "팀에 Sentry를 처음 도입했지만 모든 JS 오류를 모으자 고객에게 영향을 준 에러가 묻히고 알림이 넘쳤습니다. 수집 기준과 보고까지 제가 직접 고도화했습니다.",
            subs: [
              "beforeSend에서 흰 화면 에러와 API 5xx만 남겼습니다. fingerprint로 같은 API 에러를 묶고 이벤트마다 고객사 태그를 달아 CS 문의 때 바로 찾게 했습니다. ErrorBoundary에서 잡은 렌더링 에러에는 componentStack을 함께 남겼습니다. 앱 3개에 적용했습니다.",
              "매주 목요일 7일치 에러를 발생량, 영향받은 사용자 수, 5xx 여부로 P0~P3로 나눠 메일로 보냅니다. 새로 생긴 이슈는 따로 표시합니다. 등급은 코드가 정하고 원인 추정 문장만 Claude가 씁니다. 요약이 실패해도 규칙으로 만든 문장으로 발송합니다.",
              "Sentry의 발생 횟수는 누적값이라 일별 데이터를 합산했습니다. 진행 중인 당일은 뺐습니다. 매주 약 14% 적게 집계되던 편향을 막았습니다.",
              "발송 누락을 고쳐 6주 연속 누락 없이 발송했습니다.",
            ],
          },
        ],
      },
      {
        id: "cve",
        title: "매일 새 CVE를 확인해 메일로 알리는 취약점 감시 시스템",
        stack: "Python, CVE JSON 5, pnpm, Claude Code CLI, Dependency-Track, GitHub Actions",
        result: "설치 구성요소 2,000개 가까이를 매일 새 CVE와 대조, 2026.11부터 운영",
        bullets: [
          {
            text: "새 취약점은 매일 공개되는데 프론트엔드 저장소에는 구성요소가 2,000개 가까이 설치돼 있어 사람이 일일이 확인하기 어려웠습니다. 우리 서비스에 해당하는 취약점만 골라 파트에 메일로 알리는 시스템을 설계했습니다. (2026.11~)",
            subs: [
              "매일 cve.org의 변경분을 받아 pnpm 잠금 파일의 설치 버전과 대조합니다. 결과는 영향 있음, 확인 필요, 범위 밖으로 나눕니다. 이름만 같은 다른 생태계의 제품은 걸러 냅니다.",
              "의존성 목록을 외부 조회 서비스로 보내지 않도록 변경분을 내려받아 사내에서 대조합니다. 하루를 건너뛰어도 마지막으로 확인한 시점부터 이어받습니다.",
              "CVSS 7.0 이상은 Claude가 읽기 전용으로 소스를 확인해 실제 사용 여부와 근거를 적습니다. 영향 판정은 버전 대조 결과만 따릅니다.",
              "처음에는 15건을 한 번에 맡겨 25분 제한을 넘겼습니다. 구성요소별로 나눠 병렬로 실행하자 40초 안팎으로 줄었습니다.",
              "파트원은 메일에서 새로 해당하는 취약점과 사용 여부, 올려야 할 버전을 확인합니다. 이미 알린 취약점은 판정이 더 심각해졌을 때만 다시 알립니다.",
            ],
          },
          {
            text: "감시에 앞서 보안 이슈 259건을 소스와 대조하고 4xx 응답 43,083건을 전수조사해 우선순위 근거를 만들었습니다.",
            subs: [
              "4xx의 80.5%가 스캐너의 404임을 밝혀 실제 계정 탈취 시도와 구분했습니다. 조직은 이 보고서로 보안 작업 순서를 정했습니다.",
              "CSP Report-Only, nosniff, 리다이렉트 검증을 도입했습니다. CSP 영향은 배포 전에 Chrome DevTools Protocol로 응답 헤더를 주입해 확인했습니다. 이 방법은 팀 절차로 남겼습니다.",
              "민감정보를 콘솔에 찍던 67개 파일은 하나씩 고치지 않고 빌드 단계에서 일괄 제거해 레거시 번들 233개에 적용했습니다.",
            ],
          },
        ],
      },
      {
        id: "code-review",
        title: "AI PR 코드리뷰 시스템",
        stack: "NestJS, TypeScript, Claude Code CLI, Ollama, PostgreSQL, React 19, TanStack Query",
        result: "사내망 Bitbucket Server 9에 붙인 AI PR 리뷰 서버, 전사에서 사용",
        bullets: [
          { text: "사내망 설치형 Bitbucket Server 9을 쓰고 있어 CodeRabbit 같은 외부 도구를 붙일 수 없었습니다. 10년 넘게 쌓인 서비스를 급히 이관한 뒤 결함 이슈가 수천 건 쌓였습니다. 리뷰 없이 승인만 누르고 머지되는 PR이 생겼습니다." },
          {
            text: "리뷰 서버를 직접 구현했습니다.",
            subs: [
              "Bitbucket Server 9 웹훅으로 PR 이벤트를 받는 NestJS 서버입니다. Claude Code CLI가 프로젝트 컨벤션 문서와 같은 저장소의 과거 리뷰를 참고해 인라인 댓글을 남깁니다.",
              "변경 규모, 핵심 경로, 테스트 부재 등 7가지 위험 기준으로 영향도를 100점 만점으로 계산하고 기준(기본 70점) 이상이면 NEEDS_WORK로 표시합니다.",
              "Claude 호출이 두 번 실패하면 Ollama 모델이 대신 리뷰합니다.",
            ],
          },
          { text: "전사로 퍼져 쓰였습니다. 반복되던 컨벤션 지적은 자동 리뷰가 맡습니다. 리뷰어는 로직 검토에 집중합니다." },
        ],
      },
      {
        id: "daouoffice",
        title: "다우오피스 4.0 프론트엔드 아키텍처와 대시보드",
        stack: "Next.js(App Router), TypeScript, Jotai, TanStack Query, Turborepo, Storybook, ECharts",
        result: "Backbone 레거시 번들 233개를 React 모노레포로 단계 이관, 릴리스 41건, 담당 이슈 1,545건 중 1,497건 종결",
        bullets: [
          {
            text: "Backbone 기반 3.0에서 React 모노레포 4.0으로 옮기며 여러 서비스를 스크립트로 불러오는 구조가 됐습니다.",
            subs: [
              "3.0은 레거시 번들이 233개였습니다. 어드민 설정 페이지 80여 개와 대시보드 가젯이 번들 하나에 얽혀 의존성 충돌이 잦았습니다. 빌드도 오래 걸렸습니다. 권한을 페이지마다 따로 관리해 새 메뉴를 추가할 때마다 처리가 누락됐습니다.",
              "전부 새로 쓰기는 어려워 기존 화면을 유지하면서 단계적으로 옮겼습니다. pnpm Workspace와 Turborepo로 모노레포를 구성하고 가젯 40여 개를 각각 독립 패키지로 분리했습니다. 설정 페이지의 레이아웃, 훅, 권한 처리는 한 패턴으로 통일했습니다.",
              "수정한 패키지만 다시 빌드하고 가젯 단위로 개발하고 검증합니다. 새 설정 페이지를 만들면 권한 처리가 함께 붙습니다.",
            ],
          },
          { text: "사용자가 가젯을 드래그해서 배치하는 대시보드와 GNB, SNB 내비게이션을 새로 만들었습니다. 차트는 ECharts로 바꾸며 레거시 차트 로직을 함께 옮겼습니다. 여러 화면에서 쓰는 컴포넌트는 Radix UI 기반으로 공유 패키지에 모았습니다." },
          {
            text: "임직원포탈이 무겁다는 피드백은 측정으로 원인을 좁혔습니다.",
            subs: [
              "메모리 누수인지 리소스 문제인지 알 수 없어 홈과 메일함을 10회 오가며 힙을 재 누수가 아님을 먼저 확인했습니다.",
              "모든 화면의 공통 리소스를 줄 단위로 분석해 통합설정 iframe을 두 번 불러오던 6.35MB를 찾아 제거했습니다.",
              "리소스에 revision 버전을 붙이고 Nginx Cache-Control을 정리해 배포 뒤 구버전이 남던 문제를 해결했습니다. 배포마다 캐시가 무효화됩니다.",
            ],
          },
          { text: "안드로이드에서 ViewModel로 화면과 로직을 나누던 기준을 웹에도 가져왔습니다. 로직은 커스텀 훅, Jotai, TanStack Query로 분리했습니다." },
          { text: "4.0.3부터 4.5.6.2까지 릴리스 41건을 맡았습니다." },
        ],
      },
      {
        id: "legacy-incident",
        title: "레거시 화면 오류 해소와 운영 장애 원인 규명",
        stack: "JavaScript, Playwright, ego lite, Notwork, Grafana, Backbone, Next.js",
        result: "고객사 하루 3,399건 뜨던 오류 화면 제거, 실제 앱 점검 18건 통과",
        bullets: [
          {
            text: "서버는 200으로 정상 응답하는데 고객사 4곳에서 하루 3,399건 오류 화면이 떴습니다. 같은 시기 이관 핫픽스 뒤에는 캘린더와 전자결재 장애로 140개사 353명이 영향을 받았습니다.",
            subs: [
              "오류 화면은 레거시 프론트에 추가한 렌더 가드가 띄우고 있었습니다. Playwright로 세션 응답을 바꾸고 청크 요청을 막아 증상을 하나씩 재현하고 Grafana 운영 로그와 비교해 원인을 분리했습니다.",
              "렌더 가드가 정상 화면을 빈 화면으로 오판하는 경로가 세 가지였습니다. 판정을 다듬는 대신 오류 화면 자동 이동을 제거했고 실제 앱 점검 18건을 통과했습니다.",
              "원인을 찾는 과정에서 데이터를 재직렬화할 때 19자리 숫자가 오염되는 잠복 결함도 발견했습니다.",
            ],
          },
          {
            text: "운영 이슈는 브라우저 자동화 도구 ego lite와 버그 구간을 녹화하는 Chrome 확장 Notwork를 AI와 함께 써서 원인을 더 빨리 찾습니다.",
          },
          {
            text: "운영할 때 지키려는 방식은 세 가지입니다.",
            subs: [
              "재현으로 원인을 찾습니다. 오류 화면은 세션 응답을 바꿔서, 첨부 드롭은 실제 Chrome 드래그 로그로 재현합니다.",
              "고객사 단위로 이슈를 모읍니다. Sentry 이벤트마다 고객사 태그를 달아 CS 문의가 오면 그 고객사의 에러를 바로 찾습니다.",
              "리오픈된 이슈는 코드를 고치기 전에 이전 수정이 릴리스 브랜치에 머지됐는지, 서버가 내려주는 번들에 들어 있는지부터 확인합니다. 번들이 구버전이면 코드를 고치지 않고 다시 배포합니다.",
            ],
          },
        ],
      },
      {
        id: "webmail",
        title: "신규 웹메일 품질 안정화와 릴리스 QC",
        stack: "React, TypeScript, Radix UI, TanStack Query, Vitest, Playwright",
        result: "결함 44건 처리, 결함 아님 10건 중 5건이 실제 결함, 메일 목록 테스트 126개 복구",
        bullets: [
          {
            text: "JSP 웹메일을 하네스 엔지니어링으로 React로 전환하면서 레거시에 있던 가드와 데이터 계약이 빠져 결함이 몰렸습니다. 일부는 테스트용 합성 이벤트로 재현되지 않아 여러 번 리오픈됐습니다.",
          },
          {
            text: "첨부 드롭 오버레이가 사라지지 않는 결함은 실제 Chrome에서 드래그 로그를 남겨 추적했습니다.",
            subs: [
              "처음에는 유휴 타이머가 실행되지 않는 문제를 찾았습니다. 다음으로 레거시 코드가 drop 이벤트 전파를 막는다는 사실을, 마지막으로 Chrome에서 relatedTarget이 null로 들어오는 문제를 확인했습니다.",
              "원인 세 가지를 PR 3건으로 나눠 고쳤습니다.",
            ],
          },
          { text: "세 번 리오픈된 태그 패널 결함은 Radix 포털의 pointer-events에서 시작해 FocusScope, 초기 데이터를 참조하는 순서까지 차례로 추적해 해결했습니다." },
          { text: "릴리스 QC는 4.5.5.0 버전 25건과 4.6.0.0 버전 38건을 이슈마다 브랜치와 PR을 나눠 처리했습니다. 반복되는 패턴은 후속 티켓으로 묶었습니다." },
          {
            text: "결과입니다.",
            subs: [
              "웹메일 결함 44건을 처리했습니다.",
              "결함 아님으로 분류됐던 10건을 다시 확인해 그중 5건이 실제 결함임을 밝혔습니다.",
              "develop 브랜치에서 깨져 있던 메일 목록 테스트 126개를 다시 실행되도록 복구했습니다.",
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
        title: "삐약삐약 안드로이드 앱 운영과 2차 개발",
        stack: "Kotlin, KMM, WebView, Jenkins",
        result: "1.0.0.0부터 1.0.2.4까지 운영, 구글플레이 배포 자동화",
        bullets: [
          { text: "웹과 네이티브를 오가는 화면을 WebBridge로 연결했습니다. Android와 iOS에 따로 있던 비즈니스 로직은 KMM으로 통합했습니다." },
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
      "Backbone 레거시를 React 모노레포로 단계 이관하고, 가젯 40여 개를 독립 패키지로 나눠 바뀐 곳만 빌드되게 했습니다.",
      "느리다는 피드백은 힙을 10회 측정해 누수가 아님을 확인한 뒤 리소스를 줄 단위로 분석합니다. 운영 장애는 Playwright와 실제 Chrome 로그로 재현해서 원인을 가립니다.",
      "Sentry와 Grafana로 고객사 단위 운영 이슈를 추적하고, 웹메일 같은 대형 전환의 결함을 PR 단위로 나눠 처리합니다.",
    ],
    tools: "TypeScript, React, Next.js(App Router), Jotai, TanStack Query, Radix UI, Storybook, ECharts, Backbone.js, Vitest, Jest, Playwright, ego lite, pnpm, Turborepo, Docker, Kubernetes, Nginx, Sentry, Grafana",
  },
  {
    label: "안드로이드 이해도",
    points: [
      "삐약삐약 안드로이드 앱을 1.0.0.0부터 1.0.2.4까지 운영하고 2차 개발을 했습니다.",
      "웹과 네이티브를 오가는 화면을 WebBridge로 연결하고, Android와 iOS에 따로 있던 비즈니스 로직은 KMM으로 통합했습니다. 구글플레이 배포는 Jenkins로 자동화했습니다.",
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
