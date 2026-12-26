import ProjectCard from "./ProjectCard";
import Reveal from "@web/components/motion/Reveal";
import TiltCard from "@web/components/motion/TiltCard";
import { ProjectInfo } from "./types";

const projects: ProjectInfo[] = [
  {
    keyword: "Portfolio",
    title: "Portfolio, 로컬 포트 관리 데스크톱 앱",
    icon: "p-portfolio",
    image: "/images/projects/portfolio-demo.gif",
    imageAlt: "Portfolio 앱에서 포트 목록과 미리보기, Claude 명령을 사용하는 데모",
    period: "2026.07 ~",
    urlList: [
      { name: "GitHub", href: "https://github.com/bamin0422/portfolio" },
      { name: "Download", href: "https://github.com/bamin0422/portfolio/releases/latest" },
    ],
    summary: "개발 서버를 여러 개 띄워 두면 포트마다 실행 중인 항목과 미리보기, 로그를 한곳에서 보기 어려웠습니다. 그래서 열린 포트를 감지하는 Electron 앱을 만들었고 Playwright로 조작할 수 없는 웹뷰에는 webContents 제어용 MCP 서버를 내장해 Claude가 미리보기를 직접 조작하도록 했습니다.",
    points: [],
    techStack: "Electron, JavaScript, MCP, Claude Code CLI",
  },
  {
    keyword: "Orca 멀티 에이전트 팀",
    title: "Orca 멀티 에이전트 팀 구성과 사내 전파",
    href: "/office",
    image: "/videos/kurimanju-office-16x9.gif",
    imageAlt: "AI 에이전트 팀 소개 영상의 미리보기 GIF. 누르면 /office로 이동합니다.",
    summary: "AI의 고도화로 맡는 업무가 많아지면서 가끔 이슈나 일정을 놓칠 때가 생겼습니다. 이를 보완해 줄 저만의 에이전트를 꾸준히 고민한 끝에 Orca의 Bot으로 멀티 에이전트 팀을 구성했습니다. Orca 봇 활용을 회사에서 처음 도입해 사내 팀에 전파했습니다.",
    points: [],
    techStack: "Orca, Claude Code, Sentry MCP, Jira REST API, ego-browser",
  },
  {
    keyword: "Notwork",
    title: "버그 재현 근거를 남기는 Chrome 확장 프로그램 Notwork",
    metrics: [{ value: "v1.0.0", label: "Chrome 웹 스토어 공개(2026.09)" }],
    urlList: [
      {
        name: "Chrome 웹 스토어",
        href: "https://chromewebstore.google.com/detail/notwork/gpfgnliedioiefhkgmjbdkmempmjkdfc",
      },
    ],
    image: "/images/work/notwork-popup.webp",
    imageAlt: "Notwork 팝업 화면. 녹화할 탭을 고르고 녹화 시작을 누릅니다.",
    summary: "Sentry에는 비용 때문에 30만 건 정도만 쌓을 수 있었고 고객사에서는 개발자 도구를 열 수 없어 원격 대응에 필요한 재현 근거가 부족했습니다. 그래서 재현 과정을 파일 하나로 남기는 Notwork를 개발했습니다.",
    points: [
      "화면 녹화와 HAR, 네트워크 로그, 콘솔 로그를 한 타임라인에 기록합니다.",
      "쿠키와 토큰은 마스킹한 뒤 zip으로 내려받습니다.",
      "2026년 9월 Chrome 웹 스토어에 공개했습니다.",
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
