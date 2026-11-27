import { useEffect, useMemo, useState } from 'react';
import {
  AISLES,
  DELIVERY_ZONES,
  FREE_DELIVERY_THRESHOLD,
  PAYMENT_METHODS,
  PRODUCTS,
  SEED_RECENT_ORDERS,
  formatMoney,
} from './data/catalog.js';
import {
  ApiError,
  createOrderApi,
  fetchInitialData,
  resetDemoApi,
} from './api/client.js';
import { SearchBar } from './components/SearchBar.jsx';
import { DeliveryProgress } from './components/DeliveryProgress.jsx';
import { ProductCard } from './components/ProductCard.jsx';
import { CheckoutDialog } from './components/CheckoutDialog.jsx';
import { RecentOrders } from './components/RecentOrders.jsx';

const ORDERS_STORAGE_KEY = 'bodegon_central_recent_orders_v1';
const CART_STORAGE_KEY = 'bodegon_central_cart_v1';
const PRODUCTS_STORAGE_KEY = 'bodegon_central_products_v1';

function normalizeText(str) {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function loadStoredOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(SEED_RECENT_ORDERS));
      return SEED_RECENT_ORDERS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // Fallback to seed order if storage is unavailable
  }
  return SEED_RECENT_ORDERS;
}

function loadStoredCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function loadStoredProducts() {
  try {
    const raw = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (!raw) return PRODUCTS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length === PRODUCTS.length) {
      return parsed;
    }
  } catch {
    // Fallback to catalog defaults
  }
  return PRODUCTS;
}

function generateLocalOrderCode() {
  const random = Math.floor(100000 + Math.random() * 900000);
  return `BC-${random}`;
}

