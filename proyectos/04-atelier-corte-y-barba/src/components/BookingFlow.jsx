import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  CreditCard,
  Scissors,
  Store,
  User,
} from 'lucide-react';
import {
  BARBERS,
  SERVICES,
  TIME_SLOTS,
  formatCurrency,
  formatDateLong,
  getNextSevenDays,
} from '../data/atelierData.js';
import {
  getAvailableBarbersForSlot,
  isSlotBlocked,
} from '../utils/storage.js';

const STEPS = [
  { id: 1, label: 'Servicios' },
  { id: 2, label: 'Barbero' },
  { id: 3, label: 'Fecha y horario' },
  { id: 4, label: 'Confirmación' },
];

export default function BookingFlow({
  services = SERVICES,
  barbers = BARBERS,
  appointments,
  selectedServiceIds,
  onToggleService,
  onConfirmBooking,
}) {
  const days = useMemo(() => getNextSevenDays(), []);
  const [step, setStep] = useState(1);
  const [barberId, setBarberId] = useState('any');
  const [selectedDate, setSelectedDate] = useState(days[0].iso);
  const [selectedTime, setSelectedTime] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('deposit');
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedServices = useMemo(
    () => services.filter((s) => selectedServiceIds.includes(s.id)),
    [services, selectedServiceIds]
  );

  const totalDuration = useMemo(
    () => selectedServices.reduce((sum, s) => sum + s.duration, 0),
    [selectedServices]
  );

  const totalPrice = useMemo(
    () => selectedServices.reduce((sum, s) => sum + s.price, 0),
    [selectedServices]
  );

  const depositAmount = Math.round(totalPrice * 0.3);
  const selectedBarber = barbers.find((b) => b.id === barberId) || barbers[0];

  const effectiveDuration = totalDuration || 30;

  const isCurrentTimeStillValid =
    selectedTime &&
    !isSlotBlocked(appointments, selectedDate, selectedTime, effectiveDuration, barberId);

  const handleSelectBarber = (nextBarberId) => {
    setBarberId(nextBarberId);
    setFormError('');
    if (
      selectedTime &&
      isSlotBlocked(appointments, selectedDate, selectedTime, effectiveDuration, nextBarberId)
    ) {
      setSelectedTime('');
    }
  };

  const handleSelectDate = (nextDate) => {
    setSelectedDate(nextDate);
    setSelectedTime('');
    setFormError('');
  };

  const goNext = () => {
    setFormError('');
    if (step === 1 && selectedServices.length === 0) {
      setFormError('Seleccioná al menos un servicio para continuar.');
      return;
    }
    if (step === 3 && (!selectedDate || !isCurrentTimeStillValid)) {
      setFormError('Elegí un horario disponible para tu turno.');
      return;
    }
    setStep((prev) => Math.min(4, prev + 1));
  };

  const goPrev = () => {
    setFormError('');
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setFormError('');

    if (selectedServices.length === 0) {
      setStep(1);
      setFormError('Seleccioná al menos un servicio antes de confirmar.');
      return;
    }
    if (!selectedDate || !isCurrentTimeStillValid) {
      setStep(3);
      setFormError('El horario elegido ya no está disponible. Seleccioná otro.');
      return;
    }
    if (clientName.trim().length < 2) {
      setFormError('Ingresá tu nombre y apellido para emitir el Pase de Cita.');
      return;
    }
    if (clientPhone.trim().length < 7) {
      setFormError('Ingresá un teléfono o WhatsApp válido de contacto.');
      return;
    }

    let resolvedBarber = selectedBarber;
    if (barberId === 'any') {
      const freeBarbers = getAvailableBarbersForSlot(
        appointments,
        selectedDate,
        selectedTime,
        effectiveDuration
      );
      if (freeBarbers.length === 0) {
        setStep(3);
        setSelectedTime('');
        setFormError('Ese horario se acaba de completar. Elegí otro turno disponible.');
        return;
      }
      resolvedBarber = freeBarbers[0];
    }

    setIsSubmitting(true);
    try {
      const result = await onConfirmBooking({
        date: selectedDate,
        time: selectedTime,
        requestedBarberId: barberId,
        barberId: resolvedBarber.id,
        barberName: resolvedBarber.name,
        serviceIds: selectedServices.map((s) => s.id),
        servicesSummary: selectedServices.map((s) => s.name),
        totalDuration,
        totalPrice,
        paymentMethod,
        depositAmount: paymentMethod === 'deposit' ? depositAmount : 0,
        clientName: clientName.trim(),
        clientPhone: clientPhone.trim(),
        clientEmail: clientEmail.trim(),
        notes: notes.trim(),
      });

      if (result && result.ok === false) {
        if (result.conflict) {
          setSelectedTime('');
          setStep(3);
        }
        setFormError(result.error || 'No se pudo completar la reserva.');
        return;
      }

      // Clear chosen slot so user immediately sees it blocked if they book another
      setSelectedTime('');
      setClientName('');
      setClientPhone('');
      setClientEmail('');
      setNotes('');
      setStep(1);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="reservar" className="section-dark booking-section">
      <div className="container">
        <div className="section-header-block">
          <p className="eyebrow">Reserva en línea</p>
          <h2>Armá tu turno paso a paso</h2>
          <p className="section-subtitle section-subtitle-light">
            Disponibilidad sincronizada en tiempo real con la agenda del estudio. Al confirmar,
            recibís tu Pase de Cita con código único.
          </p>
        </div>

        {/* Stepper */}
        <ol className="booking-stepper" aria-label="Pasos de la reserva">
          {STEPS.map((item) => {
            const isCompleted = step > item.id;
            const isCurrent = step === item.id;
            return (
              <li
                key={item.id}
                className={`stepper-item ${isCurrent ? 'is-current' : ''} ${
                  isCompleted ? 'is-completed' : ''
                }`}
              >
                <button
                  type="button"
                  className="stepper-btn"
                  onClick={() => {
                    if (item.id <= step) {
                      setFormError('');
                      setStep(item.id);
                    }
                  }}
                  aria-current={isCurrent ? 'step' : undefined}
                  disabled={item.id > step}
                >
                  <span className="stepper-num">
                    {isCompleted ? <Check size={14} aria-hidden="true" /> : item.id}
                  </span>
                  <span className="stepper-label">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="booking-layout">
          <form className="booking-main-card" onSubmit={handleSubmit} noValidate>
            {/* STEP 1 */}
            {step === 1 && (
              <div className="booking-step-panel">
                <div className="step-heading">
                  <h3>1. Elegí uno o más servicios</h3>
                  <p>Podés combinar corte, barba o rituales en la misma visita.</p>
                </div>

                <div className="booking-services-list">
                  {services.map((service) => {
                    const checked = selectedServiceIds.includes(service.id);
                    const inputId = `booking-srv-${service.id}`;
                    return (
                      <label
                        key={service.id}
                        htmlFor={inputId}
                        className={`booking-service-option ${checked ? 'is-checked' : ''}`}
                      >
                        <input
                          id={inputId}
                          type="checkbox"
                          checked={checked}
                          onChange={() => {
                            setFormError('');
                            onToggleService(service.id);
                            if (selectedTime) setSelectedTime('');
                          }}
                        />
                        <span className="booking-service-info">
                          <span className="booking-service-title">
                            <strong>{service.name}</strong>
                            <span className="mini-cat">{service.category}</span>
                          </span>
                          <span className="booking-service-meta">
                            {service.duration} min · {formatCurrency(service.price)}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <div className="booking-step-panel">
                <div className="step-heading">
                  <h3>2. Elegí tu barbero</h3>
                  <p>
                    Si preferís la mayor cantidad de horarios libres, elegí{' '}
                    <strong>Cualquiera disponible</strong>.
                  </p>
                </div>

                <div className="barbers-grid">
                  {barbers.map((barber) => {
                    const checked = barberId === barber.id;
                    const inputId = `barber-opt-${barber.id}`;
                    return (
                      <label
                        key={barber.id}
                        htmlFor={inputId}
                        className={`barber-card ${checked ? 'is-checked' : ''}`}
                      >
                        <input
                          id={inputId}
                          type="radio"
                          name="barber"
                          value={barber.id}
                          checked={checked}
                          onChange={() => handleSelectBarber(barber.id)}
                        />
                        <div className="barber-avatar" aria-hidden="true">
                          <span>{barber.initials}</span>
                        </div>
                        <div className="barber-details">
                          <div className="barber-top-line">
                            <strong>{barber.name}</strong>
                            <span className="barber-exp">{barber.experience}</span>
                          </div>
                          <span className="barber-role">{barber.role}</span>
                          <p className="barber-specialty">{barber.specialty}</p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <div className="booking-step-panel">
                <div className="step-heading">
                  <h3>3. Fecha y horario disponible</h3>
                  <p>
                    Mostrando disponibilidad para <strong>{selectedBarber.name}</strong> (duración
                    estimada: {effectiveDuration} min). Los horarios ocupados se bloquean al
                    instante.
                  </p>
                </div>

                <div className="date-picker-strip" role="group" aria-label="Seleccionar día">
                  {days.map((day) => {
                    const active = selectedDate === day.iso;
                    return (
                      <button
                        key={day.iso}
                        type="button"
                        className={`day-card ${active ? 'is-selected' : ''}`}
                        onClick={() => handleSelectDate(day.iso)}
                        aria-pressed={active}
                      >
                        <span className="day-badge">{day.badge}</span>
                        <strong className="day-date">{day.shortDate}</strong>
                      </button>
                    );
                  })}
                </div>

                <div className="slots-legend">
                  <span>
                    <i className="legend-dot dot-free" aria-hidden="true" /> Disponible
                  </span>
                  <span>
                    <i className="legend-dot dot-selected" aria-hidden="true" /> Tu elección
                  </span>
                  <span>
                    <i className="legend-dot dot-blocked" aria-hidden="true" /> Ocupado
                  </span>
                </div>

                <div className="slots-grid" role="group" aria-label="Horarios disponibles">
                  {TIME_SLOTS.map((slot) => {
                    const blocked = isSlotBlocked(
                      appointments,
                      selectedDate,
                      slot,
                      effectiveDuration,
                      barberId
                    );
                    const isPicked = selectedTime === slot && !blocked;

                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={blocked}
                        aria-disabled={blocked}
                        aria-pressed={isPicked}
                        className={`slot-btn ${isPicked ? 'is-selected' : ''} ${
                          blocked ? 'is-blocked' : ''
                        }`}
                        onClick={() => {
                          setFormError('');
                          setSelectedTime(slot);
                        }}
                      >
                        <span className="slot-time">{slot}</span>
                        <span className="slot-state">{blocked ? 'Ocupado' : 'Libre'}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 4 */}
            {step === 4 && (
              <div className="booking-step-panel">
                <div className="step-heading">
                  <h3>4. Tus datos y modalidad de reserva</h3>
                  <p>
                    Completá tus datos para emitir el Pase de Cita y bloquear tu sillón en la
                    agenda del día.
                  </p>
                </div>

                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="client-name">Nombre y apellido *</label>
                    <input
                      id="client-name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Ej. Ignacio Morales"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="client-phone">WhatsApp / Teléfono *</label>
                    <input
                      id="client-phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="Ej. +54 9 11 5555-1234"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="client-email">Correo electrónico (opcional)</label>
                    <input
                      id="client-email"
                      type="email"
                      autoComplete="email"
                      placeholder="nombre@correo.com"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="client-notes">Preferencias para el barbero (opcional)</label>
                    <input
                      id="client-notes"
                      type="text"
                      placeholder="Ej. Piel sensible, corte natural con tijera..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </div>
                </div>

                <fieldset className="payment-fieldset">
                  <legend>Modalidad de pago</legend>
                  <div className="payment-options">
                    <label
                      htmlFor="pay-deposit"
                      className={`payment-card ${paymentMethod === 'deposit' ? 'is-checked' : ''}`}
                    >
                      <input
                        id="pay-deposit"
                        type="radio"
                        name="paymentMethod"
                        value="deposit"
                        checked={paymentMethod === 'deposit'}
                        onChange={() => setPaymentMethod('deposit')}
                      />
                      <span className="payment-card-body">
                        <span className="payment-title">
                          <CreditCard size={16} aria-hidden="true" />
                          <strong>Reserva con seña (30%)</strong>
                        </span>
                        <span className="payment-desc">
                          Abonás {formatCurrency(depositAmount)} ahora (simulado) y el saldo de{' '}
                          {formatCurrency(totalPrice - depositAmount)} en el local.
                        </span>
                      </span>
                    </label>

                    <label
                      htmlFor="pay-shop"
                      className={`payment-card ${paymentMethod === 'shop' ? 'is-checked' : ''}`}
                    >
                      <input
                        id="pay-shop"
                        type="radio"
                        name="paymentMethod"
                        value="shop"
                        checked={paymentMethod === 'shop'}
                        onChange={() => setPaymentMethod('shop')}
                      />
                      <span className="payment-card-body">
                        <span className="payment-title">
                          <Store size={16} aria-hidden="true" />
                          <strong>Pago en el local</strong>
                        </span>
                        <span className="payment-desc">
                          Confirmás tu sillón sin pago anticipado y abonás{' '}
                          {formatCurrency(totalPrice)} al finalizar el servicio.
                        </span>
                      </span>
                    </label>
                  </div>
                </fieldset>
              </div>
            )}

            {formError && (
              <div className="form-error-banner" role="alert">
                <AlertCircle size={16} aria-hidden="true" />
                <span>{formError}</span>
              </div>
            )}

            <div className="booking-actions-bar">
              {step > 1 ? (
                <button type="button" className="btn btn-outline-light" onClick={goPrev}>
                  <ChevronLeft size={16} aria-hidden="true" />
                  <span>Anterior</span>
                </button>
              ) : (
                <span className="step-hint">Paso {step} de 4</span>
              )}

              {step < 4 ? (
                <button type="button" className="btn btn-brass" onClick={goNext}>
                  <span>Continuar</span>
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              ) : (
                <button type="submit" className="btn btn-brass" disabled={isSubmitting}>
                  <Check size={16} aria-hidden="true" />
                  <span>
                    {isSubmitting ? 'Confirmando turno...' : 'Confirmar y generar Pase de Cita'}
                  </span>
                </button>
              )}
            </div>
          </form>

          {/* Live Summary Panel */}
          <aside className="booking-summary-card" aria-label="Resumen de tu turno">
            <div className="summary-header">
              <span className="summary-kicker">Resumen en vivo</span>
              <h3>Tu visita al Atelier</h3>
            </div>

            <div className="summary-block">
              <div className="summary-row-title">
                <Scissors size={14} aria-hidden="true" />
                <span>Servicios seleccionados</span>
              </div>
              {selectedServices.length === 0 ? (
                <p className="summary-empty">Todavía no elegiste servicios.</p>
              ) : (
                <ul className="summary-service-list">
                  {selectedServices.map((srv) => (
                    <li key={srv.id}>
                      <span>{srv.name}</span>
                      <strong>{formatCurrency(srv.price)}</strong>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="summary-meta-grid">
              <div>
                <span className="summary-meta-label">
                  <User size={13} aria-hidden="true" /> Barbero
                </span>
                <strong>{selectedBarber.name}</strong>
              </div>
              <div>
                <span className="summary-meta-label">
                  <Clock size={13} aria-hidden="true" /> Duración total
                </span>
                <strong>{totalDuration > 0 ? `${totalDuration} min` : '—'}</strong>
              </div>
              <div className="summary-meta-wide">
                <span className="summary-meta-label">
                  <Calendar size={13} aria-hidden="true" /> Fecha y hora
                </span>
                <strong>
                  {isCurrentTimeStillValid
                    ? `${formatDateLong(selectedDate)} · ${selectedTime} hs`
                    : `${formatDateLong(selectedDate)} · Horario pendiente`}
                </strong>
              </div>
            </div>

            <div className="summary-totals">
              <div className="summary-total-line">
                <span>Total servicios</span>
                <strong className="summary-price-big">{formatCurrency(totalPrice)}</strong>
              </div>
              {paymentMethod === 'deposit' && totalPrice > 0 && (
                <div className="summary-deposit-note">
                  <span>Seña sugerida (30%):</span>
                  <strong>{formatCurrency(depositAmount)}</strong>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
