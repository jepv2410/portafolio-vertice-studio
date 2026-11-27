import { formatMoney } from '../data/catalog.js';
import { ProductArt } from './ProductArt.jsx';

export function ProductCard({ product, qty, onIncrement, onDecrement }) {
  const isOutOfStock = product.stock <= 0;
  const isInCart = qty > 0 && !isOutOfStock;
  const isMaxed = qty >= product.stock;
  const isLowStock = product.stock > 0 && product.stock <= 8;

  return (
    <article
      className={`product-card ${isInCart ? 'is-in-cart' : ''} ${
        isOutOfStock ? 'is-out-of-stock' : ''
      }`}
    >
      <div className="product-media" style={{ backgroundColor: product.surface }}>
        {product.promoBadge && (
          <span className="promo-badge">{product.promoBadge}</span>
        )}
        {isOutOfStock ? (
          <span className="low-stock-pill is-empty">Agotado</span>
        ) : (
          isLowStock && (
            <span className="low-stock-pill">Quedan {product.stock}</span>
          )
        )}
        <ProductArt type={product.artType} accent={product.accent} />
      </div>

      <div className="product-body">
        <div className="product-eyebrow">
          <span className="product-brand">{product.brand}</span>
          <span className="product-unit">{product.unit}</span>
        </div>
        <h3 className="product-title">{product.name}</h3>

        <div className="product-price-row">
          <div className="price-group">
            <span className="mono product-price">{formatMoney(product.price)}</span>
            {product.originalPrice && (
              <span className="mono product-old-price">
                {formatMoney(product.originalPrice)}
              </span>
            )}
          </div>
          <span className="stock-caption">
            {isOutOfStock
              ? 'Sin stock'
              : isMaxed
                ? 'Máx. stock'
                : `Stock: ${product.stock}`}
          </span>
        </div>

        <div className="product-control">
          {isOutOfStock ? (
            <button type="button" className="btn-add" disabled>
              Agotado
            </button>
          ) : qty === 0 ? (
            <button
              type="button"
              className="btn-add"
              onClick={() => onIncrement(product)}
            >
              + Agregar
            </button>
          ) : (
            <div className="qty-stepper" aria-label={`Cantidad de ${product.name}`}>
              <button
                type="button"
                className="stepper-btn"
                aria-label={`Quitar una unidad de ${product.name}`}
                onClick={() => onDecrement(product.id)}
              >
                −
              </button>
              <span className="mono stepper-value" aria-live="polite">
                {qty}
              </span>
              <button
                type="button"
                className="stepper-btn"
                aria-label={`Agregar una unidad más de ${product.name}`}
                disabled={isMaxed}
                onClick={() => onIncrement(product)}
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
