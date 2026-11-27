import { useEffect, useRef, useState } from 'react';
import {
  DELIVERY_SLOTS,
  PAYMENT_METHODS,
  formatCLP,
  getTodayISO,
} from '../data/bakeryData';

function buildOrderSummaryText(order) {
  const lines = [
    `🎂 DULCE HORNO — Comprobante de Pedido ${order.code}`,
    `Cliente: ${order.customerName} (${order.phone})`,
    `Producto: ${order.title}`,
    `Detalle: ${order.specs.sizeLabel} | Bizcocho ${order.specs.spongeLabel} | Relleno ${order.specs.fillingLabel} | Cobertura ${order.specs.frostingLabel}`,
    order.specs.extrasLabels?.length
      ? `Extras: ${order.specs.extrasLabels.join(', ')}`
      : 'Extras: Sin extras adicionales',
    order.dedication ? `Tarjeta: "${order.dedication}"` : 'Tarjeta: Sin dedicatoria',
    `Entrega: ${order.deliveryDate} · ${order.deliverySlot}`,
    `Modalidad: ${order.deliveryMode === 'retiro' ? 'Retiro en taller' : `Despacho a ${order.address}`}`,
    `Total: ${formatCLP(order.totalPrice)}`,
    `Pago elegido: ${order.paymentPlan === '50' ? `Abono 50% (${formatCLP(order.paidAmount)}) · Saldo pendiente ${formatCLP(order.totalPrice - order.paidAmount)}` : `Pago 100% (${formatCLP(order.paidAmount)})`}`,
    `Método: ${order.paymentMethod}`,
    `Estado actual: Recibido`,
  ];
  return lines.join('\n');
}

