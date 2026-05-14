import { SearchBar } from './components/SearchBar'
import { CategoryFilter } from './components/CategoryFilter'
import { SortControl } from './components/SortControl'
import { ProductGrid } from './components/ProductGrid'

const PAGE_SIZE = 20

function App() {

  return (
    <div className="app">
      <header className="app-header">
        <h1>🛍 Product Catalog</h1>
        <div className="controls">
          {/* ✏️ TODO: 아래 props를 채우세요 */}
          <SearchBar
            value={/* query */ ''}
            onChange={/* handleQueryChange */ () => {}}
          />
          <CategoryFilter
            categories={/* categories */ []}
            selected={/* category */ 'all'}
            onChange={/* handleCategoryChange */ () => {}}
          />
          <SortControl
            value={/* sort */ 'none'}
            onChange={/* handleSortChange */ () => {}}
          />
        </div>
      </header>

      <main>
        {/* ✏️ TODO: 아래 props를 채우세요 */}
        <ProductGrid
          products={/* sortedProducts */ []}
          loading={/* loading */ false}
          error={/* error */ null}
          onRetry={/* handleRetry */ () => {}}
        />

        {/* ─────────────────────────────────────────────────────
            [A] 페이지네이션 선택 시 — 아래 주석을 해제하고 사용
        ─────────────────────────────────────────────────────── */}
        {/*
        <div className="pagination">
          <button
            className="btn"
            onClick={() => setPage((p) => p - 1)}
            disabled={page === 0 || loading}
          >
            이전
          </button>
          <span className="pagination__info">
            {page + 1} / {Math.max(1, Math.ceil(total / PAGE_SIZE))}
          </span>
          <button
            className="btn"
            onClick={() => setPage((p) => p + 1)}
            disabled={(page + 1) * PAGE_SIZE >= total || loading}
          >
            다음
          </button>
        </div>
        */}
      </main>
    </div>
  )
}

export default App
