export interface Metric {
  value: string;
  label: string;
}

/** 카드 맨 위에서 근거 숫자를 크게 보여 주는 줄 */
export function Metrics({ items }: { items?: Metric[] }) {
  if (!items || items.length === 0) return null;
  return (
    <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
      {items.map((m) => (
        <div key={m.label}>
          <dd className="text-2xl font-extrabold leading-none tracking-tight text-primary">{m.value}</dd>
          <dt className="mt-1 text-xs text-muted-foreground">{m.label}</dt>
        </div>
      ))}
    </dl>
  );
}
