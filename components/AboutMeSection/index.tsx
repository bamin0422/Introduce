import { Metrics } from "@web/components/ui/metrics";
import { summaryCards } from "@web/data/resume";

/** 핵심 경력. 성과를 한눈에 보여 주고, 카드를 누르면 경력 상세로 이동한다. */
export default function AboutMeSection() {
  return (
    <section id="summary" className="scroll-mt-24">
      <h2 className="section-title">핵심 경력</h2>
      <ol className="grid gap-4 md:grid-cols-2">
        {summaryCards.map((card) => (
          <li key={card.id}>
            <a href={card.href} className="glass flex h-full flex-col gap-2 rounded-[var(--radius)] p-6 transition-colors hover:bg-muted">
              <h3 className="text-lg font-bold leading-snug tracking-tight text-foreground">{card.title}</h3>
              <Metrics items={card.metrics} />
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.result}</p>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
