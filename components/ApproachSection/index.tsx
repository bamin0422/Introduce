"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@web/components/ui/card";
import Reveal from "@web/components/motion/Reveal";
import { ParList } from "@web/components/ui/par";

const ONE_LINE =
  "추정하지 않고 재현과 실측으로 원인을 확정한 뒤, 고친 방식을 팀이 다시 쓰는 도구로 남기는 프론트엔드 개발자입니다.";

const axes = [
  {
    title: "실측으로 끝까지 판다",
    body: "140개사에 영향을 준 장애의 원인을 분리했고, 보안 이슈 259건을 분석해 방어를 도입했습니다.",
  },
  {
    title: "한 번 고친 것을 쌓이는 속도로 바꾼다",
    body: "설정 페이지 80여 개를 공통 패턴으로 묶고, Claude Code 스킬을 설치 패키지로 만들어 사내에 공유했습니다.",
  },
  {
    title: "AI를 먼저 일에 붙여 본다",
    body: "AI PR 리뷰 서버, 스킬, 무인 이슈 처리, 디자인 MCP를 만들었습니다. 결과를 믿지 않고 브라우저 검증과 승인 단계를 함께 넣었습니다.",
  },
];

const steps = [
  {
    no: "01",
    name: "재현",
    rule: "추정으로 고치지 않고, 같은 증상을 먼저 직접 만듭니다.",
    cases: [
      "140개사 장애: Playwright로 세션 응답을 변조하고 청크 요청을 차단해 증상을 하나씩 재현했습니다.",
      "웹메일 첨부 드래그: 테스트용 합성 이벤트로는 재현되지 않아 실제 Chrome 드래그 로그를 심어 확인했습니다.",
    ],
  },
  {
    no: "02",
    name: "실측으로 원인 확정",
    rule: "재현한 증상이 운영에서도 같은 모양으로 나오는지 맞춰 보고 원인을 가립니다.",
    cases: [
      "140개사 장애: Grafana 운영 로그와 대조해 어느 증상이 어느 원인에서 왔는지 나눴습니다.",
      "웹메일 첨부: 유휴 타이머 미실행, 레거시의 drop 전파 차단, Chrome에서 relatedTarget이 null로 들어오는 것, 세 원인을 하나씩 확정했습니다.",
      "태그 패널: 3번 리오픈된 끝에 Radix 포털의 pointer-events, FocusScope, 초기 데이터 참조 순서를 차례로 확정했습니다.",
    ],
  },
  {
    no: "03",
    name: "고침",
    rule: "원인과 수정이 일대일이 되게 고치고, 고친 뒤에도 실제 화면에서 다시 확인합니다.",
    cases: [
      "렌더 가드: 정상 화면을 빈 화면으로 오판하는 경로가 셋이어서, 판정을 보정하는 대신 오류 화면으로 가는 자동 이동을 없앴습니다. 핫픽스 뒤 실앱 체크리스트 18건을 통과했습니다.",
      "웹메일 첨부: 원인별로 PR 3건을 나눠 리뷰와 롤백이 쉽게 했습니다.",
    ],
  },
  {
    no: "04",
    name: "팀이 다시 쓰는 도구로 남김",
    rule: "한 번 풀어 낸 방식을 절차와 도구로 바꿔 다음 사람이 같은 일을 처음부터 하지 않게 합니다.",
    cases: [
      "리오픈 절차: 코드를 고치기 전에 이전 수정이 릴리스 브랜치에 머지됐는지, 서버가 내려주는 번들에 수정이 들어 있는지부터 확인하는 스킬로 남겼습니다.",
      "AI PR 리뷰 서버: 리뷰 대기를 4~8시간에서 1~2분으로 줄였습니다.",
      "설정 페이지 80여 개를 레이아웃, 훅, 권한 처리가 한 패턴으로 묶이게 했습니다.",
    ],
  },
];

export default function ApproachSection() {
  return (
    <section id="approach" className="scroll-mt-24">
      <Reveal>
        <h2 className="section-title">제가 이슈를 처리하는 방식</h2>
        <p className="-mt-4 mb-8 max-w-3xl text-base leading-relaxed text-muted-foreground">{ONE_LINE}</p>
      </Reveal>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {axes.map((axis, i) => (
          <Reveal key={axis.title} delay={i * 0.08}>
            <Card className="h-full border-border/50">
              <CardHeader className="pb-2">
                <p className="text-xs font-semibold text-primary">축 {i + 1}</p>
                <CardTitle className="text-base font-bold leading-snug">{axis.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">{axis.body}</p>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
        {steps.map((step, i) => (
          <Reveal key={step.no} delay={(i % 2) * 0.08}>
            <div className="h-full">
              <Card className="h-full border-border/50">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-bold text-secondary-foreground">
                      {step.no}
                    </span>
                    <CardTitle className="text-base font-bold">{step.name}</CardTitle>
                  </div>
                  <p className="pt-1 text-sm leading-relaxed text-foreground">{step.rule}</p>
                </CardHeader>
                <CardContent>
                  <ParList items={step.cases} />
                </CardContent>
              </Card>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
