import { resumeData } from "@web/data/resume";

/** 학력, 수상 이력, 논문, 기타 활동을 날짜와 함께 한 줄씩 나열한다 */
export default function AwardsSection() {
  return (
    <section id="awards" className="scroll-mt-24">
      <h2 className="section-title">학력·수상·논문·기타 활동</h2>
      <div className="grid gap-10 md:grid-cols-2">
        <div className="md:col-span-2">
          <h3 className="mb-4 text-sm font-semibold text-muted-foreground">학력</h3>
          <div className="border-y border-border/60 py-4">
            <p className="font-semibold">
              {resumeData.education.school} · <span className="font-normal">{resumeData.education.major}</span>
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{resumeData.education.period}</p>
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold text-muted-foreground">수상</h3>
          <ul className="divide-y divide-border/60 border-y border-border/60">
            {resumeData.awards.map((a) => (
              <li key={a.title} className="py-4">
                <p className="font-semibold">
                  {a.prize} · <span className="font-normal">{a.title}</span>
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {a.issuer} · {a.date}
                  {a.note ? ` · ${a.note}` : ""}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold text-muted-foreground">논문</h3>
          <ul className="divide-y divide-border/60 border-y border-border/60">
            {resumeData.publications.map((p) => (
              <li key={p.title} className="py-4">
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="hover:text-primary hover:underline">{p.title}</a>
                <p className="mt-1 text-sm text-muted-foreground">
                  {p.venue} · {p.author} · {p.date}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h3 className="mb-4 text-sm font-semibold text-muted-foreground">기타 활동</h3>
          <ul className="divide-y divide-border/60 border-y border-border/60">
            {resumeData.articles.map((a) => (
              <li key={a.title} className="py-4">
                {a.url ? (
                  <a href={a.url} target="_blank" rel="noopener noreferrer" className="hover:text-primary hover:underline">{a.title}</a>
                ) : (
                  <p>{a.title}</p>
                )}
                <p className="mt-1 text-sm text-muted-foreground">{a.venue} · {a.date}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
