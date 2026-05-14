import type { Product } from '../types/product'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-card__image">
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
        {product.stock < 5 && (
          <span className="product-card__badge">재고 부족</span>
        )}
      </div>
      <div className="product-card__body">
        <span className="product-card__category">{product.category}</span>
        <h3 className="product-card__title" title={product.title}>
          {product.title}
        </h3>
        <div className="product-card__meta">
          <strong className="product-card__price">
            ${product.price.toFixed(2)}
          </strong>
          <span className="product-card__rating">
            ⭐ {product.rating.toFixed(2)}
          </span>
        </div>
      </div>
    </article>
  )
}
