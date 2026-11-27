import { useEffect, useState } from 'react';
import { ShoppingBag, Zap } from 'lucide-react';
import ProductArtwork from './ProductArtwork.jsx';
import {
  LOW_STOCK_THRESHOLD,
  formatUSD,
  getColorTotalStock,
  getProductTotalStock,
  getVariantStock
} from '../data/products.js';

export default function ProductCard({
  product,
  activeSizeFilter,
  cartQtyForVariant,
  onAddToCart,
  onQuickBuy
}) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name);
  const [selectedSize, setSelectedSize] = useState(() => {
    if (activeSizeFilter && product.sizes.includes(activeSizeFilter)) {
      return activeSizeFilter;
    }
    const firstInStock = product.sizes.find(
      (s) => getVariantStock(product, product.colors[0].name, s) > 0
    );
    return firstInStock || product.sizes[0];
  });

  // Keep selected size synced when user activates a size filter
  useEffect(() => {
    if (activeSizeFilter && product.sizes.includes(activeSizeFilter)) {
      setSelectedSize(activeSizeFilter);
    }
  }, [activeSizeFilter, product.sizes]);

  const activeColorObj =
    product.colors.find((c) => c.name === selectedColor) || product.colors[0];

  const variantStock = getVariantStock(product, activeColorObj.name, selectedSize);
  const totalProductStock = getProductTotalStock(product);
  const inCartQty = cartQtyForVariant(product.id, activeColorObj.name, selectedSize);
  const remainingAddable = Math.max(0, variantStock - inCartQty);

  const isVariantOut = variantStock === 0;
  const isVariantLow = variantStock > 0 && variantStock <= LOW_STOCK_THRESHOLD;
  const isProductOut = totalProductStock === 0;

  const lowStockText =
    variantStock === 1 ? 'Queda 1 unidad' : `Quedan ${variantStock} unidades`;

  const handleColorSelect = (colorName) => {
    setSelectedColor(colorName);
    // If current selectedSize is sold out in the new color and no global size filter is pinned,
    // keep selection intuitive by switching only if user isn't filtering a specific size
    if (!activeSizeFilter && getVariantStock(product, colorName, selectedSize) === 0) {
      const available = product.sizes.find(
        (s) => getVariantStock(product, colorName, s) > 0
      );
      if (available) setSelectedSize(available);
    }
  };

  return (
    <article
      className={`product-card${isProductOut ? ' product-card--soldout' : ''}`}
      aria-label={product.name}
    >
      <div className="card-media">
        <div className="card-media-top">
          <span className="sku-tag">{product.sku}</span>
          {isVariantOut ? (
            <span className="stock-badge stock-badge--out">Agotado</span>
          ) : isVariantLow ? (
            <span className="stock-badge stock-badge--low">{lowStockText}</span>
          ) : null}
        </div>
        <ProductArtwork
          artwork={product.artwork}
          color={activeColorObj}
          sku={product.sku}
          edition={product.edition}
        />
      </div>

      <div className="card-body">
        <div className="card-header-row">
          <div>
            <p className="card-category">{product.category}</p>
            <h2 className="card-title">{product.name}</h2>
          </div>
          <span className="card-price">{formatUSD(product.price)}</span>
        </div>

        <p className="card-desc">{product.description}</p>

        {/* Color Selector */}
        <div className="variant-block">
          <div className="variant-meta">
            <span>
              Color: <strong>{activeColorObj.name}</strong>
            </span>
            <span>{getColorTotalStock(product, activeColorObj.name)} u. en color</span>
          </div>
          <div className="color-swatches" role="group" aria-label={`Colores para ${product.name}`}>
            {product.colors.map((color) => {
              const isSelected = color.name === activeColorObj.name;
              return (
                <button
                  key={color.name}
                  type="button"
                  className={`color-swatch${isSelected ? ' color-swatch--active' : ''}`}
                  onClick={() => handleColorSelect(color.name)}
                  aria-label={`Color ${color.name}`}
                  aria-pressed={isSelected}
                  title={color.name}
                >
                  <span
                    className="color-swatch-fill"
                    style={{ backgroundColor: color.hex }}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Size Selector */}
        <div className="variant-block">
          <div className="variant-meta">
            <span>
              Talla: <strong>{selectedSize}</strong>
            </span>
            {inCartQty > 0 && <span>En bolsa: {inCartQty}</span>}
          </div>
          <div className="size-grid" role="group" aria-label={`Tallas para ${product.name}`}>
            {product.sizes.map((size) => {
              const qty = getVariantStock(product, activeColorObj.name, size);
              const isSelected = size === selectedSize;
              const isLow = qty > 0 && qty <= LOW_STOCK_THRESHOLD;
              const isOut = qty === 0;

              return (
                <button
                  key={size}
                  type="button"
                  className={`variant-size-btn${
                    isSelected ? ' variant-size-btn--active' : ''
                  }${isLow ? ' variant-size-btn--low' : ''}${
                    isOut ? ' variant-size-btn--out' : ''
                  }`}
                  onClick={() => setSelectedSize(size)}
                  aria-pressed={isSelected}
                  aria-label={`Talla ${size}, ${
                    isOut
                      ? 'agotado'
                      : qty === 1
                        ? 'queda 1 unidad'
                        : `${qty} disponibles`
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        {/* Live variant stock indicator */}
        <div className="stock-line">
          {isVariantOut ? (
            <span className="stock-status stock-status--out">
              Agotado en {activeColorObj.name} · Talla {selectedSize}
            </span>
          ) : isVariantLow ? (
            <span className="stock-status stock-status--low">{lowStockText}</span>
          ) : (
            <span className="stock-status stock-status--ok">
              {variantStock} unidades disponibles
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="card-actions">
          <button
            type="button"
            className="btn btn-primary"
            disabled={isVariantOut || remainingAddable === 0}
            onClick={() => onAddToCart(product, activeColorObj.name, selectedSize)}
          >
            <ShoppingBag size={15} aria-hidden="true" />
            {isVariantOut
              ? 'Agotado'
              : remainingAddable === 0
                ? 'Máximo en bolsa'
                : 'Agregar'}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            disabled={isVariantOut}
            onClick={() => onQuickBuy(product, activeColorObj.name, selectedSize)}
            title="Comprar esta variante ahora"
          >
            <Zap size={15} aria-hidden="true" />
            Comprar
          </button>
        </div>
      </div>
    </article>
  );
}
