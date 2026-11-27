import { BrandCrest } from './ArtisanVisuals.jsx';
import { SHOP_INFO } from '../data/atelierData.js';

export default function Footer({ onChangeView, apiStatus = 'checking' }) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-brand-row">
            <BrandCrest size={34} />
            <div>
              <strong>{SHOP_INFO.name}</strong>
              <span>{SHOP_INFO.tagline}</span>
            </div>
          </div>
          <p className="footer-address">
            {SHOP_INFO.address}, {SHOP_INFO.city} · {SHOP_INFO.phone}
          </p>
        </div>

        <div className="footer-links">
          <a
            href="#servicios"
            onClick={() => onChangeView('client')}
          >
            Carta de servicios
          </a>
          <a
            href="#reservar"
            onClick={() => onChangeView('client')}
          >
            Reservar turno
          </a>
          <a
            href="#ubicacion"
            onClick={() => onChangeView('client')}
          >
            Ubicación y horarios
          </a>
          <button
            type="button"
            className="footer-text-btn"
            onClick={() => onChangeView('owner')}
          >
            Agenda del día (Demo Dueño)
          </button>
        </div>
      </div>

      <div className="container footer-bottom">
        <span className="footer-copy">
          © {new Date().getFullYear()} Atelier Corte &amp; Barba · Palermo Soho
        </span>
        <div className="footer-badges">
          {apiStatus === 'offline' && (
            <span className="db-status-pill db-status-pill-demo">
              <span className="db-status-dot db-status-dot-demo" aria-hidden="true" />
              <span>Modo demo (sin servidor)</span>
            </span>
          )}
          <span className="demo-badge">Demo interactiva · Mejora tu local</span>
        </div>
      </div>
    </footer>
  );
}
