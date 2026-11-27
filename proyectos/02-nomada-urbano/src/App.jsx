import { useEffect, useMemo, useState } from 'react';
import { Check, ShoppingBag, SlidersHorizontal } from 'lucide-react';
import ProductCard from './components/ProductCard.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import CheckoutModal from './components/CheckoutModal.jsx';
import OwnerPanelModal from './components/OwnerPanelModal.jsx';
import {
  ApiHttpError,
  ApiOfflineError,
  fetchOrders,
  fetchProducts,
  patchProductPaused,
  patchVariantStock,
  postOwnerReset,
  submitOrder
} from './api/client.js';
import {
  CATEGORIES,
  LOW_STOCK_THRESHOLD,
  ORDERS_STORAGE_KEY,
  SIZES,
  STORAGE_KEY,
  STORE_INFO,
  createInitialProducts,
  getProductTotalStock,
  getVariantKey,
  getVariantStock
} from './data/products.js';

function loadStoredProducts() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProducts();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return createInitialProducts();
    }
    return parsed;
  } catch {
    return createInitialProducts();
  }
}

function loadStoredOrders() {
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [products, setProducts] = useState(loadStoredProducts);
  const [orders, setOrders] = useState(loadStoredOrders);
  const [cart, setCart] = useState([]);
  const [apiStatus, setApiStatus] = useState('checking');
  const apiOnline = apiStatus === 'online';

  // Filters
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [selectedSize, setSelectedSize] = useState('Todas');
  const [onlyInStock, setOnlyInStock] = useState(false);

  // Modals / Drawers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOwnerOpen, setIsOwnerOpen] = useState(false);
  const [checkoutItems, setCheckoutItems] = useState([]);
  const [checkoutSource, setCheckoutSource] = useState('cart');

  // Toast feedback
  const [toast, setToast] = useState('');

  // Hydrate live state from Flask + SQLite backend on mount (fallback to localStorage if offline)
  useEffect(() => {
    let cancelled = false;
    async function hydrateFromApi() {
      try {
        const [prodRes, ordRes] = await Promise.all([
          fetchProducts(),
          fetchOrders()
        ]);
        if (cancelled) return;
        if (Array.isArray(prodRes?.products) && prodRes.products.length > 0) {
          setProducts(prodRes.products);
        }
        if (Array.isArray(ordRes?.orders)) {
          setOrders(ordRes.orders);
        }
        setApiStatus('online');
      } catch {
        if (!cancelled) {
          setApiStatus('offline');
        }
      }
    }
    hydrateFromApi();
    return () => {
      cancelled = true;
    };
  }, []);

  // Mirror inventory & orders to localStorage as graceful offline cache
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    } catch {
      // Ignore storage quota issues
    }
  }, [products]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota issues
    }
  }, [orders]);

  // Keep cart synced if owner reduces stock or pauses a product
  useEffect(() => {
    setCart((prevCart) => {
      let changed = false;
      const nextCart = [];
      for (const item of prevCart) {
        const product = products.find((p) => p.id === item.productId);
        if (!product || product.paused) {
          changed = true;
          continue;
        }
        const liveStock = getVariantStock(product, item.color, item.size);
        if (liveStock <= 0) {
          changed = true;
          continue;
        }
        const clampedQty = Math.min(item.quantity, liveStock);
        if (clampedQty !== item.quantity) changed = true;
        nextCart.push({ ...item, quantity: clampedQty });
      }
      return changed ? nextCart : prevCart;
    });
  }, [products]);

  const showToast = (message) => {
    setToast(message);
  };

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(''), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Visible storefront products (paused products are hidden from public catalog)
  const activeProducts = useMemo(
    () => products.filter((p) => !p.paused),
    [products]
  );

  const filteredProducts = useMemo(() => {
    return activeProducts.filter((product) => {
      if (selectedCategory !== 'Todos' && product.category !== selectedCategory) {
        return false;
      }

      if (selectedSize !== 'Todas') {
        if (!product.sizes.includes(selectedSize)) return false;
        if (onlyInStock) {
          const hasSizeStock = product.colors.some(
            (c) => getVariantStock(product, c.name, selectedSize) > 0
          );
          if (!hasSizeStock) return false;
        }
      } else if (onlyInStock) {
        if (getProductTotalStock(product) <= 0) return false;
      }

      return true;
    });
  }, [activeProducts, selectedCategory, selectedSize, onlyInStock]);

  // Storefront live metrics
  const metrics = useMemo(() => {
    let availableUnits = 0;
    let lowStockVariants = 0;
    for (const p of activeProducts) {
      for (const qty of Object.values(p.variants)) {
        if (qty > 0) availableUnits += qty;
        if (qty > 0 && qty <= LOW_STOCK_THRESHOLD) lowStockVariants += 1;
      }
    }
    return {
      activeCatalogCount: activeProducts.length,
      availableUnits,
      lowStockVariants
    };
  }, [activeProducts]);

  const totalBagItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const cartQtyForVariant = (productId, color, size) => {
    const found = cart.find(
      (i) => i.productId === productId && i.color === color && i.size === size
    );
    return found ? found.quantity : 0;
  };

  const handleAddToCart = (product, color, size) => {
    const liveStock = getVariantStock(product, color, size);
    if (liveStock <= 0) return;

    setCart((prev) => {
      const idx = prev.findIndex(
        (i) => i.productId === product.id && i.color === color && i.size === size
      );
      if (idx >= 0) {
        const nextQty = Math.min(liveStock, prev[idx].quantity + 1);
        const clone = [...prev];
        clone[idx] = { ...clone[idx], quantity: nextQty };
        return clone;
      }
      return [...prev, { productId: product.id, color, size, quantity: 1 }];
    });

    showToast(`Agregado: ${product.name} (${color} · ${size})`);
  };

  const handleQuickBuy = (product, color, size) => {
    const liveStock = getVariantStock(product, color, size);
    if (liveStock <= 0) return;
    setCheckoutSource('quick');
    setCheckoutItems([{ productId: product.id, color, size, quantity: 1 }]);
    setIsCheckoutOpen(true);
  };

  const handleUpdateCartQty = (productId, color, size, nextQty) => {
    if (nextQty <= 0) {
      handleRemoveCartItem(productId, color, size);
      return;
    }
    const product = products.find((p) => p.id === productId);
    if (!product) return;
    const liveStock = getVariantStock(product, color, size);
    const clamped = Math.min(liveStock, nextQty);
    setCart((prev) =>
      prev.map((i) =>
        i.productId === productId && i.color === color && i.size === size
          ? { ...i, quantity: clamped }
          : i
      )
    );
  };

  const handleRemoveCartItem = (productId, color, size) => {
    setCart((prev) =>
      prev.filter(
        (i) => !(i.productId === productId && i.color === color && i.size === size)
      )
    );
  };

  const handleStartCheckoutFromCart = () => {
    if (cart.length === 0) return;
    setCheckoutSource('cart');
    setCheckoutItems(cart);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const applyLocalPurchase = (orderRecord) => {
    setProducts((prevProducts) =>
      prevProducts.map((product) => {
        const matchingLines = orderRecord.items.filter(
          (line) => line.productId === product.id
        );
        if (matchingLines.length === 0) return product;

        const nextVariants = { ...product.variants };
        for (const line of matchingLines) {
          const key = getVariantKey(line.color, line.size);
          const current = nextVariants[key] || 0;
          nextVariants[key] = Math.max(0, current - line.quantity);
        }
        return { ...product, variants: nextVariants };
      })
    );
    setOrders((prev) => [orderRecord, ...prev]);
    if (checkoutSource === 'cart') {
      setCart([]);
    }
    showToast(`Pedido ${orderRecord.code} confirmado · Stock descontado`);
    return orderRecord;
  };

  // Atomic purchase via Flask SQLite POST /api/orders (with graceful offline fallback)
  const handleCompletePurchase = async (orderRecord) => {
    if (apiOnline) {
      try {
        const response = await submitOrder({
          customer: orderRecord.customer,
          deliveryMethod: orderRecord.deliveryMethod,
          deliveryAddress: orderRecord.deliveryAddress,
          deliveryReference: orderRecord.deliveryReference,
          paymentMethod: orderRecord.paymentMethod,
          paymentReference: orderRecord.paymentReference,
          receiptName: orderRecord.receiptName,
          items: orderRecord.items.map((line) => ({
            productId: line.productId,
            color: line.color,
            size: line.size,
            quantity: line.quantity
          }))
        });

        if (Array.isArray(response?.products)) {
          setProducts(response.products);
        }
        const savedOrder = response?.order || orderRecord;
        setOrders((prev) => [savedOrder, ...prev]);
        if (checkoutSource === 'cart') {
          setCart([]);
        }
        showToast(`Pedido ${savedOrder.code} registrado · Stock actualizado`);
        return savedOrder;
      } catch (err) {
        if (err instanceof ApiHttpError) {
          // Real 409 stock conflict or validation error: refresh live inventory and propagate
          try {
            const refreshed = await fetchProducts();
            if (Array.isArray(refreshed?.products)) {
              setProducts(refreshed.products);
            }
          } catch {
            // Ignore secondary refresh error
          }
          throw err;
        }
        if (err instanceof ApiOfflineError) {
          setApiStatus('offline');
          return applyLocalPurchase(orderRecord);
        }
        throw err;
      }
    }

    return applyLocalPurchase(orderRecord);
  };

  // Owner Panel mutations wired to SQLite PATCH / POST endpoints
  const handleSetVariantStock = async (productId, color, size, quantity) => {
    const safeQty = Math.max(0, Math.min(999, quantity));
    const key = getVariantKey(color, size);
    const targetProduct = products.find((p) => p.id === productId);
    const variantId = targetProduct?.variantIds?.[key];

    // Optimistic UI update for instant responsiveness
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId
          ? { ...p, variants: { ...p.variants, [key]: safeQty } }
          : p
      )
    );

    if (apiOnline && variantId != null) {
      try {
        const res = await patchVariantStock(variantId, safeQty);
        if (Array.isArray(res?.products)) {
          setProducts(res.products);
        }
      } catch (err) {
        if (err instanceof ApiOfflineError) {
          setApiStatus('offline');
        }
      }
    }
  };

  const handleTogglePause = async (productId) => {
    const target = products.find((p) => p.id === productId);
    if (!target) return;
    const nextPaused = !target.paused;

    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, paused: nextPaused } : p))
    );

    if (apiOnline) {
      try {
        const res = await patchProductPaused(productId, nextPaused);
        if (Array.isArray(res?.products)) {
          setProducts(res.products);
        }
      } catch (err) {
        if (err instanceof ApiOfflineError) {
          setApiStatus('offline');
        }
      }
    }
  };

  const handleResetInventory = async () => {
    if (apiOnline) {
      try {
        const res = await postOwnerReset();
        if (Array.isArray(res?.products)) {
          setProducts(res.products);
          setOrders([]);
          setCart([]);
          showToast('Inventario restaurado a los valores iniciales');
          return;
        }
      } catch (err) {
        if (err instanceof ApiOfflineError) {
          setApiStatus('offline');
        }
      }
    }

    setProducts(createInitialProducts());
    setOrders([]);
    setCart([]);
    showToast('Inventario restaurado a los valores iniciales de la demo');
  };

  const hasActiveFilters =
    selectedCategory !== 'Todos' || selectedSize !== 'Todas' || onlyInStock;

  const handleClearFilters = () => {
    setSelectedCategory('Todos');
    setSelectedSize('Todas');
    setOnlyInStock(false);
  };

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container header-inner">
          <a href="#catalogo" className="brand" aria-label="Nómada Urbano inicio">
            <span className="brand-mark" aria-hidden="true">
              NU
            </span>
            <span className="brand-text">
              <span className="brand-name">Nómada Urbano</span>
              <span className="brand-sub">Streetwear · Gorras · Calzado</span>
            </span>
          </a>

          <div className="header-actions">
            <button
              type="button"
              className="owner-trigger"
              onClick={() => setIsOwnerOpen(true)}
            >
              <SlidersHorizontal size={14} aria-hidden="true" />
              <span>
                Vista Dueño<span className="owner-trigger-extra"> (Stock)</span>
              </span>
              {metrics.lowStockVariants > 0 && (
                <span
                  className="owner-dot"
                  title={`${metrics.lowStockVariants} variantes con stock bajo`}
                  aria-hidden="true"
                />
              )}
            </button>

            <button
              type="button"
              className="bag-trigger"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Abrir bolsa, ${totalBagItems} artículos`}
            >
              <ShoppingBag size={16} aria-hidden="true" />
              <span>Bolsa</span>
              <span className="bag-count">{totalBagItems}</span>
            </button>
          </div>
        </div>
      </header>

      <section className="hero-section" aria-labelledby="hero-heading">
        <div className="container hero-grid">
          <div>
            <p className="hero-eyebrow">
              <span className="live-pulse" aria-hidden="true" />
              Inventario real en tienda · Chacao
              {apiStatus === 'offline' && (
                <span
                  className="db-demo-badge"
                  title="Usando inventario local en el navegador; todos los flujos están activos"
                >
                  Modo demo (sin servidor)
                </span>
              )}
            </p>
            <h1 id="hero-heading" className="hero-title">
              Streetwear esencial con stock real por talla.
            </h1>
            <p className="hero-copy">
              Sin preguntar &ldquo;¿queda en M?&rdquo; por chat. Filtra por categoría o talla, revisa disponibilidad al instante y cierra tu pedido en 3 pasos ordenados.
            </p>
          </div>

          <div className="hero-metrics" aria-label="Resumen de inventario en vivo">
            <div className="metric-item">
              <span className="metric-value">{metrics.activeCatalogCount}</span>
              <span className="metric-label">Referencias activas</span>
            </div>
            <div className="metric-item">
              <span className="metric-value">{metrics.availableUnits}</span>
              <span className="metric-label">Unidades disponibles</span>
            </div>
            <div className="metric-item">
              <span className="metric-value metric-value--alert">
                {metrics.lowStockVariants}
              </span>
              <span className="metric-label">Últimas unidades</span>
            </div>
          </div>
        </div>
      </section>

      <section className="filters-section" aria-label="Filtros del catálogo">
        <div className="container filters-stack">
          <div className="filters-top">
            <div className="pill-group" role="group" aria-label="Filtrar por categoría">
              <span className="filter-label-inline">Categoría</span>
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  className="filter-pill"
                  aria-pressed={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <label htmlFor="filter-in-stock" className="stock-toggle">
              <input
                id="filter-in-stock"
                type="checkbox"
                checked={onlyInStock}
                onChange={(e) => setOnlyInStock(e.target.checked)}
              />
              <span>Solo en stock</span>
            </label>
          </div>

          <div className="filters-bottom">
            <div className="pill-group" role="group" aria-label="Filtrar por talla">
              <span className="filter-label-inline">Talla</span>
              <button
                type="button"
                className="size-pill"
                aria-pressed={selectedSize === 'Todas'}
                onClick={() => setSelectedSize('Todas')}
              >
                Todas
              </button>
              {SIZES.map((size) => (
                <button
                  key={size}
                  type="button"
                  className="size-pill"
                  aria-pressed={selectedSize === size}
                  onClick={() =>
                    setSelectedSize((prev) => (prev === size ? 'Todas' : size))
                  }
                >
                  {size}
                </button>
              ))}
            </div>

            <div className="catalog-meta" aria-live="polite">
              <span>
                Mostrando <strong>{filteredProducts.length}</strong> de{' '}
                {activeProducts.length} piezas
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  className="clear-filters-btn"
                  onClick={handleClearFilters}
                >
                  Limpiar filtros
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <main id="catalogo" className="catalog-main">
        <div className="container">
          {filteredProducts.length === 0 ? (
            <div className="empty-state">
              <h2>Sin coincidencias con estos filtros</h2>
              <p>
                No hay piezas disponibles para la combinación actual de categoría, talla y disponibilidad.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleClearFilters}
              >
                Ver todo el catálogo
              </button>
            </div>
          ) : (
            <div className="catalog-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  activeSizeFilter={selectedSize !== 'Todas' ? selectedSize : null}
                  cartQtyForVariant={cartQtyForVariant}
                  onAddToCart={handleAddToCart}
                  onQuickBuy={handleQuickBuy}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <strong>{STORE_INFO.name}</strong> · {STORE_INFO.pickupAddress} ·{' '}
            {STORE_INFO.pickupHours}
          </div>
          <span className="footer-badge">Demo interactiva · Mejora tu local</span>
        </div>
      </footer>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        products={products}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onStartCheckout={handleStartCheckoutFromCart}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={checkoutItems}
        products={products}
        onCompletePurchase={handleCompletePurchase}
      />

      <OwnerPanelModal
        isOpen={isOwnerOpen}
        onClose={() => setIsOwnerOpen(false)}
        products={products}
        orders={orders}
        apiOnline={apiOnline}
        onSetVariantStock={handleSetVariantStock}
        onTogglePause={handleTogglePause}
        onResetInventory={handleResetInventory}
      />

      {toast && (
        <div className="toast-banner" role="status" aria-live="polite">
          <Check size={15} aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
