export interface SkillEntry {
  name: string;
  /** 원천에 설명이 없는 스킬은 비워 둔다 */
  description?: string;
  /** 자기 상세 페이지가 없을 때 대신 보여 줄 스킬 이름 */
  detailSlug?: string;
}

export interface SkillGroup {
  title: string;
  skills: SkillEntry[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "등록",
    skills: [
      { name: "trouble-maker", description: "문제 설명으로 Jira DOP 결함 이슈를 만듭니다. 구성요소만 확인받습니다." },
      { name: "rica", description: "질문 폼으로 요구사항, 구현, 제약, 인수 시험을 담은 스펙을 받아 적고 구현까지 이어 갑니다." },
    ],
  },
  {
    title: "개발",
    skills: [
      { name: "resolve-and-pr", description: "이슈 키로 브랜치를 만들어 구현하고 브라우저로 검증한 뒤 커밋과 푸시, PR까지 한 번에 처리합니다." },
      { name: "reopen-handler", description: "리오픈된 이슈의 사유를 진단하고 이전 수정의 머지와 배포 여부를 가린 뒤 release 대상 PR까지 처리합니다." },
      { name: "dop-local", description: "특정 브랜치를 특정 회사(테넌트)로 로컬에서 실서버에 붙여 띄웁니다." },
      { name: "dop-dev-login", description: "로그인 회사 선택을 건너뛰는 임시 패치는 커밋하지 않습니다." },
    ],
  },
  {
    title: "리뷰",
    skills: [
      { name: "pr-review-request", description: "PR 생성 직후 팀방에 리뷰 요청을 보냅니다." },
      { name: "pr-auto-approve", description: "리뷰어로 지정된 PR을 읽고 판정과 승인을 합니다." },
    ],
  },
  {
    title: "배포",
    skills: [
      { name: "branch-revision", description: "release, hotfix 브랜치를 만들 때 레거시 리소스 리비전을 브랜치 버전으로 갱신하고 커밋합니다." },
      { name: "dop-deploy", description: "사내 Jenkins 잡으로 개발과 검수 배포를 돌리고 승인 입력 대기가 걸리면 알립니다." },
      { name: "dop-deploy-akeeper", description: "dop-deploy와 같은 줄에 묶인 배포 스킬입니다. 자세한 내용은 dop-deploy 페이지에 함께 적었습니다.", detailSlug: "dop-deploy" },
      { name: "messenger-deploy", description: "PC 메신저 Windows와 Mac 빌드를 개발 환경에 배포하고 업데이트센터에 등록합니다." },
      { name: "redmine-deploy-issue", description: "운영 배포 요청 이슈를 사내 레드마인에 만들거나 조회합니다." },
    ],
  },
  {
    title: "검수와 관측",
    skills: [
      { name: "test-guide", description: "이슈, 댓글, PR을 읽고 이슈 해결 요약, 테스트 절차 표, 참고를 담은 코멘트를 이슈에 등록합니다." },
      { name: "sentry-weekly-mail", description: "Sentry 주간 요약." },
      { name: "sentry-weekly-agent", description: "Sentry 상위 결함 처리." },
      { name: "sentry-mail-digest", description: "메일 API 오류 요약." },
    ],
  },
  {
    title: "보고와 공유",
    skills: [
      { name: "weekly-report", description: "커밋, PR, Jira에서 한 주 일을 모아 팀 양식 세 칸으로 정리하고 PDF를 만들어 임시저장합니다." },
      { name: "daou-corp-report", description: "전사 PPT 양식 치수와 팔레트로 보고용 HTML 슬라이드를 만듭니다." },
      { name: "korean-rewrite", description: "슬로건, 대구, 괄호 압축 같은 말버릇을 걷어 내고 한국어 문장을 다듬습니다." },
      { name: "community-post", description: "HTML 자료를 사내 커뮤니티 게시판에 내장 뷰어와 함께 올립니다." },
    ],
  },
  {
    title: "기반 도구",
    skills: [
      { name: "messenger-send", description: "PC 메신저로 메시지, 파일, 캐릭터 그림을 보냅니다. AI가 보냈다는 태그가 붙습니다." },
      { name: "i18n", description: "다국어 키를 4개 언어로 번역합니다." },
      { name: "i18n-sheet-sync", description: "번역을 사내 번역 시트에 반영합니다." },
      { name: "secure-secret", description: "비밀값을 대화창 대신 시스템 대화상자로 받아 Keychain에 두고 로그인 화면에 대신 넣습니다." },
      { name: "ego-browser", description: "브라우저 조작." },
      { name: "ask-gemini", description: "이미지 생성과 Gemini 질문." },
      { name: "daoubuddy-schedule", description: "Daou 버디 일정과 할 일 등록." },
      { name: "clova-note", description: "클로바노트 전사를 회의록 HTML로 만들어 드라이브에 업로드." },
      { name: "phone-harness", description: "휴대폰(iPhone, Android) 화면 조작." },
    ],
  },
];

/** 이슈 등록에서 보고까지 이어지는 대표 흐름. 단계마다 대표 스킬 하나를 보여 준다 */
export const skillStages = [
  { title: "등록", skill: "trouble-maker" },
  { title: "개발", skill: "resolve-and-pr" },
  { title: "리뷰", skill: "pr-review-request" },
  { title: "배포", skill: "dop-deploy" },
  { title: "검수", skill: "test-guide" },
  { title: "보고", skill: "weekly-report" },
];

/** 스킬이 흐름의 몇 번째 단계에 속하는지. 기반 도구는 단계가 없다 */
export function stageIndexOf(skillName: string): number | null {
  const index = skillGroups.findIndex((g) => g.skills.some((s) => s.name === skillName));
  return index >= 0 && index < skillStages.length ? index : null;
}

export const commonFlow = skillStages.map((s) => ({ label: s.title, sub: s.skill }));

/** 그룹 순서(등록, 개발, 리뷰, 배포, 검수와 관측, 보고와 공유, 기반 도구)에 맞춘 애니메이션 모션 */
const groupVariants = ["step", "code", "review", "deploy", "step", "report", "step"] as const;

export function variantOf(skillName: string) {
  const index = skillGroups.findIndex((g) => g.skills.some((s) => s.name === skillName));
  return groupVariants[index] ?? "step";
}

/** 그룹 순서에 맞춘 카테고리 아이콘 */
const groupIconFiles = ["register", "dev", "review", "deploy", "qa", "report", "base"] as const;

/** 대표 스킬만 자기 아이콘을 가진다 */
const skillIconNames = [
  "resolve-and-pr",
  "sentry-weekly-mail",
  "weekly-report",
  "ask-gemini",
  "phone-harness",
  "secure-secret",
] as const;

const iconPath = (file: string) => `/images/skills/${file}.png`;

export function groupIconOf(groupTitle: string) {
  const index = skillGroups.findIndex((g) => g.title === groupTitle);
  return iconPath(groupIconFiles[index] ?? "base");
}

/** 자기 아이콘이 없으면 속한 그룹의 아이콘을 쓴다 */
export function iconOf(skillName: string) {
  const own = (skillIconNames as readonly string[]).includes(skillName);
  if (own) return iconPath(skillName);
  const group = skillGroups.find((g) => g.skills.some((x) => x.name === skillName));
  return groupIconOf(group?.title ?? "");
}
