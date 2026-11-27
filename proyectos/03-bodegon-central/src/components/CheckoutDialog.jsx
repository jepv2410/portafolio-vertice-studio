import { useEffect, useMemo, useRef, useState } from 'react';
import {
  DELIVERY_ZONES,
  FREE_DELIVERY_THRESHOLD,
  MIN_ORDER_AMOUNT,
  PAYMENT_METHODS,
  formatMoney,
} from '../data/catalog.js';
import { DeliveryProgress } from './DeliveryProgress.jsx';

function formatReceiptText(order) {
  const lines = [
    '================================',
    '        BODEGÓN CENTRAL         ',
    '  Minimarket & Conveniencia     ',
    '================================',
    `Pedido: ${order.id}`,
    `Fecha:  ${order.createdAt}`,
    `Cliente: ${order.customerName}`,
    order.customerPhone ? `Tel.:   ${order.customerPhone}` : null,
    `Entrega: ${order.zoneLabel}`,
    order.address ? `Dir.:   ${order.address}` : null,
    '--------------------------------',
    ...order.items.map(
      (item) =>
        `${item.qty}x ${item.name} (${item.unit}) — ${formatMoney(item.price * item.qty)}`
    ),
    '--------------------------------',
    `Subtotal: ${formatMoney(order.subtotal)}`,
    `Delivery: ${order.deliveryFee === 0 ? 'GRATIS' : formatMoney(order.deliveryFee)}`,
    `TOTAL:    ${formatMoney(order.total)}`,
    `Pago:     ${order.paymentLabel}${order.paymentDetail ? ` (${order.paymentDetail})` : ''}`,
    '================================',
    '¡Gracias por comprar local!',
  ];
  return lines.filter(Boolean).join('\n');
}

