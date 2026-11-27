import { useState } from 'react';
import { Check, Clock, Copy, MapPin, Navigation, Phone } from 'lucide-react';
import { SHOP_INFO } from '../data/atelierData.js';
import { SimulatedNeighborhoodMap } from './ArtisanVisuals.jsx';

export default function LocationSection() {
  const [copiedAddress, setCopiedAddress] = useState(false);

  const handleCopyAddress = async () => {
    const fullAddress = `${SHOP_INFO.address}, ${SHOP_INFO.city}`;
    try {
      await navigator.clipboard.writeText(fullAddress);
    } catch {
      // Clipboard fallback for non-HTTPS or restricted contexts
    }
    setCopiedAddress(true);
    window.setTimeout(() => setCopiedAddress(false), 2600);
  };

  return (
    <section id="ubicacion" className="section-cream">
      <div className="container">
        <div className="location-grid">
          <div className="location-info">
            <p className="eyebrow eyebrow-dark">Estudio &amp; Horarios</p>
            <h2>Un espacio tranquilo en el corazón de Palermo</h2>
            <p className="section-subtitle">
              Trabajamos a puerta cerrada con timbre y reserva previa para garantizar puntualidad,
              silencio y atención dedicada en cada sillón.
            </p>

            <div className="location-cards">
              <div className="info-tile">
                <span className="info-tile-icon" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <div>
                  <h3>Dirección</h3>
                  <p>{SHOP_INFO.address}</p>
                  <span className="info-muted">A dos cuadras de Plaza Serrano · {SHOP_INFO.city}</span>
                </div>
              </div>

              <div className="info-tile">
                <span className="info-tile-icon" aria-hidden="true">
                  <Clock size={18} />
                </span>
                <div>
                  <h3>Horarios de atención</h3>
                  <ul className="hours-list">
                    {SHOP_INFO.hours.map((entry) => (
                      <li key={entry.days}>
                        <span>{entry.days}</span>
                        <strong>{entry.time}</strong>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="info-tile">
                <span className="info-tile-icon" aria-hidden="true">
                  <Phone size={18} />
                </span>
                <div>
                  <h3>Recepción directa</h3>
                  <p>{SHOP_INFO.phone}</p>
                  <span className="info-muted">Instagram {SHOP_INFO.instagram}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="map-card">
            <div className="map-card-visual">
              <SimulatedNeighborhoodMap />
            </div>
            <div className="map-card-footer">
              <div>
                <span className="map-badge">
                  <Navigation size={13} aria-hidden="true" />
                  Mapa ilustrativo del barrio
                </span>
                <strong>{SHOP_INFO.address}</strong>
              </div>
              <button
                type="button"
                className="btn btn-forest btn-sm"
                onClick={handleCopyAddress}
              >
                {copiedAddress ? (
                  <>
                    <Check size={14} aria-hidden="true" />
                    <span>Dirección copiada</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} aria-hidden="true" />
                    <span>Copiar dirección</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