export default function CheckoutDialog({
  draft,
  onClose,
  onConfirmOrder,
  onGoToOrder,
}) {
  const dialogRef = useRef(null);
  const [paymentPlan, setPaymentPlan] = useState('50');
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0].label);
  const [deliveryMode, setDeliveryMode] = useState('despacho');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [readySlot, setReadySlot] = useState(DELIVERY_SLOTS[1].label);
  const [readyDedication, setReadyDedication] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (draft) {
      setConfirmedOrder(null);
      setCopied(false);
      setErrorMsg('');
      setSubmitting(false);
      setPaymentPlan('50');
      setReadyDedication(draft.dedication || '');
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [draft]);

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!draft || submitting) return;

    if (!customerName.trim() || !phone.trim()) {
      setErrorMsg('Por favor ingresa tu nombre completo y teléfono de contacto.');
      return;
    }
    if (deliveryMode === 'despacho' && !address.trim()) {
      setErrorMsg('Ingresa la dirección de despacho o elige retiro en taller.');
      return;
    }

    setErrorMsg('');
    setSubmitting(true);
    const paidAmount =
      paymentPlan === '50'
        ? Math.round(draft.totalPrice * 0.5)
        : draft.totalPrice;

    try {
      const newOrder = await onConfirmOrder({
        orderType: draft.orderType,
        readyCakeId: draft.readyCakeId || null,
        title: draft.title,
        customerName: customerName.trim(),
        phone: phone.trim(),
        email: email.trim() || 'sin-correo@cliente.cl',
        deliveryMode,
        address:
          deliveryMode === 'retiro'
            ? 'Retiro en Taller Dulce Horno (Barrio Lastarria)'
            : address.trim(),
        deliveryDate: draft.orderType === 'ready' ? getTodayISO() : draft.deliveryDate,
        deliverySlot: draft.orderType === 'ready' ? readySlot : draft.deliverySlot,
        dedication:
          draft.orderType === 'ready' ? readyDedication.trim() : draft.dedication.trim(),
        paymentPlan,
        paymentMethod,
        totalPrice: draft.totalPrice,
        paidAmount,
        specs: draft.specs,
      });

      setConfirmedOrder(newOrder);
    } catch (err) {
      setErrorMsg(
        err?.message || 'No pudimos registrar tu reserva. Intenta nuevamente.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!confirmedOrder) return;
    const text = buildOrderSummaryText(confirmedOrder);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }
    setTimeout(() => setCopied(false), 2600);
  };

  const depositAmount = draft ? Math.round(draft.totalPrice * 0.5) : 0;
  const amountDueNow = draft
    ? paymentPlan === '50'
      ? depositAmount
      : draft.totalPrice
    : 0;

  return (
    <dialog
      ref={dialogRef}
      className="checkout-dialog"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
    >
      {draft && (
        <div className="dialog-surface">
          <div className="dialog-header">
            <div>
              <p className="dialog-eyebrow">
                {confirmedOrder ? 'Reserva confirmada' : 'Finalizar reserva'}
              </p>
              <h2 className="dialog-title">
                {confirmedOrder
                  ? `Pedido ${confirmedOrder.code} agendado`
                  : draft.title}
              </h2>
            </div>
            <button
              type="button"
              className="dialog-close-btn"
              onClick={onClose}
              aria-label="Cerrar ventana de reserva"
            >
              ✕
            </button>
          </div>

          {!confirmedOrder ? (
            <form className="dialog-form" onSubmit={handleSubmit} noValidate>
              {/* Order miniature recap */}
              <div className="dialog-recap-box">
                <div className="dialog-recap-info">
                  <strong>{draft.title}</strong>
                  <span>
                    {draft.specs.sizeLabel} · {draft.specs.spongeLabel} ·{' '}
                    {draft.specs.fillingLabel}
                  </span>
                  {draft.specs.extrasLabels?.length > 0 && (
                    <span className="dialog-recap-extras">
                      Extras: {draft.specs.extrasLabels.join(', ')}
                    </span>
                  )}
                </div>
                <div className="dialog-recap-price">
                  <span>Total</span>
                  <strong>{formatCLP(draft.totalPrice)}</strong>
                </div>
              </div>

              {/* Payment Plan: 50% Deposit vs 100% */}
              <fieldset className="payment-plan-fieldset">
                <legend>Elige tu modalidad de pago</legend>
                <div className="payment-plan-grid">
                  <label
                    htmlFor="pay-plan-50"
                    className={`plan-card ${paymentPlan === '50' ? 'is-selected' : ''}`}
                  >
                    <input
                      id="pay-plan-50"
                      type="radio"
                      name="paymentPlan"
                      value="50"
                      checked={paymentPlan === '50'}
                      onChange={() => setPaymentPlan('50')}
                    />
                    <div>
                      <strong>Abonar 50% para reservar fecha</strong>
                      <span className="plan-amount">{formatCLP(depositAmount)} ahora</span>
                      <small>
                        Saldo de {formatCLP(draft.totalPrice - depositAmount)} al entregar
                      </small>
                    </div>
                  </label>

                  <label
                    htmlFor="pay-plan-100"
                    className={`plan-card ${paymentPlan === '100' ? 'is-selected' : ''}`}
                  >
                    <input
                      id="pay-plan-100"
                      type="radio"
                      name="paymentPlan"
                      value="100"
                      checked={paymentPlan === '100'}
                      onChange={() => setPaymentPlan('100')}
                    />
                    <div>
                      <strong>Pagar 100% del total</strong>
                      <span className="plan-amount">{formatCLP(draft.totalPrice)} ahora</span>
                      <small>Pedido liquidado por completo</small>
                    </div>
                  </label>
                </div>
              </fieldset>

              {/* Customer Info */}
              <div className="dialog-fields-grid">
                <div className="form-field">
                  <label htmlFor="checkout-name">Nombre completo *</label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    placeholder="Ej. Valentina Morales"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="checkout-phone">Teléfono / WhatsApp *</label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    required
                    placeholder="+56 9 1234 5678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="checkout-email">Correo electrónico</label>
                  <input
                    id="checkout-email"
                    type="email"
                    placeholder="valentina@correo.cl"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="checkout-method">Método de pago</label>
                  <select
                    id="checkout-method"
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  >
                    {PAYMENT_METHODS.map((pm) => (
                      <option key={pm.id} value={pm.label}>
                        {pm.label} — {pm.note}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field form-field--full">
                  <span className="fake-label">Modalidad de entrega</span>
                  <div className="delivery-mode-pills">
                    <label
                      htmlFor="mode-despacho"
                      className={`mode-pill ${deliveryMode === 'despacho' ? 'is-selected' : ''}`}
                    >
                      <input
                        id="mode-despacho"
                        type="radio"
                        name="deliveryMode"
                        value="despacho"
                        checked={deliveryMode === 'despacho'}
                        onChange={() => setDeliveryMode('despacho')}
                      />
                      Despacho a domicilio
                    </label>
                    <label
                      htmlFor="mode-retiro"
                      className={`mode-pill ${deliveryMode === 'retiro' ? 'is-selected' : ''}`}
                    >
                      <input
                        id="mode-retiro"
                        type="radio"
                        name="deliveryMode"
                        value="retiro"
                        checked={deliveryMode === 'retiro'}
                        onChange={() => setDeliveryMode('retiro')}
                      />
                      Retiro en taller (Barrio Lastarria)
                    </label>
                  </div>
                </div>

                {deliveryMode === 'despacho' && (
                  <div className="form-field form-field--full">
                    <label htmlFor="checkout-address">Dirección de entrega *</label>
                    <input
                      id="checkout-address"
                      type="text"
                      required
                      placeholder="Calle, número, depto y comuna"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    />
                  </div>
                )}

                {draft.orderType === 'ready' && (
                  <>
                    <div className="form-field">
                      <label htmlFor="ready-slot">Franja horaria hoy</label>
                      <select
                        id="ready-slot"
                        value={readySlot}
                        onChange={(e) => setReadySlot(e.target.value)}
                      >
                        {DELIVERY_SLOTS.map((slot) => (
                          <option key={slot.id} value={slot.label}>
                            {slot.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="form-field">
                      <label htmlFor="ready-dedication">Dedicatoria en tarjeta (opcional)</label>
                      <input
                        id="ready-dedication"
                        type="text"
                        maxLength={70}
                        placeholder="Ej. ¡Feliz aniversario!"
                        value={readyDedication}
                        onChange={(e) => setReadyDedication(e.target.value)}
                      />
                    </div>
                  </>
                )}
              </div>

              {errorMsg && (
                <p className="form-error" role="alert">
                  {errorMsg}
                </p>
              )}

              <div className="dialog-footer-actions">
                <div className="dialog-due-now">
                  <span>A pagar hoy ({paymentPlan}%)</span>
                  <strong>{formatCLP(amountDueNow)}</strong>
                </div>
                <div className="dialog-btn-group">
                  <button type="button" className="btn btn-secondary" onClick={onClose}>
                    Cancelar
                  </button>
                  <button type="submit" className="btn btn-primary" disabled={submitting}>
                    {submitting ? 'Confirmando...' : 'Confirmar reserva'}
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <div className="confirmation-view">
              <div className="confirmation-banner">
                <span className="confirmation-check" aria-hidden="true">✓</span>
                <div>
                  <p className="confirmation-code-label">Tu código de seguimiento</p>
                  <strong className="confirmation-code">{confirmedOrder.code}</strong>
                </div>
              </div>

              <p className="confirmation-intro">
                Hemos recibido tu pedido y ya aparece en nuestro Panel de Taller. Guarda tu
                código o copia el resumen estructurado para enviarlo por WhatsApp.
              </p>

              <pre className="order-summary-pre">{buildOrderSummaryText(confirmedOrder)}</pre>

              <div className="confirmation-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleCopySummary}
                >
                  {copied ? '✓ ¡Resumen copiado!' : 'Copiar resumen del pedido'}
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    const code = confirmedOrder.code;
                    onClose();
                    onGoToOrder(code);
                  }}
                >
                  Ir al seguimiento en vivo →
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
