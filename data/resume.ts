import type { Visual } from "@web/components/viz";

export interface ResumeData {
  personalInfo: PersonalInfo;
  summary: string;
  skills: Skill[];
  experience: Experience[];
  projects: Project[];
  awards: Award[];
  publications: Publication[];
  contact: ContactInfo[];
}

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

export interface PersonalInfo {
  name: string;
  githubUsername: string;
  title: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Experience {
  company: string;
  position: string;
  period: string;
  projects: ProjectDetail[];
}

export interface ProjectDetail {
  title: string;
  problem: string;
  actions: string[];
  results: string[];
  techStack: string;
  /** 사이트 안의 상세 페이지로 가는 링크 */
  detailLink?: { label: string; href: string };
  /** 본문 아래에 붙는 도표 */
  visuals?: Visual[];
}

export interface Project {
  title: string;
  period: string;
  problem: string;
  actions: string[];
  results: string[];
  techStack: string;
  links: { name: string; url: string }[];
}

export interface ContactInfo {
  name: string;
  url: string;
}

export const resumeData: ResumeData = {
  personalInfo: {
    name: "민대인",
    githubUsername: "bamin0422",
    title: "Frontend Developer",
  },
  summary:
"안드로이드 개발자로 입사해 KMM 크로스플랫폼을 거쳐 프론트엔드로 옮겼습니다. 개발 경력은 4년입니다. 지금은 다우기술에서 그룹웨어 다우오피스 4.0의 프론트엔드를 개발하고 운영합니다. 출시 전 구축 단계부터 참여했고 출시한 뒤에는 정기 릴리스와 장애 대응까지 맡고 있습니다. 2026년에는 커밋 3,498건과 이슈 552건을 처리했습니다. 궁금한 것이 생기면 직접 만들어 보면서 확인했습니다. 운영 업무로 웹 보안 방어와 레거시 화면 오류, 장애 원인 분석을 맡았습니다. 원인은 재현해서 확인한 다음에 고쳤습니다. 팀에는 AI 코드리뷰 서비스를 제안해 PR 리뷰 대기를 4~8시간에서 1~2분으로 줄였습니다. Claude Code 스킬 28개를 만들어 반복 업무도 맡겼습니다.",
  skills: [
    { category: "Languages", items: ["TypeScript", "JavaScript", "HTML/CSS", "Kotlin", "Rust"] },
    {
      category: "Frontend",
      items: ["React", "Next.js (App Router·SSR)", "Radix UI", "Tailwind CSS", "Storybook", "ECharts", "Electron"],
    },
    { category: "State & Data", items: ["TanStack Query", "Jotai", "Zustand"] },
    { category: "Backend", items: ["Node.js", "NestJS", "Express", "Supabase", "PostgreSQL"] },
    { category: "Mobile", items: ["Android", "KMP", "WebView"] },
    {
      category: "Testing & Quality",
      items: ["Vitest", "Playwright", "Chrome DevTools Protocol", "Sentry", "Grafana Loki"],
    },
    { category: "Web Security", items: ["CSP", "DOMPurify", "보안 헤더"] },
    {
      category: "Build & Infra",
      items: ["pnpm Workspace", "Turborepo (Monorepo)", "Vite", "Webpack", "esbuild", "Docker", "Nginx", "Jenkins", "GitHub Actions"],
    },
    {
      category: "AI & Automation",
      items: ["Claude Code (Skills·Hooks)", "MCP Server", "LLM 코드리뷰 파이프라인"],
    },
  ],
  experience: [
    {
      company: "다우기술",
      position: "Frontend Developer",
      period: "2023.07 ~ 현재",
      projects: [
        {
          title: "토큰 갱신 경쟁 상태로 생긴 흰 화면 해소",
          problem:
            "토큰이 만료되면 여러 요청이 동시에 401을 받아 각자 갱신을 시도했습니다. 갱신이 끝나도 화면이 다시 그려지지 않아 흰 화면이 남았습니다.",
          actions: [
            "잠금을 넣어 갱신 중 들어오는 요청을 큐에 잡아 두고 갱신이 끝나면 현재 화면을 다시 불러옵니다.",
            "비표준 에러 코드에서 갱신이 반복되지 않도록 방어 로직을 더했습니다.",
            "모바일 앱에서는 웹과 네이티브가 각자 하던 갱신을 앱으로 일원화했습니다. 웹은 401을 받으면 브릿지로 앱에 갱신을 요청합니다.",
          ],
          results: ["동시에 몰린 요청이 한 번 갱신된 뒤 한꺼번에 재시도되는지 모듈별로 확인했습니다."],
          techStack: "TypeScript, XHR, Fetch API, JWT",
        },
        {
          title: "2차 인증을 해제하면 PC 메신저에 흰 화면만 남던 문제",
          problem:
            "웹에서 2차 인증 수단을 삭제하면 Electron으로 만든 PC 메신저가 로그인 화면으로 이동하지 못하고 흰 화면에 머물렀습니다.",
          actions: [
            "공통 코드는 401을 받으면 주소를 /login으로 바꿨습니다. 설치된 메신저는 화면을 file://로 열기 때문에 존재하지 않는 파일을 찾고 있었습니다.",
            "메신저용 예외를 넣으면 실행 환경이 늘 때마다 분기도 늘어납니다. 그래서 로그인 화면으로 이동하는 방법을 각 앱이 공통 코드에 넘겨주도록 바꿨습니다.",
          ],
          results: ["관련 결함 4건을 등록 다음 날까지 해결하고 4.5.6.2 핫픽스로 배포했습니다."],
          techStack: "Electron, React, TypeScript, TanStack Query",
          visuals: [{ kind: "flow", title: "401을 받은 뒤 로그인 화면으로 가는 경로", steps: [{ label: "공통 코드가 401을 받음" }, { label: "앱이 넘겨준 이동 함수 호출" }, { label: "웹은 주소 이동", sub: "메신저는 앱 안의 라우터", kind: "end" }] }],
        },
        {
          title: "Sentry 수집 기준 재설계와 주간 보고 자동화",
          problem:
            "모든 JS 오류를 수집하다 보니 이슈 목록이 노이즈로 가득해 고객에게 실제 영향이 있는 에러는 찾기 어려웠습니다.",
          actions: [
            "수집 필터는 화이트 페이지를 일으키는 에러와 API 5xx만 남도록 다시 짰습니다.",
            "고객사 식별자를 태그로 달고 같은 API 에러를 fingerprint로 묶었습니다.",
            "매주 목요일 앱 3개의 최근 7일 에러를 P0부터 P3까지 등급으로 나눠 프론트 파트에 메일로 보냅니다. 등급은 코드가 정하고 Claude는 원인 추정과 권장 조치 문장만 씁니다.",
          ],
          results: [
            "실제 장애에 해당하는 이슈만 대시보드에 남았습니다.",
            "이제 고객사별로 걸러 보며 CS 인입 건의 원인을 빠르게 찾습니다.",
          ],
          techStack: "@sentry/nextjs, @sentry/react, Next.js, React ErrorBoundary",
          visuals: [{"kind": "flow", "title": "수집 기준을 바꾼 뒤의 흐름", "steps": [{"label": "모든 JS 오류"}, {"label": "흰 화면·API 5xx인가?", "kind": "decision", "branch": "수집하지 않음"}, {"label": "고객사 태그 · fingerprint"}, {"label": "실제 장애만 대시보드에", "kind": "end"}]}],
        },
        {
          title: "다우오피스 4.0 프론트엔드 아키텍처와 대시보드",
          problem:
            "단일 번들에 어드민 설정 페이지 80여 개와 대시보드 가젯이 얽혀 있어 의존성 충돌이 잦고 빌드가 길었습니다. 권한도 화면마다 따로 관리돼 새 메뉴를 추가할 때마다 누락이 생겼습니다.",
          actions: [
            "pnpm Workspace와 Turborepo로 모노레포를 구성하고 가젯 40여 개를 독립 패키지로 나눠 바뀐 패키지만 다시 빌드되게 했습니다.",
            "어드민 설정 페이지는 공통 레이아웃과 훅, 권한 처리를 한 패턴으로 묶었습니다. GNB·SNB·서비스맵 등 네비게이션은 새로 구현했습니다.",
            "드래그로 배치하는 대시보드를 구현하고 ECharts 차트를 도입하면서 레거시 차트 로직도 옮겨 왔습니다.",
          ],
          results: [
            "새 설정 페이지를 만들면 권한 처리도 공통 패턴으로 함께 들어갑니다. 개발과 검증도 가젯 단위로 합니다.",
            "6년 만의 대규모 업데이트인 다우오피스 4.0의 릴리스 버전 작업도 맡아 4.0.3부터 4.5.6.2까지 41건을 처리했습니다.",
          ],
          techStack: "Next.js (App Router), TypeScript, Jotai, TanStack Query, Turborepo, Storybook, ECharts",
        },
        {
          title: "웹 보안 위협 분석과 프론트 방어 일괄 도입",
          problem:
            "외부 침해 사고가 잇따르면서 보안 우선순위를 정할 근거가 필요했습니다. 하지만 보안 이슈는 여러 출처에 흩어져 있었습니다. 프론트엔드에는 CSP와 보안 헤더가 없어 메일 본문 필터 하나가 사실상 유일한 방어선이었습니다.",
          actions: [
            "한 해 보안 이슈 259건을 소스 12,542개와 대조하고 운영 접근 로그 4xx 43,083건을 전수조사해 위협 분석 보고서를 썼습니다. 4xx의 80.5%는 스캐너 정찰이었고 실제 계정 탈취 시도는 따로 분리해 냈습니다.",
            "신규 메일 필터가 레거시보다 이벤트 핸들러 일부를 빠뜨리고 있었습니다. 이 회귀를 node로 재현해 증명한 뒤 CSP Report-Only, nosniff, 리다이렉트 검증, DOMPurify 상향을 한 번에 도입했습니다.",
            "운영 콘솔의 민감정보 노출은 파일 67개를 고치는 대신 빌드 단계(removeConsole, esbuild banner)에서 전역으로 막았습니다.",
          ],
          results: [
            "조직은 이 보고서를 근거로 보안 우선순위를 정했고 후속 방어 작업 여러 건도 보고서에서 나왔습니다.",
            "CSP 효과는 배포 전에 CDP로 응답 헤더를 주입해 미리 쟀습니다. 이 검증법은 팀에 남겼습니다.",
          ],
          techStack: "DOMPurify, CSP, Chrome DevTools Protocol, Grafana Loki, Next.js, esbuild",
          visuals: [{"kind": "stack", "title": "운영 접근 로그 4xx 43,083건의 구성", "total": 43083, "unit": "건", "items": [{"label": "404 · 스캐너 정찰(.env 등)", "value": 80.5}, {"label": "그 밖의 404", "value": 18.9}, {"label": "404가 아닌 4xx", "value": 0.6}]}, {"kind": "flow", "title": "보안 이슈를 방어로 옮긴 순서", "steps": [{"label": "이슈 259건 수집", "sub": "KISA·모의해킹·감사 등"}, {"label": "소스 12,542개 대조"}, {"label": "운영 로그 전수조사"}, {"label": "우선순위 결정", "sub": "프론트 담당 미조치 항목", "kind": "decision", "branch": "서버 담당으로 이관"}, {"label": "CSP·DOMPurify·콘솔 차단", "kind": "end"}]}],
        },
        {
          title: "레거시 화면 오류 해소와 운영 장애 원인 규명",
          problem:
            "레거시 프론트에 넣은 렌더 가드가 정상 화면까지 빈 화면으로 판정해 고객사 4곳에서 하루 3,399건의 오류 화면이 떴습니다. 같은 시기 이관 핫픽스 뒤에는 캘린더·전자결재 장애가 나 140개사 353명이 영향을 받았습니다.",
          actions: [
            "빈 화면 판정이 깨지는 경로는 세 가지였습니다. 판정을 더 정교하게 고치기보다 자동 이동 경로 자체를 없애는 쪽으로 설계를 바꿨습니다.",
            "Playwright로 세션 응답 변조·청크 차단을 재현해 운영 로그와 맞춰 보며 겹쳐 있던 장애 원인을 하나씩 분리했습니다.",
          ],
          results: [
            "핫픽스를 반영한 뒤 실앱 체크리스트 18건이 모두 통과했습니다.",
            "재직렬화로 19자리 숫자가 오염되는 잠복 결함도 함께 찾아냈습니다.",
          ],
          techStack: "JavaScript, Playwright, Grafana, Backbone, Next.js",
          visuals: [{"kind": "flow", "title": "오류 화면이 생기던 경로와 바꾼 설계", "steps": [{"label": "서버 200 정상 응답"}, {"label": "렌더 가드: 빈 화면인가?", "sub": "세 경로에서 오판", "kind": "decision", "branch": "화면 유지"}, {"label": "기존: 공통 500으로 이동", "sub": "하루 3,399건"}, {"label": "변경: 자동 이동 경로 제거", "kind": "end"}]}],
        },
        {
          title: "신규 웹메일 품질 안정화와 릴리스 QC",
          problem:
            "웹메일을 v1에서 v2로 옮기면서 빠진 가드와 계약이 결함으로 쏟아졌습니다. 그중 합성 이벤트로는 재현되지 않는 결함은 몇 번씩 리오픈됐습니다.",
          actions: [
            "첨부 드롭 오버레이 고착은 원인이 세 가지였습니다. 실제 Chrome 드래그 로그를 심어 차례로 확정하고 PR 3건으로 고쳤습니다.",
            "3회 리오픈된 태그 패널은 Radix 포털의 pointer-events에서 FocusScope, 초기 데이터 참조까지 차례로 추적해 마무리했습니다.",
            "4.5.5.0 릴리스 QC 25건과 4.6.0.0 릴리스 QC 38건은 이슈마다 브랜치와 PR을 나눠 처리했습니다. 반복되는 패턴은 후속 티켓으로 묶었습니다.",
          ],
          results: [
            "웹메일 결함만 44건을 처리했습니다. '결함 아님'으로 제외됐던 10건 중 5건이 실제 결함임을 밝혀 판정도 바로잡았습니다.",
            "develop에서 죽어 있던 메일 목록 테스트 126건을 다시 돌아가게 했습니다.",
          ],
          techStack: "React, TypeScript, Radix UI, TanStack Query, Vitest",
          visuals: [{"kind": "bars", "title": "처리한 결함과 QC 건수", "unit": "건", "items": [{"label": "웹메일 결함", "value": 44, "detail": "웹메일 테마 전체 처리 건수"}, {"label": "4.6.0.0 QC", "value": 38, "detail": "담당 미완료 38건 분류·일괄 PR"}, {"label": "4.5.5.0 QC", "value": 25, "detail": "PR 18개, Jira 댓글 28건"}]}, {"kind": "flow", "title": "첨부 드롭 오버레이가 고착된 세 가지 원인", "steps": [{"label": "1차", "sub": "유휴 타이머가 발화 못 함"}, {"label": "2차", "sub": "레거시가 drop 전파 차단"}, {"label": "3차", "sub": "Chrome relatedTarget null"}, {"label": "실제 드래그 로그로 확정", "kind": "end"}]}],
        },
        {
          title: "화면 코드 밖에서 찾은 운영 문제의 원인",
          problem:
            "포털 컨테이너의 상태 검사가 간헐적으로 502를 반환했고 실패가 쌓이면 Pod가 재기동됐습니다. 검수 환경은 다시 빌드할 때마다 Docker 캐시를 쓰지 못했습니다.",
          actions: [
            "운영 Pod의 종료 사유는 OOMKilled가 아니라 Completed였고 종료 코드는 0이었습니다. 이를 근거로 상태 검사가 Node.js 응답에 묶여 재기동이 반복된다고 진단했습니다.",
            "개발과 검수 환경에서 값이 다른 환경 변수가 pnpm install보다 먼저 선언돼 이후 레이어가 모두 무효화되고 있었습니다.",
          ],
          results: ["빌드 결과물이 이 환경 변수에 의존하지 않는지 확인한 뒤 선언 위치를 옮기는 PR을 올렸습니다."],
          techStack: "Kubernetes, Docker, Nginx, Node.js, Next.js standalone",
        },
        {
          title: "매일 새 CVE를 확인해 메일로 알리는 취약점 감시 시스템",
          problem:
            "새 취약점은 매일 공개되는데 프론트엔드 저장소의 구성요소는 2,000개에 가까워 사람이 일일이 확인하기 어려웠습니다.",
          actions: [
            "매일 cve.org의 변경분을 받아 pnpm 잠금 파일의 설치 버전과 대조합니다. 의존성 목록이 외부로 나가지 않도록 대조는 사내에서 합니다.",
            "CVSS 7.0 이상이면 Claude가 읽기 전용으로 소스를 확인해 취약한 기능을 실제로 쓰는지 근거와 함께 적습니다. 영향 판정은 버전 대조 결과만 따릅니다.",
          ],
          results: ["2026년 11월부터 운영하고 있습니다. 파트원은 새로 해당하는 취약점과 올려야 할 버전을 메일로 확인합니다."],
          techStack: "Python, CVE JSON 5, pnpm, Claude Code CLI, GitHub Actions",
          visuals: [{ kind: "flow", title: "새 CVE가 메일로 오기까지", steps: [{ label: "cve.org 변경분 수집" }, { label: "설치 버전에 해당하는가?", kind: "decision", branch: "알리지 않음" }, { label: "소스에서 사용 여부 확인", sub: "CVSS 7.0 이상" }, { label: "프론트 파트에 메일", kind: "end" }] }],
        },
        {
          title: "AI PR 코드리뷰 시스템",
          problem:
            "리뷰가 리뷰어의 시간에 기대다 보니 PR마다 4~8시간을 기다렸습니다. 리뷰어마다 피드백 품질도 달랐습니다.",
          actions: [
            "NestJS 서버와 관리 대시보드를 구축했습니다. 서버는 Bitbucket 웹훅을 받아 Claude Code CLI로 리뷰하고 인라인 댓글과 요약을 남깁니다.",
            "리뷰에는 프로젝트 컨벤션 문서와 같은 저장소의 과거 리뷰를 함께 넣어 코드베이스 맥락을 반영합니다. 지적은 P1~P3 심각도로 나눕니다.",
            "PR 영향도는 변경 규모, 핵심 경로, 테스트 부재 등 7가지 축으로 점수를 매깁니다. 점수가 기준(기본 70점) 이상이면 NEEDS_WORK로 표시합니다.",
          ],
          results: [
            "리뷰 응답 시간이 4~8시간에서 1~2분으로 줄었습니다.",
            "반복되던 컨벤션 지적을 자동화에 넘기면서 리뷰어가 로직에 집중할 수 있게 됐습니다.",
          ],
          techStack: "NestJS, TypeScript, Claude Code CLI, Ollama, PostgreSQL, React 19, TanStack Query",
          visuals: [{"kind": "compare", "title": "PR 리뷰 응답 시간", "before": {"value": "4~8시간", "label": "사람 리뷰 대기"}, "after": {"value": "1~2분", "label": "AI 리뷰"}}, {"kind": "flow", "title": "리뷰 파이프라인", "steps": [{"label": "Bitbucket 웹훅"}, {"label": "Claude Code 리뷰", "sub": "컨벤션·과거 리뷰 참고"}, {"label": "영향도 70점 이상?", "sub": "7축 100점", "kind": "decision", "branch": "인라인 댓글만"}, {"label": "승인 보류 표시", "sub": "NEEDS_WORK", "kind": "end"}]}],
        },
        {
          title: "Claude Code 스킬 28개와 무인 이슈 처리",
          detailLink: { label: "자세히 보기", href: "/skills" },
          problem:
            "배포, 이슈 등록, PR, 주간 보고, 번역 시트 반영처럼 매일 반복되는 절차가 사람 손을 거쳤습니다. 퇴근 뒤에는 리오픈 이슈가 그대로 쌓였습니다.",
          actions: [
            "배포와 이슈, PR, 보고, 메신저, 번역에 쓰는 Claude Code 스킬 28개를 작성했습니다. 예를 들어 한 세션에서 Sentry 에러를 조회해 Jira에 등록하고 PR까지 올립니다. 다국어 키는 번역과 검증을 마친 뒤 사내 시트에 올립니다.",
            "'퇴근'이라고 입력하면 에이전트가 리오픈 이슈와 다음 버전 이슈를 분석하고 수정해 검증합니다. 근거가 확실한 것만 PR로 올리고 결과는 메일로 보냅니다.",
          ],
          results: [
            "무인 자동화가 올린 PR은 11건이고 10월 커밋은 95.6%가 AI와 함께 만든 커밋입니다.",
            "스킬을 설치 패키지로 묶어 사내에 공유했습니다. 팀원도 같은 도구를 설치해 씁니다.",
          ],
          techStack: "Claude Code (Skills, Hooks), Sentry MCP, Jira·Bitbucket REST API, Playwright, GitHub Actions",
          visuals: [{"kind": "flow", "title": "퇴근 뒤 무인 이슈 처리 흐름", "steps": [{"label": "'퇴근' 입력"}, {"label": "훅이 에이전트 2개 실행", "sub": "리오픈 · 다음 버전"}, {"label": "분석, 수정, 검증"}, {"label": "근거가 확실한가?", "kind": "decision", "branch": "사람 확인 필요로 보고"}, {"label": "PR 생성", "sub": "결과는 메일로", "kind": "end"}]}],
        },
        {
          title: "역할을 나눈 업무 봇 일곱",
          problem: "의존성 점검, 리오픈 이슈 처리, 검증 완료 전환처럼 담당이 다른 반복 업무가 있었습니다.",
          actions: [
            "Orca 위에 개발자, 테스터, 보안 담당, 집배원, 사서, 관리인, 기획자 역할의 봇 일곱을 두고 그룹 대화방에서 서로 일을 넘기게 했습니다. 봇마다 일하는 방식과 기억, 산출물을 폴더 하나에 두고 정해진 시각에 자동으로 깨웁니다.",
            "공용 설정은 관리인 봇만 고치고 남의 몫인 일은 맥락과 근거를 적어 넘깁니다. 외부로 나가는 것은 승인 뒤에만 보냅니다. 대화 문맥이 커져 토큰이 늘지 않도록 매일 19시에 인계 메모를 남기고 새 대화로 시작합니다.",
          ],
          results: ["2026년 12월에 일곱 역할을 확정했습니다."],
          techStack: "Orca, Claude Code",
        },
        {
          title: "기획자용 다우오피스 디자인 MCP",
          problem:
            "기획자가 AI로 화면을 그리면 AI가 실제 다우오피스를 몰라 색과 클래스명을 지어냈습니다. 그래서 개발 단계에서 시안을 다시 맞춰야 했습니다.",
          actions: [
            "MCP 서버에 웹 화면 518개, 클래스 3,012종, 디자인 토큰 624개를 담았습니다.",
            "이 MCP를 불러 쓰는 검수 서비스로 넓혀 디자인과 구현의 규격 차이를 미리 찾아냅니다.",
          ],
          results: ["기획자도 npx 한 줄로 설치해 실제 다우오피스 클래스와 토큰으로 시안을 그립니다. 규격 차이는 개발 전에 검수 서비스에서 잡습니다."],
          techStack: "MCP SDK, TypeScript, Node.js, Next.js, SQLite",
        },
        {
          title: "FCM 웹 푸시 알림",
          problem:
            "그룹웨어에 실시간 알림이 필요했지만 웹에는 푸시 인프라가 없었습니다. FCM을 지원하지 않는 브라우저도 많았습니다.",
          actions: [
            "ServiceWorker 기반 백그라운드 알림과 포그라운드 알림을 도입했습니다. 미지원 환경에서는 오류 없이 건너뜁니다.",
            "로그아웃할 때 토큰과 ServiceWorker를 정리해 잘못된 알림 발송을 막았습니다.",
          ],
          results: ["포그라운드·백그라운드 수신, 클릭 이동, 로그아웃 뒤 발송 차단은 모두 점검을 통과했습니다."],
          techStack: "Firebase Cloud Messaging, ServiceWorker, Next.js, TypeScript",
        },
        {
          title: "성능 진단과 캐시 전략",
          problem:
            "임직원포탈이 무겁다는 피드백이 있었지만 메모리 누수인지 기본 적재량 문제인지 구분되지 않았습니다. 배포 뒤에는 브라우저에 구버전이 남는 일도 잦았습니다.",
          actions: [
            "홈과 메일함을 10회 왕복하며 힙을 재 보니 누수는 아니었습니다. 이어서 전 화면에 실리는 리소스 4건(닫힌 다이얼로그 청크 2.3MB, ExtJS 5.8MB 등)을 줄 단위로 따져 봤습니다.",
            "리소스에 revision 버저닝을 적용하고 Nginx Cache-Control을 정리해 배포할 때 캐시가 자동으로 무효화되도록 했습니다.",
          ],
          results: [
            "'느리다'는 체감을 개선 목록으로 바꿨습니다. 전 화면 공통 리소스를 크기순(최대 6.35MB)으로 정리한 목록입니다.",
            "배포 뒤 구버전이 남는 문제가 사라졌습니다.",
          ],
          techStack: "Chrome DevTools, Nginx, Turborepo, Next.js standalone",
          visuals: [{"kind": "bars", "title": "모든 화면에 실리던 리소스 크기", "unit": "MB", "items": [{"label": "통합설정 iframe 이중 로드(제거)", "value": 6.35, "exact": "6.35MB", "detail": "선행 작업으로 제거"}, {"label": "ESS ExtJS", "value": 5.8}, {"label": "레거시 CSS 9개", "value": 2.45, "display": "2.4MB", "exact": "2,448KB"}, {"label": "닫힌 다이얼로그 청크", "value": 2.3}, {"label": "Dext5", "value": 0.35, "exact": "352KB"}]}],
        },
      ],
    },
    {
      company: "다우기술",
      position: "Android Developer",
      period: "2022.11 ~ 2023.07",
      projects: [
        {
          title: "삐약삐약 안드로이드 앱 운영과 2차 개발",
          problem:
            "영양제 복용관리 서비스라 모바일 웹과 네이티브가 함께 돌아야 했습니다. 그런데 Android와 iOS에 같은 로직이 따로 작성돼 있었고 출시도 수동이었습니다.",
          actions: [
            "모바일 웹과 네이티브 화면은 WebBridge로 이었습니다.",
            "Android·iOS 공통 비즈니스 로직은 KMM으로 한 곳에 모았습니다.",
            "구글플레이 트랙별 배포는 출시노트까지 포함해 Jenkins로 자동화했습니다.",
          ],
          results: ["두 플랫폼에 겹치던 코드가 줄었고 앱은 1.0.0.0부터 1.0.2.4까지 운영했습니다."],
          techStack: "Android, Kotlin, KMP, Ktor, WebView",
        },
        {
          title: "Enfax 안드로이드 앱 유지보수",
          problem:
            "의존성 주입 구조가 정리되지 않아 기능을 더할 때마다 부작용 위험이 컸습니다. 이벤트 팝업은 캐시 때문에 개발 중인 페이지를 보여 줬습니다.",
          actions: [
            "불필요한 의존성 주입을 제거하고 Retrofit Base URL 로직을 정리했습니다.",
            "팝업 문제는 WebView 캐시 모드를 바로잡아 해결했습니다.",
          ],
          results: ["코드를 읽고 테스트하기가 쉬워졌습니다. 팝업도 의도대로 노출됐습니다."],
          techStack: "Android, Kotlin, Retrofit, WebView",
        },
      ],
    },
  ],
  projects: [
    {
      title: "Portfolio (로컬 포트 관리 IDE형 데스크톱 앱)",
      period: "2026.07 ~ 현재",
      problem:
        "로컬에서 개발 서버와 프론트를 여러 개 띄우다 보면 어느 포트가 무엇이었는지 헷갈리고 종료도 번거로웠습니다. 미리보기와 로그는 여기저기 흩어졌고 AI에게 화면 조작을 시키려면 브라우저 자동화 도구를 따로 띄워야 해서 불편했습니다.",
      actions: [
        "포트 관리 UI는 lsof로 LISTEN 중인 포트를 3초마다 감지해 포트, PID, 프로세스, 경로를 보여 줍니다. HTTP 프로브로 web/srv 타입을 판별합니다. 필터, 검색, 별칭, 상단 고정 기능도 넣었습니다.",
        "여러 포트는 탭 UI로 동시에 관리합니다. 웹 포트는 앱 내 임베드 미리보기(주소창·뒤로/앞으로·개발자도구)로, 앱에서 실행한 서버는 실시간 stdout/stderr 로그로 보여 줍니다.",
        "앱 자체에 MCP 서버를 내장하고 \"AI 내부 화면 제어\"까지 구현했습니다. Claude가 portfolio_snapshot·portfolio_click 등의 도구로 별도 브라우저 없이 앱 안 미리보기 화면을 직접 조작하는 기능입니다.",
        "런타임 의존성 0, 순수 JS/HTML/CSS로 작성했습니다. 빌드는 macOS(Apple Silicon, Intel)와 Windows용으로 나오고 Homebrew tap으로도 배포합니다.",
      ],
      results: [
        "v0.1.2까지 릴리스했고 LinkedIn과 사내 AI 라운지에도 공개했습니다. 설치는 GitHub Releases나 brew install --cask bamin0422/tap/portfolio로 합니다.",
        "\"3000번 포트 화면에서 메일쓰기 눌러줘\" 같은 자연어 명령 한 마디로 앱 안 화면이 조작됩니다.",
      ],
      techStack:
        "Electron, JavaScript, HTML/CSS, MCP, Claude Code CLI, electron-builder, Homebrew",
      links: [
        { name: "GitHub", url: "https://github.com/bamin0422/portfolio" },
        {
          name: "Download",
          url: "https://github.com/bamin0422/portfolio/releases/latest",
        },
        { name: "LinkedIn", url: "https://lnkd.in/p/gBYs3ZRH" },
      ],
    },
    {
      title: "Dr Serial (구 HW Monitor)",
      period: "2025.01 ~ 현재",
      problem:
        "하드웨어 장비는 Serial, TCP, UDP, BLE 등 여러 프로토콜로 연결됩니다. 이 통신 데이터를 실시간으로 모니터링할 범용 데스크톱 툴은 없었습니다. 그래서 프로토콜마다 도구를 따로 쓰거나 스크립트를 직접 작성해야 했습니다.",
      actions: [
        "Electron 크로스플랫폼 앱 하나에서 Serial·TCP·UDP·BLE 멀티 프로토콜을 모두 지원하도록 만들었습니다.",
        "수신 데이터는 LangChain으로 연동한 다중 LLM(Anthropic, OpenAI, Gemini, Groq, Ollama)이 자동으로 분석합니다.",
        "인증은 Supabase + Google OAuth로 처리하고 클라우드 설정 동기화와 electron-updater 자동 업데이트도 지원합니다.",
        "macOS·Windows·Linux 크로스 플랫폼 빌드는 GitHub Actions로 자동화했습니다.",
      ],
      results: [
        "앱 하나에서 프로토콜을 전환하며 데이터를 실시간으로 시각화합니다.",
        "LLM 분석 결과로 이상 패턴을 탐지할 수 있는지는 실사용으로 검증하고 있습니다.",
      ],
      techStack:
        "Electron, React, TypeScript, electron-vite, Tailwind CSS, Radix UI, Zustand, LangChain, serialport, Supabase, electron-updater",
      links: [
        { name: "Website", url: "https://dr-serial-website.vercel.app" },
        { name: "GitHub", url: "https://github.com/bamin0422/dr-serial" },
        {
          name: "Download",
          url: "https://github.com/bamin0422/dr-serial/releases/latest",
        },
      ],
    },
    {
      title: "사업자 등록번호 진위 여부 조회 MCP 서버",
      period: "2024.07 ~ 2024.09",
      problem:
        "공공데이터포털의 사업자 정보 조회 API를 LLM 에이전트에서 쓰려면 API 래핑 서버가 있어야 했습니다. 환경 설정을 반복하지 않고도 누구나 쉽게 배포할 수 있어야 했습니다.",
      actions: [
        "Model Context Protocol(MCP) 서버 규격을 따라 Claude 등 MCP 호환 LLM에 연동했습니다.",
        "서버는 MVC 패턴의 TypeScript 아키텍처로 짰고 REST API와 MCP 도구를 동시에 제공합니다.",
        "Docker로 컨테이너화해 원클릭 배포를 지원하고 Smithery AI 마켓플레이스에 등록했습니다.",
        "API 인증키 관리와 보안 처리, 에러 핸들링·로깅 시스템도 함께 구현했습니다.",
      ],
      results: [
        "MCP 클라이언트에서 자연어 쿼리를 던지면 사업자 진위가 조회됩니다.",
        "Smithery AI에 배포한 뒤로 외부 사용자가 계속 접근할 수 있습니다.",
      ],
      techStack:
        "TypeScript, Node.js, Express.js, Docker, MCP, REST API, 공공데이터포털 API",
      links: [
        {
          name: "GitHub",
          url: "https://github.com/bamin0422/mcp_business_check_server",
        },
        {
          name: "Smithery AI",
          url: "https://smithery.ai/server/@bamin0422/mcp_business_check_server",
        },
      ],
    },
    {
      title: "OTPBar — 메뉴바 일회용 코드 앱과 CLI",
      period: "2026.09",
      problem: "일회용 로그인 코드를 메뉴바나 트레이에서 바로 쓰고, 자동화 도구가 로그인 폼을 채울 때도 쓸 수 있는 도구를 만들었습니다.",
      actions: ["Google Authenticator 내보내기 QR을 가져와 계정별 코드를 macOS 메뉴바와 Windows 트레이에서 보여 줍니다.", "1.x는 비밀키를 운영체제 키체인에 두어 같은 사용자 권한의 프로그램이 읽을 수 있었습니다. 2.0에서 Rust와 Tauri 2로 다시 작성하면서 Argon2id와 XChaCha20-Poly1305로 봉인한 금고에 보관하게 했습니다."],
      results: ["CLI는 비밀키를 받지 않고 앱이 계산한 6자리 코드만 돌려받습니다."],
      techStack: "Rust, Tauri 2, Argon2id, XChaCha20-Poly1305, Homebrew",
      links: [{"name": "GitHub", "url": "https://github.com/bamin0422/otpbar"}],
    },
    {
      title: "critical-inline — 번들러 중립 critical script 인라인",
      period: "2026.08",
      problem: "API 프리페치나 웹뷰 브릿지 초기화처럼 메인 번들보다 먼저 실행해야 하는 코드를 TypeScript로 쓸 수 있게 하려고 만들었습니다.",
      actions: ["작성한 코드를 빌드할 때 esbuild로 컴파일해 HTML head의 인라인 script로 넣습니다.", "우아한형제들의 Vite 전용 플러그인 아이디어를 Vite, webpack, Rollup, esbuild, Rspack, Next.js에서 함께 쓸 수 있게 넓혔습니다."],
      results: ["번들러마다 다른 훅은 core와 unplugin 패키지가 처리합니다. 스크립트 크기 상한과 CSP nonce도 지원합니다."],
      techStack: "TypeScript, esbuild, unplugin, tsup, Vitest, changesets",
      links: [{"name": "GitHub", "url": "https://github.com/bamin0422/critical-inline"}],
    },
    {
      title: "notwork — 버그 구간 녹화 Chrome 확장",
      period: "2026.09",
      problem: "버그가 난 구간의 네트워크 요청과 응답 본문, 콘솔 출력을 통째로 증거로 남기려고 만들었습니다.",
      actions: ["같은 시간축에 기록한 자료를 zip 하나로 내려받게 했습니다.", "쿠키와 토큰은 마스킹한 뒤 가린 값이 남았는지 다시 검사하고서 zip을 만듭니다."],
      results: ["WXT와 Manifest V3로 만들고 스토어 문안을 다섯 언어로 준비했습니다."],
      techStack: "TypeScript, WXT, Manifest V3, React, Vitest",
      links: [{"name": "Download", "url": "https://github.com/bamin0422/notwork-download"}],
    },
  ],
  awards: [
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
  ],
  publications: [
    { title: "자필 원고지 인식률 향상을 위한 원고지 특화 OCR 모델에 관한 연구", date: "2021.12" },
    { title: "딥러닝 기반 장애인 이동편의시설 인식을 통한 시각장애인 보행 보조 시스템에 관한 연구", date: "2021.06" },
  ],
  contact: [
    { name: "Email", url: "mailto:bamin0422@gmail.com" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/daein-min-7a8a0b143" },
    { name: "GitHub", url: "https://github.com/bamin0422" },
  ],
};
