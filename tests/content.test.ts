import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { resumeData, summaryCards } from "../data/resume";
import * as office from "../data/office";
import { skillGroups } from "../data/skills";
import { skillDetails } from "../data/skillDetails";

const allText = JSON.stringify([resumeData, summaryCards, office, skillGroups, skillDetails]);

test("핵심 경력 카드는 모두 경력 상세의 앵커로 연결된다", () => {
  const ids = resumeData.experience.flatMap((e) => e.items.map((i) => `#${i.id}`));
  assert.deepEqual(summaryCards.map((c) => c.href), ids);
});

test("사이트 안 앵커가 가리키는 항목이 있다", () => {
  const sectionIds = resumeData.experience.flatMap((e) => e.items.flatMap((i) => i.sections.map((s) => s.id)));
  assert.ok(sectionIds.includes("orca"));
  assert.match(readFileSync("app/office/page.tsx", "utf8"), /href="\/#orca"/);
});

test("스킬마다 연결된 상세 페이지가 있다", () => {
  const names = skillGroups.flatMap((g) => g.skills.map((s) => s.name));
  assert.deepEqual(Object.keys(skillDetails).filter((slug) => !names.includes(slug)), []);
});

test("전화번호, Jira 이슈 번호, 통일하기로 한 옛 표기가 없다", () => {
  assert.doesNotMatch(allText, /010-?\d{4}-?\d{4}/);
  assert.doesNotMatch(allText, /\b(?!CVE-)[A-Z]{2,}-\d{3,}/);
  assert.doesNotMatch(allText, /ego-browser|영향 판정은 AI에 맡기지 않고/);
});
