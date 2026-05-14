interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <input
      type="search"
      className="search-bar"
      placeholder="상품을 검색하세요..."
      aria-label="상품 검색"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  )
}
