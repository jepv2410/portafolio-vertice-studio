import { useEffect, useRef, useState } from 'react';
import {
  formatPrice,
  getDonenessLabel,
  PAYMENT_METHODS,
  RESTAURANT,
} from '../data/menu.js';
import {
  CheckIcon,
  CloseIcon,
  CopyIcon,
  EditIcon,
  MinusIcon,
  PlusIcon,
  SendIcon,
  TrashIcon,
} from './Icons.jsx';

export function CartModal({
  isOpen,
  cart,
  subtotal,
  confirmedTicket,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onEditItem,
  onConfirmOrder,
  onStartNewOrder,
  onToast,
}) {
  const dialogRef = useRef(null);
  const pointerDownOnBackdropRef = useRef(false);
  const nameInputRef = useRef(null);
  const addressInputRef = useRef(null);

  const [deliveryMode, setDeliveryMode] = useState('pickup');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('pago-movil');
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [simulatedSent, setSimulatedSent] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!confirmedTicket) {
      setCopied(false);
      setSimulatedSent(false);
    }
  }, [confirmedTicket]);

  const deliveryFee = deliveryMode === 'delivery' ? RESTAURANT.deliveryFee : 0;
  const total = subtotal + deliveryFee;

  function handlePointerDown(event) {
    pointerDownOnBackdropRef.current = event.target === dialogRef.current;
  }

  function handlePointerUp(event) {
    if (pointerDownOnBackdropRef.current && event.target === dialogRef.current) {
      onClose();
    }
    pointerDownOnBackdropRef.current = false;
  }

  function handleCancel(event) {
    event.preventDefault();
    onClose();
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (cart.length === 0 || submitting) return;

    const nextErrors = {};
    if (customerName.trim().length < 2) {
      nextErrors.name = 'Ingresa tu nombre para identificar el pedido.';
    }
    if (deliveryMode === 'delivery' && customerAddress.trim().length < 6) {
      nextErrors.address = 'Indica la dirección y un punto de referencia para el delivery.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.name) {
        nameInputRef.current?.focus();
      } else if (nextErrors.address) {
        addressInputRef.current?.focus();
      }
      return;
    }

    setErrors({});
    setSubmitError('');
    setSubmitting(true);

    try {
      await onConfirmOrder({
        items: cart,
        deliveryMode,
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        customerAddress: customerAddress.trim(),
        paymentMethod,
        subtotal,
        deliveryFee,
        total,
      });
    } catch (err) {
      setSubmitError(err?.message || 'No se pudo procesar el pedido. Intenta nuevamente.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopySummary() {
    if (!confirmedTicket) return;
    const text = confirmedTicket.whatsappText;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        onToast('Resumen copiado listo para pegar en WhatsApp.');
        return;
      }
    } catch {
      // Fallback below
    }

    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    try {
      document.execCommand('copy');
      setCopied(true);
      onToast('Resumen copiado listo para pegar en WhatsApp.');
    } catch {
      onToast('No se pudo copiar automáticamente. Selecciona el texto del ticket.');
    } finally {
      document.body.removeChild(helper);
    }
  }

  function handleSimulatedSend() {
    setSimulatedSent(true);
    onToast(`Pedido ${confirmedTicket?.ticketCode} enviado por WhatsApp (simulado).`);
  }

  function handleResetOrder() {
    setCustomerName('');
    setCustomerPhone('');
    setCustomerAddress('');
    setErrors({});
    onStartNewOrder();
  }

  return (
    <dialog
      ref={dialogRef}
      className="app-dialog"
      aria-labelledby="cart-dialog-title"
      onCancel={handleCancel}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      {confirmedTicket ? (
        <div className="dialog-inner">
          <div className="dialog-header">
            <div>
              <h2 id="cart-dialog-title" className="dialog-title">
                Pedido confirmado
              </h2>
              <p className="dialog-subtitle">
                Ticket generado a las {confirmedTicket.createdAt} · Estimado {confirmedTicket.eta}
              </p>
            </div>
            <button
              type="button"
              className="icon-close-btn"
              aria-label="Cerrar ticket"
              onClick={onClose}
            >
              <CloseIcon size={18} />
            </button>
          </div>

          <div className="dialog-body">
            <div className="ticket-banner">
              <div className="ticket-code-row">
                <span className="ticket-code tabular">{confirmedTicket.ticketCode}</span>
                <span className="ticket-pill">
                  {confirmedTicket.deliveryMode === 'delivery' ? 'Delivery' : 'Retiro en local'}
                </span>
              </div>
              <p style={{ margin: 0, color: 'var(--text)', fontSize: '0.9rem' }}>
                Gracias, <strong>{confirmedTicket.customerName}</strong>. Tu resumen está listo
                para enviar al WhatsApp del local ({RESTAURANT.whatsappNumber}).
              </p>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.84rem' }} className="tabular">
                Pago: {confirmedTicket.paymentLabel} · Total: {formatPrice(confirmedTicket.total)}
                {confirmedTicket.persisted ? ' · Pedido registrado' : ' · Modo demo (sin servidor)'}
              </p>
            </div>

            {simulatedSent && (
              <div className="sent-confirmation" role="status">
                <CheckIcon size={18} />
                <span>Envío simulado recibido en cocina. Te avisaremos al estar listo.</span>
              </div>
            )}

            <div className="field-group">
              <span className="field-label">Resumen estructurado para WhatsApp</span>
              <pre className="whatsapp-preview">{confirmedTicket.whatsappText}</pre>
            </div>

            <div className="ticket-actions">
              <button type="button" className="secondary-cta" onClick={handleCopySummary}>
                {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
                <span>{copied ? 'Resumen copiado' : 'Copiar resumen'}</span>
              </button>
              <button type="button" className="primary-cta" onClick={handleSimulatedSend}>
                <SendIcon size={16} />
                <span>{simulatedSent ? 'Enviado (simulado)' : 'Enviar por WhatsApp'}</span>
              </button>
            </div>
          </div>

          <div className="dialog-footer">
            <button type="button" className="secondary-cta" style={{ width: '100%' }} onClick={handleResetOrder}>
              Hacer nuevo pedido
            </button>
          </div>
        </div>
      ) : (
        <form className="dialog-inner" onSubmit={handleSubmit} noValidate>
          <div className="dialog-header">
            <div>
              <h2 id="cart-dialog-title" className="dialog-title">
                Tu pedido
              </h2>
              <p className="dialog-subtitle">
                Revisa tus platos, elige entrega y envía tu orden en segundos
              </p>
            </div>
            <button
              type="button"
              className="icon-close-btn"
              aria-label="Cerrar pedido"
              onClick={onClose}
            >
              <CloseIcon size={18} />
            </button>
          </div>

          <div className="dialog-body">
            {cart.length === 0 ? (
              <div className="empty-state">
                <h3 style={{ margin: '0 0 6px', fontFamily: 'var(--font-display)' }}>
                  Tu bolsa está vacía
                </h3>
                <p style={{ margin: 0 }}>Agrega hamburguesas, combos o postres desde el menú.</p>
              </div>
            ) : (
              <>
                <div className="cart-items-list">
                  {cart.map((item) => (
                    <div key={item.lineId} className="cart-item">
                      <div className="cart-item__top">
                        <div>
                          <p className="cart-item__name">{item.name}</p>
                          {(item.doneness || item.removed.length > 0 || item.extras.length > 0 || item.notes) && (
                            <ul className="cart-item__mods">
                              {item.doneness && <li>Término: {getDonenessLabel(item.doneness)}</li>}
                              {item.removed.length > 0 && <li>Sin: {item.removed.join(', ')}</li>}
                              {item.extras.length > 0 && (
                                <li>
                                  Extras: {item.extras.map((ex) => `${ex.name} (+${formatPrice(ex.price)})`).join(', ')}
                                </li>
                              )}
                              {item.notes && <li>Nota: {item.notes}</li>}
                            </ul>
                          )}
                        </div>
                        <span className="cart-item__price tabular">
                          {formatPrice(item.unitPrice * item.quantity)}
                        </span>
                      </div>

                      <div className="cart-item__actions">
                        <div className="stepper" aria-label={`Cantidad de ${item.name}`}>
                          <button
                            type="button"
                            className="stepper-btn"
                            aria-label={`Disminuir cantidad de ${item.name}`}
                            onClick={() => onUpdateQty(item.lineId, item.quantity - 1)}
                          >
                            <MinusIcon size={14} />
                          </button>
                          <span className="stepper-val tabular">{item.quantity}</span>
                          <button
                            type="button"
                            className="stepper-btn"
                            aria-label={`Aumentar cantidad de ${item.name}`}
                            onClick={() => onUpdateQty(item.lineId, item.quantity + 1)}
                          >
                            <PlusIcon size={14} />
                          </button>
                        </div>

                        <div className="cart-item__links">
                          <button
                            type="button"
                            className="ghost-mini-btn"
                            onClick={() => onEditItem(item)}
                          >
                            <EditIcon size={13} />
                            <span>Editar</span>
                          </button>
                          <button
                            type="button"
                            className="ghost-mini-btn ghost-mini-btn--danger"
                            aria-label={`Quitar ${item.name}`}
                            onClick={() => onRemoveItem(item.lineId)}
                          >
                            <TrashIcon size={13} />
                            <span>Quitar</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <fieldset className="option-group">
                  <legend className="option-legend">
                    <span>Modalidad de entrega</span>
                  </legend>
                  <div className="mode-grid">
                    <label
                      htmlFor="mode-pickup"
                      className={`choice-row ${deliveryMode === 'pickup' ? 'choice-row--selected' : ''}`}
                    >
                      <span className="choice-left">
                        <input
                          id="mode-pickup"
                          type="radio"
                          name="delivery-mode"
                          value="pickup"
                          checked={deliveryMode === 'pickup'}
                          onChange={() => {
                            setDeliveryMode('pickup');
                            setErrors((prev) => ({ ...prev, address: undefined }));
                          }}
                        />
                        <span className="choice-text">
                          <span className="choice-label">Retiro en local</span>
                          <span className="choice-note">Gratis · {RESTAURANT.pickupEta}</span>
                        </span>
                      </span>
                    </label>

                    <label
                      htmlFor="mode-delivery"
                      className={`choice-row ${deliveryMode === 'delivery' ? 'choice-row--selected' : ''}`}
                    >
                      <span className="choice-left">
                        <input
                          id="mode-delivery"
                          type="radio"
                          name="delivery-mode"
                          value="delivery"
                          checked={deliveryMode === 'delivery'}
                          onChange={() => setDeliveryMode('delivery')}
                        />
                        <span className="choice-text">
                          <span className="choice-label">Delivery</span>
                          <span className="choice-note tabular">
                            +{formatPrice(RESTAURANT.deliveryFee)} · {RESTAURANT.deliveryEta}
                          </span>
                        </span>
                      </span>
                    </label>
                  </div>
                </fieldset>

                <div className="field-group">
                  <label htmlFor="checkout-name" className="field-label">
                    Nombre y apellido *
                  </label>
                  <input
                    ref={nameInputRef}
                    id="checkout-name"
                    type="text"
                    className="field-input"
                    placeholder="Ej. Andrea Morales"
                    autoComplete="name"
                    required
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name ? 'checkout-name-error' : undefined}
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                  />
                  {errors.name && (
                    <p id="checkout-name-error" className="field-error" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="field-group">
                  <label htmlFor="checkout-phone" className="field-label">
                    Teléfono / WhatsApp (opcional)
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    className="field-input"
                    placeholder="Ej. 0412-5550194"
                    autoComplete="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                  />
                </div>

                {deliveryMode === 'delivery' && (
                  <div className="field-group">
                    <label htmlFor="checkout-address" className="field-label">
                      Dirección de entrega y punto de referencia *
                    </label>
                    <textarea
                      ref={addressInputRef}
                      id="checkout-address"
                      className="field-textarea"
                      rows={2}
                      placeholder="Ej. Av. Luis Roche, Res. Los Robles, piso 3, frente a la plaza..."
                      required
                      aria-invalid={errors.address ? 'true' : undefined}
                      aria-describedby={errors.address ? 'checkout-address-error' : undefined}
                      value={customerAddress}
                      onChange={(e) => {
                        setCustomerAddress(e.target.value);
                        if (errors.address) setErrors((prev) => ({ ...prev, address: undefined }));
                      }}
                    />
                    {errors.address && (
                      <p id="checkout-address-error" className="field-error" role="alert">
                        {errors.address}
                      </p>
                    )}
                  </div>
                )}

                <fieldset className="option-group">
                  <legend className="option-legend">
                    <span>Método de pago</span>
                  </legend>
                  <div className="payment-grid">
                    {PAYMENT_METHODS.map((pm) => {
                      const inputId = `pay-${pm.id}`;
                      const checked = paymentMethod === pm.id;
                      return (
                        <label
                          key={pm.id}
                          htmlFor={inputId}
                          className={`choice-row ${checked ? 'choice-row--selected' : ''}`}
                        >
                          <span className="choice-left">
                            <input
                              id={inputId}
                              type="radio"
                              name="payment-method"
                              value={pm.id}
                              checked={checked}
                              onChange={() => setPaymentMethod(pm.id)}
                            />
                            <span className="choice-text">
                              <span className="choice-label">{pm.label}</span>
                              <span className="choice-note">{pm.detail}</span>
                            </span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="summary-box tabular">
                  <div className="summary-row">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="summary-row">
                    <span>{deliveryMode === 'delivery' ? 'Tarifa de delivery' : 'Retiro en local'}</span>
                    <span>{deliveryMode === 'delivery' ? formatPrice(deliveryFee) : 'Gratis'}</span>
                  </div>
                  <div className="summary-row summary-row--total">
                    <span>Total a pagar</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>

                {submitError && (
                  <p className="field-error" role="alert">
                    {submitError}
                  </p>
                )}
              </>
            )}
          </div>

          {cart.length > 0 && (
            <div className="dialog-footer">
              <button type="submit" className="primary-cta tabular" disabled={submitting}>
                <SendIcon size={16} />
                <span>
                  {submitting
                    ? 'Confirmando pedido...'
                    : `Confirmar y enviar pedido · ${formatPrice(total)}`}
                </span>
              </button>
            </div>
          )}
        </form>
      )}
    </dialog>
  );
}
