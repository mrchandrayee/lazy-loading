const start = Date.now()
while (Date.now() - start < 400) {
  // artificial delay standing in for a charting library's parse cost
}

const bars = [40, 70, 55, 90, 65, 30, 80]

export default function HeavyChart() {
  return (
    <div className="card">
      <h2>Chart panel</h2>
      <div className="chart">
        {bars.map((h, i) => (
          <div key={i} className="bar" style={{ height: `${h}%` }} />
        ))}
      </div>
      <p className="muted">This chart's code only downloaded when you opened this tab.</p>
    </div>
  )
}
