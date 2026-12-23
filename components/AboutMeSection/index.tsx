import Link from "next/link";
import Reveal from "@web/components/motion/Reveal";
import { Metrics } from "@web/components/ui/metrics";
import { cn } from "@web/lib/utils";
import { HOW_I_WORK, HOW_I_WORK_TITLE, summaryCards, type SummaryCard } from "@web/data/resume";

/** About me. 핵심 카드를 한눈에 보여 준다(소개 문장은 첫 화면에 있다). 카드를 누르면 아래 상세로 이동한다. */
export default function AboutMeSection() {
  return (
    <section id="summary" className="scroll-mt-24">
      <Reveal>
        <h2 className="section-title">About me</h2>
      </Reveal>
      <Reveal>
        <div className="mb-8 rounded-[var(--radius)] bg-card p-6">
          <h3 className="mb-3 text-sm font-bold text-foreground">{HOW_I_WORK_TITLE}</h3>
          <dl className="space-y-3">
            {HOW_I_WORK.map((w) => (
              <div key={w.label} className="grid gap-1 text-[13px] leading-relaxed sm:grid-cols-[11rem_1fr] sm:gap-4">
                <dt className="font-semibold text-primary">{w.label}</dt>
                <dd className="text-muted-foreground">{w.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
      <ol className="grid gap-4 md:grid-cols-2">
        {summaryCards.map((card, i) => (
          <Reveal key={card.id} className="h-full">
            <li className="h-full list-none">
              <SummaryLink card={card}>
                <div className="flex flex-col gap-2 p-6">
                  <span className="text-xs font-semibold text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-lg font-bold leading-snug tracking-tight text-foreground">{card.title}</h3>
                  <p className="text-xs font-semibold text-primary">{card.stack}</p>
                  <Metrics items={card.metrics} />
                  <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">{card.result}</p>
                </div>
              </SummaryLink>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

/** 사이트 안 경로는 Link, 같은 페이지의 #id는 a로 연다 */
function SummaryLink({ card, children }: { card: SummaryCard; children: React.ReactNode }) {
  const className = cn(
    "glass grid h-full overflow-hidden rounded-[var(--radius)] transition-colors hover:bg-muted",
    card.emphasis && "ring-2 ring-primary/40"
  );
  return card.href.startsWith("/") ? (
    <Link href={card.href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={card.href} className={className}>
      {children}
    </a>
  );
}
