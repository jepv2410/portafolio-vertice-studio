import { useState } from 'react';
import { ArrowRight, Check, Clock, Plus } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  SERVICES,
  formatCurrency,
} from '../data/atelierData.js';

export default function ServiceCatalog({
  services = SERVICES,
  selectedServiceIds,
  onToggleService,
  onContinueToBooking,
}) {
  const [activeCategory, setActiveCategory] = useState('Todos');

  const visibleServices =
    activeCategory === 'Todos'
      ? services
      : services.filter((service) => service.category === activeCategory);

  const selectedServices = services.filter((s) => selectedServiceIds.includes(s.id));
  const totalDuration = selectedServices.reduce((acc, s) => acc + s.duration, 0);
  const totalPrice = selectedServices.reduce((acc, s) => acc + s.price, 0);

  return (
    <section id="servicios" className="section-cream">
      <div className="container">
        <div className="section-header-row">
          <div>
            <p className="eyebrow eyebrow-dark">Carta transparente</p>
            <h2>Servicios, tiempos y tarifas claras</h2>
            <p className="section-subtitle">
              Sin sorpresas al pasar por caja. Seleccioná uno o más servicios directamente para
              armar tu turno con duración y total calculados al instante.
            </p>
          </div>

          <div className="category-pills" role="group" aria-label="Filtrar servicios por categoría">
            {SERVICE_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={`pill-filter ${activeCategory === category ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="services-grid">
          {visibleServices.map((service) => {
            const isSelected = selectedServiceIds.includes(service.id);
            return (
              <article
                key={service.id}
                className={`service-card ${isSelected ? 'is-selected' : ''}`}
              >
                <div className="service-card-top">
                  <span className="service-category-tag">{service.category}</span>
                  <span className="service-duration">
                    <Clock size={14} aria-hidden="true" />
                    {service.duration} min
                  </span>
                </div>

                <h3 className="service-name">{service.name}</h3>
                <p className="service-desc">{service.description}</p>

                <div className="service-card-footer">
                  <span className="service-price">{formatCurrency(service.price)}</span>
                  <button
                    type="button"
                    className={`btn-service-select ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => onToggleService(service.id)}
                    aria-pressed={isSelected}
                  >
                    {isSelected ? (
                      <>
                        <Check size={15} aria-hidden="true" />
                        <span>Seleccionado</span>
                      </>
                    ) : (
                      <>
                        <Plus size={15} aria-hidden="true" />
                        <span>Sumar al turno</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="catalog-selection-bar" aria-live="polite">
          <div>
            {selectedServices.length > 0 ? (
              <>
                <span className="selection-bar-label">
                  {selectedServices.length}{' '}
                  {selectedServices.length === 1 ? 'servicio elegido' : 'servicios elegidos'} ·{' '}
                  {totalDuration} min estimados
                </span>
                <strong className="selection-bar-total">
                  Total estimado: {formatCurrency(totalPrice)}
                </strong>
              </>
            ) : (
              <span className="selection-bar-label">
                Elegí uno o más servicios arriba o pasá directo al asistente de reserva.
              </span>
            )}
          </div>

          <button
            type="button"
            className="btn btn-forest"
            onClick={onContinueToBooking}
          >
            <span>
              {selectedServices.length > 0
                ? 'Continuar con mi reserva'
                : 'Ir a reservar turno'}
            </span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
