import { useState } from 'react';
import {
  ORDER_STATUSES,
  formatCLP,
  normalizeStatusId,
  statusToLabel,
} from '../data/bakeryData';

export default function OrderTrackingSection({
  orders,
  selectedCode,
  onSelectCode,
  onUpdateStatus,
  onResetDemo,
  dbConnected = false,
}) {
  const [searchInput, setSearchInput] = useState('');
  const [notFoundMsg, setNotFoundMsg] = useState('');
  const [copiedCode, setCopiedCode] = useState(null);

  const activeOrder =
    orders.find((o) => o.code.toUpperCase() === selectedCode.toUpperCase()) ||
    orders[0];

  const activeStatusId = normalizeStatusId(activeOrder?.status);
  const activeStatusIndex = ORDER_STATUSES.findIndex(
    (s) => s.id === activeStatusId
  );

  const handleLookup = (e) => {
    e.preventDefault();
    const cleaned = searchInput.trim().toUpperCase();
    if (!cleaned) return;
    const match = orders.find((o) => o.code.toUpperCase() === cleaned);
    if (match) {
      setNotFoundMsg('');
      onSelectCode(match.code);
    } else {
      setNotFoundMsg(
        `No encontramos el código "${cleaned}". Prueba con alguno de los pedidos activos abajo.`
      );
    }
  };

  const handleCopyCodeSummary = async (order) => {
    const text = `Pedido ${order.code} · ${order.title} · Estado: ${statusToLabel(
      order.status
    )} · Entrega: ${order.deliveryDate} (${order.deliverySlot})`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback ignored if clipboard blocked
    }
    setCopiedCode(order.code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <section
      id="seguimiento"
      className="section tracking-section"
      aria-labelledby="tracking-heading"
    >
      <div className="container">
        <div className="section-header-row">
          <div>
            <p className="section-eyebrow">Transparencia de obrador · Sincronizado en vivo</p>
            <h2 id="tracking-heading" className="section-title">
              Seguimiento de pedido
            </h2>
            <p className="section-lead">
              Consulta el estado exacto de tu torta con tu código. Además, prueba el{' '}
              <strong>Panel de Taller (Demo Dueño)</strong> para cambiar cualquier estado y
              ver cómo se actualiza al instante la vista del cliente.
            </p>
          </div>
        </div>

        <div className="tracking-split-grid">
          {/* Client View */}
          <div className="tracker-client-card">
            <div className="tracker-card-header">
              <div>
                <span className="view-tag view-tag--client">Vista Cliente</span>
                <h3>Rastrea tu pedido</h3>
              </div>
            </div>

            <form className="tracker-search-form" onSubmit={handleLookup}>
              <div className="form-field tracker-search-field">
                <label htmlFor="tracking-code-input">Código de pedido</label>
                <div className="tracker-input-row">
                  <input
                    id="tracking-code-input"
                    type="text"
                    placeholder="Ej. DH-7391"
                    value={searchInput}
                    onChange={(e) => {
                      setSearchInput(e.target.value);
                      if (notFoundMsg) setNotFoundMsg('');
                    }}
                  />
                  <button type="submit" className="btn btn-primary">
                    Buscar
                  </button>
                </div>
              </div>
            </form>

            {notFoundMsg && (
              <p className="form-error" role="alert">
                {notFoundMsg}
              </p>
            )}

            <div className="quick-order-pills" aria-label="Pedidos recientes para consulta rápida">
              <span className="quick-pills-label">Pedidos activos:</span>
              {orders.map((order) => (
                <button
                  key={order.code}
                  type="button"
                  className={`order-pill-btn ${
                    activeOrder?.code === order.code ? 'is-active' : ''
                  }`}
                  onClick={() => {
                    onSelectCode(order.code);
                    setSearchInput(order.code);
                    setNotFoundMsg('');
                  }}
                >
                  {order.code}
                </button>
              ))}
            </div>

            {activeOrder && (
              <div className="tracked-order-body" aria-live="polite">
                <div className="tracked-order-top">
                  <div>
                    <span className="tracked-code-badge">{activeOrder.code}</span>
                    <h4>{activeOrder.title}</h4>
                    <p className="tracked-customer">
                      Para <strong>{activeOrder.customerName}</strong> · Entrega{' '}
                      {activeOrder.deliveryDate} ({activeOrder.deliverySlot})
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => handleCopyCodeSummary(activeOrder)}
                  >
                    {copiedCode === activeOrder.code ? '✓ Copiado' : 'Copiar estado'}
                  </button>
                </div>

                {/* 4-Step Progress Stepper */}
                <ol className="order-stepper" aria-label="Estado actual del pedido">
                  {ORDER_STATUSES.map((st, idx) => {
                    const isCompleted = idx < activeStatusIndex;
                    const isCurrent = idx === activeStatusIndex;
                    return (
                      <li
                        key={st.id}
                        className={`order-step-item ${
                          isCompleted
                            ? 'is-completed'
                            : isCurrent
                              ? 'is-current'
                              : ''
                        }`}
                        aria-current={isCurrent ? 'step' : undefined}
                      >
                        <div className="order-step-marker" aria-hidden="true">
                          {isCompleted ? '✓' : idx + 1}
                        </div>
                        <div className="order-step-content">
                          <strong>{st.label}</strong>
                          <p>{st.shortDesc}</p>
                        </div>
                      </li>
                    );
                  })}
                </ol>

                {/* Order Details Grid */}
                <dl className="tracked-details-grid">
                  <div>
                    <dt>Receta</dt>
                    <dd>
                      {activeOrder.specs.spongeLabel} · {activeOrder.specs.fillingLabel} ·{' '}
                      {activeOrder.specs.frostingLabel}
                    </dd>
                  </div>
                  <div>
                    <dt>Extras</dt>
                    <dd>
                      {activeOrder.specs.extrasLabels?.length
                        ? activeOrder.specs.extrasLabels.join(', ')
                        : 'Acabado clásico'}
                    </dd>
                  </div>
                  <div>
                    <dt>Entrega</dt>
                    <dd>{activeOrder.address}</dd>
                  </div>
                  <div>
                    <dt>Pago</dt>
                    <dd>
                      {activeOrder.paymentPlan === '50'
                        ? `Abono 50% (${formatCLP(activeOrder.paidAmount)} / ${formatCLP(activeOrder.totalPrice)})`
                        : `Pagado 100% (${formatCLP(activeOrder.totalPrice)})`}
                    </dd>
                  </div>
                  {activeOrder.dedication && (
                    <div className="tracked-dedication-span">
                      <dt>Dedicatoria en tarjeta</dt>
                      <dd>“{activeOrder.dedication}”</dd>
                    </div>
                  )}
                </dl>
              </div>
            )}
          </div>

          {/* Baker Workshop Panel (Demo Dueño) */}
          <div className="workshop-panel-card">
            <div className="tracker-card-header">
              <div>
                <span className="view-tag view-tag--workshop">Panel de Taller (Demo Dueño)</span>
                <h3>Control de obrador en vivo</h3>
              </div>
              <div className="workshop-header-actions">
                <span className="workshop-count-pill">{orders.length} pedidos</span>
                {onResetDemo && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={onResetDemo}
                  >
                    Restaurar demo
                  </button>
                )}
              </div>
            </div>
            <p className="workshop-intro">
              Cambia el estado de cualquier pedido desde cocina y observa la actualización
              inmediata en el seguimiento del cliente.{' '}
              {dbConnected ? (
                <span>Sincronizado en tiempo real con el obrador.</span>
              ) : (
                <span>Modo demo (sin servidor): cambios guardados en este navegador.</span>
              )}
            </p>

            <div className="workshop-orders-list">
              {orders.map((order) => {
                const orderStatusId = normalizeStatusId(order.status);
                const currentIdx = ORDER_STATUSES.findIndex(
                  (s) => s.id === orderStatusId
                );
                const isSelected = activeOrder?.code === order.code;

                return (
                  <article
                    key={order.code}
                    className={`workshop-order-item ${isSelected ? 'is-focused' : ''}`}
                  >
                    <div className="workshop-item-head">
                      <div>
                        <button
                          type="button"
                          className="workshop-code-link"
                          onClick={() => onSelectCode(order.code)}
                          title="Ver en seguimiento de cliente"
                        >
                          {order.code}
                        </button>
                        <strong className="workshop-item-title">{order.title}</strong>
                        <span className="workshop-item-meta">
                          {order.customerName} · {order.deliveryDate}
                        </span>
                      </div>
                      <span className={`status-badge status-badge--${orderStatusId}`}>
                        {ORDER_STATUSES[currentIdx]?.label}
                      </span>
                    </div>

                    <div
                      className="workshop-status-controls"
                      role="group"
                      aria-label={`Cambiar estado del pedido ${order.code}`}
                    >
                      {ORDER_STATUSES.map((st) => {
                        const isActive = orderStatusId === st.id;
                        return (
                          <button
                            key={st.id}
                            type="button"
                            className={`status-switch-btn ${isActive ? 'is-active' : ''}`}
                            aria-pressed={isActive}
                            onClick={() => {
                              onUpdateStatus(order.code, st.label);
                              onSelectCode(order.code);
                            }}
                          >
                            {st.label}
                          </button>
                        );
                      })}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
