import {
  FREE_DELIVERY_THRESHOLD,
  MIN_ORDER_AMOUNT,
  formatMoney,
} from '../data/catalog.js';

export function DeliveryProgress({ subtotal, compact = false }) {
  const clamped = Math.min(subtotal, FREE_DELIVERY_THRESHOLD);
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const remainingForMin = Math.max(0, MIN_ORDER_AMOUNT - subtotal);
  const unlockedFree = subtotal >= FREE_DELIVERY_THRESHOLD;

  let statusText = `Delivery gratis desde ${formatMoney(FREE_DELIVERY_THRESHOLD)} · Pedido mín. ${formatMoney(MIN_ORDER_AMOUNT)}`;
  if (unlockedFree) {
    statusText = '¡Delivery gratis desbloqueado en todas las zonas!';
  } else if (subtotal > 0 && remainingForMin > 0) {
    statusText = `Agrega ${formatMoney(remainingForMin)} para alcanzar el mínimo (${formatMoney(MIN_ORDER_AMOUNT)}) · Gratis desde ${formatMoney(FREE_DELIVERY_THRESHOLD)}`;
  } else if (subtotal > 0) {
    statusText = `Te faltan ${formatMoney(remainingForFree)} para delivery gratis`;
  }

  return (
    <div className={`delivery-progress ${compact ? 'is-compact' : ''} ${unlockedFree ? 'is-unlocked' : ''}`}>
      <div className="delivery-progress-top">
        <span className="delivery-progress-label">{statusText}</span>
        <span className="mono delivery-progress-ratio">
          {formatMoney(subtotal)} / {formatMoney(FREE_DELIVERY_THRESHOLD)}
        </span>
      </div>
      <progress
        className="delivery-progress-bar"
        value={clamped}
        max={FREE_DELIVERY_THRESHOLD}
        aria-label="Progreso hacia delivery gratis"
      />
    </div>
  );
}
