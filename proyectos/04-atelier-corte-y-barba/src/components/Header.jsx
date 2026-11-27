import { CalendarCheck2, Scissors } from 'lucide-react';
import { BrandCrest } from './ArtisanVisuals.jsx';

export default function Header({
  activeView,
  onChangeView,
  todayCount,
  selectedServiceCount,
  onJumpToBooking,
  apiStatus = 'checking',
}) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a
          href="#inicio"
          className="brand-link"
          onClick={(e) => {
            if (activeView !== 'client') {
              e.preventDefault();
              onChangeView('client');
            }
          }}
        >
          <BrandCrest size={38} />
          <span className="brand-text">
            <span className="brand-name">Atelier Corte &amp; Barba</span>
            <span className="brand-sub">Estudio de Barbería Clásica</span>
          </span>
        </a>

        {activeView === 'client' && (
          <nav className="primary-nav" aria-label="Navegación principal">
            <a href="#servicios">Servicios</a>
            <a href="#reservar">
              Reservar
              {selectedServiceCount > 0 && (
                <span className="nav-pill-count" aria-label={`${selectedServiceCount} servicios elegidos`}>
                  {selectedServiceCount}
                </span>
              )}
            </a>
            <a href="#galeria">Galería</a>
            <a href="#resenas">Reseñas</a>
            <a href="#ubicacion">Ubicación</a>
          </nav>
        )}

        <div className="header-controls">
          {apiStatus === 'offline' && (
            <span
              className="db-status-pill db-status-pill-demo"
              title="Backend sin conexión: reservas guardadas localmente en este navegador"
            >
              <span className="db-status-dot db-status-dot-demo" aria-hidden="true" />
              <span>Modo demo (sin servidor)</span>
            </span>
          )}

          <div className="view-switcher" role="tablist" aria-label="Cambiar vista">
            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'client'}
              className={`view-tab ${activeView === 'client' ? 'is-active' : ''}`}
              onClick={() => onChangeView('client')}
            >
              <Scissors size={14} aria-hidden="true" />
              <span>Sitio Cliente</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'owner'}
              className={`view-tab ${activeView === 'owner' ? 'is-active' : ''}`}
              onClick={() => onChangeView('owner')}
            >
              <CalendarCheck2 size={14} aria-hidden="true" />
              <span>Agenda del día (Demo Dueño)</span>
              <span className="tab-badge">{todayCount}</span>
            </button>
          </div>

          {activeView === 'client' && (
            <button
              type="button"
              className="btn btn-brass btn-sm header-cta"
              onClick={onJumpToBooking}
            >
              Reservar turno
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
