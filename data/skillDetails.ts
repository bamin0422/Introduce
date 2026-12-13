export interface SkillExample {
  /** 사용자가 하는 말이나 상황 */
  request: string;
  /** 스킬이 하는 일, 순서대로 */
  steps: string[];
  result?: string;
}

export interface SkillDetail {
  /** 언제 불리는지 */
  situation: string;
  /** 대화에서 스킬을 부르는 말 */
  triggers?: string[];
  examples: SkillExample[];
  /** 스킬을 이루는 단계 */
  parts: string[];
  /** 일하는 데 거치는 도구 */
  tools: string;
}

/** 키는 data/skills.ts의 스킬 이름. 상세가 없는 스킬은 목록에 한 줄 설명만 둔다 */
export const skillDetails: Record<string, SkillDetail> = {
  "trouble-maker": {
    situation: "결함을 발견해 Jira DOP에 이슈로 남겨야 할 때 씁니다.",
    examples: [
      {
        request: "문제 상황을 말로 설명한다",
        steps: ["설명에서 이슈 내용을 정리한다", "구성요소만 사용자에게 확인받는다", "Jira REST로 DOP 결함 이슈를 만든다"],
      },
    ],
    parts: ["문제 설명 받기", "구성요소 확인", "Jira DOP 결함 이슈 생성"],
    tools: "Jira REST",
  },
  rica: {
    situation: "새 기능의 스펙을 정리하고 곧바로 구현까지 이어 가고 싶을 때 씁니다.",
    examples: [
      {
        request: "스펙을 정리해 구현해 달라고 한다",
        steps: ["질문 폼으로 요구사항, 구현, 제약, 인수 시험을 받아 적는다", "적은 스펙을 기준으로 구현한다"],
      },
    ],
    parts: ["질문 폼으로 스펙 입력", "요구사항·구현·제약·인수 시험 기록", "구현"],
    tools: "대화형",
  },
  "resolve-and-pr": {
    situation: "Jira 이슈 키가 있고 수정부터 PR까지 한 번에 맡길 때 씁니다. 퇴근 뒤 무인 처리에서도 이 스킬이 쓰입니다.",
    examples: [
      {
        request: "이슈 키를 주고 처리해 달라고 한다",
        steps: ["브랜치를 만든다", "코드를 수정한다", "브라우저로 검증한다", "커밋하고 푸시한다", "PR을 올린다", "리뷰 요청 스킬을 마지막 단계로 부른다"],
      },
      {
        request: "Claude Code에 \"퇴근했어\"라고 입력한다",
        steps: ["Orca 자동화 두 개가 사람 없이 돈다", "다음 버전 fixVersion 이슈를 develop 대상 PR로 올린다", "결과를 HTML 보고서로 메일에 보낸다"],
      },
    ],
    parts: ["이슈 키로 브랜치 생성", "구현", "브라우저 검증", "커밋", "푸시", "PR 생성", "리뷰 요청 스킬 호출"],
    tools: "git, Stash REST, 브라우저",
  },
  "reopen-handler": {
    situation: "리오픈된 이슈를 다시 처리해야 할 때 씁니다. 퇴근 뒤 무인 처리에서도 이 스킬이 쓰입니다.",
    examples: [
      {
        request: "리오픈된 이슈를 처리해 달라고 한다",
        steps: ["리오픈 사유를 진단한다", "이전 수정이 머지·배포됐는지 가린다", "release 대상 PR까지 처리한다", "리뷰 요청 스킬을 마지막 단계로 부른다"],
      },
      {
        request: "Claude Code에 \"퇴근했어\"라고 입력한다",
        steps: ["본인의 Reopen 이슈를 최신 release 브랜치 대상 PR로 올린다", "결과를 HTML 보고서로 메일에 보낸다"],
      },
    ],
    parts: ["리오픈 사유 진단", "이전 수정의 머지·배포 여부 판별", "release 대상 PR 처리", "리뷰 요청 스킬 호출"],
    tools: "Jira, git",
  },
  "dop-local": {
    situation: "특정 브랜치를 특정 회사(테넌트)로 로그인해 실서버에 붙여 확인해야 할 때 씁니다.",
    triggers: ["mock 끄고 띄워줘", "실서버로 dev 서버", "특정 회사로 로그인"],
    examples: [
      {
        request: "mock을 끄고 특정 회사로 로그인되는 dev 서버를 띄워 달라고 한다",
        steps: ["로그인 회사 선택 단계를 건너뛰도록 임시 패치한다", "dev 서버를 실서버에 붙여 띄운다"],
        result: "임시 패치는 로컬 전용이며 커밋하지 않습니다.",
      },
    ],
    parts: ["브랜치 선택", "회사(테넌트) 지정", "로그인 임시 패치", "dev 서버 기동"],
    tools: "dev 서버",
  },
  "dop-dev-login": {
    situation: "dop-local과 한 짝으로, 로그인할 때 회사 선택을 건너뛰고 싶을 때 씁니다.",
    examples: [
      {
        request: "dev 서버를 특정 회사로 바로 로그인되게 띄워 달라고 한다",
        steps: ["로그인 회사 선택을 건너뛰는 임시 패치를 넣는다", "dev 서버를 기동한다"],
        result: "임시 패치는 커밋하지 않습니다.",
      },
    ],
    parts: ["로그인 임시 패치", "dev 서버 기동"],
    tools: "dev 서버",
  },
  "pr-review-request": {
    situation: "PR을 올린 직후 팀 대화방에 리뷰를 부탁할 때 씁니다. resolve-and-pr과 reopen-handler의 마지막 단계로 불립니다.",
    examples: [
      {
        request: "PR 생성이 끝난다",
        steps: [
          "「PR 부탁드립니다!」와 본인이 작성한 열린 PR 필터 링크를 정한다",
          "PC 메신저에 원격 디버깅 포트로 붙는다",
          "대화방 헤더로 방을 확인하고 메시지를 보낸다",
          "메시지 줄 수가 늘었는지로 전송 성공을 판정한다",
          "원래 보던 방으로 돌아간다",
        ],
      },
    ],
    parts: ["보낼 내용 결정", "메신저 원격 조작", "대화방 확인", "전송", "성공 판정", "원래 방 복귀"],
    tools: "메신저 CDP. 전송 차단 스위치, 최근 6건 중복 링크 검사, 직전과 다른 캐릭터 그림 고르기가 안전장치입니다.",
  },
  "pr-auto-approve": {
    situation: "리뷰어로 지정된 PR을 처리해야 할 때 씁니다. 남이 올린 PR 쪽을 맡습니다.",
    examples: [
      {
        request: "리뷰어로 지정된 PR이 올라온다",
        steps: ["리뷰어로 지정된 열린 PR을 조회한다", "PR을 읽고 판정과 승인을 한다", "승인 상태가 APPROVED가 됐는지 다시 확인한다"],
      },
    ],
    parts: ["리뷰어 지정 PR 조회", "판정", "승인", "승인 상태 재확인"],
    tools: "Stash REST, launchd(1분 간격 감시)",
  },
  "branch-revision": {
    situation: "release나 hotfix 브랜치를 만들 때 씁니다.",
    examples: [
      {
        request: "release 또는 hotfix 브랜치를 만든다",
        steps: ["레거시 리소스 리비전을 브랜치 버전으로 갱신한다", "갱신분을 커밋한다"],
      },
    ],
    parts: ["브랜치 버전 확인", "레거시 리소스 리비전 갱신", "커밋"],
    tools: "git",
  },
  "dop-deploy": {
    situation: "개발 배포나 검수 배포를 돌릴 때 씁니다. 검수 배포는 release 브랜치에 머지한 뒤에 합니다.",
    triggers: ["개발배포 <브랜치> 배포해줘", "검수배포 <브랜치> 해줘", "dev 배포", "stg 배포", "검수 올려줘"],
    examples: [
      {
        request: "검수배포 <브랜치> 해줘",
        steps: ["배포 잡을 실행한다", "상태를 읽는다", "승인 입력 대기가 걸리면 바로 알린다"],
      },
    ],
    parts: ["배포 종류 판단(개발·검수)", "배포 잡 실행", "상태 확인", "승인 입력 대기 알림"],
    tools: "Jenkins REST",
  },
  "messenger-deploy": {
    situation: "PC 메신저의 새 빌드를 개발 환경에 내보낼 때 씁니다.",
    examples: [
      {
        request: "PC 메신저를 개발 환경에 배포한다",
        steps: ["Windows와 Mac 빌드를 개발 환경에 배포한다", "업데이트센터에 등록한다"],
      },
    ],
    parts: ["Windows 빌드 배포", "Mac 빌드 배포", "업데이트센터 등록"],
    tools: "Jenkins, Xcode Cloud",
  },
  "redmine-deploy-issue": {
    situation: "운영 배포를 요청하는 이슈를 만들거나 조회할 때 씁니다.",
    triggers: ["운영배포 이슈 올려줘", "레드마인에 배포 요청", "운영배포 하나 만들어줘"],
    examples: [
      {
        request: "운영배포 이슈 올려줘",
        steps: ["사내 레드마인에 운영 배포 요청 이슈를 만든다"],
      },
      {
        request: "기존 이슈처럼 만들어 달라고 한다",
        steps: ["기존 이슈를 복사해 새 이슈를 만든다"],
      },
    ],
    parts: ["요청 내용 확인", "이슈 생성 또는 조회"],
    tools: "Redmine",
  },
  "test-guide": {
    situation: "처리한 이슈를 검수에 넘기면서 테스트 방법을 이슈에 남길 때 씁니다.",
    examples: [
      {
        request: "이슈의 테스트 가이드를 달아 달라고 한다",
        steps: ["이슈, 댓글, PR을 읽는다", "이슈 해결 요약, 테스트 절차 표, 참고를 담은 코멘트를 만든다", "코멘트를 이슈에 등록한다"],
      },
    ],
    parts: ["이슈·댓글·PR 읽기", "이슈 해결 요약", "테스트 절차 표", "참고", "코멘트 등록"],
    tools: "Jira, Stash",
  },
  "weekly-report": {
    situation: "한 주 일을 팀 양식의 주간 보고로 정리해야 할 때 씁니다.",
    examples: [
      {
        request: "이번 주 주간 보고를 만들어 달라고 한다",
        steps: ["커밋, PR, Jira에서 한 주 일을 모은다", "팀 양식 세 칸으로 정리한다", "PDF를 만들어 임시저장한다"],
      },
    ],
    parts: ["커밋·PR·Jira 수집", "팀 양식 세 칸으로 정리", "PDF 생성", "임시저장"],
    tools: "git, 브라우저",
  },
  "daou-corp-report": {
    situation: "전사 PPT 양식에 맞는 보고 자료가 필요할 때 씁니다.",
    examples: [
      {
        request: "보고용 슬라이드를 만들어 달라고 한다",
        steps: ["전사 PPT 양식의 치수와 팔레트를 적용한다", "보고용 HTML 슬라이드를 만든다"],
      },
    ],
    parts: ["양식 치수·팔레트 적용", "HTML 슬라이드 작성"],
    tools: "HTML",
  },
  "korean-rewrite": {
    situation: "이미 쓴 한글 글에서 AI 말버릇을 걷어 내고 다시 다듬을 때 씁니다.",
    triggers: ["윤문해줘", "AI 티 안 나게 다시 써", "슬로건·대구 빼고"],
    examples: [
      {
        request: "이 글을 AI 티 안 나게 다시 써 달라고 한다",
        steps: ["글 형태를 고른다", "슬로건, 대구, 괄호 압축 같은 말버릇을 걷어 낸다", "사전과 기사를 조회해 쓰임이 맞는 표현으로 다듬는다"],
      },
    ],
    parts: ["글 형태 선택", "말버릇 제거", "사전·기사 조회", "문장 다듬기"],
    tools: "사전·기사 조회",
  },
  "community-post": {
    situation: "HTML 자료를 사내 커뮤니티 게시판에 올릴 때 씁니다.",
    triggers: ["커뮤니티에 공유", "게시판에 글 올려", "이 자료 팀에 공유해줘"],
    examples: [
      {
        request: "이 자료를 커뮤니티에 공유해 줘",
        steps: ["본문에 내장 HTML 뷰어를 넣는다", "파일을 첨부하고 말머리를 고른다", "브라우저를 조작해 등록까지 마친다"],
      },
    ],
    parts: ["내장 뷰어 본문 작성", "파일 첨부", "말머리 선택", "등록"],
    tools: "브라우저 자동화",
  },
  "messenger-send": {
    situation: "PC 메신저로 메시지, 파일, 캐릭터 그림을 보낼 때 씁니다.",
    examples: [
      {
        request: "메신저로 메시지나 파일을 보내 달라고 한다",
        steps: ["PC 메신저에 붙어 내용을 보낸다", "AI가 보냈다는 태그가 붙는다"],
      },
    ],
    parts: ["메신저 연결", "메시지·파일·캐릭터 그림 전송", "AI 전송 태그 부착"],
    tools: "cua Space, CDP",
  },
  i18n: {
    situation: "화면에 새 문구를 넣으면서 다국어 키를 번역해야 할 때 씁니다.",
    examples: [
      {
        request: "i18n 키와 한국어 값을 준다",
        steps: ["영어, 일어, 중국어, 베트남어로 번역한다", "한 항목이면 텍스트로, 여러 항목이면 TSV 파일로 낸다"],
        result: "번역을 마친 뒤에는 i18n-sheet-sync로 사내 번역 시트에 올립니다.",
      },
    ],
    parts: ["키와 한국어 값 입력", "4개 언어 번역", "결과 출력"],
    tools: "대화형",
  },
  "i18n-sheet-sync": {
    situation: "코드에 추가한 다국어 키와 번역을 사내 번역 시트에 반영할 때 씁니다.",
    triggers: ["다국어 시트 반영", "번역 시트 최신화", "다국어 시트에 올려줘"],
    examples: [
      {
        request: "다국어 시트 반영해 줘",
        steps: ["locale 파일에서 바뀐 키와 번역을 찾는다", "브라우저를 조작해 사내 번역 시트에 올린다"],
      },
    ],
    parts: ["locale 변경분 확인", "시트 열기", "키와 번역 반영"],
    tools: "브라우저(시트에 API가 없어 화면을 직접 조작)",
  },
  "secure-secret": {
    situation: "비밀번호 같은 비밀값을 대화에 남기지 않고 써야 할 때 씁니다.",
    examples: [
      {
        request: "로그인에 비밀값이 필요하다",
        steps: ["대화창 대신 시스템 대화상자로 값을 받는다", "Keychain에 둔다", "로그인 화면에 대신 넣는다"],
        result: "스크립트가 security 명령으로 값을 꺼내 쓰므로 비밀값이 파일이나 대화에 남지 않습니다.",
      },
    ],
    parts: ["시스템 대화상자로 입력", "Keychain 저장", "로그인 화면에 대신 입력"],
    tools: "Keychain",
  },
};
