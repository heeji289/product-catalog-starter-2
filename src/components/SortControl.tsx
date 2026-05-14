import type { SortOption } from '../types/product'

interface SortControlProps {
  value: SortOption
  onChange: (option: SortOption) => void
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'none', label: '기본 정렬' },
  { value: 'price-asc', label: '가격 낮은순' },
  { value: 'price-desc', label: '가격 높은순' },
  { value: 'rating-asc', label: '평점 낮은순' },
  { value: 'rating-desc', label: '평점 높은순' },
]

export function SortControl({ value, onChange }: SortControlProps) {
  return (
    <select
      className="select-control"
      aria-label="정렬"
      value={value}
      onChange={(e) => onChange(e.target.value as SortOption)}
    >
      {SORT_OPTIONS.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  )
}
