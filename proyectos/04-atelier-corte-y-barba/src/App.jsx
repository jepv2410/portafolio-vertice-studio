import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import ServiceCatalog from './components/ServiceCatalog.jsx';
import BookingFlow from './components/BookingFlow.jsx';
import GallerySection from './components/GallerySection.jsx';
import ReviewsSection from './components/ReviewsSection.jsx';
import LocationSection from './components/LocationSection.jsx';
import AppointmentPassDialog from './components/AppointmentPassDialog.jsx';
import OwnerAgendaView from './components/OwnerAgendaView.jsx';
import Footer from './components/Footer.jsx';
import {
  BARBERS,
  SERVICES,
  TIME_SLOTS,
  getLocalDateISO,
} from './data/atelierData.js';
import {
  generateNextCode,
  getAvailableBarbersForSlot,
  isSlotBlocked,
  loadAppointments,
  resetDemoAppointments,
  saveAppointments,
} from './utils/storage.js';
import {
  checkApiHealth,
  createAppointmentApi,
  fetchAppointments,
  fetchCatalog,
  resetAppointmentsApi,
  updateAppointmentStatusApi,
} from './utils/api.js';

export default function App() {
  const [activeView, setActiveView] = useState('client');
  const [services, setServices] = useState(SERVICES);
  const [barbers, setBarbers] = useState(BARBERS);
  const [appointments, setAppointments] = useState(() => loadAppointments());
  const [selectedServiceIds, setSelectedServiceIds] = useState(['combo-atelier']);
  const [activePass, setActivePass] = useState(null);
  const [apiStatus, setApiStatus] = useState('checking');
  const apiConnected = apiStatus === 'online';

  useEffect(() => {
    saveAppointments(appointments);
  }, [appointments]);

  useEffect(() => {
    let active = true;

    async function hydrateFromApi() {
      try {
        await checkApiHealth();
        const [catalogData, serverAppointments] = await Promise.all([
          fetchCatalog(),
          fetchAppointments(),
        ]);
        if (!active) return;

        if (Array.isArray(catalogData?.services) && catalogData.services.length > 0) {
          setServices(catalogData.services);
        }
        if (Array.isArray(catalogData?.barbers) && catalogData.barbers.length > 0) {
          const anyOption = BARBERS[0];
          setBarbers([anyOption, ...catalogData.barbers]);
        }
        if (Array.isArray(serverAppointments)) {
          setAppointments(serverAppointments);
        }
        setApiStatus('online');
      } catch {
        if (active) {
          setApiStatus('offline');
        }
      }
    }

    hydrateFromApi();
    return () => {
      active = false;
    };
  }, []);

  const todayIso = getLocalDateISO(0);

  const todayCount = useMemo(
    () => appointments.filter((appt) => appt.date === todayIso).length,
    [appointments, todayIso]
  );

  const nextAvailableLabel = useMemo(() => {
    const firstFree = TIME_SLOTS.find(
      (slot) => !isSlotBlocked(appointments, todayIso, slot, 30, 'any')
    );
    return firstFree ? `Hoy · ${firstFree} hs` : 'Mañana · 10:00 hs';
  }, [appointments, todayIso]);

  const handleToggleService = (serviceId) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const scrollToBooking = () => {
    if (activeView !== 'client') {
      setActiveView('client');
      window.setTimeout(() => {
        document.getElementById('reservar')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    document.getElementById('reservar')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleConfirmBooking = async (bookingPayload) => {
    if (apiConnected) {
      try {
        const created = await createAppointmentApi({
          date: bookingPayload.date,
          time: bookingPayload.time,
          barberId: bookingPayload.requestedBarberId || bookingPayload.barberId,
          serviceIds: bookingPayload.serviceIds,
          paymentMethod: bookingPayload.paymentMethod,
          clientName: bookingPayload.clientName,
          clientPhone: bookingPayload.clientPhone,
          clientEmail: bookingPayload.clientEmail,
          notes: bookingPayload.notes,
        });

        setAppointments((prev) => [...prev, created]);
        setActivePass(created);
        return { ok: true };
      } catch (err) {
        if (err.isConflict || err.status === 400) {
          try {
            const refreshed = await fetchAppointments();
            setAppointments(refreshed);
          } catch {
            // Keep existing local snapshot if refresh fails
          }
          return {
            ok: false,
            conflict: Boolean(err.isConflict),
            error:
              err.message ||
              'Ese horario acaba de ser reservado. Elegí otro turno disponible.',
          };
        }
        // Network/API down: gracefully degrade to localStorage fallback
        setApiStatus('offline');
      }
    }

    // Local fallback when API is offline
    const effectiveDuration = Math.max(bookingPayload.totalDuration || 30, 30);
    let resolvedBarberId = bookingPayload.barberId;
    let resolvedBarberName = bookingPayload.barberName;

    if (bookingPayload.requestedBarberId === 'any') {
      const freeBarbers = getAvailableBarbersForSlot(
        appointments,
        bookingPayload.date,
        bookingPayload.time,
        effectiveDuration
      );
      if (freeBarbers.length === 0) {
        return {
          ok: false,
          conflict: true,
          error: 'Ese horario se acaba de completar. Elegí otro turno disponible.',
        };
      }
      resolvedBarberId = freeBarbers[0].id;
      resolvedBarberName = freeBarbers[0].name;
    } else if (
      isSlotBlocked(
        appointments,
        bookingPayload.date,
        bookingPayload.time,
        effectiveDuration,
        resolvedBarberId
      )
    ) {
      return {
        ok: false,
        conflict: true,
        error: 'Ese horario ya está ocupado para el barbero elegido.',
      };
    }

    const code = generateNextCode(appointments);
    const newAppointment = {
      id: `appt-${Date.now()}`,
      code,
      status: 'Confirmada',
      createdAt: new Date().toISOString(),
      ...bookingPayload,
      barberId: resolvedBarberId,
      barberName: resolvedBarberName,
    };

    setAppointments((prev) => [...prev, newAppointment]);
    setActivePass(newAppointment);
    return { ok: true };
  };

  const handleUpdateStatus = async (appointmentId, nextStatus) => {
    const target = appointments.find((appt) => appt.id === appointmentId);
    setAppointments((prev) =>
      prev.map((appt) =>
        appt.id === appointmentId ? { ...appt, status: nextStatus } : appt
      )
    );

    if (apiConnected && target?.code) {
      try {
        const updated = await updateAppointmentStatusApi(target.code, nextStatus);
        setAppointments((prev) =>
          prev.map((appt) => (appt.code === updated.code ? updated : appt))
        );
      } catch (err) {
        if (!err.status) {
          setApiStatus('offline');
        }
      }
    }
  };

  const handleResetDemo = async () => {
    if (apiConnected) {
      try {
        const restored = await resetAppointmentsApi();
        setAppointments(restored);
        return;
      } catch {
        setApiStatus('offline');
      }
    }
    const restored = resetDemoAppointments();
    setAppointments(restored);
  };

  return (
    <div className="app-shell">
      <Header
        activeView={activeView}
        onChangeView={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        todayCount={todayCount}
        selectedServiceCount={selectedServiceIds.length}
        onJumpToBooking={scrollToBooking}
        apiStatus={apiStatus}
      />

      <main>
        {activeView === 'client' ? (
          <>
            <Hero
              nextAvailableLabel={nextAvailableLabel}
              onStartBooking={scrollToBooking}
            />
            <ServiceCatalog
              services={services}
              selectedServiceIds={selectedServiceIds}
              onToggleService={handleToggleService}
              onContinueToBooking={scrollToBooking}
            />
            <BookingFlow
              services={services}
              barbers={barbers}
              appointments={appointments}
              selectedServiceIds={selectedServiceIds}
              onToggleService={handleToggleService}
              onConfirmBooking={handleConfirmBooking}
            />
            <GallerySection />
            <ReviewsSection />
            <LocationSection />
          </>
        ) : (
          <OwnerAgendaView
            appointments={appointments}
            apiStatus={apiStatus}
            onUpdateStatus={handleUpdateStatus}
            onResetDemo={handleResetDemo}
            onBackToClient={() => {
              setActiveView('client');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onInspectPass={(appt) => setActivePass(appt)}
          />
        )}
      </main>

      <Footer
        onChangeView={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        apiStatus={apiStatus}
      />

      <AppointmentPassDialog
        appointment={activePass}
        onClose={() => setActivePass(null)}
        onOpenOwnerAgenda={() => {
          setActiveView('owner');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}
