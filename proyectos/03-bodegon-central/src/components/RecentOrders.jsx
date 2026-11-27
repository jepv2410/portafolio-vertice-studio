import { formatMoney } from '../data/catalog.js';

export function RecentOrders({ orders, onRepeatOrder, onResetDemo, resetting }) {
  if (!orders || orders.length === 0) return null;

  return (
    <section className="recent-section" aria-labelledby="recent-orders-heading">
      <div className="section-head">
        <div>
          <h2 id="recent-orders-heading" className="section-title">
            Pedidos recientes
          </h2>
          <p className="section-sub">
            Repite tus compras habituales en 1 clic sin volver a buscar.
          </p>
        </div>
        <div className="recent-head-actions">
          <span className="mono recent-count">
            {orders.length} {orders.length === 1 ? 'pedido' : 'pedidos'}
          </span>
          {onResetDemo && (
            <button
              type="button"
              className="btn-reset-demo"
              disabled={resetting}
              onClick={onResetDemo}
            >
              {resetting ? 'Restaurando...' : 'Restaurar stock demo'}
            </button>
          )}
        </div>
      </div>

      <div className="recent-grid">
        {orders.map((order) => {
          const totalUnits = order.items.reduce((sum, i) => sum + i.qty, 0);
          return (
            <article key={order.id} className="recent-card">
              <div className="recent-card-top">
                <div>
                  <span className="mono recent-code">{order.id}</span>
                  <span className="recent-date">{order.createdAt}</span>
                </div>
                <span className="mono recent-total">{formatMoney(order.total)}</span>
              </div>

              <div className="recent-meta">
                <span>{order.zoneLabel}</span>
                <span>·</span>
                <span>{order.paymentLabel}</span>
                <span>·</span>
                <span>{totalUnits} und.</span>
              </div>

              <ul className="recent-chips" aria-label={`Productos del pedido ${order.id}`}>
                {order.items.map((item) => (
                  <li key={`${order.id}-${item.productId}`} className="recent-chip">
                    <span className="mono">{item.qty}×</span> {item.name}
                  </li>
                ))}
              </ul>

              <div className="recent-card-foot">
                <button
                  type="button"
                  className="btn-repeat"
                  onClick={() => onRepeatOrder(order)}
                >
                  ↻ Repetir pedido en 1 clic
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
