import { formatCLP } from '../data/bakeryData';
import { CustomCakePreview, ReadyCakeArt } from './CakeArtwork';

export default function HeroAndReadySection({
  readyCakes,
  stockMap,
  onStartCustom,
  onReserveReady,
  onGoToTracking,
}) {
  const totalAvailableToday = readyCakes.reduce(
    (sum, cake) => sum + (stockMap[cake.id] ?? cake.initialStock),
    0
  );

  return (
    <>
      <section className="hero-section" aria-labelledby="hero-heading">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="artisan-pill">
              <span className="pill-dot" aria-hidden="true" />
              Horneado cada mañana · 100% mantequilla y fruta de estación
            </span>
            <h1 id="hero-heading" className="hero-title">
              Repostería artesanal horneada a tu medida
            </h1>
            <p className="hero-subtitle">
              Creamos tortas de celebración con ingredientes nobles, bizcochos húmedos y
              terminaciones hechas a mano. Elige una torta recién salida del horno hoy o
              diseña cada capa paso a paso.
            </p>
            <div className="hero-actions">
              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={onStartCustom}
              >
                Arma tu torta a la medida
              </button>
              <a href="#tortas-hoy" className="btn btn-secondary btn-lg">
                Ver tortas listas para hoy ({totalAvailableToday})
              </a>
            </div>
            <dl className="hero-highlights">
              <div>
                <dt>Retiro o despacho</dt>
                <dd>Mismo día en vitrina · 24h a pedido</dd>
              </div>
              <div>
                <dt>Reserva flexible</dt>
                <dd>Asegura tu fecha abonando solo el 50%</dd>
              </div>
              <div>
                <dt>Seguimiento real</dt>
                <dd>
                  <button
                    type="button"
                    className="inline-link-btn"
                    onClick={onGoToTracking}
                  >
                    Rastrea tu torta paso a paso →
                  </button>
                </dd>
              </div>
            </dl>
          </div>

          <div className="hero-visual-card" aria-hidden="true">
            <div className="hero-visual-header">
              <span className="hero-visual-badge">Edición de taller</span>
              <span className="hero-visual-meta">2 pisos · Rosa terracota &amp; frutos</span>
            </div>
            <CustomCakePreview
              sizeId="20"
              spongeId="red-velvet"
              fillingId="mascarpone"
              frostingId="terracotta-rose"
              extrasIds={['topper', 'frutas', 'flores']}
              dedication="Dulce Horno"
              compact
            />
            <div className="hero-visual-footer">
              <span>Hecha a pedido en nuestro obrador</span>
              <strong>Desde {formatCLP(24900)}</strong>
            </div>
          </div>
        </div>
      </section>

      <section id="tortas-hoy" className="section ready-section" aria-labelledby="ready-heading">
        <div className="container">
          <div className="section-header-row">
            <div>
              <p className="section-eyebrow">Vitrina del día · Stock limitado</p>
              <h2 id="ready-heading" className="section-title">
                Tortas listas para hoy
              </h2>
              <p className="section-lead">
                Horneadas esta madrugada en pequeños lotes. Reserva tu favorita al instante
                antes de que se agote la vitrina.
              </p>
            </div>
            <div className="today-counter-box" aria-live="polite">
              <span className="today-counter-num">{totalAvailableToday}</span>
              <span className="today-counter-label">unidades disponibles hoy</span>
            </div>
          </div>

          <div className="ready-grid">
            {readyCakes.map((cake) => {
              const remaining = stockMap[cake.id] ?? cake.initialStock;
              const isSoldOut = remaining <= 0;
              const isLow = remaining === 1;

              return (
                <article
                  key={cake.id}
                  className={`ready-card ${isSoldOut ? 'ready-card--soldout' : ''}`}
                >
                  <div className="ready-card-media">
                    <span className="ready-tag">{cake.tag}</span>
                    <span
                      className={`stock-pill ${
                        isSoldOut
                          ? 'stock-pill--empty'
                          : isLow
                            ? 'stock-pill--low'
                            : ''
                      }`}
                    >
                      {isSoldOut
                        ? 'Agotada por hoy'
                        : remaining === 1
                          ? 'Última unidad hoy'
                          : `Quedan ${remaining} unidades`}
                    </span>
                    <ReadyCakeArt variant={cake.artVariant} />
                  </div>

                  <div className="ready-card-body">
                    <div className="ready-meta-row">
                      <span>{cake.servings}</span>
                      <span>·</span>
                      <span>{cake.readyTime}</span>
                    </div>
                    <h3 className="ready-card-title">{cake.name}</h3>
                    <p className="ready-card-desc">{cake.subtitle}</p>

                    <div className="ready-card-footer">
                      <div className="ready-price-block">
                        <span className="ready-price">{formatCLP(cake.price)}</span>
                        <span className="ready-deposit">
                          o reserva con {formatCLP(Math.round(cake.price * 0.5))}
                        </span>
                      </div>
                      <button
                        type="button"
                        className="btn btn-primary"
                        disabled={isSoldOut}
                        onClick={() => onReserveReady(cake)}
                      >
                        {isSoldOut ? 'Agotada' : 'Reservar ahora'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
