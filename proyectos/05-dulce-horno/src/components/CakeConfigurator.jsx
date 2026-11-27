import { useState } from 'react';
import {
  DELIVERY_SLOTS,
  EXTRAS_OPTIONS,
  FILLING_OPTIONS,
  FROSTING_OPTIONS,
  SIZE_OPTIONS,
  SPONGE_OPTIONS,
  formatCLP,
  getTomorrowISO,
} from '../data/bakeryData';
import { CustomCakePreview } from './CakeArtwork';

const STEPS = [
  { id: 1, short: 'Tamaño', title: '1. Tamaño y porciones' },
  { id: 2, short: 'Bizcocho', title: '2. Sabor del bizcocho' },
  { id: 3, short: 'Relleno', title: '3. Relleno y cobertura' },
  { id: 4, short: 'Extras', title: '4. Extras artesanales' },
  { id: 5, short: 'Entrega', title: '5. Dedicatoria y entrega' },
];

export default function CakeConfigurator({ config, setConfig, pricing, onCheckoutCustom }) {
  const [step, setStep] = useState(1);
  const [mobileSummaryOpen, setMobileSummaryOpen] = useState(false);

  const selectedSize = SIZE_OPTIONS.find((s) => s.id === config.sizeId) || SIZE_OPTIONS[1];
  const selectedSponge = SPONGE_OPTIONS.find((s) => s.id === config.spongeId) || SPONGE_OPTIONS[0];
  const selectedFilling = FILLING_OPTIONS.find((f) => f.id === config.fillingId) || FILLING_OPTIONS[0];
  const selectedFrosting = FROSTING_OPTIONS.find((f) => f.id === config.frostingId) || FROSTING_OPTIONS[0];
  const selectedExtras = EXTRAS_OPTIONS.filter((e) => config.extrasIds.includes(e.id));
  const selectedSlot = DELIVERY_SLOTS.find((s) => s.id === config.deliverySlotId) || DELIVERY_SLOTS[0];

  const toggleExtra = (extraId) => {
    setConfig((prev) => {
      const exists = prev.extrasIds.includes(extraId);
      return {
        ...prev,
        extrasIds: exists
          ? prev.extrasIds.filter((id) => id !== extraId)
          : [...prev.extrasIds, extraId],
      };
    });
  };

  return (
    <section id="configurador" className="section configurator-section" aria-labelledby="configurator-heading">
      <div className="container">
        <div className="section-header-row">
          <div>
            <p className="section-eyebrow">Configurador visual · Obrador a pedido</p>
            <h2 id="configurator-heading" className="section-title">
              Arma tu torta a la medida
            </h2>
            <p className="section-lead">
              Personaliza tamaño, bizcocho, relleno, cobertura y terminaciones. Observa tu
              diseño y el precio actualizarse en tiempo real.
            </p>
          </div>
        </div>

        {/* Step Navigation Bar */}
        <ol className="config-stepper" aria-label="Pasos del configurador de torta">
          {STEPS.map((item) => {
            const isActive = step === item.id;
            const isDone = step > item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className={`config-step-btn ${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''}`}
                  aria-current={isActive ? 'step' : undefined}
                  onClick={() => setStep(item.id)}
                >
                  <span className="config-step-num" aria-hidden="true">
                    {isDone ? '✓' : item.id}
                  </span>
                  <span className="config-step-label">{item.short}</span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="configurator-layout">
          {/* Left + Center: Preview + Active Step Panel */}
          <div className="configurator-main">
            <div className="preview-panel">
              <div className="preview-panel-top">
                <span className="preview-badge">Vista previa en vivo</span>
                <span className="preview-dimensions">
                  {selectedSize.label} · {selectedSize.dimensions}
                </span>
              </div>
              <CustomCakePreview
                sizeId={config.sizeId}
                spongeId={config.spongeId}
                fillingId={config.fillingId}
                frostingId={config.frostingId}
                extrasIds={config.extrasIds}
                dedication={config.dedication}
              />
            </div>

            <div className="step-panel">
              <div className="step-panel-header">
                <h3>{STEPS[step - 1].title}</h3>
                <span className="step-counter">Paso {step} de {STEPS.length}</span>
              </div>

              {step === 1 && (
                <div className="options-grid options-grid--3">
                  {SIZE_OPTIONS.map((opt) => {
                    const selected = config.sizeId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        className={`choice-card ${selected ? 'is-selected' : ''}`}
                        aria-pressed={selected}
                        onClick={() => setConfig((prev) => ({ ...prev, sizeId: opt.id }))}
                      >
                        <div className="choice-card-top">
                          <strong>{opt.label}</strong>
                          <span className="choice-price">{formatCLP(opt.basePrice)}</span>
                        </div>
                        <span className="choice-meta">{opt.dimensions}</span>
                        <p className="choice-desc">{opt.description}</p>
                      </button>
                    );
                  })}
                </div>
              )}

              {step === 2 && (
                <div className="options-grid options-grid--2">
                  {SPONGE_OPTIONS.map((opt) => {
                    const selected = config.spongeId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        className={`choice-card choice-card--swatch ${selected ? 'is-selected' : ''}`}
                        aria-pressed={selected}
                        onClick={() => setConfig((prev) => ({ ...prev, spongeId: opt.id }))}
                      >
                        <span
                          className="flavor-swatch"
                          style={{ backgroundColor: opt.color, borderColor: opt.crumbColor }}
                          aria-hidden="true"
                        />
                        <div className="choice-card-content">
                          <div className="choice-card-top">
                            <strong>{opt.label}</strong>
                            <span className="choice-price">
                              {opt.price === 0 ? 'Incluido' : `+${formatCLP(opt.price)}`}
                            </span>
                          </div>
                          <p className="choice-desc">{opt.detail}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {step === 3 && (
                <div className="split-step-groups">
                  <div>
                    <h4 className="substep-title">Relleno artesanal</h4>
                    <div className="options-grid options-grid--2">
                      {FILLING_OPTIONS.map((opt) => {
                        const selected = config.fillingId === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            className={`choice-card choice-card--swatch ${selected ? 'is-selected' : ''}`}
                            aria-pressed={selected}
                            onClick={() => setConfig((prev) => ({ ...prev, fillingId: opt.id }))}
                          >
                            <span
                              className="flavor-swatch"
                              style={{ backgroundColor: opt.color }}
                              aria-hidden="true"
                            />
                            <div className="choice-card-content">
                              <div className="choice-card-top">
                                <strong>{opt.label}</strong>
                                <span className="choice-price">
                                  {opt.price === 0 ? 'Incluido' : `+${formatCLP(opt.price)}`}
                                </span>
                              </div>
                              <p className="choice-desc">{opt.detail}</p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h4 className="substep-title">Cobertura exterior</h4>
                    <div className="options-grid options-grid--2">
                      {FROSTING_OPTIONS.map((opt) => {
                        const selected = config.frostingId === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            className={`choice-card choice-card--swatch ${selected ? 'is-selected' : ''}`}
                            aria-pressed={selected}
                            onClick={() => setConfig((prev) => ({ ...prev, frostingId: opt.id }))}
                          >
                            <span
                              className="flavor-swatch"
                              style={{
                                backgroundColor: opt.bodyColor,
                                boxShadow: opt.dripColor
                                  ? `inset 0 6px 0 ${opt.dripColor}`
                                  : undefined,
                              }}
                              aria-hidden="true"
                            />
                            <div className="choice-card-content">
                              <div className="choice-card-top">
                                <strong>{opt.label}</strong>
                                <span className="choice-price">
                                  {opt.price === 0 ? 'Incluido' : `+${formatCLP(opt.price)}`}
                                </span>
                              </div>
                              <p className="choice-desc">{opt.detail}</p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div>
                  <p className="step-hint">
                    Puedes combinar varios extras decorativos; todos se reflejan al instante en tu vista previa.
                  </p>
                  <div className="options-grid options-grid--2">
                    {EXTRAS_OPTIONS.map((opt) => {
                      const selected = config.extrasIds.includes(opt.id);
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          className={`choice-card ${selected ? 'is-selected' : ''}`}
                          aria-pressed={selected}
                          onClick={() => toggleExtra(opt.id)}
                        >
                          <div className="choice-card-top">
                            <strong>
                              <span className="extra-check" aria-hidden="true">
                                {selected ? '✓' : '+'}
                              </span>
                              {opt.label}
                            </strong>
                            <span className="choice-price">+{formatCLP(opt.price)}</span>
                          </div>
                          <p className="choice-desc">{opt.detail}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 5 && (
                <div className="delivery-form-grid">
                  <div className="form-field form-field--full">
                    <label htmlFor="cake-dedication">
                      Dedicatoria en tarjeta manuscrita (opcional)
                    </label>
                    <input
                      id="cake-dedication"
                      type="text"
                      maxLength={70}
                      placeholder="Ej. Feliz cumpleaños Sofía, que todos tus deseos se cumplan"
                      value={config.dedication}
                      onChange={(e) =>
                        setConfig((prev) => ({ ...prev, dedication: e.target.value }))
                      }
                    />
                    <span className="field-helper">
                      Incluimos tarjeta en papel algodón escrita a mano. Si agregaste topper,
                      usaremos las primeras palabras.
                    </span>
                  </div>

                  <div className="form-field">
                    <label htmlFor="cake-delivery-date">Fecha de entrega o retiro</label>
                    <input
                      id="cake-delivery-date"
                      type="date"
                      min={getTomorrowISO()}
                      value={config.deliveryDate}
                      onChange={(e) =>
                        setConfig((prev) => ({ ...prev, deliveryDate: e.target.value }))
                      }
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="cake-delivery-slot">Franja horaria de entrega</label>
                    <select
                      id="cake-delivery-slot"
                      value={config.deliverySlotId}
                      onChange={(e) =>
                        setConfig((prev) => ({ ...prev, deliverySlotId: e.target.value }))
                      }
                    >
                      {DELIVERY_SLOTS.map((slot) => (
                        <option key={slot.id} value={slot.id}>
                          {slot.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              <div className="step-panel-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled={step === 1}
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                >
                  ← Paso anterior
                </button>
                {step < STEPS.length ? (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setStep((s) => Math.min(STEPS.length, s + 1))}
                  >
                    Siguiente paso →
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={onCheckoutCustom}
                  >
                    Continuar al pago ({formatCLP(pricing.total)})
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Desktop Sticky Sidebar Summary */}
          <aside className="summary-sidebar" aria-label="Resumen de tu torta personalizada">
            <div className="summary-card">
              <div className="summary-header">
                <h3>Resumen de tu torta</h3>
                <span className="summary-live-tag">Actualización en vivo</span>
              </div>

              <dl className="summary-list">
                <div className="summary-row">
                  <dt>
                    Tamaño <span>{selectedSize.label}</span>
                  </dt>
                  <dd>{formatCLP(selectedSize.basePrice)}</dd>
                </div>
                <div className="summary-row">
                  <dt>
                    Bizcocho <span>{selectedSponge.label}</span>
                  </dt>
                  <dd>{selectedSponge.price === 0 ? 'Incluido' : `+${formatCLP(selectedSponge.price)}`}</dd>
                </div>
                <div className="summary-row">
                  <dt>
                    Relleno <span>{selectedFilling.label}</span>
                  </dt>
                  <dd>{selectedFilling.price === 0 ? 'Incluido' : `+${formatCLP(selectedFilling.price)}`}</dd>
                </div>
                <div className="summary-row">
                  <dt>
                    Cobertura <span>{selectedFrosting.label}</span>
                  </dt>
                  <dd>{selectedFrosting.price === 0 ? 'Incluido' : `+${formatCLP(selectedFrosting.price)}`}</dd>
                </div>

                {selectedExtras.length > 0 && (
                  <div className="summary-extras-group">
                    <div className="summary-extras-heading">Extras seleccionados</div>
                    {selectedExtras.map((extra) => (
                      <div key={extra.id} className="summary-row summary-row--sub">
                        <dt>{extra.label}</dt>
                        <dd>+{formatCLP(extra.price)}</dd>
                      </div>
                    ))}
                  </div>
                )}

                <div className="summary-row summary-row--meta">
                  <dt>Entrega</dt>
                  <dd>
                    {config.deliveryDate} · {selectedSlot.label.split(' · ')[1]}
                  </dd>
                </div>
                {config.dedication.trim() && (
                  <div className="summary-row summary-row--meta">
                    <dt>Tarjeta</dt>
                    <dd>“{config.dedication.trim()}”</dd>
                  </div>
                )}
              </dl>

              <div className="summary-total-box">
                <div className="summary-total-row">
                  <span>Total estimado</span>
                  <strong>{formatCLP(pricing.total)}</strong>
                </div>
                <div className="summary-deposit-row">
                  <span>Abono 50% para reservar fecha</span>
                  <strong>{formatCLP(pricing.deposit)}</strong>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-primary btn-block btn-lg"
                onClick={onCheckoutCustom}
              >
                Reservar mi torta
              </button>
              <p className="summary-footnote">
                Sin sorpresas: podrás elegir pagar el 50% ahora o el 100% en el siguiente paso.
              </p>
            </div>
          </aside>
        </div>
      </div>

      {/* Floating Bottom Bar on Mobile */}
      <div className="mobile-floating-bar" aria-label="Resumen rápido en móvil">
        {mobileSummaryOpen && (
          <div className="mobile-drawer-sheet">
            <div className="mobile-drawer-head">
              <strong>Tu selección actual</strong>
              <button
                type="button"
                className="inline-link-btn"
                onClick={() => setMobileSummaryOpen(false)}
              >
                Cerrar
              </button>
            </div>
            <ul className="mobile-drawer-list">
              <li>
                <span>{selectedSize.label} · {selectedSponge.label}</span>
                <strong>{formatCLP(selectedSize.basePrice + selectedSponge.price)}</strong>
              </li>
              <li>
                <span>{selectedFilling.label} + {selectedFrosting.label}</span>
                <strong>+{formatCLP(selectedFilling.price + selectedFrosting.price)}</strong>
              </li>
              {selectedExtras.length > 0 && (
                <li>
                  <span>Extras ({selectedExtras.map((e) => e.label).join(', ')})</span>
                  <strong>+{formatCLP(pricing.extrasTotal)}</strong>
                </li>
              )}
              <li>
                <span>Entrega: {config.deliveryDate} ({selectedSlot.label.split(' · ')[0]})</span>
                <span>Abono 50%: {formatCLP(pricing.deposit)}</span>
              </li>
            </ul>
          </div>
        )}
        <div className="mobile-bar-inner">
          <button
            type="button"
            className="mobile-bar-summary-trigger"
            onClick={() => setMobileSummaryOpen((o) => !o)}
            aria-expanded={mobileSummaryOpen}
          >
            <span className="mobile-bar-label">Total torta personalizada</span>
            <strong className="mobile-bar-price">
              {formatCLP(pricing.total)}{' '}
              <span className="mobile-bar-chevron">{mobileSummaryOpen ? '▼' : '▲'}</span>
            </strong>
          </button>
          <button type="button" className="btn btn-primary" onClick={onCheckoutCustom}>
            Reservar
          </button>
        </div>
      </div>
    </section>
  );
}
