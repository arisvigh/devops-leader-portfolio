export function MetricStrip({
  items,
}: {
  items: { label: string; value: string }[];
}) {
  return (
    <div className="grid gap-4 rounded-2xl border p-6 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((m) => (
        <div key={m.label}>
          <div className="text-2xl font-semibold">{m.value}</div>
          <div className="text-sm text-muted-foreground">{m.label}</div>
        </div>
      ))}
    </div>
  );
}

