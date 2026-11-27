import { BadgeCheck, Star } from 'lucide-react';
import { REVIEWS } from '../data/atelierData.js';

export default function ReviewsSection() {
  return (
    <section id="resenas" className="section-dark">
      <div className="container">
        <div className="section-header-row">
          <div>
            <p className="eyebrow">Clientes verificados</p>
            <h2>Confianza construida turno a turno</h2>
          </div>
          <div className="rating-summary-pill">
            <div className="stars-row" aria-label="5 de 5 estrellas">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} size={15} fill="#C59B5F" stroke="#C59B5F" aria-hidden="true" />
              ))}
            </div>
            <span>
              <strong>4,9</strong> promedio · reseñas tras cita completada
            </span>
          </div>
        </div>

        <div className="reviews-grid">
          {REVIEWS.map((review) => (
            <article key={review.id} className="review-card">
              <div className="review-top">
                <div className="stars-row" aria-label={`${review.rating} de 5 estrellas`}>
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} size={14} fill="#C59B5F" stroke="#C59B5F" aria-hidden="true" />
                  ))}
                </div>
                <span className="review-verified">
                  <BadgeCheck size={14} aria-hidden="true" />
                  Cliente verificado
                </span>
              </div>

              <blockquote className="review-quote">“{review.quote}”</blockquote>

              <footer className="review-footer">
                <div>
                  <strong>{review.client}</strong>
                  <span>{review.service}</span>
                </div>
                <div className="review-meta-right">
                  <span>{review.barber}</span>
                  <span>{review.date}</span>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
