import { useEffect, useMemo, useState } from 'react';
import {
  apiCreateOrder,
  apiResetDemo,
  apiUpdateOrderStatus,
  fetchInitialBakeryData,
} from './api/bakeryApi';
import CakeConfigurator from './components/CakeConfigurator';
import CheckoutDialog from './components/CheckoutDialog';
import HeroAndReadySection from './components/HeroAndReadySection';
import OrderTrackingSection from './components/OrderTrackingSection';
import {
  DELIVERY_SLOTS,
  EXTRAS_OPTIONS,
  FILLING_OPTIONS,
  FROSTING_OPTIONS,
  READY_TODAY_CAKES,
  SIZE_OPTIONS,
  SPONGE_OPTIONS,
  createSeedOrders,
  getTomorrowISO,
  statusToLabel,
} from './data/bakeryData';

const ORDERS_STORAGE_KEY = 'dulce_horno_orders_v1';
const STOCK_STORAGE_KEY = 'dulce_horno_ready_stock_v1';

function loadInitialOrders() {
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // fallback to seed orders
  }
  return createSeedOrders();
}

function buildDefaultStockMap(cakes = READY_TODAY_CAKES) {
  const map = {};
  for (const cake of cakes) {
    map[cake.id] = cake.stock ?? cake.initialStock;
  }
  return map;
}

function loadInitialStock() {
  const defaults = buildDefaultStockMap(READY_TODAY_CAKES);
  try {
    const raw = window.localStorage.getItem(STOCK_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return { ...defaults, ...parsed };
      }
    }
  } catch {
    // fallback to defaults
  }
  return defaults;
}

function generateTrackingCode(existingOrders) {
  const used = new Set(existingOrders.map((o) => o.code));
  for (let attempt = 0; attempt < 40; attempt += 1) {
    const num = Math.floor(1000 + Math.random() * 9000);
    const candidate = `DH-${num}`;
    if (!used.has(candidate)) return candidate;
  }
  return `DH-${String(Date.now()).slice(-4)}`;
}

