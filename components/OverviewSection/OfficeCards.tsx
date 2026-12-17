import Link from "next/link";
import Reveal from "@web/components/motion/Reveal";
import SkillFlow from "@web/components/SkillFlow";
import { highlightCards } from "@web/data/office";

/** Orca 봇 활용 AI Workflow 구성. 두 칸 카드, 좁은 화면에서는 한 칸으로 접힌다 */
export default function OfficeCards() {
  return (
    <div className="mt-10">
      <Reveal>
        <h3 className="text-xl font-bold tracking-tight">Orca 봇 활용 AI Workflow 구성 — 쿠리만쥬 오피스</h3>
      </Reveal>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {highlightCards.map((card) => (
          <Reveal key={card.title} className="h-full">
            <article className="glass flex h-full flex-col rounded-[var(--radius)] p-6">
              <h4 className="text-[17px] font-bold tracking-tight">{card.title}</h4>
              <p className="mt-1 text-[13px] text-muted-foreground">{card.claim}</p>
              <div className="mt-4">
                <SkillFlow variant={card.flow.variant} steps={card.flow.steps} label={card.flow.label} />
              </div>
              <ul className="mt-4 flex-1 space-y-1.5">
                {card.facts.map((f) => (
                  <li
                    key={f}
                    className="relative pl-4 text-[13px] leading-relaxed text-muted-foreground before:absolute before:left-0 before:top-[0.7em] before:h-1 before:w-1 before:rounded-full before:bg-muted-foreground/50"
                  >
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/office" className="mt-4 text-sm font-semibold text-primary hover:underline">
                자세히 보기 →
              </Link>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
