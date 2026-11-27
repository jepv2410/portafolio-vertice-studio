import { RESTAURANT } from '../data/menu.js';
import { ClockIcon, FlameIcon, MapPinIcon, ShareIcon } from './Icons.jsx';

export function Header({ onToast, dbStatus }) {
  async function handleShare() {
    const shareUrl = window.location.href;
    const shareData = {
      title: `${RESTAURANT.name} · Menú digital`,
      text: `Mira el menú de ${RESTAURANT.name} (${RESTAURANT.tagline}) y arma tu pedido directo.`,
      url: shareUrl,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        onToast('Enlace compartido correctamente.');
        return;
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        onToast('Enlace copiado al portapapeles.');
        return;
      }
    } catch {
      // Fall through to legacy copy fallback
    }

    const helper = document.createElement('textarea');
    helper.value = shareUrl;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    try {
      document.execCommand('copy');
      onToast('Enlace copiado al portapapeles.');
    } catch {
      onToast('Copia el enlace desde la barra de tu navegador.');
    } finally {
      document.body.removeChild(helper);
    }
  }

  return (
    <header className="site-header">
      <div className="container">
        <div className="header-top">
          <div className="brand">
            <div className="brand-mark" aria-hidden="true">
              <FlameIcon size={28} />
            </div>
            <div>
              <h1 className="brand-title">{RESTAURANT.name}</h1>
              <p className="brand-tagline">{RESTAURANT.tagline}</p>
            </div>
          </div>

          <button type="button" className="share-btn" onClick={handleShare}>
            <ShareIcon size={16} />
            <span>Compartir enlace</span>
          </button>
        </div>

        <div className="header-meta">
          <span className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{RESTAURANT.status}</span>
          </span>
          <span className="meta-item">
            <ClockIcon size={15} />
            <span>{RESTAURANT.hours}</span>
          </span>
          <span className="meta-item">
            <MapPinIcon size={15} />
            <span>{RESTAURANT.location}</span>
          </span>
          {dbStatus?.checked && !dbStatus.connected && (
            <span className="db-pill db-pill--local">
              <span className="db-dot" aria-hidden="true" />
              <span>Modo demo (sin servidor)</span>
            </span>
          )}
        </div>
      </div>
    </header>
  );
}