export function CheckoutDialog({
  isOpen,
  onClose,
  cartItems,
  subtotal,
  onIncrement,
  onDecrement,
  onRemove,
  onClearCart,
  onSubmitOrder,
  dbOnline,
}) {
  const dialogRef = useRef(null);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [zoneId, setZoneId] = useState('centro');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('pago-movil');
  const [pagoMovilRef, setPagoMovilRef] = useState('');
  const [zelleRef, setZelleRef] = useState('');
  const [cashGiven, setCashGiven] = useState('');
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const selectedZone = useMemo(
    () => DELIVERY_ZONES.find((z) => z.id === zoneId) || DELIVERY_ZONES[0],
    [zoneId]
  );

  const qualifiesFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const deliveryFee =
    selectedZone.id === 'retiro' || qualifiesFreeDelivery ? 0 : selectedZone.fee;
  const total = subtotal + deliveryFee;

  const parsedCash = Number.parseFloat(cashGiven);
  const hasCashInput = cashGiven.trim() !== '' && !Number.isNaN(parsedCash);
  const cashChange = hasCashInput ? parsedCash - total : null;

  const belowMinimum = selectedZone.id !== 'retiro' && subtotal < MIN_ORDER_AMOUNT;

  function resetModalAndClose() {
    setConfirmedOrder(null);
    setFormError('');
    setCopied(false);
    onClose();
  }

  function handleBackdropClick(e) {
    if (e.target === dialogRef.current) {
      resetModalAndClose();
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError('');

    if (cartItems.length === 0) {
      setFormError('Agrega al menos un producto antes de confirmar.');
      return;
    }

    if (belowMinimum) {
      setFormError(
        `El pedido mínimo para delivery es ${formatMoney(MIN_ORDER_AMOUNT)}. Agrega productos o elige Retiro en tienda.`
      );
      return;
    }

    const cleanName = customerName.trim();
    if (!cleanName) {
      setFormError('Indica tu nombre para preparar el pedido.');
      return;
    }

    if (selectedZone.id !== 'retiro' && !address.trim()) {
      setFormError('Indica una dirección o referencia corta de entrega.');
      return;
    }

    if (paymentMethod === 'pago-movil' && pagoMovilRef.trim().length < 4) {
      setFormError('Ingresa los últimos dígitos de la referencia de Pago Móvil.');
      return;
    }
    if (paymentMethod === 'zelle' && zelleRef.trim().length < 3) {
      setFormError('Ingresa el titular o confirmación de tu Zelle.');
      return;
    }
    if (paymentMethod === 'efectivo' && (!hasCashInput || parsedCash + 1e-6 < total)) {
      setFormError(
        `El monto en efectivo debe ser al menos ${formatMoney(total)}.`
      );
      return;
    }

    setSubmitting(true);
    try {
      const created = await onSubmitOrder({
        customerName: cleanName,
        customerPhone: customerPhone.trim(),
        zoneId: selectedZone.id,
        address: selectedZone.id === 'retiro' ? '' : address.trim(),
        paymentMethod,
        pagoMovilRef: pagoMovilRef.trim(),
        zelleRef: zelleRef.trim(),
        cashGiven: paymentMethod === 'efectivo' ? parsedCash : null,
        items: cartItems.map(({ product, qty }) => ({
          productId: product.id,
          qty,
        })),
      });
      setConfirmedOrder(created);
      setPagoMovilRef('');
      setZelleRef('');
      setCashGiven('');
    } catch (err) {
      setFormError(err?.message || 'No se pudo confirmar el pedido. Intenta de nuevo.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopyReceipt() {
    if (!confirmedOrder) return;
    const text = formatReceiptText(confirmedOrder);
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="checkout-dialog"
      onCancel={(e) => {
        e.preventDefault();
        resetModalAndClose();
      }}
      onClick={handleBackdropClick}
    >
      <div className="dialog-shell">
        <div className="dialog-header">
          <div>
            <p className="dialog-eyebrow">
              {confirmedOrder ? 'Recibo digital listo' : 'Checkout exprés'}
            </p>
            <h2 className="dialog-title">
              {confirmedOrder
                ? `Pedido ${confirmedOrder.id} confirmado`
                : 'Tu bolsa de Bodegón Central'}
            </h2>
          </div>
          <button
            type="button"
            className="dialog-close"
            aria-label="Cerrar ventana de checkout"
            onClick={resetModalAndClose}
          >
            ×
          </button>
        </div>

        {confirmedOrder ? (
          <div className="receipt-view">
            <div className="receipt-banner">
              <span className="receipt-check" aria-hidden="true">
                ✓
              </span>
              <div>
                <strong>¡Pedido registrado!</strong>
                <p>
                  Guardado en “Pedidos recientes” para repetirlo en 1 clic.
                </p>
              </div>
            </div>

            <div className="receipt-paper">
              <div className="receipt-top">
                <div>
                  <span className="receipt-label">Código de orden</span>
                  <strong className="mono receipt-code">{confirmedOrder.id}</strong>
                </div>
                <div className="receipt-date">{confirmedOrder.createdAt}</div>
              </div>

              <dl className="receipt-meta-grid">
                <div>
                  <dt>Cliente</dt>
                  <dd>
                    {confirmedOrder.customerName}
                    {confirmedOrder.customerPhone
                      ? ` · ${confirmedOrder.customerPhone}`
                      : ''}
                  </dd>
                </div>
                <div>
                  <dt>Entrega</dt>
                  <dd>
                    {confirmedOrder.zoneLabel}
                    {confirmedOrder.address ? ` — ${confirmedOrder.address}` : ''}
                  </dd>
                </div>
                <div>
                  <dt>Método de pago</dt>
                  <dd>
                    {confirmedOrder.paymentLabel} · {confirmedOrder.paymentDetail}
                  </dd>
                </div>
              </dl>

              <ul className="receipt-items">
                {confirmedOrder.items.map((item) => (
                  <li key={item.productId} className="receipt-item-row">
                    <span>
                      <strong className="mono">{item.qty}×</strong> {item.name}{' '}
                      <small>({item.unit})</small>
                    </span>
                    <span className="mono">
                      {formatMoney(item.price * item.qty)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="receipt-totals">
                <div>
                  <span>Subtotal</span>
                  <span className="mono">{formatMoney(confirmedOrder.subtotal)}</span>
                </div>
                <div>
                  <span>Delivery</span>
                  <span className="mono">
                    {confirmedOrder.deliveryFee === 0
                      ? 'GRATIS'
                      : formatMoney(confirmedOrder.deliveryFee)}
                  </span>
                </div>
                <div className="receipt-grand-total">
                  <span>Total pagado</span>
                  <span className="mono">{formatMoney(confirmedOrder.total)}</span>
                </div>
              </div>
            </div>

            <div className="receipt-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={handleCopyReceipt}
              >
                {copied ? '✓ ¡Recibo copiado!' : 'Copiar recibo digital'}
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={resetModalAndClose}
              >
                Volver a la tienda
              </button>
            </div>
          </div>
        ) : cartItems.length === 0 ? (
          <div className="empty-cart-box">
            <p className="empty-cart-title">Tu bolsa está vacía</p>
            <p className="empty-cart-sub">
              Agrega productos desde los pasillos o repite un pedido reciente.
            </p>
            <button
              type="button"
              className="btn-primary"
              onClick={resetModalAndClose}
            >
              Explorar pasillos
            </button>
          </div>
        ) : (
          <form className="checkout-grid" onSubmit={handleSubmit} noValidate>
            <section
              className="checkout-col checkout-cart-col"
              aria-label="Resumen editable del carrito"
            >
              <div className="col-head">
                <h3>Productos ({cartItems.reduce((acc, i) => acc + i.qty, 0)})</h3>
                <button
                  type="button"
                  className="btn-text-danger"
                  onClick={onClearCart}
                >
                  Vaciar bolsa
                </button>
              </div>

              <DeliveryProgress subtotal={subtotal} compact />

              <ul className="checkout-item-list">
                {cartItems.map(({ product, qty }) => (
                  <li key={product.id} className="checkout-item">
                    <div className="checkout-item-info">
                      <span className="checkout-item-name">{product.name}</span>
                      <span className="checkout-item-sub">
                        {product.brand} · {product.unit} ·{' '}
                        <span className="mono">{formatMoney(product.price)}</span> c/u
                      </span>
                    </div>
                    <div className="checkout-item-controls">
                      <div className="qty-stepper is-mini">
                        <button
                          type="button"
                          className="stepper-btn"
                          aria-label={`Restar ${product.name}`}
                          onClick={() => onDecrement(product.id)}
                        >
                          −
                        </button>
                        <span className="mono stepper-value">{qty}</span>
                        <button
                          type="button"
                          className="stepper-btn"
                          aria-label={`Sumar ${product.name}`}
                          disabled={qty >= product.stock}
                          onClick={() => onIncrement(product)}
                        >
                          +
                        </button>
                      </div>
                      <span className="mono checkout-item-line-total">
                        {formatMoney(product.price * qty)}
                      </span>
                      <button
                        type="button"
                        className="item-remove-btn"
                        aria-label={`Eliminar ${product.name} de la bolsa`}
                        onClick={() => onRemove(product.id)}
                      >
                        ×
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section
              className="checkout-col checkout-form-col"
              aria-label="Datos de entrega y pago"
            >
              <div className="form-section">
                <h3>Entrega rápida</h3>
                <div className="field-row">
                  <div className="field">
                    <label htmlFor="chk-name">Tu nombre</label>
                    <input
                      id="chk-name"
                      type="text"
                      placeholder="Ej. Carlos Mendoza"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="chk-phone">Teléfono / WhatsApp</label>
                    <input
                      id="chk-phone"
                      type="tel"
                      placeholder="0414-000-0000"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="chk-zone">Zona de delivery</label>
                  <select
                    id="chk-zone"
                    value={zoneId}
                    onChange={(e) => setZoneId(e.target.value)}
                  >
                    {DELIVERY_ZONES.map((z) => {
                      const effectiveFee =
                        z.id === 'retiro' || qualifiesFreeDelivery ? 0 : z.fee;
                      return (
                        <option key={z.id} value={z.id}>
                          {z.label} —{' '}
                          {effectiveFee === 0
                            ? 'GRATIS'
                            : formatMoney(effectiveFee)}{' '}
                          ({z.eta})
                        </option>
                      );
                    })}
                  </select>
                </div>

                {selectedZone.id !== 'retiro' && (
                  <div className="field">
                    <label htmlFor="chk-address">Dirección / punto de referencia</label>
                    <input
                      id="chk-address"
                      type="text"
                      placeholder="Edif., casa o esquina de referencia"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      required
                    />
                  </div>
                )}
              </div>

              <fieldset className="payment-fieldset">
                <legend>Método de pago</legend>
                <div className="payment-grid">
                  {PAYMENT_METHODS.map((method) => (
                    <label
                      key={method.id}
                      htmlFor={`pay-${method.id}`}
                      className={`payment-option ${
                        paymentMethod === method.id ? 'is-selected' : ''
                      }`}
                    >
                      <input
                        id={`pay-${method.id}`}
                        type="radio"
                        name="paymentMethod"
                        value={method.id}
                        checked={paymentMethod === method.id}
                        onChange={() => {
                          setPaymentMethod(method.id);
                          setFormError('');
                        }}
                      />
                      <span>
                        <strong>{method.label}</strong>
                        <small>{method.short}</small>
                      </span>
                    </label>
                  ))}
                </div>

                {paymentMethod === 'pago-movil' && (
                  <div className="payment-detail-box">
                    <p className="payment-bank-info">
                      <strong>Banco Mercantil (0105)</strong> ·{' '}
                      <span className="mono">0414-555-0192</span> · RIF{' '}
                      <span className="mono">J-40918273-0</span>
                    </p>
                    <div className="field">
                      <label htmlFor="chk-pm-ref">Referencia de Pago Móvil</label>
                      <input
                        id="chk-pm-ref"
                        type="text"
                        inputMode="numeric"
                        placeholder="Últimos 6 dígitos (ej. 492817)"
                        value={pagoMovilRef}
                        onChange={(e) => setPagoMovilRef(e.target.value)}
                      />
                    </div>
                  </div>
                )}

                {paymentMethod === 'zelle' && (
                  <div className="payment-detail-box">
                    <p className="payment-bank-info">
                      Enviar a:{' '}
                      <strong className="mono">pagos@bodegoncentral.com</strong>{' '}
                      (Bodegón Central LLC)
                    </p>
                    <div className="field">
                      <label htmlFor="chk-zelle-ref">
                        Titular de cuenta o código Zelle
                      </label>
                      <input
                        id="chk-zelle-ref"
                        type="text"
                        placeholder="Nombre del remitente o código"
                        value={zelleRef}
                        onChange={(e) => setZelleRef(e.target.value)}
                      />
                    </div>
                  </div>
                )}

                {paymentMethod === 'efectivo' && (
                  <div className="payment-detail-box">
                    <div className="field">
                      <label htmlFor="chk-cash">¿Con cuánto pagas? (USD)</label>
                      <div className="cash-input-row">
                        <input
                          id="chk-cash"
                          type="number"
                          min="0"
                          step="0.01"
                          placeholder={total.toFixed(2)}
                          value={cashGiven}
                          onChange={(e) => setCashGiven(e.target.value)}
                        />
                        <div className="cash-chips">
                          <button
                            type="button"
                            className="cash-chip"
                            onClick={() => setCashGiven(total.toFixed(2))}
                          >
                            Exacto
                          </button>
                          {[10, 20, 50].map((bill) => (
                            <button
                              key={bill}
                              type="button"
                              className="cash-chip mono"
                              onClick={() => setCashGiven(String(bill))}
                            >
                              ${bill}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {hasCashInput && (
                      <div
                        className={`vuelto-box ${
                          cashChange < 0 ? 'is-short' : 'is-ok'
                        }`}
                      >
                        {cashChange < 0 ? (
                          <span>
                            Faltan{' '}
                            <strong className="mono">
                              {formatMoney(Math.abs(cashChange))}
                            </strong>{' '}
                            para cubrir el total.
                          </span>
                        ) : (
                          <span>
                            Tu vuelto estimado:{' '}
                            <strong className="mono">
                              {formatMoney(cashChange)}
                            </strong>
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {paymentMethod === 'tarjeta' && (
                  <div className="payment-detail-box">
                    <p className="payment-bank-info">
                      Aceptamos débito, Visa y Mastercard. Llevamos punto de venta
                      inalámbrico al entregar o pagas directo en mostrador.
                    </p>
                  </div>
                )}
              </fieldset>

              <div className="checkout-totals">
                <div className="total-line">
                  <span>Subtotal</span>
                  <span className="mono">{formatMoney(subtotal)}</span>
                </div>
                <div className="total-line">
                  <span>
                    Delivery ({selectedZone.id === 'retiro' ? 'Retiro' : selectedZone.eta})
                  </span>
                  <span className={`mono ${deliveryFee === 0 ? 'is-free' : ''}`}>
                    {deliveryFee === 0 ? 'GRATIS' : formatMoney(deliveryFee)}
                  </span>
                </div>
                <div className="total-line is-grand">
                  <span>Total a pagar</span>
                  <span className="mono">{formatMoney(total)}</span>
                </div>
              </div>

              {formError && (
                <p className="form-error" role="alert">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="btn-primary btn-confirm"
                disabled={belowMinimum || submitting}
              >
                {submitting
                  ? 'Registrando pedido...'
                  : `Confirmar pedido · ${formatMoney(total)}`}
              </button>
            </section>
          </form>
        )}
      </div>
    </dialog>
  );
}
