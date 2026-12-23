export function Price({ amount, unit }: { amount: string; unit: string }) {
  return (
    <p>
      <span className="block text-sm text-ink-muted">Starting at</span>
      <span className="text-4xl font-black tracking-tighter">{amount}</span> <span className="text-ink-muted">{unit}</span>
    </p>
  )
}
