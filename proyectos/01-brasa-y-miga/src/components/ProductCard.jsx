import { formatPrice } from '../data/menu.js';
import { DishArt } from './DishArt.jsx';
import { ChiliIcon, LeafIcon, PlusIcon, StarIcon } from './Icons.jsx';

export function ProductCard({ product, quantityInCart, onCustomize }) {
  return (
    <article className="product-card">
      <div className="product-media">
        <DishArt type={product.artType} />
        <div className="card-badges">
          {product.bestSeller && (
            <span className="badge badge--gold">
              <StarIcon size={12} />
              <span>Más vendido</span>
            </span>
          )}
          {product.spicy && (
            <span className="badge badge--spicy">
              <ChiliIcon size={12} />
              <span>Picante</span>
            </span>
          )}
          {product.vegetarian && (
            <span className="badge badge--veg">
              <LeafIcon size={12} />
              <span>Vegetariano</span>
            </span>
          )}
          {quantityInCart > 0 && (
            <span className="in-cart-pill tabular" aria-label={`${quantityInCart} en tu pedido`}>
              {quantityInCart} en pedido
            </span>
          )}
        </div>
      </div>

      <div className="product-body">
        <div className="product-title-row">
          <h3 className="product-name">{product.name}</h3>
          <span className="product-prep tabular">{product.prepTime}</span>
        </div>

        <p className="product-desc">{product.description}</p>

        <div className="product-footer">
          <span className="product-price tabular">{formatPrice(product.price)}</span>
          <button
            type="button"
            className="add-btn"
            aria-label={`Personalizar y agregar ${product.name}`}
            onClick={() => onCustomize(product)}
          >
            <PlusIcon size={15} />
            <span>Agregar</span>
          </button>
        </div>
      </div>
    </article>
  );
}