export default function App() {
  const [products, setProducts] = useState(loadStoredProducts);
  const [selectedAisle, setSelectedAisle] = useState('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState(loadStoredCart);
  const [recentOrders, setRecentOrders] = useState(loadStoredOrders);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [apiStatus, setApiStatus] = useState('checking');
  const [resetting, setResetting] = useState(false);
  const [toast, setToast] = useState('');
  const dbOnline = apiStatus === 'online';

  useEffect(() => {
    let cancelled = false;
    fetchInitialData()
      .then(({ products: apiProducts, orders: apiOrders }) => {
        if (cancelled) return;
        if (Array.isArray(apiProducts) && apiProducts.length > 0) {
          setProducts(apiProducts);
        }
        if (Array.isArray(apiOrders) && apiOrders.length > 0) {
          setRecentOrders(apiOrders);
        }
        setApiStatus('online');
      })
      .catch(() => {
        if (!cancelled) setApiStatus('offline');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(recentOrders));
    } catch {
      // Ignore storage quota errors
    }
  }, [recentOrders]);

  useEffect(() => {
    try {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
    } catch {
      // Ignore storage quota errors
    }
  }, [products]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(''), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  const productMap = useMemo(() => {
    const map = new Map();
    for (const p of products) map.set(p.id, p);
    return map;
  }, [products]);

  const aisleCounts = useMemo(() => {
    const counts = { todos: products.length, promos: 0 };
    for (const p of products) {
      if (p.promoBadge) counts.promos += 1;
      counts[p.aisle] = (counts[p.aisle] || 0) + 1;
    }
    return counts;
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = normalizeText(searchQuery.trim());
    return products.filter((p) => {
      if (selectedAisle === 'promos' && !p.promoBadge) return false;
      if (
        selectedAisle !== 'todos' &&
        selectedAisle !== 'promos' &&
        p.aisle !== selectedAisle
      ) {
        return false;
      }
      if (!q) return true;
      const hay = normalizeText(`${p.name} ${p.brand} ${p.unit} ${p.aisle}`);
      return hay.includes(q);
    });
  }, [products, selectedAisle, searchQuery]);

  const cartItems = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const product = productMap.get(id);
        if (!product || product.stock <= 0) return null;
        return { product, qty: Math.min(qty, product.stock) };
      })
      .filter(Boolean);
  }, [cart, productMap]);

  const totalUnits = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.qty, 0),
    [cartItems]
  );

  const subtotal = useMemo(
    () =>
      cartItems.reduce((sum, item) => sum + item.product.price * item.qty, 0),
    [cartItems]
  );

  function handleIncrement(product) {
    setCart((prev) => {
      const current = prev[product.id] || 0;
      if (current >= product.stock) return prev;
      return { ...prev, [product.id]: current + 1 };
    });
  }

  function handleDecrement(productId) {
    setCart((prev) => {
      const current = prev[productId] || 0;
      if (current <= 1) {
        const next = { ...prev };
        delete next[productId];
        return next;
      }
      return { ...prev, [productId]: current - 1 };
    });
  }

  function handleRemove(productId) {
    setCart((prev) => {
      const next = { ...prev };
      delete next[productId];
      return next;
    });
  }

  function handleClearCart() {
    setCart({});
  }

  function handleQuickAddFromSearch(product) {
    const current = cart[product.id] || 0;
    if (product.stock <= 0 || current >= product.stock) {
      setToast(`Sin más stock disponible de ${product.name}`);
      return;
    }
    handleIncrement(product);
    setToast(`+1 ${product.name} (${product.brand}) agregado`);
  }

  function handleRepeatOrder(order) {
    let addedAny = false;
    setCart((prev) => {
      const next = { ...prev };
      for (const item of order.items) {
        const product = productMap.get(item.productId);
        if (!product || product.stock <= 0) continue;
        const desired = (next[product.id] || 0) + item.qty;
        next[product.id] = Math.min(desired, product.stock);
        addedAny = true;
      }
      return next;
    });
    if (addedAny) {
      setToast(`Pedido ${order.id} cargado en tu bolsa`);
      setCheckoutOpen(true);
    } else {
      setToast('Los productos de ese pedido están agotados actualmente');
    }
  }

  function createLocalFallbackOrder(payload) {
    const selectedZone =
      DELIVERY_ZONES.find((z) => z.id === payload.zoneId) || DELIVERY_ZONES[0];
    const methodObj =
      PAYMENT_METHODS.find((m) => m.id === payload.paymentMethod) ||
      PAYMENT_METHODS[0];

    const items = payload.items
      .map(({ productId, qty }) => {
        const product = productMap.get(productId);
        if (!product) return null;
        return {
          productId: product.id,
          name: product.name,
          brand: product.brand,
          unit: product.unit,
          price: product.price,
          qty: Math.min(qty, product.stock),
        };
      })
      .filter((i) => i && i.qty > 0);

    const calcSubtotal = Number(
      items.reduce((acc, i) => acc + i.price * i.qty, 0).toFixed(2)
    );
    const deliveryFee =
      selectedZone.id === 'retiro' || calcSubtotal >= FREE_DELIVERY_THRESHOLD
        ? 0
        : selectedZone.fee;
    const total = Number((calcSubtotal + deliveryFee).toFixed(2));

    let paymentDetail = 'Punto inalámbrico al entregar';
    if (payload.paymentMethod === 'pago-movil') {
      paymentDetail = `Ref. ${payload.pagoMovilRef}`;
    } else if (payload.paymentMethod === 'zelle') {
      paymentDetail = payload.zelleRef;
    } else if (payload.paymentMethod === 'efectivo') {
      const cash = Number(payload.cashGiven || total);
      const change = Number(Math.max(0, cash - total).toFixed(2));
      paymentDetail =
        change > 0.004
          ? `Paga con ${formatMoney(cash)} · Vuelto ${formatMoney(change)}`
          : `Monto exacto (${formatMoney(cash)})`;
    }

    const now = new Date();
    const timeLabel = now.toLocaleTimeString('es-VE', {
      hour: 'numeric',
      minute: '2-digit',
    });

    const newOrder = {
      id: generateLocalOrderCode(),
      createdAt: `Hoy · ${timeLabel}`,
      customerName: payload.customerName,
      customerPhone: payload.customerPhone,
      zoneId: selectedZone.id,
      zoneLabel: selectedZone.label,
      address: payload.address,
      paymentMethod: payload.paymentMethod,
      paymentLabel: methodObj.label,
      paymentDetail,
      subtotal: calcSubtotal,
      deliveryFee: Number(deliveryFee.toFixed(2)),
      total,
      items,
    };

    setProducts((prev) =>
      prev.map((p) => {
        const bought = items.find((i) => i.productId === p.id);
        if (!bought) return p;
        return { ...p, stock: Math.max(0, p.stock - bought.qty) };
      })
    );
    setRecentOrders((prev) => [newOrder, ...prev].slice(0, 12));
    setCart({});
    return newOrder;
  }

  async function handleSubmitOrder(payload) {
    try {
      const res = await createOrderApi(payload);
      setApiStatus('online');
      if (Array.isArray(res.products)) {
        setProducts(res.products);
      }
      setRecentOrders((prev) => [res.order, ...prev].slice(0, 12));
      setCart({});
      return res.order;
    } catch (err) {
      // Surface real validation / stock-conflict errors from SQLite backend
      if (err instanceof ApiError && err.status >= 400 && err.status < 500) {
        if (err.status === 409) {
          fetchInitialData()
            .then(({ products: fresh }) => {
              if (Array.isArray(fresh)) setProducts(fresh);
            })
            .catch(() => {});
        }
        throw err;
      }
      // Network/API offline -> graceful localStorage fallback
      setApiStatus('offline');
      return createLocalFallbackOrder(payload);
    }
  }

  async function handleResetDemo() {
    setResetting(true);
    try {
      const res = await resetDemoApi();
      setApiStatus('online');
      if (Array.isArray(res.products)) setProducts(res.products);
      if (Array.isArray(res.orders)) setRecentOrders(res.orders);
      setCart({});
      setToast('Stock y pedidos restaurados');
    } catch {
      setApiStatus('offline');
      setProducts(PRODUCTS);
      setRecentOrders(SEED_RECENT_ORDERS);
      setCart({});
      setToast('Stock y pedidos restaurados');
    } finally {
      setResetting(false);
    }
  }

  const activeAisleLabel =
    AISLES.find((a) => a.id === selectedAisle)?.label || 'Todos';

  return (
    <div className="app-shell">
      <header className="top-header">
        <div className="container header-inner">
          <div className="brand-block">
            <div className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 28 28" fill="none">
                <rect width="28" height="28" rx="8" fill="#0F5132" />
                <path
                  d="M7 11.5h14l-1.3 9.7a1.8 1.8 0 0 1-1.8 1.5H10.1a1.8 1.8 0 0 1-1.8-1.5L7 11.5Z"
                  fill="#FFFFFF"
                />
                <path
                  d="M10.5 11.5V9.8a3.5 3.5 0 0 1 7 0v1.7"
                  stroke="#F59E0B"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div>
              <h1 className="brand-title">Bodegón Central</h1>
              <p className="brand-sub">
                <span className="status-dot" aria-hidden="true" />
                Abierto hoy · 15–30 min
                {apiStatus === 'offline' && (
                  <span
                    className="db-status-pill is-offline"
                    title="Sin conexión al servidor; tus cambios se guardan en este navegador"
                  >
                    Modo demo (sin servidor)
                  </span>
                )}
              </p>
            </div>
          </div>

          <SearchBar
            products={products}
            query={searchQuery}
            onQueryChange={setSearchQuery}
            cart={cart}
            onQuickAdd={handleQuickAddFromSearch}
            onSelectAisleAll={() => setSelectedAisle('todos')}
          />

          <button
            type="button"
            className={`header-cart-btn ${totalUnits > 0 ? 'has-items' : ''}`}
            onClick={() => setCheckoutOpen(true)}
            aria-label={`Abrir bolsa con ${totalUnits} productos, subtotal ${formatMoney(subtotal)}`}
          >
            <span className="cart-btn-icon" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 8h12l-1 11a2 2 0 0 1-2 1.8H9A2 2 0 0 1 7 19L6 8Z" />
                <path d="M9 8V6a3 3 0 0 1 6 0v2" />
              </svg>
              {totalUnits > 0 && <span className="mono cart-badge">{totalUnits}</span>}
            </span>
            <span className="cart-btn-text">
              <small>Mi bolsa</small>
              <strong className="mono">{formatMoney(subtotal)}</strong>
            </span>
          </button>
        </div>

        <div className="progress-strip">
          <div className="container">
            <DeliveryProgress subtotal={subtotal} />
          </div>
        </div>
      </header>

      <nav className="aisles-nav" aria-label="Pasillos del bodegón">
        <div className="container aisles-scroller">
          {AISLES.map((aisle) => {
            const active = selectedAisle === aisle.id;
            const isPromo = aisle.id === 'promos';
            return (
              <button
                key={aisle.id}
                type="button"
                className={`aisle-pill ${active ? 'is-active' : ''} ${
                  isPromo ? 'is-promo' : ''
                }`}
                aria-pressed={active}
                onClick={() => {
                  setSelectedAisle(aisle.id);
                  if (searchQuery) setSearchQuery('');
                }}
              >
                <span>{aisle.label}</span>
                <span className="mono aisle-count">
                  {aisleCounts[aisle.id] || 0}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <main className="container main-content">
        <section aria-labelledby="catalog-heading">
          <div className="catalog-bar">
            <div>
              <h2 id="catalog-heading" className="section-title">
                {searchQuery.trim()
                  ? `Resultados para “${searchQuery.trim()}”`
                  : activeAisleLabel}
              </h2>
              <p className="section-sub">
                Compra directa desde la tarjeta · Sin pasos innecesarios
              </p>
            </div>
            <div className="catalog-meta">
              <span className="mono product-counter">
                {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'producto' : 'productos'}
              </span>
              {searchQuery.trim() && (
                <button
                  type="button"
                  className="btn-link"
                  onClick={() => setSearchQuery('')}
                >
                  Ver todos
                </button>
              )}
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="empty-filter-state">
              <p>No encontramos productos que coincidan con tu búsqueda.</p>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedAisle('todos');
                }}
              >
                Mostrar todo el catálogo
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  qty={cart[product.id] || 0}
                  onIncrement={handleIncrement}
                  onDecrement={handleDecrement}
                />
              ))}
            </div>
          )}
        </section>

        <RecentOrders
          orders={recentOrders}
          onRepeatOrder={handleRepeatOrder}
          onResetDemo={handleResetDemo}
          resetting={resetting}
        />
      </main>

      {totalUnits > 0 && (
        <div className="floating-cart-bar">
          <div className="floating-cart-inner">
            <div className="floating-cart-summary">
              <span className="mono floating-units">{totalUnits}</span>
              <div>
                <strong>{formatMoney(subtotal)}</strong>
                <small>
                  {subtotal >= 25
                    ? 'Delivery gratis listo'
                    : 'Checkout exprés en 1 pantalla'}
                </small>
              </div>
            </div>
            <button
              type="button"
              className="btn-primary floating-cta"
              onClick={() => setCheckoutOpen(true)}
            >
              Checkout exprés →
            </button>
          </div>
        </div>
      )}

      {toast && (
        <div className="toast-pill" role="status" aria-live="polite">
          {toast}
        </div>
      )}

      <footer className="site-footer">
        <div className="container footer-inner">
          <p className="footer-brand">
            <strong>Bodegón Central</strong> · Conveniencia local todos los días
          </p>
          <span className="demo-badge">Demo interactiva · Mejora tu local</span>
        </div>
      </footer>

      <CheckoutDialog
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cartItems={cartItems}
        subtotal={subtotal}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onRemove={handleRemove}
        onClearCart={handleClearCart}
        onSubmitOrder={handleSubmitOrder}
        dbOnline={dbOnline}
      />
    </div>
  );
}
