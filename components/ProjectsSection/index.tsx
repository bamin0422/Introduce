import ProjectCard from "./ProjectCard";
import Reveal from "@web/components/motion/Reveal";
import TiltCard from "@web/components/motion/TiltCard";
import { ProjectInfo } from "./types";

const projects: ProjectInfo[] = [
  {
    keyword: "쿠리만쥬 오피스",
    title: "AI 에이전트 팀 운영",
    metrics: [
      { value: "7", label: "역할별 봇" },
      { value: "4", label: "그룹 대화방" },
      { value: "9", label: "정기 자동화" },
    ],
    href: "/office",
    image: "/videos/kurimanju-office-16x9.gif",
    imageAlt: "쿠리만쥬 오피스 소개 영상의 미리보기 GIF. 누르면 /office로 이동합니다.",
    summary: "이슈 처리, 검수, 의존성 점검, 리뷰 요청, 보고를 역할이 다른 봇 일곱이 나눠 맡습니다. 소개 영상과 사례는 /office에서 볼 수 있습니다.",
    points: [
      "봇마다 SOUL.md에 정체와 일하는 방식을, MEMORY.md에 누적 기억을 둡니다.",
      "삭제, 외부 게시, 운영 배포처럼 되돌리기 어려운 일만 사람이 승인합니다.",
    ],
    techStack: "Orca, Claude Code, Sentry MCP, Jira REST API, ego-browser",
  },
  {
    keyword: "Notwork",
    title: "QC와 고객지원을 위한 버그 재현 Chrome 확장 프로그램",
    metrics: [{ value: "v1.0.0", label: "Chrome 웹 스토어 공개(2026.09)" }],
    urlList: [
      {
        name: "Chrome 웹 스토어",
        href: "https://chromewebstore.google.com/detail/notwork/gpfgnliedioiefhkgmjbdkmempmjkdfc",
      },
    ],
    image: "/images/work/notwork-popup.webp",
    imageAlt: "Notwork 팝업 화면. 녹화할 탭을 고르고 녹화 시작을 누릅니다.",
    summary: "고객은 개발자 도구를 열 수 없어 원격 대응에 쓸 재현 근거가 부족했습니다. 그래서 QC와 고객지원이 쓸 Chrome 확장 프로그램 Notwork를 만들었습니다.",
    points: [
      "화면 녹화와 HAR, 네트워크 로그, 콘솔 로그를 한 타임라인에 기록합니다.",
      "기록은 쿠키와 토큰을 마스킹해 zip으로 내려받습니다.",
      "2026년 9월 Chrome 웹 스토어에 공개했고 운영 이슈 원인 분석에 쓰고 있습니다.",
    ],
    techStack: "WXT, Manifest V3, Chrome DevTools Protocol",
  },
  {
    keyword: "Dr. Serial",
    title: "Serial, TCP, UDP, BLE 장비 통신을 보고 LLM이 분석하는 Electron 앱",
    metrics: [{ value: "v1.2.0", label: "최신 릴리스(2026.03)" }],
    icon: "p-drserial",
    period: "2025.01 ~",
    urlList: [
      { name: "Website", href: "https://dr-serial-website.vercel.app" },
      { name: "GitHub", href: "https://github.com/bamin0422/dr-serial" },
    ],
    summary: "Serial, TCP, UDP, BLE 통신을 한 앱에서 확인하려고 React와 TypeScript 기반 Electron 앱을 만들었습니다.",
    points: [
      "수신 데이터는 LangChain으로 연동한 Anthropic, OpenAI, Gemini, Ollama의 LLM이 분석합니다.",
      "설정은 Supabase로 동기화합니다. macOS, Windows, Linux 빌드는 GitHub Actions로 자동화했습니다.",
      "프로토콜별 실시간 통신 동작과 LLM 기반 이상 패턴 탐지를 직접 검증하고 있습니다.",
    ],
    techStack:
      "Electron, React, TypeScript, electron-vite, Tailwind CSS, Radix UI, Zustand, LangChain, serialport, Supabase, electron-updater",
  },
  {
    keyword: "Portfolio",
    title: "로컬 포트 관리 데스크톱 앱",
    metrics: [{ value: "62~79ms", label: "포트 자동 스캔(기존 1,253ms, 약 94~95% 감소)" }],
    icon: "p-portfolio",
    image: "/images/projects/portfolio-demo.gif",
    imageAlt: "Portfolio 앱에서 포트 목록과 미리보기, Claude 명령을 사용하는 데모",
    period: "2026.07 ~",
    urlList: [
      { name: "GitHub", href: "https://github.com/bamin0422/portfolio" },
      { name: "Download", href: "https://github.com/bamin0422/portfolio/releases/latest" },
    ],
    summary: "개발 서버를 여러 개 띄우면 포트별 실행 내용과 미리보기, 로그를 한곳에서 보기 어려웠습니다. 그래서 열린 포트를 감지하는 Electron 앱을 만들었습니다.",
    points: [
      "Playwright로 조작할 수 없는 웹뷰에는 webContents 제어용 MCP 서버를 내장해 Claude가 미리보기를 직접 조작합니다.",
      "로그 추가를 프레임당 한 번으로 제한하고 포트 확인 결과를 캐시해 자동 스캔 시간을 1,253ms에서 62~79ms로 약 94~95% 줄였습니다.",
      "로그가 몰려도 응답 지연은 35ms였습니다.",
    ],
    techStack: "Electron, JavaScript, MCP, Claude Code CLI",
  },
];

export function ProjectsSection() {
  return (
    <section id="project" className="scroll-mt-24">
      <Reveal>
        <h2 className="section-title">Projects</h2>
      </Reveal>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((projectInfo, i) => (
          <Reveal key={projectInfo.keyword} delay={(i % 2) * 0.08}>
            <TiltCard className="h-full">
              <ProjectCard projectInfo={projectInfo} />
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection;
