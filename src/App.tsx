import { SearchBar } from './components/SearchBar'
import { CategoryFilter } from './components/CategoryFilter'
import { SortControl } from './components/SortControl'
import { ProductGrid } from './components/ProductGrid'
import { useQuery } from '@tanstack/react-query'
import { productQueries } from './api/productQueries'
import { useState } from 'react'

const PAGE_SIZE = 20

function App() {
  const [page, setPage] = useState(0);

  const {
    data: productsData, 
    isLoading: isProductsLoading, 
    error: productsError,
    refetch: refetchProducts
  } = useQuery(productQueries.list({
    skip: page * PAGE_SIZE, 
    limit: PAGE_SIZE
  }));

  const total = productsData?.total ?? 0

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
        <ProductGrid
          products={productsData?.products ?? []}
          loading={isProductsLoading}
          error={productsError}
          onRetry={refetchProducts}
        />

        <div className="pagination">
          <button
            className="btn"
            onClick={() => setPage((p) => p - 1)}
            disabled={page === 0 || isProductsLoading}
          >
            이전
          </button>
          <span className="pagination__info">
            {page + 1} / {Math.max(1, Math.ceil(total / PAGE_SIZE))}
          </span>
          <button
            className="btn"
            onClick={() => setPage((p) => p + 1)}
            disabled={(page + 1) * PAGE_SIZE >= total || isProductsLoading}
          >
            다음
          </button>
        </div>
      </main>
    </div>
  )
}

export default App
