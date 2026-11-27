import { useEffect, useMemo, useRef, useState } from 'react';
import { DONENESS_OPTIONS, formatPrice } from '../data/menu.js';
import { DishArt } from './DishArt.jsx';
import { CloseIcon, MinusIcon, PlusIcon } from './Icons.jsx';

export function CustomizeModal({ product, editingItem, onClose, onSave }) {
  const dialogRef = useRef(null);
  const pointerDownOnBackdropRef = useRef(false);

  const [doneness, setDoneness] = useState('tres-cuartos');
  const [removed, setRemoved] = useState([]);
  const [selectedExtraIds, setSelectedExtraIds] = useState([]);
  const [notes, setNotes] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!product) return;
    if (editingItem) {
      setDoneness(editingItem.doneness || (product.hasDoneness ? 'tres-cuartos' : ''));
      setRemoved(editingItem.removed || []);
      setSelectedExtraIds((editingItem.extras || []).map((ex) => ex.id));
      setNotes(editingItem.notes || '');
      setQuantity(editingItem.quantity || 1);
    } else {
      setDoneness(product.hasDoneness ? 'tres-cuartos' : '');
      setRemoved([]);
      setSelectedExtraIds([]);
      setNotes('');
      setQuantity(1);
    }
  }, [product, editingItem]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (product && !dialog.open) {
      dialog.showModal();
    } else if (!product && dialog.open) {
      dialog.close();
    }
  }, [product]);

  const selectedExtras = useMemo(() => {
    if (!product) return [];
    return product.extras.filter((ex) => selectedExtraIds.includes(ex.id));
  }, [product, selectedExtraIds]);

  const unitPrice = useMemo(() => {
    if (!product) return 0;
    const extrasSum = selectedExtras.reduce((sum, ex) => sum + ex.price, 0);
    return product.price + extrasSum;
  }, [product, selectedExtras]);

  const lineTotal = unitPrice * quantity;

  function toggleRemoved(ingredient) {
    setRemoved((prev) =>
      prev.includes(ingredient) ? prev.filter((i) => i !== ingredient) : [...prev, ingredient]
    );
  }

  function toggleExtra(extraId) {
    setSelectedExtraIds((prev) =>
      prev.includes(extraId) ? prev.filter((id) => id !== extraId) : [...prev, extraId]
    );
  }

  function handlePointerDown(event) {
    pointerDownOnBackdropRef.current = event.target === dialogRef.current;
  }

  function handlePointerUp(event) {
    if (pointerDownOnBackdropRef.current && event.target === dialogRef.current) {
      onClose();
    }
    pointerDownOnBackdropRef.current = false;
  }

  function handleCancel(event) {
    event.preventDefault();
    onClose();
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!product) return;

    onSave({
      lineId: editingItem?.lineId || null,
      productId: product.id,
      name: product.name,
      basePrice: product.price,
      unitPrice,
      quantity,
      doneness: product.hasDoneness ? doneness : '',
      removed,
      extras: selectedExtras,
      notes: notes.trim(),
    });
  }

  return (
    <dialog
      ref={dialogRef}
      className="app-dialog"
      aria-labelledby="customize-dialog-title"
      onCancel={handleCancel}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      {product && (
        <form className="dialog-inner" onSubmit={handleSubmit}>
          <div className="dialog-header">
            <div>
              <h2 id="customize-dialog-title" className="dialog-title">
                {product.name}
              </h2>
              <p className="dialog-subtitle tabular">
                Base {formatPrice(product.price)} · Preparación aprox. {product.prepTime}
              </p>
            </div>
            <button
              type="button"
              className="icon-close-btn"
              aria-label="Cerrar personalización"
              onClick={onClose}
            >
              <CloseIcon size={18} />
            </button>
          </div>

          <div className="dialog-body">
            <DishArt type={product.artType} compact />
            <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              {product.description}
            </p>

            {product.hasDoneness && (
              <fieldset className="option-group">
                <legend className="option-legend">
                  <span>Término de la carne</span>
                  <span className="option-hint">Obligatorio</span>
                </legend>
                {DONENESS_OPTIONS.map((opt) => {
                  const inputId = `doneness-${product.id}-${opt.id}`;
                  const checked = doneness === opt.id;
                  return (
                    <label
                      key={opt.id}
                      htmlFor={inputId}
                      className={`choice-row ${checked ? 'choice-row--selected' : ''}`}
                    >
                      <span className="choice-left">
                        <input
                          id={inputId}
                          type="radio"
                          name="meat-doneness"
                          value={opt.id}
                          checked={checked}
                          onChange={() => setDoneness(opt.id)}
                        />
                        <span className="choice-text">
                          <span className="choice-label">{opt.label}</span>
                          <span className="choice-note">{opt.note}</span>
                        </span>
                      </span>
                    </label>
                  );
                })}
              </fieldset>
            )}

            {product.removable.length > 0 && (
              <fieldset className="option-group">
                <legend className="option-legend">
                  <span>Quitar ingredientes</span>
                  <span className="option-hint">Opcional</span>
                </legend>
                {product.removable.map((ingredient, idx) => {
                  const inputId = `remove-${product.id}-${idx}`;
                  const checked = removed.includes(ingredient);
                  return (
                    <label
                      key={ingredient}
                      htmlFor={inputId}
                      className={`choice-row ${checked ? 'choice-row--selected' : ''}`}
                    >
                      <span className="choice-left">
                        <input
                          id={inputId}
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleRemoved(ingredient)}
                        />
                        <span className="choice-label">Sin {ingredient.toLowerCase()}</span>
                      </span>
                    </label>
                  );
                })}
              </fieldset>
            )}

            {product.extras.length > 0 && (
              <fieldset className="option-group">
                <legend className="option-legend">
                  <span>Extras y agregados</span>
                  <span className="option-hint">Suma al instante</span>
                </legend>
                {product.extras.map((extra) => {
                  const inputId = `extra-${product.id}-${extra.id}`;
                  const checked = selectedExtraIds.includes(extra.id);
                  return (
                    <label
                      key={extra.id}
                      htmlFor={inputId}
                      className={`choice-row ${checked ? 'choice-row--selected' : ''}`}
                    >
                      <span className="choice-left">
                        <input
                          id={inputId}
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleExtra(extra.id)}
                        />
                        <span className="choice-label">{extra.name}</span>
                      </span>
                      <span className="choice-price tabular">+{formatPrice(extra.price)}</span>
                    </label>
                  );
                })}
              </fieldset>
            )}

            <div className="field-group">
              <label htmlFor="customize-notes" className="field-label">
                Nota para cocina (opcional)
              </label>
              <textarea
                id="customize-notes"
                className="field-textarea"
                rows={2}
                maxLength={140}
                placeholder="Ej. Salsas aparte, bien tostado el pan..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>

          <div className="dialog-footer">
            <div className="stepper" aria-label="Cantidad">
              <button
                type="button"
                className="stepper-btn"
                aria-label="Disminuir cantidad"
                disabled={quantity <= 1}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                <MinusIcon size={15} />
              </button>
              <span className="stepper-val tabular" aria-live="polite">
                {quantity}
              </span>
              <button
                type="button"
                className="stepper-btn"
                aria-label="Aumentar cantidad"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
              >
                <PlusIcon size={15} />
              </button>
            </div>

            <button type="submit" className="primary-cta tabular">
              <span>{editingItem ? 'Guardar cambios' : 'Agregar al pedido'}</span>
              <span>· {formatPrice(lineTotal)}</span>
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
}
