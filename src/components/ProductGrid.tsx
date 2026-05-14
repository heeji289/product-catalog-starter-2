import type { Product } from '../types/product'
import { ProductCard } from './ProductCard'

interface ProductGridProps {
  products: Product[]
  loading: boolean
  error: Error | null
  onRetry: () => void
}

const SKELETON_COUNT = 8

export function ProductGrid({ products, loading, error, onRetry }: ProductGridProps) {
  // 에러: 최우선 표시
  if (error) {
    return (
      <div className="state state--error">
        <p>{error.message || '상품을 불러오는 중 오류가 발생했습니다.'}</p>
        <button className="btn btn--primary" onClick={onRetry}>
          다시 시도
        </button>
      </div>
    )
  }

  // 초기 로딩 (아직 데이터 없음): 스켈레톤
  if (loading && products.length === 0) {
    return (
      <div className="product-grid" aria-busy="true">
        {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
          <div key={i} className="skeleton-card" aria-hidden="true" />
        ))}
      </div>
    )
  }

  // 빈 결과
  if (!loading && products.length === 0) {
    return (
      <div className="state state--empty">
        <p>검색 결과가 없습니다.</p>
      </div>
    )
  }

  // 정상
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
