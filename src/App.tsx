import { useState, useEffect, useMemo, useCallback, useRef } from 'react'
import { fetchProducts, fetchCategories } from './api/products'
import type { Product, SortOption } from './types/product'
import { useDebounce } from './hooks/useDebounce'
import { SearchBar } from './components/SearchBar'
import { CategoryFilter } from './components/CategoryFilter'
import { SortControl } from './components/SortControl'
import { ProductGrid } from './components/ProductGrid'

const PAGE_SIZE = 20

function App() {
  /* ════════════════════════════════════════════════════════════════
   *  ✏️ [TEST 1] 상태 정의  (목표: 3분)
   * ════════════════════════════════════════════════════════════════
   *  아래 주석 처리된 상태들을 작성하세요. (필요에 맞게 조정 가능)
   *
   *  • query           — 검색 input의 value (string)
   *  • category        — 선택된 카테고리 ('all' | 카테고리명)
   *  • sort            — 정렬 옵션 (SortOption, 기본 'none')
   *  • page            — 현재 페이지 (0부터 시작) [페이지네이션 선택 시]
   *  • products        — 로드된 상품 리스트 (Product[])
   *  • total           — 전체 상품 수 (페이지네이션 계산용)
   *  • categories      — 카테고리 목록 (string[])
   *  • loading         — 로딩 여부 (boolean)
   *  • error           — 에러 (Error | null)
   *
   *  그리고 debouncedQuery는 useDebounce(query, 300)
   * ════════════════════════════════════════════════════════════════ */

  // ✏️ TODO: 상태 정의


  /* ════════════════════════════════════════════════════════════════
   *  ✏️ [TEST 2] 카테고리 fetch  (목표: 2분)
   * ════════════════════════════════════════════════════════════════
   *  mount 시 1회만 fetchCategories()를 호출하고 categories 상태에 저장.
   *  실패해도 앱이 동작해야 하므로 적절히 처리.
   * ════════════════════════════════════════════════════════════════ */

  // ✏️ TODO: 카테고리 fetch useEffect


  /* ════════════════════════════════════════════════════════════════
   *  ✏️ [TEST 3] 상품 fetch  ⭐ 핵심  (목표: 15분)
   * ════════════════════════════════════════════════════════════════
   *  의존성: [debouncedQuery, category, page]
   *
   *  체크리스트:
   *    ☐ AbortController로 이전 요청 취소 (race condition 방지)
   *    ☐ loading / error 상태를 올바른 시점에 set
   *    ☐ AbortError는 에러로 처리하지 않기 (signal.aborted 체크)
   *    ☐ 페이지네이션이면: products = response.products
   *      무한 스크롤이면:   page === 0 → 교체, page > 0 → 누적
   *    ☐ total도 함께 set (페이지네이션 페이지 수 계산용)
   *
   *  fetchProducts 시그니처:
   *    fetchProducts({ query, category, limit, skip, signal })
   *    → skip = page * PAGE_SIZE
   * ════════════════════════════════════════════════════════════════ */

  // ✏️ TODO: 상품 fetch useEffect


  /* ════════════════════════════════════════════════════════════════
   *  ✏️ [TEST 4] 클라이언트 정렬  (목표: 3분)
   * ════════════════════════════════════════════════════════════════
   *  useMemo로 sortedProducts 생성.
   *  - sort === 'none' → products 그대로
   *  - 'price-asc'   → 가격 오름차순
   *  - 'price-desc'  → 가격 내림차순
   *  - 'rating-asc'  → 평점 오름차순
   *  - 'rating-desc' → 평점 내림차순
   *
   *  주의: 원본 배열을 변형(.sort 직접 호출)하지 말 것 → [...products].sort()
   * ════════════════════════════════════════════════════════════════ */

  // ✏️ TODO: const sortedProducts = useMemo(...)


  /* ════════════════════════════════════════════════════════════════
   *  ✏️ [TEST 5] 이벤트 핸들러  (목표: 5분)
   * ════════════════════════════════════════════════════════════════
   *  • handleQueryChange    — query 업데이트 + page 0 초기화
   *  • handleCategoryChange — category 업데이트 + page 0 초기화
   *  • handleSortChange     — sort만 업데이트 (page 초기화 X, 클라이언트 정렬)
   *  • handleRetry          — 에러 상태 클리어 후 재호출 트리거
   * ════════════════════════════════════════════════════════════════ */

  // ✏️ TODO: handleQueryChange, handleCategoryChange, handleSortChange, handleRetry


  /* ════════════════════════════════════════════════════════════════
   *  ✏️ [TEST 6] 페이지네이션 또는 무한 스크롤  (목표: 10분)
   * ════════════════════════════════════════════════════════════════
   *  둘 중 하나 선택해서 구현하세요. 선택 사유는 README에 작성.
   *
   *  [A] 페이지네이션
   *    - totalPages = Math.ceil(total / PAGE_SIZE)
   *    - 이전/다음 버튼은 경계에서 disabled
   *    - 아래 JSX의 페이지네이션 블록 주석 해제 후 사용
   *
   *  [B] 무한 스크롤
   *    - useRef + IntersectionObserver
   *    - sentinel이 보이면 page를 +1
   *    - 로딩 중이거나 더 가져올 게 없으면 호출 안 하기
   *      (products.length >= total)
   *    - 아래 JSX의 sentinel 블록 주석 해제 후 사용
   * ════════════════════════════════════════════════════════════════ */

  // ✏️ TODO: 페이지네이션 핸들러 또는 IntersectionObserver useEffect


  /* ════════════════════════════════════════════════════════════════
   *  렌더링 - 아래 JSX의 props를 위에서 만든 상태/핸들러로 연결하세요.
   * ════════════════════════════════════════════════════════════════ */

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

        {/* ─────────────────────────────────────────────────────
            [B] 무한 스크롤 선택 시 — 아래 주석을 해제하고 sentinelRef 연결
        ─────────────────────────────────────────────────────── */}
        {/*
        <div ref={sentinelRef} className="sentinel">
          {loading && '불러오는 중...'}
          {!loading && products.length >= total && '모든 상품을 불러왔습니다'}
        </div>
        */}
      </main>
    </div>
  )
}

export default App
