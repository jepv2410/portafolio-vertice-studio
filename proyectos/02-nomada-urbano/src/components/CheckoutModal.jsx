import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  FileCheck2,
  MapPin,
  Store,
  Upload,
  X
} from 'lucide-react';
import {
  DELIVERY_FEE,
  PAYMENT_DETAILS,
  STORE_INFO,
  formatBs,
  formatUSD
} from '../data/products.js';

function createOrderCode() {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `NU-${num}`;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  items,
  products,
  onCompletePurchase
}) {
  const dialogRef = useRef(null);

  const [step, setStep] = useState(1);
  const [customer, setCustomer] = useState({
    fullName: '',
    phone: '',
    email: '',
    documentId: ''
  });
  const [deliveryMethod, setDeliveryMethod] = useState('pickup');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [deliveryReference, setDeliveryReference] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('pagoMovil');
  const [paymentReference, setPaymentReference] = useState('');
  const [receiptFile, setReceiptFile] = useState(null);
  const [copiedKey, setCopiedKey] = useState('');
  const [errors, setErrors] = useState({});
  const [serverConflict, setServerConflict] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Reset form state cleanly whenever modal opens fresh
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setErrors({});
      setServerConflict(null);
      setIsSubmitting(false);
      setConfirmedOrder(null);
      setCopiedKey('');
      setReceiptFile(null);
      setPaymentReference('');
    }
  }, [isOpen]);

  const enrichedItems = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      return { ...item, product };
    })
    .filter(Boolean);

  const subtotal = enrichedItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const shippingCost = deliveryMethod === 'delivery' ? DELIVERY_FEE : 0;
  const total = subtotal + shippingCost;

  const copyValue = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? '' : prev));
    }, 1800);
  };

  const validateStep1 = () => {
    const nextErrors = {};
    if (customer.fullName.trim().length < 2) {
      nextErrors.fullName = 'Ingresa tu nombre y apellido.';
    }
    if (customer.phone.trim().length < 7) {
      nextErrors.phone = 'Ingresa un WhatsApp o teléfono válido.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email.trim())) {
      nextErrors.email = 'Ingresa un correo electrónico válido.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateStep2 = () => {
    const nextErrors = {};
    if (deliveryMethod === 'delivery' && deliveryAddress.trim().length < 8) {
      nextErrors.deliveryAddress = 'Indica calle, edificio o zona para el delivery.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      setStep(3);
    }
  };

  const handleConfirmOrder = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const nextErrors = {};
    if (!receiptFile && paymentReference.trim().length < 4) {
      nextErrors.receipt =
        'Adjunta un comprobante (o usa el comprobante demo) o indica los últimos 4 dígitos de referencia.';
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const code = createOrderCode();
    const orderRecord = {
      code,
      createdAt: new Date().toISOString(),
      customer: { ...customer },
      deliveryMethod,
      deliveryAddress: deliveryMethod === 'delivery' ? deliveryAddress.trim() : STORE_INFO.pickupAddress,
      deliveryReference: deliveryReference.trim(),
      paymentMethod,
      paymentReference: paymentReference.trim() || 'Adjunto',
      receiptName: receiptFile?.name || 'Referencia manual',
      items: enrichedItems.map((i) => ({
        productId: i.productId,
        name: i.product.name,
        sku: i.product.sku,
        color: i.color,
        size: i.size,
        quantity: i.quantity,
        unitPrice: i.product.price
      })),
      subtotal,
      shippingCost,
      total
    };

    setServerConflict(null);
    setIsSubmitting(true);
    try {
      const savedOrder = (await onCompletePurchase(orderRecord)) || orderRecord;
      setConfirmedOrder(savedOrder);
      setStep(4);
    } catch (err) {
      setServerConflict({
        message: err?.message || 'No se pudo procesar el pedido por falta de stock.',
        details: Array.isArray(err?.details) ? err.details : []
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setReceiptFile({
        name: file.name,
        sizeKb: Math.max(1, Math.round(file.size / 1024))
      });
      setErrors((prev) => ({ ...prev, receipt: undefined }));
    }
  };

  const handleAttachDemoReceipt = () => {
    setReceiptFile({
      name:
        paymentMethod === 'pagoMovil'
          ? 'comprobante-pagomovil-demo.png'
          : 'comprobante-zelle-demo.pdf',
      sizeKb: 148
    });
    if (!paymentReference.trim()) {
      setPaymentReference('8492');
    }
    setErrors((prev) => ({ ...prev, receipt: undefined }));
  };

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  const pagoMovilAllText = `Pago Móvil · ${PAYMENT_DETAILS.pagoMovil.bank} · Tel: ${PAYMENT_DETAILS.pagoMovil.phone} · RIF: ${PAYMENT_DETAILS.pagoMovil.rif} · Monto: ${formatBs(total)}`;
  const zelleAllText = `Zelle · ${PAYMENT_DETAILS.zelle.email} · Titular: ${PAYMENT_DETAILS.zelle.holder} · Monto: ${formatUSD(total)}`;

  return (
    <dialog
      ref={dialogRef}
      className="modal-dialog"
      aria-labelledby="checkout-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
    >
      <div className="dialog-header">
        <div>
          <h2 id="checkout-modal-title" className="dialog-title">
            {confirmedOrder ? 'Pedido registrado' : 'Finalizar pedido'}
          </h2>
          <p className="dialog-subtitle">
            {confirmedOrder
              ? 'Inventario actualizado automáticamente en tienda'
              : `${enrichedItems.reduce((s, i) => s + i.quantity, 0)} pieza(s) · Total ${formatUSD(total)}`}
          </p>
        </div>
        <button
          type="button"
          className="icon-close-btn"
          onClick={onClose}
          aria-label="Cerrar ventana de pedido"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      {!confirmedOrder && (
        <div className="stepper" aria-label="Progreso del pedido">
          {[
            { num: 1, label: 'Datos del cliente' },
            { num: 2, label: 'Entrega' },
            { num: 3, label: 'Pago ordenado' }
          ].map((s) => (
            <div
              key={s.num}
              className={`step-chip${
                step === s.num
                  ? ' step-chip--active'
                  : step > s.num
                    ? ' step-chip--done'
                    : ''
              }`}
              aria-current={step === s.num ? 'step' : undefined}
            >
              <span className="step-num">
                {step > s.num ? <Check size={12} aria-hidden="true" /> : s.num}
              </span>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      )}

      <div className="dialog-body">
        {step === 1 && (
          <div className="form-grid">
            <div className="form-field form-field--full">
              <label htmlFor="checkout-name" className="form-label">
                Nombre y apellido *
              </label>
              <input
                id="checkout-name"
                type="text"
                className="form-input"
                autoComplete="name"
                placeholder="Ej. Camila Mendoza"
                value={customer.fullName}
                onChange={(e) => {
                  setCustomer((prev) => ({ ...prev, fullName: e.target.value }));
                  setErrors((prev) => ({ ...prev, fullName: undefined }));
                }}
              />
              {errors.fullName && <p className="form-error">{errors.fullName}</p>}
            </div>

            <div className="form-field">
              <label htmlFor="checkout-phone" className="form-label">
                WhatsApp / Teléfono *
              </label>
              <input
                id="checkout-phone"
                type="tel"
                className="form-input"
                autoComplete="tel"
                placeholder="0414-000-0000"
                value={customer.phone}
                onChange={(e) => {
                  setCustomer((prev) => ({ ...prev, phone: e.target.value }));
                  setErrors((prev) => ({ ...prev, phone: undefined }));
                }}
              />
              {errors.phone && <p className="form-error">{errors.phone}</p>}
            </div>

            <div className="form-field">
              <label htmlFor="checkout-doc" className="form-label">
                Cédula o RIF (opcional)
              </label>
              <input
                id="checkout-doc"
                type="text"
                className="form-input"
                placeholder="V-26.410.900"
                value={customer.documentId}
                onChange={(e) =>
                  setCustomer((prev) => ({ ...prev, documentId: e.target.value }))
                }
              />
            </div>

            <div className="form-field form-field--full">
              <label htmlFor="checkout-email" className="form-label">
                Correo electrónico *
              </label>
              <input
                id="checkout-email"
                type="email"
                className="form-input"
                autoComplete="email"
                placeholder="camila@correo.com"
                value={customer.email}
                onChange={(e) => {
                  setCustomer((prev) => ({ ...prev, email: e.target.value }));
                  setErrors((prev) => ({ ...prev, email: undefined }));
                }}
              />
              {errors.email && <p className="form-error">{errors.email}</p>}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <fieldset style={{ border: 'none', padding: 0, margin: 0 }}>
              <legend className="form-label" style={{ marginBottom: 10 }}>
                Selecciona cómo recibirás tu pedido
              </legend>
              <div className="delivery-options">
                <label
                  htmlFor="delivery-pickup"
                  className={`delivery-card${
                    deliveryMethod === 'pickup' ? ' delivery-card--selected' : ''
                  }`}
                >
                  <input
                    id="delivery-pickup"
                    type="radio"
                    name="deliveryMethod"
                    value="pickup"
                    checked={deliveryMethod === 'pickup'}
                    onChange={() => {
                      setDeliveryMethod('pickup');
                      setErrors({});
                    }}
                  />
                  <Store size={18} aria-hidden="true" />
                  <span className="delivery-title">Retiro en tienda</span>
                  <span className="delivery-price">Gratis</span>
                  <span className="delivery-desc">
                    {STORE_INFO.pickupAddress}. {STORE_INFO.pickupHours}.
                  </span>
                </label>

                <label
                  htmlFor="delivery-local"
                  className={`delivery-card${
                    deliveryMethod === 'delivery' ? ' delivery-card--selected' : ''
                  }`}
                >
                  <input
                    id="delivery-local"
                    type="radio"
                    name="deliveryMethod"
                    value="delivery"
                    checked={deliveryMethod === 'delivery'}
                    onChange={() => {
                      setDeliveryMethod('delivery');
                      setErrors({});
                    }}
                  />
                  <MapPin size={18} aria-hidden="true" />
                  <span className="delivery-title">Envío delivery local</span>
                  <span className="delivery-price">{formatUSD(DELIVERY_FEE)}</span>
                  <span className="delivery-desc">{STORE_INFO.deliveryNote}.</span>
                </label>
              </div>
            </fieldset>

            {deliveryMethod === 'delivery' ? (
              <div className="form-grid">
                <div className="form-field form-field--full">
                  <label htmlFor="checkout-address" className="form-label">
                    Dirección de entrega *
                  </label>
                  <textarea
                    id="checkout-address"
                    rows={2}
                    className="form-textarea"
                    placeholder="Urbanización, calle, edificio/casa y piso"
                    value={deliveryAddress}
                    onChange={(e) => {
                      setDeliveryAddress(e.target.value);
                      setErrors((prev) => ({ ...prev, deliveryAddress: undefined }));
                    }}
                  />
                  {errors.deliveryAddress && (
                    <p className="form-error">{errors.deliveryAddress}</p>
                  )}
                </div>
                <div className="form-field form-field--full">
                  <label htmlFor="checkout-ref" className="form-label">
                    Punto de referencia o nota para el repartidor
                  </label>
                  <input
                    id="checkout-ref"
                    type="text"
                    className="form-input"
                    placeholder="Ej. Portón negro frente a la plaza, llamar al llegar"
                    value={deliveryReference}
                    onChange={(e) => setDeliveryReference(e.target.value)}
                  />
                </div>
              </div>
            ) : (
              <div className="payment-box" style={{ marginBottom: 0 }}>
                <strong style={{ fontSize: '0.86rem' }}>Retiro reservado por 24 horas</strong>
                <p style={{ margin: '6px 0 0', fontSize: '0.82rem', color: '#524F4A' }}>
                  Al confirmar el pago descontamos tus piezas del inventario inmediatamente y te avisamos por WhatsApp cuando tu bolsa esté lista en mostrador.
                </p>
              </div>
            )}
          </div>
        )}

        {step === 3 && (
          <form id="checkout-payment-form" onSubmit={handleConfirmOrder} noValidate>
            {serverConflict && (
              <div className="checkout-conflict-alert" role="alert">
                <strong>{serverConflict.message}</strong>
                {serverConflict.details.length > 0 && (
                  <ul>
                    {serverConflict.details.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}
            {/* Amount breakdown */}
            <div className="payment-box">
              <div className="payment-box-header" style={{ marginBottom: 8 }}>
                <strong style={{ fontFamily: 'var(--font-display)', fontSize: '0.92rem' }}>
                  Desglose del pedido
                </strong>
                <span style={{ fontSize: '0.78rem', color: '#78736A' }}>
                  {enrichedItems.length} línea(s)
                </span>
              </div>

              {enrichedItems.map((item) => (
                <div
                  key={`${item.productId}|${item.color}|${item.size}`}
                  className="summary-row"
                  style={{ fontSize: '0.82rem' }}
                >
                  <span>
                    {item.quantity}× {item.product.name} ({item.color}, {item.size})
                  </span>
                  <span>{formatUSD(item.product.price * item.quantity)}</span>
                </div>
              ))}

              <div className="summary-row" style={{ marginTop: 8 }}>
                <span>Subtotal</span>
                <span>{formatUSD(subtotal)}</span>
              </div>
              <div className="summary-row">
                <span>
                  Entrega ({deliveryMethod === 'pickup' ? 'Retiro en tienda' : 'Delivery local'})
                </span>
                <span>{shippingCost === 0 ? 'Gratis' : formatUSD(shippingCost)}</span>
              </div>
              <div className="summary-row summary-row--total">
                <span>Total a pagar</span>
                <span>
                  {formatUSD(total)}{' '}
                  <small style={{ fontWeight: 500, fontSize: '0.76rem', color: '#524F4A' }}>
                    ({formatBs(total)})
                  </small>
                </span>
              </div>
            </div>

            {/* Method Switcher */}
            <div className="payment-tabs" role="tablist" aria-label="Método de pago">
              <button
                type="button"
                role="tab"
                aria-selected={paymentMethod === 'pagoMovil'}
                className={`payment-tab${
                  paymentMethod === 'pagoMovil' ? ' payment-tab--active' : ''
                }`}
                onClick={() => setPaymentMethod('pagoMovil')}
              >
                Pago Móvil (Bs.)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={paymentMethod === 'zelle'}
                className={`payment-tab${
                  paymentMethod === 'zelle' ? ' payment-tab--active' : ''
                }`}
                onClick={() => setPaymentMethod('zelle')}
              >
                Zelle (USD)
              </button>
            </div>

            {/* 1-click Copyable details */}
            <div className="payment-box">
              <div className="payment-box-header">
                <strong style={{ fontSize: '0.86rem' }}>
                  Datos para {paymentMethod === 'pagoMovil' ? 'Pago Móvil' : 'Zelle'}
                </strong>
                <button
                  type="button"
                  className={`copy-btn${copiedKey === 'all' ? ' copy-btn--copied' : ''}`}
                  onClick={() =>
                    copyValue(
                      'all',
                      paymentMethod === 'pagoMovil' ? pagoMovilAllText : zelleAllText
                    )
                  }
                >
                  {copiedKey === 'all' ? (
                    <>
                      <Check size={13} aria-hidden="true" /> Copiado
                    </>
                  ) : (
                    <>
                      <Copy size={13} aria-hidden="true" /> Copiar todo
                    </>
                  )}
                </button>
              </div>

              {paymentMethod === 'pagoMovil' ? (
                <>
                  {[
                    { key: 'bank', label: 'Banco', value: PAYMENT_DETAILS.pagoMovil.bank },
                    { key: 'phone', label: 'Teléfono', value: PAYMENT_DETAILS.pagoMovil.phone },
                    { key: 'rif', label: 'RIF', value: PAYMENT_DETAILS.pagoMovil.rif },
                    {
                      key: 'amountBs',
                      label: 'Monto exacto',
                      value: formatBs(total)
                    }
                  ].map((row) => (
                    <div key={row.key} className="copy-row">
                      <div>
                        <div className="copy-row-label">{row.label}</div>
                        <div className="copy-row-value">{row.value}</div>
                      </div>
                      <button
                        type="button"
                        className={`copy-btn${
                          copiedKey === row.key ? ' copy-btn--copied' : ''
                        }`}
                        onClick={() => copyValue(row.key, row.value)}
                      >
                        {copiedKey === row.key ? (
                          <>
                            <Check size={13} aria-hidden="true" /> Copiado
                          </>
                        ) : (
                          <>
                            <Copy size={13} aria-hidden="true" /> Copiar
                          </>
                        )}
                      </button>
                    </div>
                  ))}
                </>
              ) : (
                <>
                  {[
                    { key: 'zEmail', label: 'Correo Zelle', value: PAYMENT_DETAILS.zelle.email },
                    { key: 'zHolder', label: 'Titular', value: PAYMENT_DETAILS.zelle.holder },
                    {
                      key: 'zAmount',
                      label: 'Monto exacto',
                      value: formatUSD(total)
                    }
                  ].map((row) => (
                    <div key={row.key} className="copy-row">
                      <div>
                        <div className="copy-row-label">{row.label}</div>
                        <div className="copy-row-value">{row.value}</div>
                      </div>
                      <button
                        type="button"
                        className={`copy-btn${
                          copiedKey === row.key ? ' copy-btn--copied' : ''
                        }`}
                        onClick={() => copyValue(row.key, row.value)}
                      >
                        {copiedKey === row.key ? (
                          <>
                            <Check size={13} aria-hidden="true" /> Copiado
                          </>
                        ) : (
                          <>
                            <Copy size={13} aria-hidden="true" /> Copiar
                          </>
                        )}
                      </button>
                    </div>
                  ))}
                </>
              )}
            </div>

            {/* Simulated receipt upload + reference */}
            <div className="form-grid">
              <div className="form-field form-field--full">
                <label htmlFor="checkout-receipt" className="form-label">
                  Comprobante de pago (simulado) *
                </label>
                <div
                  className={`upload-zone${receiptFile ? ' upload-zone--filled' : ''}`}
                >
                  {receiptFile ? (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 10
                      }}
                    >
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 8,
                          fontSize: '0.84rem',
                          fontWeight: 600,
                          color: '#15803D'
                        }}
                      >
                        <FileCheck2 size={17} aria-hidden="true" />
                        {receiptFile.name} ({receiptFile.sizeKb} KB)
                      </span>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => setReceiptFile(null)}
                      >
                        Cambiar
                      </button>
                    </div>
                  ) : (
                    <div className="upload-controls">
                      <input
                        id="checkout-receipt"
                        type="file"
                        accept="image/*,.pdf"
                        onChange={handleFileChange}
                        style={{ fontSize: '0.8rem', maxWidth: '100%' }}
                      />
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={handleAttachDemoReceipt}
                      >
                        <Upload size={13} aria-hidden="true" />
                        Adjuntar comprobante de prueba
                      </button>
                    </div>
                  )}
                </div>
                {errors.receipt && <p className="form-error">{errors.receipt}</p>}
              </div>

              <div className="form-field form-field--full">
                <label htmlFor="checkout-pay-ref" className="form-label">
                  Últimos 4 dígitos de referencia (opcional)
                </label>
                <input
                  id="checkout-pay-ref"
                  type="text"
                  className="form-input"
                  placeholder="Ej. 8492"
                  value={paymentReference}
                  onChange={(e) => {
                    setPaymentReference(e.target.value);
                    setErrors((prev) => ({ ...prev, receipt: undefined }));
                  }}
                />
              </div>
            </div>
          </form>
        )}

        {step === 4 && confirmedOrder && (
          <div className="order-confirm-box">
            <div className="confirm-icon">
              <CheckCircle2 size={28} aria-hidden="true" />
            </div>
            <h3
              style={{
                margin: 0,
                fontFamily: 'var(--font-display)',
                fontSize: '1.25rem'
              }}
            >
              ¡Pedido confirmado!
            </h3>
            <p style={{ margin: '6px 0 0', fontSize: '0.88rem', color: '#524F4A' }}>
              Gracias, {confirmedOrder.customer.fullName}. Tus unidades ya fueron descontadas del inventario en vivo.
            </p>

            <div className="order-code-pill">
              <span>{confirmedOrder.code}</span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ color: '#FFFFFF', padding: '2px 6px' }}
                onClick={() => copyValue('orderCode', confirmedOrder.code)}
                aria-label="Copiar código de pedido"
              >
                {copiedKey === 'orderCode' ? (
                  <Check size={14} aria-hidden="true" />
                ) : (
                  <Copy size={14} aria-hidden="true" />
                )}
              </button>
            </div>

            <div className="payment-box" style={{ textAlign: 'left', marginBottom: 0 }}>
              <div className="summary-row">
                <span>Entrega</span>
                <strong>
                  {confirmedOrder.deliveryMethod === 'pickup'
                    ? 'Retiro en tienda'
                    : 'Delivery local'}
                </strong>
              </div>
              <div className="summary-row">
                <span>Pago</span>
                <strong>
                  {confirmedOrder.paymentMethod === 'pagoMovil' ? 'Pago Móvil' : 'Zelle'} ·{' '}
                  {confirmedOrder.receiptName}
                </strong>
              </div>
              <div className="summary-row">
                <span>Piezas descontadas</span>
                <strong>
                  {confirmedOrder.items
                    .map((i) => `${i.quantity}× ${i.name} (${i.color}/${i.size})`)
                    .join(', ')}
                </strong>
              </div>
              <div className="summary-row summary-row--total">
                <span>Total pagado</span>
                <span>{formatUSD(confirmedOrder.total)}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="dialog-footer">
        {step === 1 && (
          <>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="button" className="btn btn-primary" onClick={handleNext}>
              Siguiente: Entrega
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setStep(1)}
            >
              <ArrowLeft size={15} aria-hidden="true" />
              Volver
            </button>
            <button type="button" className="btn btn-primary" onClick={handleNext}>
              Siguiente: Pago
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </>
        )}

        {step === 3 && (
          <>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setStep(2)}
            >
              <ArrowLeft size={15} aria-hidden="true" />
              Volver
            </button>
            <button
              type="submit"
              form="checkout-payment-form"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? 'Confirmando pedido...'
                : `Confirmar pedido (${formatUSD(total)})`}
            </button>
          </>
        )}

        {step === 4 && (
          <button
            type="button"
            className="btn btn-primary"
            style={{ width: '100%' }}
            onClick={onClose}
          >
            Volver a la tienda y ver stock actualizado
          </button>
        )}
      </div>
    </dialog>
  );
}
