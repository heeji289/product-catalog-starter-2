interface CategoryFilterProps {
  categories: string[]
  selected: string
  onChange: (category: string) => void
}

export function CategoryFilter({ categories, selected, onChange }: CategoryFilterProps) {
  return (
    <select
      className="select-control"
      aria-label="카테고리 필터"
      value={selected}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="all">전체 카테고리</option>
      {categories.map((category) => (
        <option key={category} value={category}>
          {category}
        </option>
      ))}
    </select>
  )
}
