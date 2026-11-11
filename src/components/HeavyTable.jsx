const start = Date.now()
while (Date.now() - start < 400) {
  // artificial delay standing in for e.g. a grid library's parse cost
}

const rows = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  name: `Item ${i + 1}`,
  status: i % 2 === 0 ? 'Active' : 'Pending',
}))

export default function HeavyTable() {
  return (
    <div className="card">
      <h2>Data table</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.name}</td>
              <td>{r.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
