import { useEffect, useMemo, useRef, useState } from 'react';
import { formatMoney } from '../data/catalog.js';
import { ProductArt } from './ProductArt.jsx';

function normalize(str) {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function SearchBar({
  products,
  query,
  onQueryChange,
  cart,
  onQuickAdd,
  onSelectAisleAll,
}) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  const suggestions = useMemo(() => {
    const q = normalize(query.trim());
    if (!q) return [];
    return products
      .filter((p) => {
        const hay = normalize(`${p.name} ${p.brand} ${p.unit} ${p.aisle}`);
        return hay.includes(q);
      })
      .slice(0, 6);
  }, [products, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    function handleOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  function handleKeyDown(e) {
    if (!open || suggestions.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + suggestions.length) % suggestions.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = suggestions[activeIndex];
      if (target) {
        onQuickAdd(target);
      }
    } else if (e.key === 'Escape') {
      setOpen(false);
      inputRef.current?.blur();
    }
  }

  return (
    <div className="search-wrap" ref={containerRef}>
      <label htmlFor="catalog-search" className="sr-only">
        Buscar por producto o marca
      </label>
      <div className="search-field">
        <svg
          className="search-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          ref={inputRef}
          id="catalog-search"
          type="search"
          className="search-input"
          placeholder="Buscar por producto o marca (ej. Café Madrid, Oreo, P.A.N., Ariel)..."
          value={query}
          autoComplete="off"
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            onQueryChange(e.target.value);
            onSelectAisleAll();
            setOpen(true);
          }}
          onKeyDown={handleKeyDown}
        />
        {query && (
          <button
            type="button"
            className="search-clear"
            aria-label="Limpiar búsqueda"
            onClick={() => {
              onQueryChange('');
              setOpen(false);
              inputRef.current?.focus();
            }}
          >
            ×
          </button>
        )}
      </div>

      {open && query.trim().length > 0 && (
        <div className="autocomplete-panel" aria-label="Sugerencias rápidas">
          {suggestions.length === 0 ? (
            <div className="autocomplete-empty">
              No encontramos &ldquo;{query.trim()}&rdquo; en los pasillos.
            </div>
          ) : (
            <ul className="autocomplete-list">
              {suggestions.map((product, index) => {
                const qty = cart[product.id] || 0;
                const maxed = qty >= product.stock;
                return (
                  <li key={product.id}>
                    <button
                      type="button"
                      className={`autocomplete-item ${index === activeIndex ? 'is-active' : ''}`}
                      disabled={maxed}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => onQuickAdd(product)}
                    >
                      <span
                        className="autocomplete-thumb"
                        style={{ backgroundColor: product.surface }}
                      >
                        <ProductArt type={product.artType} accent={product.accent} />
                      </span>
                      <span className="autocomplete-meta">
                        <span className="autocomplete-name">{product.name}</span>
                        <span className="autocomplete-sub">
                          {product.brand} · {product.unit}
                          {product.promoBadge ? ` · ${product.promoBadge}` : ''}
                        </span>
                      </span>
                      <span className="autocomplete-right">
                        <span className="mono autocomplete-price">
                          {formatMoney(product.price)}
                        </span>
                        <span className={`autocomplete-action ${qty > 0 ? 'in-cart' : ''}`}>
                          {maxed
                            ? 'Máx. stock'
                            : qty > 0
                              ? `+1 (${qty} en bolsa)`
                              : '+ Agregar'}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
