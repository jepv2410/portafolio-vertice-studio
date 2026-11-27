import { useEffect, useRef } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import ProductArtwork from './ProductArtwork.jsx';
import { formatBs, formatUSD, getVariantStock } from '../data/products.js';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  products,
  onUpdateQty,
  onRemoveItem,
  onStartCheckout
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const enrichedItems = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product || product.paused) return null;
      const colorObj =
        product.colors.find((c) => c.name === item.color) || product.colors[0];
      const liveStock = getVariantStock(product, item.color, item.size);
      return {
        ...item,
        product,
        colorObj,
        liveStock
      };
    })
    .filter(Boolean);

  const subtotal = enrichedItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="drawer-dialog"
      aria-labelledby="cart-drawer-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
    >
      <div className="dialog-header">
        <div>
          <h2 id="cart-drawer-title" className="dialog-title">
            Tu bolsa
          </h2>
          <p className="dialog-subtitle">
            Stock validado en tiempo real con tienda
          </p>
        </div>
        <button
          type="button"
          className="icon-close-btn"
          onClick={onClose}
          aria-label="Cerrar bolsa"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="dialog-body">
        {enrichedItems.length === 0 ? (
          <div className="empty-state" style={{ marginBlock: 24 }}>
            <ShoppingBag
              size={28}
              style={{ margin: '0 auto 12px', color: '#78736A' }}
              aria-hidden="true"
            />
            <h2>Tu bolsa está vacía</h2>
            <p>
              Elige color y talla en el catálogo para reservar piezas disponibles en tienda.
            </p>
            <button type="button" className="btn btn-primary" onClick={onClose}>
              Explorar catálogo
            </button>
          </div>
        ) : (
          <ul className="cart-list">
            {enrichedItems.map((item) => (
              <li
                key={`${item.productId}|${item.color}|${item.size}`}
                className="cart-item"
              >
                <div className="cart-thumb">
                  <ProductArtwork
                    artwork={item.product.artwork}
                    color={item.colorObj}
                    sku={item.product.sku}
                    edition=""
                  />
                </div>

                <div className="cart-item-info">
                  <div className="cart-item-top">
                    <h3 className="cart-item-title">{item.product.name}</h3>
                    <span className="card-price" style={{ fontSize: '0.92rem' }}>
                      {formatUSD(item.product.price * item.quantity)}
                    </span>
                  </div>

                  <div className="cart-item-meta">
                    {item.color} · Talla {item.size} · Stock actual: {item.liveStock}
                  </div>

                  <div className="cart-item-bottom">
                    <div className="qty-stepper" aria-label={`Cantidad de ${item.product.name}`}>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQty(
                            item.productId,
                            item.color,
                            item.size,
                            item.quantity - 1
                          )
                        }
                        aria-label="Disminuir cantidad"
                      >
                        <Minus size={13} aria-hidden="true" />
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        disabled={item.quantity >= item.liveStock}
                        onClick={() =>
                          onUpdateQty(
                            item.productId,
                            item.color,
                            item.size,
                            item.quantity + 1
                          )
                        }
                        aria-label="Aumentar cantidad"
                      >
                        <Plus size={13} aria-hidden="true" />
                      </button>
                    </div>

                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() =>
                        onRemoveItem(item.productId, item.color, item.size)
                      }
                      aria-label={`Quitar ${item.product.name}`}
                    >
                      <Trash2 size={14} aria-hidden="true" />
                      Quitar
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {enrichedItems.length > 0 && (
        <div
          className="dialog-footer"
          style={{ flexDirection: 'column', alignItems: 'stretch' }}
        >
          <div>
            <div className="summary-row">
              <span>Subtotal ({enrichedItems.reduce((s, i) => s + i.quantity, 0)} piezas)</span>
              <strong>{formatUSD(subtotal)}</strong>
            </div>
            <div className="summary-row">
              <span>Referencia aprox.</span>
              <span>{formatBs(subtotal)}</span>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-primary"
            style={{ width: '100%' }}
            onClick={onStartCheckout}
          >
            Continuar al pedido
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      )}
    </dialog>
  );
}
