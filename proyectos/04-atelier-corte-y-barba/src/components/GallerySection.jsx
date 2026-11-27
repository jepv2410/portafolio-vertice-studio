import { GALLERY_ITEMS } from '../data/atelierData.js';
import { GalleryArtwork } from './ArtisanVisuals.jsx';

export default function GallerySection() {
  return (
    <section id="galeria" className="section-cream">
      <div className="container">
        <div className="section-header-block">
          <p className="eyebrow eyebrow-dark">Archivo de oficio</p>
          <h2>Galería de trabajos curados</h2>
          <p className="section-subtitle">
            Cada sillón trabaja por proporción craneal, remolino natural y crecimiento limpio a las
            tres semanas.
          </p>
        </div>

        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item) => (
            <article key={item.id} className="gallery-card">
              <div className="gallery-frame">
                <GalleryArtwork variant={item.variant} title={item.title} />
              </div>
              <div className="gallery-body">
                <div className="gallery-meta">
                  <span>{item.category}</span>
                  <span>{item.duration}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.note}</p>
                <span className="gallery-barber">Por {item.barber}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
