import type { ProductsResponse } from '../types/product'

const BASE_URL = 'https://dummyjson.com'

export interface FetchProductsParams {
  query?: string
  category?: string
  limit?: number
  skip?: number
  signal?: AbortSignal
}

/**
 * 상품 목록을 조회합니다.
 * - category가 'all'이 아니고 지정되어 있으면 카테고리별 조회
 * - query가 있으면 검색 API 사용
 * - 둘 다 없으면 전체 목록
 *
 * 주의: DummyJSON의 카테고리별 조회 엔드포인트는 q 파라미터를 지원하지 않습니다.
 *      검색과 카테고리를 동시에 적용하는 방식은 본인 판단으로 결정하고 README에 기재하세요.
 *      (예: 카테고리 우선 → 클라이언트 측에서 q로 필터링)
 */
export async function fetchProducts({
  query,
  category,
  limit = 20,
  skip = 0,
  signal,
}: FetchProductsParams): Promise<ProductsResponse> {
  const params = new URLSearchParams({
    limit: String(limit),
    skip: String(skip),
  })

  let url: string
  if (category && category !== 'all') {
    url = `${BASE_URL}/products/category/${encodeURIComponent(category)}?${params}`
  } else if (query && query.trim() !== '') {
    params.set('q', query.trim())
    url = `${BASE_URL}/products/search?${params}`
  } else {
    url = `${BASE_URL}/products?${params}`
  }

  const res = await fetch(url, { signal })
  if (!res.ok) {
    throw new Error(`Failed to fetch products: ${res.status}`)
  }
  return res.json()
}

/**
 * 카테고리 목록을 조회합니다. (문자열 배열)
 */
export async function fetchCategories(signal?: AbortSignal): Promise<string[]> {
  const res = await fetch(`${BASE_URL}/products/category-list`, { signal })
  if (!res.ok) {
    throw new Error(`Failed to fetch categories: ${res.status}`)
  }
  return res.json()
}
