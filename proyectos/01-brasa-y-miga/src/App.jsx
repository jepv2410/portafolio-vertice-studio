import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createOrder, fetchHealth, fetchMenu } from './api/client.js';
import { CartBar } from './components/CartBar.jsx';
import { CartModal } from './components/CartModal.jsx';
import { CategoryBar } from './components/CategoryBar.jsx';
import { CustomizeModal } from './components/CustomizeModal.jsx';
import { Footer } from './components/Footer.jsx';
import { Header } from './components/Header.jsx';
import { ChiliIcon, CloseIcon, LeafIcon, SearchIcon, StarIcon } from './components/Icons.jsx';
import { ProductCard } from './components/ProductCard.jsx';
import {
  buildWhatsAppOrderText,
  CATEGORIES,
  FILTER_CHIPS,
  generateTicketCode,
  getPaymentLabel,
  MENU_ITEMS,
  RESTAURANT,
} from './data/menu.js';

function getCustomizationKey(item) {
  const extraIds = [...(item.extras || [])].map((e) => e.id).sort().join(',');
  const removedSorted = [...(item.removed || [])].sort().join(',');
  return `${item.productId}|${item.doneness || ''}|${removedSorted}|${extraIds}|${(item.notes || '').trim().toLowerCase()}`;
}

