// Simulates a "heavy" module (e.g. one that pulls in a big date/number
// formatting library) so the Suspense fallback is visible on fast connections.
const start = Date.now()
while (Date.now() - start < 400) {
  // artificial CPU delay — stands in for parsing a large dependency
}

const stats = [
  { label: 'Bundle size saved', value: '~38%' },
  { label: 'Initial JS parsed', value: '142 KB' },
  { label: 'Chunk loaded', value: 'stats.js' },
]

export default function HeavyStats() {
  return (
    <div className="card">
      <h2>Stats panel</h2>
      <ul className="stat-list">
        {stats.map((s) => (
          <li key={s.label}>
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
