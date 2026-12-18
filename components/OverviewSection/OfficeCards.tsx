import Link from "next/link";
import Reveal from "@web/components/motion/Reveal";
import SkillFlow from "@web/components/SkillFlow";
import { highlightCard } from "@web/data/office";

/** Orca 봇 활용 AI Workflow 구성. 하이라이트 맨 위의 카드 한 장 */
export default function OfficeCards() {
  const card = highlightCard;
  return (
    <Reveal className="mb-4">
      <article className="glass rounded-[var(--radius)] p-6">
        <p className="text-xs font-semibold text-muted-foreground">{card.title}</p>
        <h3 className="text-xl font-bold tracking-tight">Orca 업무 봇 팀</h3>
        <p className="mt-1 text-[13px] text-muted-foreground">{card.claim}</p>
        <div className="mt-4">
          <SkillFlow variant={card.flow.variant} steps={card.flow.steps} label={card.flow.label} />
        </div>
        <ul className="mt-4 grid gap-x-8 gap-y-1.5 md:grid-cols-2">
          {card.facts.map((f) => (
            <li
              key={f}
              className="relative pl-4 text-[13px] leading-relaxed text-muted-foreground before:absolute before:left-0 before:top-[0.7em] before:h-1 before:w-1 before:rounded-full before:bg-muted-foreground/50"
            >
              {f}
            </li>
          ))}
        </ul>
        <Link href="/office" className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
          Workflow 전체 보기 →
        </Link>
      </article>
    </Reveal>
  );
}