export default function App() {
  const [menuItems, setMenuItems] = useState(MENU_ITEMS);
  const [dbStatus, setDbStatus] = useState({ checked: false, connected: false, ordersCount: 0 });
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState({
    bestSeller: false,
    spicy: false,
    vegetarian: false,
  });
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0].id);
  const [cart, setCart] = useState([]);
  const [customizingProduct, setCustomizingProduct] = useState(null);
  const [editingCartItem, setEditingCartItem] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [confirmedTicket, setConfirmedTicket] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage('');
    }, 3200);
  }, []);

  useEffect(() => {
    let active = true;

    async function hydrateFromApi() {
      try {
        const [healthData, menuData] = await Promise.all([fetchHealth(), fetchMenu()]);
        if (!active) return;

        if (Array.isArray(menuData?.items) && menuData.items.length > 0) {
          setMenuItems(menuData.items);
        }
        setDbStatus({
          checked: true,
          connected: healthData?.status === 'ok',
          ordersCount: Number(healthData?.ordersCount ?? 0),
        });
      } catch {
        if (!active) return;
        setDbStatus({ checked: true, connected: false, ordersCount: 0 });
      }
    }

    hydrateFromApi();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    activeFilters.bestSeller ||
    activeFilters.spicy ||
    activeFilters.vegetarian;

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return menuItems.filter((item) => {
      if (activeFilters.bestSeller && !item.bestSeller) return false;
      if (activeFilters.spicy && !item.spicy) return false;
      if (activeFilters.vegetarian && !item.vegetarian) return false;
      if (!q) return true;

      const haystack = [
        item.name,
        item.description,
        ...item.removable,
        ...item.extras.map((ex) => ex.name),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [menuItems, searchQuery, activeFilters]);

  const itemsByCategory = useMemo(() => {
    const map = {};
    CATEGORIES.forEach((cat) => {
      map[cat.id] = [];
    });
    filteredItems.forEach((item) => {
      if (map[item.category]) {
        map[item.category].push(item);
      }
    });
    return map;
  }, [filteredItems]);

  const countsByCategory = useMemo(() => {
    const counts = {};
    CATEGORIES.forEach((cat) => {
      counts[cat.id] = itemsByCategory[cat.id]?.length ?? 0;
    });
    return counts;
  }, [itemsByCategory]);

  // Track visible category while scrolling
  useEffect(() => {
    const sections = CATEGORIES.map((cat) => document.getElementById(`cat-${cat.id}`)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          const id = visible[0].target.id.replace('cat-', '');
          setActiveCategory(id);
        }
      },
      { rootMargin: '-88px 0px -60% 0px', threshold: 0.05 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [filteredItems]);

  function handleSelectCategory(categoryId) {
    setActiveCategory(categoryId);

    const scrollToSection = () => {
      const target = document.getElementById(`cat-${categoryId}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if ((countsByCategory[categoryId] ?? 0) === 0 && hasActiveFilters) {
      setSearchQuery('');
      setActiveFilters({ bestSeller: false, spicy: false, vegetarian: false });
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(scrollToSection);
      });
      return;
    }

    scrollToSection();
  }

  function toggleFilter(filterId) {
    setActiveFilters((prev) => ({ ...prev, [filterId]: !prev[filterId] }));
  }

  function clearAllFilters() {
    setSearchQuery('');
    setActiveFilters({ bestSeller: false, spicy: false, vegetarian: false });
  }

  const quantityByProductId = useMemo(() => {
    const map = {};
    cart.forEach((item) => {
      map[item.productId] = (map[item.productId] || 0) + item.quantity;
    });
    return map;
  }, [cart]);

  const totalItems = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cart]
  );

  function handleOpenCustomize(product) {
    setEditingCartItem(null);
    setCustomizingProduct(product);
  }

  function handleSaveCustomization(payload) {
    setConfirmedTicket(null);
    setCart((prev) => {
      if (payload.lineId) {
        return prev.map((line) => (line.lineId === payload.lineId ? payload : line));
      }

      const nextKey = getCustomizationKey(payload);
      const existing = prev.find((line) => getCustomizationKey(line) === nextKey);
      if (existing) {
        return prev.map((line) =>
          line.lineId === existing.lineId
            ? { ...line, quantity: line.quantity + payload.quantity }
            : line
        );
      }

      const lineId = `line-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      return [...prev, { ...payload, lineId }];
    });

    const wasEditing = Boolean(payload.lineId);
    setCustomizingProduct(null);
    setEditingCartItem(null);
    showToast(wasEditing ? `Actualizado: ${payload.name}` : `Agregado: ${payload.name}`);
  }

  function handleUpdateQty(lineId, nextQty) {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((item) => item.lineId !== lineId));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.lineId === lineId ? { ...item, quantity: Math.min(20, nextQty) } : item))
    );
  }

  function handleRemoveItem(lineId) {
    setCart((prev) => prev.filter((item) => item.lineId !== lineId));
  }

  function handleEditCartItem(cartItem) {
    const product = menuItems.find((p) => p.id === cartItem.productId);
    if (!product) return;
    setIsCartOpen(false);
    setEditingCartItem(cartItem);
    setCustomizingProduct(product);
  }

  async function handleConfirmOrder(orderPayload) {
    try {
      const response = await createOrder({
        customerName: orderPayload.customerName,
        customerPhone: orderPayload.customerPhone,
        customerAddress: orderPayload.customerAddress,
        deliveryMode: orderPayload.deliveryMode,
        paymentMethod: orderPayload.paymentMethod,
        items: orderPayload.items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          doneness: item.doneness,
          removed: item.removed,
          extras: item.extras.map((ex) => ({ id: ex.id })),
          notes: item.notes,
        })),
      });

      const savedOrder = response.order;
      setDbStatus({
        checked: true,
        connected: true,
        ordersCount: Number(response.totalOrders ?? dbStatus.ordersCount + 1),
      });
      setConfirmedTicket({
        ticketCode: savedOrder.ticketCode,
        createdAt: savedOrder.createdAt,
        eta: savedOrder.eta,
        deliveryMode: savedOrder.deliveryMode,
        customerName: savedOrder.customerName,
        customerAddress: savedOrder.customerAddress,
        paymentLabel: savedOrder.paymentLabel,
        total: savedOrder.total,
        whatsappText: savedOrder.whatsappText,
        persisted: true,
      });
      showToast(`Ticket ${savedOrder.ticketCode} registrado.`);
    } catch (err) {
      if (err?.isValidation) {
        throw err;
      }

      // Graceful local fallback when API is offline
      const ticketCode = generateTicketCode();
      const whatsappText = buildWhatsAppOrderText({
        ticketCode,
        items: orderPayload.items,
        deliveryMode: orderPayload.deliveryMode,
        customerName: orderPayload.customerName,
        customerPhone: orderPayload.customerPhone,
        customerAddress: orderPayload.customerAddress,
        paymentMethod: orderPayload.paymentMethod,
        subtotal: orderPayload.subtotal,
        deliveryFee: orderPayload.deliveryFee,
        total: orderPayload.total,
      });

      setDbStatus((prev) => ({ ...prev, checked: true, connected: false }));
      setConfirmedTicket({
        ticketCode,
        createdAt: new Date().toLocaleTimeString('es-VE', { hour: '2-digit', minute: '2-digit' }),
        eta:
          orderPayload.deliveryMode === 'delivery'
            ? RESTAURANT.deliveryEta
            : RESTAURANT.pickupEta,
        deliveryMode: orderPayload.deliveryMode,
        customerName: orderPayload.customerName,
        customerAddress: orderPayload.customerAddress,
        paymentLabel: getPaymentLabel(orderPayload.paymentMethod),
        total: orderPayload.total,
        whatsappText,
        persisted: false,
      });
      showToast(`Ticket ${ticketCode} generado en modo demo (sin servidor).`);
    }
  }

  function handleStartNewOrder() {
    setCart([]);
    setConfirmedTicket(null);
    setIsCartOpen(false);
    showToast('Listo para un nuevo pedido.');
  }

  return (
    <div className="app-shell">
      <Header onToast={showToast} dbStatus={dbStatus} />

      <CategoryBar
        activeCategory={activeCategory}
        countsByCategory={countsByCategory}
        onSelectCategory={handleSelectCategory}
      />

      <main className="main-content">
        <div className="container">
          <section className="controls-panel" aria-label="Buscar y filtrar platos">
            <div className="search-wrap">
              <label htmlFor="menu-search" className="sr-only">
                Buscar hamburguesas, combos o ingredientes
              </label>
              <span className="search-icon">
                <SearchIcon size={17} />
              </span>
              <input
                id="menu-search"
                type="search"
                className="search-input"
                placeholder="Buscar hamburguesa, jalapeño, brownie..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear"
                  aria-label="Limpiar búsqueda"
                  onClick={() => setSearchQuery('')}
                >
                  <CloseIcon size={16} />
                </button>
              )}
            </div>

            <div className="filter-chips" role="group" aria-label="Filtros rápidos">
              {FILTER_CHIPS.map((chip) => {
                const pressed = activeFilters[chip.id];
                return (
                  <button
                    key={chip.id}
                    type="button"
                    className="filter-chip"
                    aria-pressed={pressed}
                    onClick={() => toggleFilter(chip.id)}
                  >
                    {chip.id === 'bestSeller' && <StarIcon size={13} />}
                    {chip.id === 'spicy' && <ChiliIcon size={13} />}
                    {chip.id === 'vegetarian' && <LeafIcon size={13} />}
                    <span>{chip.label}</span>
                  </button>
                );
              })}

              {hasActiveFilters && (
                <button type="button" className="clear-filters-btn" onClick={clearAllFilters}>
                  Limpiar filtros
                </button>
              )}
            </div>
          </section>

          {filteredItems.length === 0 ? (
            <div className="empty-state">
              <h2>No encontramos platos con ese filtro</h2>
              <p>Prueba otra palabra clave o desactiva alguno de los filtros activos.</p>
              <button type="button" className="add-btn" onClick={clearAllFilters}>
                Ver menú completo
              </button>
            </div>
          ) : (
            CATEGORIES.map((category) => {
              const items = itemsByCategory[category.id];
              if (!items || items.length === 0) return null;

              return (
                <section
                  key={category.id}
                  id={`cat-${category.id}`}
                  className="menu-section"
                  aria-labelledby={`heading-${category.id}`}
                >
                  <div className="section-head">
                    <div>
                      <h2 id={`heading-${category.id}`} className="section-title">
                        {category.label}
                      </h2>
                      <p className="section-sub">{category.subtitle}</p>
                    </div>
                  </div>

                  <div className="product-grid">
                    {items.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        quantityInCart={quantityByProductId[product.id] || 0}
                        onCustomize={handleOpenCustomize}
                      />
                    ))}
                  </div>
                </section>
              );
            })
          )}
        </div>
      </main>

      <Footer />

      <CartBar totalItems={totalItems} subtotal={subtotal} onOpenCart={() => setIsCartOpen(true)} />

      <CustomizeModal
        product={customizingProduct}
        editingItem={editingCartItem}
        onClose={() => {
          setCustomizingProduct(null);
          setEditingCartItem(null);
        }}
        onSave={handleSaveCustomization}
      />

      <CartModal
        isOpen={isCartOpen}
        cart={cart}
        subtotal={subtotal}
        confirmedTicket={confirmedTicket}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onEditItem={handleEditCartItem}
        onConfirmOrder={handleConfirmOrder}
        onStartNewOrder={handleStartNewOrder}
        onToast={showToast}
      />

      <div className="toast-region" role="status" aria-live="polite" aria-atomic="true">
        {toastMessage && <div className="toast">{toastMessage}</div>}
      </div>
    </div>
  );
}