export default function App() {
  const [readyCakes, setReadyCakes] = useState(READY_TODAY_CAKES);
  const [orders, setOrders] = useState(loadInitialOrders);
  const [stockMap, setStockMap] = useState(loadInitialStock);
  const [apiStatus, setApiStatus] = useState('checking'); // 'checking' | 'online' | 'offline'
  const dbConnected = apiStatus === 'online';
  const [selectedOrderCode, setSelectedOrderCode] = useState(() => {
    const initial = loadInitialOrders();
    return initial[0]?.code || 'DH-7391';
  });
  const [checkoutDraft, setCheckoutDraft] = useState(null);

  const [config, setConfig] = useState({
    sizeId: '12',
    spongeId: 'vainilla',
    fillingId: 'frutilla',
    frostingId: 'buttercream',
    extrasIds: ['frutas'],
    dedication: '',
    deliveryDate: getTomorrowISO(),
    deliverySlotId: DELIVERY_SLOTS[0].id,
  });

  useEffect(() => {
    let active = true;
    fetchInitialBakeryData()
      .then(({ readyCakes: apiCakes, orders: apiOrders }) => {
        if (!active) return;
        setApiStatus('online');
        if (apiCakes.length > 0) {
          setReadyCakes(apiCakes);
          setStockMap(buildDefaultStockMap(apiCakes));
        }
        if (apiOrders.length > 0) {
          setOrders(apiOrders);
          setSelectedOrderCode((prev) =>
            apiOrders.some((o) => o.code === prev) ? prev : apiOrders[0].code
          );
        }
      })
      .catch(() => {
        if (active) setApiStatus('offline');
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // ignore quota error
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STOCK_STORAGE_KEY, JSON.stringify(stockMap));
    } catch {
      // ignore quota error
    }
  }, [stockMap]);

  const pricing = useMemo(() => {
    const size = SIZE_OPTIONS.find((s) => s.id === config.sizeId) || SIZE_OPTIONS[1];
    const sponge = SPONGE_OPTIONS.find((s) => s.id === config.spongeId) || SPONGE_OPTIONS[0];
    const filling = FILLING_OPTIONS.find((f) => f.id === config.fillingId) || FILLING_OPTIONS[0];
    const frosting = FROSTING_OPTIONS.find((f) => f.id === config.frostingId) || FROSTING_OPTIONS[0];
    const extrasTotal = EXTRAS_OPTIONS.filter((e) =>
      config.extrasIds.includes(e.id)
    ).reduce((sum, item) => sum + item.price, 0);

    const total = size.basePrice + sponge.price + filling.price + frosting.price + extrasTotal;
    const deposit = Math.round(total * 0.5);
    return { total, deposit, extrasTotal };
  }, [config]);

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenCustomCheckout = () => {
    const size = SIZE_OPTIONS.find((s) => s.id === config.sizeId) || SIZE_OPTIONS[1];
    const sponge = SPONGE_OPTIONS.find((s) => s.id === config.spongeId) || SPONGE_OPTIONS[0];
    const filling = FILLING_OPTIONS.find((f) => f.id === config.fillingId) || FILLING_OPTIONS[0];
    const frosting = FROSTING_OPTIONS.find((f) => f.id === config.frostingId) || FROSTING_OPTIONS[0];
    const extrasLabels = EXTRAS_OPTIONS.filter((e) =>
      config.extrasIds.includes(e.id)
    ).map((e) => e.label);
    const slot =
      DELIVERY_SLOTS.find((s) => s.id === config.deliverySlotId) || DELIVERY_SLOTS[0];

    setCheckoutDraft({
      orderType: 'custom',
      title: `Torta a la medida · ${size.label}`,
      totalPrice: pricing.total,
      deliveryDate: config.deliveryDate,
      deliverySlot: slot.label,
      dedication: config.dedication,
      specs: {
        sizeId: size.id,
        sizeLabel: size.label,
        spongeId: sponge.id,
        spongeLabel: sponge.label,
        fillingId: filling.id,
        fillingLabel: filling.label,
        frostingId: frosting.id,
        frostingLabel: frosting.label,
        extrasIds: [...config.extrasIds],
        extrasLabels,
      },
    });
  };

  const handleReserveReadyCake = (cake) => {
    const remaining = stockMap[cake.id] ?? cake.stock ?? cake.initialStock;
    if (remaining <= 0) return;

    setCheckoutDraft({
      orderType: 'ready',
      readyCakeId: cake.id,
      title: cake.name,
      totalPrice: cake.price,
      deliveryDate: '',
      deliverySlot: '',
      dedication: '',
      specs: cake.specs,
    });
  };

  const handleConfirmOrder = async (orderPayload) => {
    try {
      const response = await apiCreateOrder(orderPayload);
      setApiStatus('online');
      const created = response.order;
      setOrders((prev) => [created, ...prev.filter((o) => o.code !== created.code)]);
      setSelectedOrderCode(created.code);
      if (Array.isArray(response.readyCakes) && response.readyCakes.length > 0) {
        setReadyCakes(response.readyCakes);
        setStockMap(buildDefaultStockMap(response.readyCakes));
      }
      return created;
    } catch (err) {
      // Surface real HTTP validation / out-of-stock errors from backend
      if (err && (err.status === 400 || err.status === 409)) {
        throw err;
      }
      // Graceful localStorage fallback when API server is offline
      setApiStatus('offline');
      const code = generateTrackingCode(orders);
      const nowTime = new Date().toLocaleTimeString('es-CL', {
        hour: '2-digit',
        minute: '2-digit',
      });

      const newOrder = {
        ...orderPayload,
        code,
        status: 'Recibido',
        createdAt: `Hoy · ${nowTime}`,
      };

      setOrders((prev) => [newOrder, ...prev]);
      setSelectedOrderCode(code);

      if (orderPayload.orderType === 'ready' && orderPayload.readyCakeId) {
        setStockMap((prev) => ({
          ...prev,
          [orderPayload.readyCakeId]: Math.max(
            0,
            (prev[orderPayload.readyCakeId] ?? 1) - 1
          ),
        }));
      }

      return newOrder;
    }
  };

  const handleUpdateOrderStatus = async (code, newStatus) => {
    const canonicalLabel = statusToLabel(newStatus);
    setOrders((prev) =>
      prev.map((order) =>
        order.code === code ? { ...order, status: canonicalLabel } : order
      )
    );

    try {
      const res = await apiUpdateOrderStatus(code, canonicalLabel);
      setApiStatus('online');
      if (res?.order) {
        setOrders((prev) =>
          prev.map((order) => (order.code === code ? res.order : order))
        );
      }
    } catch {
      setApiStatus('offline');
      // keep optimistic localStorage update when API is offline
    }
  };

  const handleResetDemo = async () => {
    try {
      const res = await apiResetDemo();
      setApiStatus('online');
      if (Array.isArray(res.readyCakes) && res.readyCakes.length > 0) {
        setReadyCakes(res.readyCakes);
        setStockMap(buildDefaultStockMap(res.readyCakes));
      }
      if (Array.isArray(res.orders) && res.orders.length > 0) {
        setOrders(res.orders);
        setSelectedOrderCode(res.orders[0].code);
      }
    } catch {
      setApiStatus('offline');
      const seededOrders = createSeedOrders();
      setReadyCakes(READY_TODAY_CAKES);
      setStockMap(buildDefaultStockMap(READY_TODAY_CAKES));
      setOrders(seededOrders);
      setSelectedOrderCode(seededOrders[0].code);
    }
  };

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand-mark" aria-label="Dulce Horno Inicio">
            <span className="brand-emblem" aria-hidden="true">
              <svg viewBox="0 0 32 32" width="28" height="28">
                <rect x="4" y="16" width="24" height="11" rx="3" fill="#C96A5B" />
                <path
                  d="M3 15c0-2 2-3.5 4.5-3.5h17c2.5 0 4.5 1.5 4.5 3.5v2.5c-1.8 0-3 1.4-4.5 1.4s-2.7-1.4-4.5-1.4-2.8 1.4-4.5 1.4-2.8-1.4-4.5-1.4-2.7 1.4-4.5 1.4-2.7-1.4-4.5-1.4V15Z"
                  fill="#4A2C2A"
                />
                <circle cx="16" cy="8" r="3.4" fill="#C96A5B" />
              </svg>
            </span>
            <span className="brand-text">
              <strong>Dulce Horno</strong>
              <small>Pastelería Artesanal</small>
            </span>
          </a>

          <nav className="site-nav" aria-label="Navegación principal">
            <a href="#tortas-hoy">Tortas de hoy</a>
            <a href="#configurador">Arma tu torta</a>
            <a href="#seguimiento">Seguimiento ({orders.length})</a>
          </nav>

          <div className="header-actions-group">
            {apiStatus === 'offline' && (
              <span
                className="db-status-pill db-status-pill--offline"
                title="Guardando reservas localmente en este navegador"
              >
                <span className="db-dot" aria-hidden="true" />
                Modo demo (sin servidor)
              </span>
            )}
            <button
              type="button"
              className="btn btn-primary btn-sm header-cta"
              onClick={() => scrollToSection('configurador')}
            >
              Pedir a medida
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        <HeroAndReadySection
          readyCakes={readyCakes}
          stockMap={stockMap}
          onStartCustom={() => scrollToSection('configurador')}
          onReserveReady={handleReserveReadyCake}
          onGoToTracking={() => scrollToSection('seguimiento')}
        />

        <CakeConfigurator
          config={config}
          setConfig={setConfig}
          pricing={pricing}
          onCheckoutCustom={handleOpenCustomCheckout}
        />

        <OrderTrackingSection
          orders={orders}
          selectedCode={selectedOrderCode}
          onSelectCode={setSelectedOrderCode}
          onUpdateStatus={handleUpdateOrderStatus}
          onResetDemo={handleResetDemo}
          dbConnected={dbConnected}
        />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <strong>Dulce Horno</strong>
            <p>
              Obrador de repostería artesanal bajo pedido · Barrio Lastarria · Martes a
              domingo 09:30 – 19:30.
            </p>
          </div>
          <div className="footer-right">
            {apiStatus === 'offline' && (
              <span className="db-status-pill db-status-pill--offline db-status-pill--footer">
                <span className="db-dot" aria-hidden="true" />
                Modo demo (sin servidor)
              </span>
            )}
            <span className="demo-badge">Demo interactiva · Mejora tu local</span>
          </div>
        </div>
      </footer>

      <CheckoutDialog
        draft={checkoutDraft}
        onClose={() => setCheckoutDraft(null)}
        onConfirmOrder={handleConfirmOrder}
        onGoToOrder={(code) => {
          setSelectedOrderCode(code);
          scrollToSection('seguimiento');
        }}
      />
    </div>
  );
}
