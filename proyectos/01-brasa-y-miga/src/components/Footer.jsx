import { RESTAURANT } from '../data/menu.js';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-info">
          <strong>{RESTAURANT.name}</strong> · {RESTAURANT.hours} · Pedidos directos sin comisiones
        </div>
        <span className="demo-badge">Demo interactiva · Mejora tu local</span>
      </div>
    </footer>
  );
}
