import { useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, RotateCcw, X } from 'lucide-react';
import {
  CATEGORIES,
  LOW_STOCK_THRESHOLD,
  formatUSD,
  getProductTotalStock,
  getVariantStock
} from '../data/products.js';

export default function OwnerPanelModal({
  isOpen,
  onClose,
  products,
  orders,
  apiOnline,
  onSetVariantStock,
  onTogglePause,
  onResetInventory
}) {
  const dialogRef = useRef(null);
  const [ownerCategory, setOwnerCategory] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  // Compute live inventory KPIs
  let totalUnits = 0;
  let lowVariants = 0;
  let outVariants = 0;
  let pausedCount = 0;

  for (const product of products) {
    if (product.paused) pausedCount += 1;
    for (const qty of Object.values(product.variants)) {
      const safe = qty > 0 ? qty : 0;
      totalUnits += safe;
      if (safe === 0) outVariants += 1;
      else if (safe <= LOW_STOCK_THRESHOLD) lowVariants += 1;
    }
  }

  const filteredProducts = products.filter((p) => {
    const matchesCat = ownerCategory === 'Todos' || p.category === ownerCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <dialog
      ref={dialogRef}
      className="drawer-dialog drawer-dialog--wide"
      aria-labelledby="owner-panel-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
    >
      <div className="dialog-header">
        <div>
          <h2 id="owner-panel-title" className="dialog-title">
            Vista Dueño · Inventario en vivo
          </h2>
          <p className="dialog-subtitle">
            Cualquier ajuste o pausa se refleja al instante en el catálogo público
          </p>
        </div>
        <button
          type="button"
          className="icon-close-btn"
          onClick={onClose}
          aria-label="Cerrar panel de dueño"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="dialog-body">
        {/* KPIs */}
        <div className="owner-kpis">
          <div className="kpi-card">
            <strong>{totalUnits}</strong>
            <span>Unidades en stock</span>
          </div>
          <div className="kpi-card">
            <strong style={{ color: '#D97706' }}>{lowVariants}</strong>
            <span>Variantes stock bajo</span>
          </div>
          <div className="kpi-card">
            <strong>{outVariants}</strong>
            <span>Variantes agotadas</span>
          </div>
          <div className="kpi-card">
            <strong>{pausedCount}</strong>
            <span>Productos pausados</span>
          </div>
        </div>

        {/* Search & Reset toolbar */}
        <div className="owner-toolbar">
          <div style={{ flex: '1 1 220px' }}>
            <label htmlFor="owner-search" className="sr-only">
              Buscar producto por nombre o SKU
            </label>
            <input
              id="owner-search"
              type="search"
              className="form-input"
              placeholder="Buscar producto o SKU..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <label htmlFor="owner-cat-filter" className="sr-only">
              Filtrar inventario por categoría
            </label>
            <select
              id="owner-cat-filter"
              className="form-input"
              style={{ width: 'auto' }}
              value={ownerCategory}
              onChange={(e) => setOwnerCategory(e.target.value)}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={onResetInventory}
              title="Restaurar stock inicial de la demo"
            >
              <RotateCcw size={14} aria-hidden="true" />
              Restaurar demo
            </button>
          </div>
        </div>

        {/* Inventory list */}
        <div className="owner-product-list">
          {filteredProducts.map((product) => {
            const totalProductQty = getProductTotalStock(product);
            return (
              <section
                key={product.id}
                className={`owner-product-card${
                  product.paused ? ' owner-product-card--paused' : ''
                }`}
                aria-label={`Inventario de ${product.name}`}
              >
                <div className="owner-product-head">
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <h3 className="owner-product-title">
                        {product.sku} · {product.name}
                      </h3>
                      <span
                        className={`owner-status-pill ${
                          product.paused
                            ? 'owner-status-pill--paused'
                            : 'owner-status-pill--active'
                        }`}
                      >
                        {product.paused ? 'Pausado' : 'Activo'}
                      </span>
                    </div>
                    <span style={{ fontSize: '0.76rem', color: '#78736A' }}>
                      {product.category} · {formatUSD(product.price)} · Total:{' '}
                      {totalProductQty} u.
                    </span>
                  </div>

                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onTogglePause(product.id)}
                  >
                    {product.paused ? (
                      <>
                        <Eye size={14} aria-hidden="true" />
                        Reactivar
                      </>
                    ) : (
                      <>
                        <EyeOff size={14} aria-hidden="true" />
                        Pausar
                      </>
                    )}
                  </button>
                </div>

                <div className="owner-variants-table">
                  {product.colors.map((color) => (
                    <div key={color.name} className="owner-color-group">
                      <span className="owner-color-label">
                        <span
                          className="owner-color-dot"
                          style={{ backgroundColor: color.hex }}
                        />
                        {color.name}
                      </span>

                      <div className="owner-size-row">
                        {product.sizes.map((size) => {
                          const qty = getVariantStock(product, color.name, size);
                          const inputId = `stock-${product.id}-${color.name}-${size}`.replace(
                            /\s+/g,
                            '-'
                          );
                          const isOut = qty === 0;
                          const isLow = qty > 0 && qty <= LOW_STOCK_THRESHOLD;

                          return (
                            <div
                              key={size}
                              className={`owner-stock-cell${
                                isOut
                                  ? ' owner-stock-cell--out'
                                  : isLow
                                    ? ' owner-stock-cell--low'
                                    : ''
                              }`}
                            >
                              <label htmlFor={inputId} className="owner-size-tag">
                                {size}
                              </label>
                              <button
                                type="button"
                                className="owner-qty-btn"
                                disabled={qty <= 0}
                                onClick={() =>
                                  onSetVariantStock(
                                    product.id,
                                    color.name,
                                    size,
                                    Math.max(0, qty - 1)
                                  )
                                }
                                aria-label={`Restar stock ${product.name} ${color.name} talla ${size}`}
                              >
                                −
                              </button>
                              <input
                                id={inputId}
                                type="number"
                                min="0"
                                max="999"
                                className="owner-qty-input"
                                value={qty}
                                onChange={(e) => {
                                  const parsed = parseInt(e.target.value, 10);
                                  onSetVariantStock(
                                    product.id,
                                    color.name,
                                    size,
                                    Number.isNaN(parsed) ? 0 : Math.max(0, parsed)
                                  );
                                }}
                              />
                              <button
                                type="button"
                                className="owner-qty-btn"
                                onClick={() =>
                                  onSetVariantStock(
                                    product.id,
                                    color.name,
                                    size,
                                    qty + 1
                                  )
                                }
                                aria-label={`Sumar stock ${product.name} ${color.name} talla ${size}`}
                              >
                                +
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* Recent test orders */}
        {orders.length > 0 && (
          <section
            aria-label="Pedidos recientes de prueba"
            style={{ marginTop: 22, paddingTop: 18, borderTop: '1px solid var(--border)' }}
          >
            <h3
              style={{
                margin: '0 0 10px',
                fontFamily: 'var(--font-display)',
                fontSize: '0.94rem'
              }}
            >
              Pedidos registrados ({orders.length})
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {orders.slice(0, 5).map((ord) => (
                <div
                  key={ord.code}
                  style={{
                    padding: '10px 12px',
                    borderRadius: '8px',
                    border: '1px solid var(--border)',
                    background: 'var(--bg)',
                    fontSize: '0.8rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 10,
                    flexWrap: 'wrap'
                  }}
                >
                  <div>
                    <strong style={{ fontFamily: 'var(--font-display)' }}>
                      {ord.code}
                    </strong>{' '}
                    · {ord.customer.fullName} ·{' '}
                    {ord.items
                      .map((i) => `${i.quantity}× ${i.sku} (${i.color}/${i.size})`)
                      .join(', ')}
                  </div>
                  <strong>{formatUSD(ord.total)}</strong>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      <div className="dialog-footer">
        <span style={{ fontSize: '0.78rem', color: '#78736A', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          {apiOnline ? (
            <>
              <span className="db-live-badge">BD SQLite en vivo</span>
              <span>Sincronizado con SQLite</span>
            </>
          ) : (
            <>
              <span className="db-demo-badge">Modo demo (sin servidor)</span>
              <span>Respaldo local activo en navegador</span>
            </>
          )}
        </span>
        <button type="button" className="btn btn-primary" onClick={onClose}>
          Listo
        </button>
      </div>
    </dialog>
  );
}
