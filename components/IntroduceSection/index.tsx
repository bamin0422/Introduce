"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@web/components/ui/card";
import Reveal from "@web/components/motion/Reveal";
import TiltCard from "@web/components/motion/TiltCard";

type Axis = { icon: string; title: string; claim: string; items: string[] };

const axes: Axis[] = [
  {
    icon: "layers",
    title: "프론트엔드 능력",
    claim: "구조를 나누고 원인을 재현으로 확정해 고칩니다.",
    items: [
      "pnpm Workspace와 Turborepo 모노레포에서 가젯 40여 개를 독립 패키지로 나눠 바뀐 곳만 빌드되게 했습니다.",
      "Radix UI 위에 Select, Dialog, DateField 같은 공통 컴포넌트를 올리고 Storybook stories는 코드 생성기로 만듭니다.",
      "서버 상태는 TanStack Query로 관리합니다. 클라이언트 상태는 Jotai로 관리하고 비즈니스 로직은 커스텀 훅에 둡니다. 화면은 FSD 구조로 나눕니다.",
      "Sentry와 Grafana Loki로 운영 관측성을 갖춥니다. 운영 이슈는 Playwright와 Chrome DevTools Protocol로 재현해 원인을 가립니다.",
      "CSP, DOMPurify, 보안 헤더로 프론트의 방어선을 세웠습니다.",
    ],
  },
  {
    icon: "multiplatform",
    title: "안드로이드 이해도",
    claim: "앱 개발에서 시작해 웹과 앱이 만나는 곳을 압니다.",
    items: [
      "안드로이드 개발자로 입사해 삐약삐약 앱을 운영하고 2차 개발을 했습니다. Android·iOS 공통 로직은 KMM으로 모았습니다.",
      "모바일 웹과 네이티브 화면을 WebBridge로 이었고 Enfax 앱에서는 WebView 캐시 문제를 풀었습니다.",
      "구글플레이 트랙별 배포를 Jenkins로 자동화했습니다.",
      "안드로이드에서 ViewModel을 떼어 내던 습관을 웹에서도 이어, 로직과 화면을 나눕니다.",
    ],
  },
  {
    icon: "automation",
    title: "AI 활용 능력",
    claim: "AI를 먼저 내 업무에 붙여 보고 팀의 도구로 남깁니다.",
    items: [
      "Claude Code 스킬 28개를 만들어 배포, 이슈 등록, PR, 보고 같은 반복 절차를 맡겼습니다.",
      "AI 코드리뷰 서버를 구현해 리뷰 대기를 4~8시간에서 1~2분으로 줄였습니다.",
      "Orca 봇 일곱으로 AI Workflow를 구성했습니다.",
      "MCP 서버(기획자용 디자인 MCP, 사업자 조회 MCP)와 브라우저 자동화, 버그 구간 녹화 확장을 만들어 운영 이슈 파악에 씁니다.",
    ],
  },
];

export default function IntroduceSection() {
  return (
    <section id="skills" className="scroll-mt-24">
      <Reveal>
        
        <h2 className="section-title">Skills</h2>
      </Reveal>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {axes.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.08}>
            <TiltCard className="h-full">
              <Card className="border-border/50 h-full">
                <CardHeader className="pb-3">
                  <img
                    src={`/images/icons/${item.icon}.webp`}
                    alt=""
                    width={56}
                    height={56}
                    loading="lazy"
                    className="mb-3 h-14 w-14"
                  />
                  <CardTitle className="text-base font-bold">{item.title}</CardTitle>
                  <p className="text-[13px] text-muted-foreground">{item.claim}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {item.items.map((t) => (
                      <li
                        key={t}
                        className="relative pl-4 text-[13px] leading-relaxed text-muted-foreground before:absolute before:left-0 before:top-[0.7em] before:h-1 before:w-1 before:rounded-full before:bg-muted-foreground/50"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
