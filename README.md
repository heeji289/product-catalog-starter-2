# 📝 React 과제: 상품 검색 카탈로그 (스캐폴드판)

**제한 시간**: 60분 | **난이도**: 중급

---

## 🎯 이 스캐폴드의 구조

UI 컴포넌트와 스타일은 모두 완성되어 있고, **응시자는 핵심 로직 2곳만 채우면 됩니다**:

1. **`src/hooks/useDebounce.ts`** — 디바운스 훅 (useEffect 안 1줄~3줄)
2. **`src/App.tsx`** — 상태 관리, 데이터 fetch, 이벤트 핸들러, 페이지네이션/무한스크롤

App.tsx 안에는 `✏️ [TEST 1]` ~ `✏️ [TEST 6]` 블록이 순서대로 표시되어 있어요. 위에서부터 차례로 채워나가면 자연스럽게 완성됩니다.

---

## 🚀 시작하기

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:5173` 접속.

---

## ✏️ 채워야 할 부분 (TEST PARTS)

### TEST 1 · 상태 정의 (3분)
useState 8개 + useDebounce 1개. 어떤 상태가 필요한지 App.tsx 주석에 다 있어요.

### TEST 2 · 카테고리 fetch (2분)
mount 시 1회만 `fetchCategories()` 호출.

### TEST 3 · 상품 fetch ⭐ 핵심 (15분)
`[debouncedQuery, category, page]` 의존. **AbortController로 race condition 방지**.

### TEST 4 · 클라이언트 정렬 (3분)
useMemo로 sortedProducts. 원본 배열 mutate 금지.

### TEST 5 · 이벤트 핸들러 (5분)
검색어/카테고리 변경 시 page 초기화 잊지 말기.

### TEST 6 · 페이지네이션 OR 무한 스크롤 (10분)
둘 중 택 1. JSX 블록이 둘 다 주석 처리되어 있으니 선택한 쪽 주석 해제.

### Bonus: useDebounce 구현 (3분)
훅 본문 1곳.

> 합계 약 41분 + 디버깅·README 작성 약 19분 = 60분

---

## 📦 사용 API

API 클라이언트(`src/api/products.ts`)는 완성되어 있습니다. 그대로 사용하세요.

```ts
fetchProducts({ query?, category?, limit?, skip?, signal? }): Promise<ProductsResponse>
fetchCategories(signal?): Promise<string[]>
```

내부적으로 카테고리/검색/전체 엔드포인트를 자동 분기합니다.

> ⚠️ DummyJSON 제약: 카테고리별 조회 엔드포인트는 검색어 파라미터를 지원하지 않습니다. **검색어와 카테고리를 동시에 적용하는 방식**은 본인 판단으로 결정하고 README에 사유 기재.

---

## 📁 프로젝트 구조

```
src/
├── api/products.ts            ✅ DONE
├── types/product.ts           ✅ DONE
├── hooks/useDebounce.ts       ✏️ TEST PART
├── components/
│   ├── SearchBar.tsx          ✅ DONE
│   ├── CategoryFilter.tsx     ✅ DONE
│   ├── SortControl.tsx        ✅ DONE
│   ├── ProductCard.tsx        ✅ DONE
│   └── ProductGrid.tsx        ✅ DONE (loading/error/empty/success 분기 포함)
├── App.tsx                    ✏️ TEST PART (대부분의 로직)
├── main.tsx                   ✅ DONE
└── index.css                  ✅ DONE
```

---

## ✅ 요구사항 체크리스트

- [ ] 상품 목록 카드 그리드 표시
- [ ] 검색 (300ms 디바운스)
- [ ] 카테고리 필터 (동적 옵션, "전체" 포함)
- [ ] 정렬 (가격↑↓ / 평점↑↓, 클라이언트 측)
- [ ] 페이지네이션 또는 무한 스크롤 (택 1)
- [ ] 로딩 / 에러 / 빈 상태 처리 (이건 ProductGrid에 이미 됨)
- [ ] Race condition 방지 (AbortController)

### 보너스
- [ ] 상품 상세 모달
- [ ] 즐겨찾기 토글
- [ ] 가격 범위 필터
- [ ] URL 쿼리 파라미터 동기화

---

## 📊 평가 기준

| 항목 | 비중 |
|---|---|
| 요구사항 구현 완성도 | 30% |
| 비동기 상태 처리 (loading/error/race condition) | 25% |
| 성능 최적화 (디바운스, useMemo, 의존성 배열) | 20% |
| 컴포넌트 추가 분리·커스텀 훅 활용 | 15% |
| 코드 가독성 / 일관성 | 10% |

> UI/UX 비중을 뺐어요 (이미 완성되어 있으므로). 그만큼 로직 부분 가중치 ↑

---

## 📝 제출 시 README에 포함할 내용

1. 실행 방법
2. **페이지네이션 vs 무한 스크롤** 선택 사유
3. **검색어 + 카테고리 동시 적용** 방식 처리 방법
4. Race condition을 어떻게 다뤘는지
5. 시간 부족으로 못 한 부분 / 더 개선하고 싶은 부분

---

## 💡 자주 빠뜨리는 함정들

- ❌ `useEffect`에 dependency 빠뜨려서 stale closure
- ❌ 검색어 변경 시 page 초기화 안 함 → 빈 결과 페이지
- ❌ AbortController 없이 빠른 검색어 변경 → 이전 응답이 최신 응답 덮어씀
- ❌ AbortError를 일반 error로 취급해서 화면이 깜빡임
- ❌ `.sort()` 원본 변형 → 다시 렌더링해도 정렬이 안 풀림
- ❌ 무한스크롤에서 IntersectionObserver의 의존성 관리 실수로 중복 호출

행운을 빕니다 🚀
