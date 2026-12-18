import Reveal from "@web/components/motion/Reveal";
import { experience, HOW_I_WORK, INTRO } from "@web/data/resume";

/** About me. 소개 문장 아래에 핵심 경력 카드 7장을 한눈에 보여 준다. 카드를 누르면 아래 상세로 이동한다. */
export default function AboutMeSection() {
  const items = experience.flatMap((e) => e.items);
  return (
    <section id="summary" className="scroll-mt-24">
      <Reveal>
        <h2 className="section-title">About me</h2>
        <div className="mb-8 max-w-3xl ">
          <p className="text-xl font-bold leading-relaxed tracking-tight text-foreground md:text-2xl">{INTRO[2]}</p>
        </div>
      </Reveal>
      <Reveal>
        <div className="mb-8 rounded-[var(--radius)] bg-card p-6">
          <h3 className="mb-3 text-sm font-bold text-foreground">이렇게 배우고 일합니다</h3>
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
        {items.map((item, i) => (
          <Reveal key={item.id} className={`h-full${i === items.length - 1 && items.length % 2 === 1 ? " md:col-span-2" : ""}`}>
            <li className="h-full list-none">
              <a
                href={`#${item.id}`}
                className="glass flex h-full flex-col gap-2 rounded-[var(--radius)] p-6 transition-colors hover:bg-muted"
              >
                <span className="text-xs font-semibold text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-lg font-bold leading-snug tracking-tight text-foreground">{item.title}</h3>
                <p className="text-xs font-semibold text-primary">{item.stack}</p>
                <p className="text-[13px] leading-relaxed text-muted-foreground">{item.result}</p>
              </a>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
