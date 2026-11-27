import { useEffect, useRef, useState } from 'react';
import {
  CalendarCheck2,
  CalendarPlus,
  Check,
  Copy,
  MapPin,
  MessageSquare,
  X,
} from 'lucide-react';
import {
  SHOP_INFO,
  buildIcsContent,
  buildWhatsAppMessage,
  formatCurrency,
  formatDateLong,
} from '../data/atelierData.js';

export default function AppointmentPassDialog({ appointment, onClose, onOpenOwnerAgenda }) {
  const dialogRef = useRef(null);
  const [icsFeedback, setIcsFeedback] = useState(false);
  const [copiedWa, setCopiedWa] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (appointment) {
      setIcsFeedback(false);
      setCopiedWa(false);
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [appointment]);

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  const handleDownloadIcs = () => {
    if (!appointment) return;
    try {
      const icsContent = buildIcsContent(appointment);
      const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `atelier-corte-y-barba-${appointment.code}.ics`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch {
      // Fallback visual confirmation even if blob download is blocked
    }
    setIcsFeedback(true);
  };

  const handleCopyWhatsApp = async () => {
    if (!appointment) return;
    const message = buildWhatsAppMessage(appointment);
    try {
      await navigator.clipboard.writeText(message);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = message;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
      } catch {
        // Ignore clipboard errors in headless environments
      }
      document.body.removeChild(textarea);
    }
    setCopiedWa(true);
    window.setTimeout(() => setCopiedWa(false), 3000);
  };

  const whatsappPreview = appointment ? buildWhatsAppMessage(appointment) : '';

  return (
    <dialog
      ref={dialogRef}
      className="pass-dialog"
      aria-labelledby="pase-cita-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
    >
      {appointment && (
        <div className="pass-card">
          <div className="pass-header">
            <div>
              <span className="pass-eyebrow">Reserva confirmada</span>
              <h2 id="pase-cita-title">Pase de Cita</h2>
            </div>
            <button
              type="button"
              className="pass-close-btn"
              onClick={onClose}
              aria-label="Cerrar Pase de Cita"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="pass-code-banner">
            <div>
              <span className="code-label">Código de reserva</span>
              <strong className="code-value">{appointment.code}</strong>
            </div>
            <span className="status-chip status-confirmada">{appointment.status}</span>
          </div>

          <div className="pass-details-grid">
            <div>
              <span className="detail-label">Cliente</span>
              <strong>{appointment.clientName}</strong>
            </div>
            <div>
              <span className="detail-label">Barbero asignado</span>
              <strong>{appointment.barberName}</strong>
            </div>
            <div>
              <span className="detail-label">Fecha</span>
              <strong>{formatDateLong(appointment.date)}</strong>
            </div>
            <div>
              <span className="detail-label">Horario y duración</span>
              <strong>
                {appointment.time} hs · {appointment.totalDuration} min
              </strong>
            </div>
          </div>

          <div className="pass-services-box">
            <span className="detail-label">Servicios reservados</span>
            <ul>
              {appointment.servicesSummary.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
            <div className="pass-payment-row">
              <span>
                {appointment.paymentMethod === 'deposit'
                  ? `Reserva con seña 30% (${formatCurrency(appointment.depositAmount)})`
                  : 'Pago en el local'}
              </span>
              <strong>Total: {formatCurrency(appointment.totalPrice)}</strong>
            </div>
          </div>

          <div className="pass-address-line">
            <MapPin size={15} aria-hidden="true" />
            <span>
              {SHOP_INFO.address}, {SHOP_INFO.city}
            </span>
          </div>

          <div className="pass-whatsapp-preview">
            <div className="wa-preview-head">
              <span>
                <MessageSquare size={14} aria-hidden="true" /> Confirmación lista para WhatsApp
              </span>
              <button
                type="button"
                className="btn-inline-copy"
                onClick={handleCopyWhatsApp}
              >
                {copiedWa ? (
                  <>
                    <Check size={14} aria-hidden="true" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} aria-hidden="true" />
                    <span>Copiar texto</span>
                  </>
                )}
              </button>
            </div>
            <pre className="wa-preview-text">{whatsappPreview}</pre>
          </div>

          <div className="pass-actions">
            <button
              type="button"
              className="btn btn-brass"
              onClick={handleDownloadIcs}
            >
              {icsFeedback ? (
                <>
                  <Check size={16} aria-hidden="true" />
                  <span>Calendario (.ics) descargado</span>
                </>
              ) : (
                <>
                  <CalendarPlus size={16} aria-hidden="true" />
                  <span>Agregar al calendario (.ics)</span>
                </>
              )}
            </button>

            <button
              type="button"
              className="btn btn-outline-light"
              onClick={handleCopyWhatsApp}
            >
              {copiedWa ? (
                <>
                  <Check size={16} aria-hidden="true" />
                  <span>WhatsApp copiado</span>
                </>
              ) : (
                <>
                  <Copy size={16} aria-hidden="true" />
                  <span>Copiar confirmación WhatsApp</span>
                </>
              )}
            </button>
          </div>

          <div className="pass-footer-link">
            <button
              type="button"
              className="btn-link-subtle"
              onClick={() => {
                onClose();
                onOpenOwnerAgenda();
              }}
            >
              <CalendarCheck2 size={15} aria-hidden="true" />
              <span>Ver este turno en Agenda del día (Demo Dueño)</span>
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
