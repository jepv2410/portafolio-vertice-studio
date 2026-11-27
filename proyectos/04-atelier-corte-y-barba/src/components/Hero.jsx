import { ArrowRight, Clock, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { HeroCraftEmblem } from './ArtisanVisuals.jsx';
import { SHOP_INFO } from '../data/atelierData.js';

export default function Hero({ nextAvailableLabel, onStartBooking }) {
  return (
    <section id="inicio" className="section-dark hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            <span>Palermo Soho · Turnos con reserva confirmada</span>
          </p>

          <h1>
            Oficio clásico a tijera y navaja, <em>sin apuros ni esperas.</em>
          </h1>

          <p className="hero-lead">
            Un estudio de barbería pensado para quienes valoran la precisión, la sobriedad y el
            tiempo propio. Elegí tus servicios, tu barbero de confianza y confirmá tu sillón en
            menos de un minuto.
          </p>

          <div className="hero-actions">
            <button type="button" className="btn btn-brass" onClick={onStartBooking}>
              <span>Reservar mi turno</span>
              <ArrowRight size={17} aria-hidden="true" />
            </button>
            <a href="#servicios" className="btn btn-outline-light">
              Ver carta de servicios
            </a>
          </div>

          <dl className="hero-pillars">
            <div>
              <dt>Próximo turno libre hoy</dt>
              <dd>
                <Clock size={15} aria-hidden="true" />
                <span>{nextAvailableLabel}</span>
              </dd>
            </div>
            <div>
              <dt>Ritual incluido</dt>
              <dd>
                <ShieldCheck size={15} aria-hidden="true" />
                <span>Toalla caliente &amp; café espresso</span>
              </dd>
            </div>
            <div>
              <dt>Estudio local</dt>
              <dd>
                <MapPin size={15} aria-hidden="true" />
                <span>{SHOP_INFO.address}</span>
              </dd>
            </div>
          </dl>
        </div>

        <div className="hero-visual">
          <div className="hero-card-frame">
            <HeroCraftEmblem />
            <div className="hero-card-caption">
              <div>
                <span className="caption-label">Sillones activos</span>
                <strong>3 Maestros Barberos</strong>
              </div>
              <div className="caption-divider" aria-hidden="true" />
              <div>
                <span className="caption-label">Valoración verificada</span>
                <strong>4,9 / 5 · +340 reseñas</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
