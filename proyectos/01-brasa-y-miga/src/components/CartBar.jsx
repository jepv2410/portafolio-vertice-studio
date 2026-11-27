import { formatPrice } from '../data/menu.js';
import { BagIcon } from './Icons.jsx';

export function CartBar({ totalItems, subtotal, onOpenCart }) {
  if (totalItems === 0) return null;

  return (
    <div className="cart-bar-wrap">
      <button
        type="button"
        className="cart-bar"
        onClick={onOpenCart}
        aria-label={`Ver tu pedido con ${totalItems} ${totalItems === 1 ? 'producto' : 'productos'}, subtotal ${formatPrice(subtotal)}`}
      >
        <span className="cart-bar__left">
          <span className="cart-count-badge tabular">{totalItems}</span>
          <BagIcon size={19} />
          <span>Ver pedido</span>
        </span>
        <span className="cart-bar__total tabular">{formatPrice(subtotal)}</span>
      </button>
    </div>
  );
}
