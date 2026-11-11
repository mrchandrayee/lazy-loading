import React, { Suspense, lazy, useState } from 'react'
import LazyImageGallery from './components/LazyImageGallery.jsx'

// --- Code-splitting with React.lazy ---
// Each of these becomes its own JS chunk, only fetched when rendered.
const HeavyStats = lazy(() => import('./components/HeavyStats.jsx'))
const HeavyChart = lazy(() => import('./components/HeavyChart.jsx'))
const HeavyTable = lazy(() => import('./components/HeavyTable.jsx'))

const TABS = [
  { id: 'stats', label: 'Stats panel', Component: HeavyStats },
  { id: 'chart', label: 'Chart panel', Component: HeavyChart },
  { id: 'table', label: 'Data table', Component: HeavyTable },
]

function Spinner({ label }) {
  return (
    <div className="spinner-wrap" role="status" aria-live="polite">
      <div className="spinner" />
      <span>{label}</span>
    </div>
  )
}

export default function App() {
  const [activeTab, setActiveTab] = useState(null)
  const [view, setView] = useState('components') // 'components' | 'images'

  const active = TABS.find((t) => t.id === activeTab)

  return (
    <div className="app">
      <header className="header">
        <h1>React Lazy Loading Demo</h1>
        <p>Code-splitting with <code>React.lazy</code> + <code>Suspense</code>, and lazy image loading.</p>
        <nav className="view-toggle">
          <button
            className={view === 'components' ? 'active' : ''}
            onClick={() => setView('components')}
          >
            Component splitting
          </button>
          <button
            className={view === 'images' ? 'active' : ''}
            onClick={() => setView('images')}
          >
            Image lazy loading
          </button>
        </nav>
      </header>

      {view === 'components' && (
        <main>
          <p className="hint">
            Open devtools - Network tab, then click a panel below. Each one loads
            its own JS chunk on demand instead of shipping in the main bundle.
          </p>
          <div className="tabs">
            {TABS.map((t) => (
              <button
                key={t.id}
                className={activeTab === t.id ? 'active' : ''}
                onClick={() => setActiveTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="panel">
            {active ? (
              <Suspense fallback={<Spinner label={`Loading ${active.label}…`} />}>
                <active.Component />
              </Suspense>
            ) : (
              <p className="placeholder">Pick a panel above to load its chunk.</p>
            )}
          </div>
        </main>
      )}

      {view === 'images' && (
        <main>
          <p className="hint">
            Scroll down. Images only fetch once they approach the viewport
            (IntersectionObserver), same idea as native <code>loading="lazy"</code>.
          </p>
          <LazyImageGallery />
        </main>
      )}
    </div>
  )
}
