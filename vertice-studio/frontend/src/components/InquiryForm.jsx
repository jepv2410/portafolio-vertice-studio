import { useState } from "react";
import { apiUrl } from "../config/api.js";

const FALLBACK_STORAGE_KEY = "vertice_studio_inquiries_fallback";

const SECTOR_SUGGESTIONS = [
  "Restaurante & Parrilla",
  "Moda & Calzado",
  "Minimarket / Bodegón",
  "Barbería & Servicios",
  "Pastelería / Pedidos",
  "Cafetería & Panadería",
];

const INITIAL_FORM = {
  businessName: "",
  sector: "",
  contact: "",
  note: "",
};

function generateLocalCode() {
  return `VRT-${Math.floor(1000 + Math.random() * 9000)}`;
}

function saveFallbackInquiry(entry) {
  try {
    const raw = window.localStorage.getItem(FALLBACK_STORAGE_KEY);
    const existing = raw ? JSON.parse(raw) : [];
    const next = Array.isArray(existing) ? [entry, ...existing].slice(0, 20) : [entry];
    window.localStorage.setItem(FALLBACK_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota / private-mode restrictions
  }
}

export default function InquiryForm({ onCopy, onToast }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    if (errorMessage) setErrorMessage("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const businessName = form.businessName.trim();
    const sector = form.sector.trim();
    const contact = form.contact.trim();
    const note = form.note.trim();

    if (businessName.length < 2) {
      setErrorMessage("Escribe el nombre de tu local (mínimo 2 caracteres).");
      return;
    }
    if (sector.length < 2) {
      setErrorMessage("Indica el rubro o tipo de comercio.");
      return;
    }
    if (contact.length < 3) {
      setErrorMessage("Indica tu WhatsApp o usuario de Instagram.");
      return;
    }

    setSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch(apiUrl("/api/inquiries"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          business_name: businessName,
          sector,
          contact,
          note,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (response.status >= 400 && response.status < 500 && data.error) {
          setErrorMessage(data.error);
          setSubmitting(false);
          return;
        }
        throw new Error("API unavailable");
      }

      const code = data.code || data.inquiry?.code || generateLocalCode();
      setConfirmation({
        code,
        businessName,
        sector,
        contact,
        persisted: "sqlite",
      });
      setForm(INITIAL_FORM);
      onToast?.(`Consulta ${code} registrada`);
    } catch {
      const code = generateLocalCode();
      saveFallbackInquiry({
        code,
        business_name: businessName,
        sector,
        contact,
        note,
        created_at: new Date().toISOString(),
      });
      setConfirmation({
        code,
        businessName,
        sector,
        contact,
        persisted: "local",
      });
      setForm(INITIAL_FORM);
      onToast?.(`Consulta ${code} guardada en modo local`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="inquiry-panel">
      <div className="inquiry-head">
        <div>
          <p className="inquiry-kicker">DIAGNÓSTICO RÁPIDO</p>
          <h3 className="inquiry-title">Registra tu local en 30 segundos</h3>
        </div>
        <span className="inquiry-tag">Respuesta directa</span>
      </div>

      {confirmation ? (
        <div className="inquiry-success" role="status" aria-live="polite">
          <div className="inquiry-success-top">
            <span className="inquiry-code-badge">{confirmation.code}</span>
            <span className="inquiry-storage-pill">
              {confirmation.persisted === "sqlite"
                ? "Consulta registrada"
                : "Modo demo (sin servidor)"}
            </span>
          </div>
          <p className="inquiry-success-text">
            Recibimos la consulta de <strong>{confirmation.businessName}</strong> (
            {confirmation.sector}). Te contactaremos por <strong>{confirmation.contact}</strong>.
          </p>
          <div className="inquiry-success-actions">
            <button
              type="button"
              className="btn-ghost inquiry-action-btn"
              onClick={() => onCopy?.(confirmation.code, `Código ${confirmation.code} copiado`)}
            >
              Copiar {confirmation.code}
            </button>
            <button
              type="button"
              className="btn-ghost inquiry-action-btn"
              onClick={() => setConfirmation(null)}
            >
              Nueva consulta
            </button>
          </div>
        </div>
      ) : (
        <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
          <div className="inquiry-grid">
            <div className="inquiry-field">
              <label htmlFor="inquiry-business" className="inquiry-label">
                Nombre del local
              </label>
              <input
                id="inquiry-business"
                name="business_name"
                type="text"
                className="inquiry-input"
                placeholder="Ej. Café del Parque"
                value={form.businessName}
                onChange={handleChange("businessName")}
                maxLength={120}
                required
              />
            </div>

            <div className="inquiry-field">
              <label htmlFor="inquiry-sector" className="inquiry-label">
                Rubro
              </label>
              <input
                id="inquiry-sector"
                name="sector"
                type="text"
                list="vertice-sector-options"
                className="inquiry-input"
                placeholder="Ej. Restaurante, Boutique..."
                value={form.sector}
                onChange={handleChange("sector")}
                maxLength={80}
                required
              />
              <datalist id="vertice-sector-options">
                {SECTOR_SUGGESTIONS.map((option) => (
                  <option key={option} value={option} />
                ))}
              </datalist>
            </div>

            <div className="inquiry-field">
              <label htmlFor="inquiry-contact" className="inquiry-label">
                WhatsApp / Instagram
              </label>
              <input
                id="inquiry-contact"
                name="contact"
                type="text"
                className="inquiry-input"
                placeholder="Ej. +58 412 0000000 o @milocal"
                value={form.contact}
                onChange={handleChange("contact")}
                maxLength={120}
                required
              />
            </div>

            <div className="inquiry-field inquiry-field-wide">
              <label htmlFor="inquiry-note" className="inquiry-label">
                Nota breve <span className="inquiry-optional">(opcional)</span>
              </label>
              <input
                id="inquiry-note"
                name="note"
                type="text"
                className="inquiry-input"
                placeholder="¿Qué quieres resolver primero? Menú QR, stock real, reservas..."
                value={form.note}
                onChange={handleChange("note")}
                maxLength={500}
              />
            </div>
          </div>

          {errorMessage && (
            <p className="inquiry-error" role="alert">
              {errorMessage}
            </p>
          )}

          <div className="inquiry-footer-row">
            <button type="submit" className="inquiry-submit-btn" disabled={submitting}>
              {submitting ? "Registrando..." : "Guardar consulta rápida"}
            </button>
            <span className="inquiry-hint">Genera código VRT-XXXX al instante</span>
          </div>
        </form>
      )}
    </div>
  );
}
