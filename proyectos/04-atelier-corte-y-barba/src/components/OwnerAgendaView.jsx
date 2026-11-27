import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Database,
  RotateCcw,
  Scissors,
  User,
} from 'lucide-react';
import {
  REAL_BARBERS,
  formatCurrency,
  formatDateLong,
  getLocalDateISO,
} from '../data/atelierData.js';
import { sortAppointmentsChronologically } from '../utils/storage.js';

const STATUS_OPTIONS = ['Confirmada', 'En silla', 'Completada'];

export default function OwnerAgendaView({
  appointments,
  apiStatus = 'checking',
  onUpdateStatus,
  onResetDemo,
  onBackToClient,
  onInspectPass,
}) {
  const todayIso = getLocalDateISO(0);
  const tomorrowIso = getLocalDateISO(1);
  const [dateFilter, setDateFilter] = useState('today');
  const [barberFilter, setBarberFilter] = useState('all');

  const filteredAppointments = useMemo(() => {
    const sorted = sortAppointmentsChronologically(appointments);
    return sorted.filter((appt) => {
      if (dateFilter === 'today' && appt.date !== todayIso) return false;
      if (dateFilter === 'tomorrow' && appt.date !== tomorrowIso) return false;
      if (barberFilter !== 'all' && appt.barberId !== barberFilter) return false;
      return true;
    });
  }, [appointments, dateFilter, barberFilter, todayIso, tomorrowIso]);

  const metrics = useMemo(() => {
    const total = filteredAppointments.length;
    const inChair = filteredAppointments.filter((a) => a.status === 'En silla').length;
    const completed = filteredAppointments.filter((a) => a.status === 'Completada').length;
    const revenue = filteredAppointments.reduce((acc, a) => acc + (a.totalPrice || 0), 0);
    return { total, inChair, completed, revenue };
  }, [filteredAppointments]);

  return (
    <section className="section-dark owner-agenda-section">
      <div className="container">
        <div className="owner-top-bar">
          <div>
            <div className="owner-eyebrow-row">
              <p className="eyebrow">Panel operativo · Demo Dueño</p>
              {apiStatus === 'online' && (
                <span className="db-status-pill">
                  <span className="db-status-dot" aria-hidden="true" />
                  <Database size={12} aria-hidden="true" />
                  <span>BD SQLite conectada</span>
                </span>
              )}
              {apiStatus === 'offline' && (
                <span className="db-status-pill db-status-pill-demo">
                  <span className="db-status-dot db-status-dot-demo" aria-hidden="true" />
                  <span>Modo demo (sin servidor)</span>
                </span>
              )}
            </div>
            <h2 className="owner-heading">Agenda del día</h2>
            <p className="section-subtitle section-subtitle-light">
              Seguimiento cronológico de turnos confirmados, control de estado en sillón y
              sincronización instantánea con el motor de reservas.
            </p>
          </div>

          <div className="owner-top-actions">
            <button type="button" className="btn btn-outline-light btn-sm" onClick={onResetDemo}>
              <RotateCcw size={14} aria-hidden="true" />
              <span>Restablecer demo</span>
            </button>
            <button type="button" className="btn btn-brass btn-sm" onClick={onBackToClient}>
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Volver al sitio cliente</span>
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="owner-kpi-grid">
          <article className="kpi-card">
            <span className="kpi-label">Turnos visibles</span>
            <strong className="kpi-value">{metrics.total}</strong>
            <span className="kpi-sub">Orden cronológico</span>
          </article>
          <article className="kpi-card">
            <span className="kpi-label">En silla ahora</span>
            <strong className="kpi-value kpi-brass">{metrics.inChair}</strong>
            <span className="kpi-sub">Atención en curso</span>
          </article>
          <article className="kpi-card">
            <span className="kpi-label">Completados</span>
            <strong className="kpi-value">{metrics.completed}</strong>
            <span className="kpi-sub">Finalizados hoy</span>
          </article>
          <article className="kpi-card">
            <span className="kpi-label">Facturación proyectada</span>
            <strong className="kpi-value">{formatCurrency(metrics.revenue)}</strong>
            <span className="kpi-sub">Incluye señas y local</span>
          </article>
        </div>

        {/* Filters */}
        <div className="owner-filters-bar">
          <div className="owner-date-tabs" role="group" aria-label="Filtrar agenda por fecha">
            <button
              type="button"
              className={`pill-dark ${dateFilter === 'today' ? 'is-active' : ''}`}
              onClick={() => setDateFilter('today')}
              aria-pressed={dateFilter === 'today'}
            >
              Hoy ({appointments.filter((a) => a.date === todayIso).length})
            </button>
            <button
              type="button"
              className={`pill-dark ${dateFilter === 'tomorrow' ? 'is-active' : ''}`}
              onClick={() => setDateFilter('tomorrow')}
              aria-pressed={dateFilter === 'tomorrow'}
            >
              Mañana ({appointments.filter((a) => a.date === tomorrowIso).length})
            </button>
            <button
              type="button"
              className={`pill-dark ${dateFilter === 'all' ? 'is-active' : ''}`}
              onClick={() => setDateFilter('all')}
              aria-pressed={dateFilter === 'all'}
            >
              Todos los días ({appointments.length})
            </button>
          </div>

          <div className="owner-barber-filter">
            <label htmlFor="owner-barber-select">Barbero:</label>
            <select
              id="owner-barber-select"
              value={barberFilter}
              onChange={(e) => setBarberFilter(e.target.value)}
            >
              <option value="all">Todos los barberos</option>
              {REAL_BARBERS.map((barber) => (
                <option key={barber.id} value={barber.id}>
                  {barber.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Chronological Agenda List */}
        {filteredAppointments.length === 0 ? (
          <div className="owner-empty-state">
            <Calendar size={28} aria-hidden="true" />
            <h3>No hay turnos para este filtro</h3>
            <p>
              Cambiá a “Todos los días” o creá una reserva nueva desde el sitio cliente para verla
              aparecer acá al instante.
            </p>
          </div>
        ) : (
          <div className="agenda-timeline">
            {filteredAppointments.map((appt) => {
              const statusSlug = appt.status.toLowerCase().replace(/\s+/g, '-');
              return (
                <article key={appt.id} className={`agenda-item status-border-${statusSlug}`}>
                  <div className="agenda-time-col">
                    <strong className="agenda-hour">{appt.time} hs</strong>
                    <span className="agenda-duration">
                      <Clock size={13} aria-hidden="true" /> {appt.totalDuration} min
                    </span>
                    <span className="agenda-date-tag">{formatDateLong(appt.date)}</span>
                  </div>

                  <div className="agenda-main-col">
                    <div className="agenda-client-row">
                      <span className="agenda-code">{appt.code}</span>
                      <h3>{appt.clientName}</h3>
                      <span className="agenda-phone">{appt.clientPhone}</span>
                    </div>

                    <div className="agenda-services-row">
                      <Scissors size={14} aria-hidden="true" />
                      <span>{appt.servicesSummary.join(' · ')}</span>
                    </div>

                    <div className="agenda-meta-row">
                      <span>
                        <User size={13} aria-hidden="true" /> {appt.barberName}
                      </span>
                      <span>
                        {appt.paymentMethod === 'deposit'
                          ? `Seña 30% (${formatCurrency(appt.depositAmount)}) · Total ${formatCurrency(
                              appt.totalPrice
                            )}`
                          : `Pago en local · ${formatCurrency(appt.totalPrice)}`}
                      </span>
                      {appt.notes && <span className="agenda-note">Nota: {appt.notes}</span>}
                    </div>
                  </div>

                  <div className="agenda-controls-col">
                    <div
                      className="status-segmented"
                      role="group"
                      aria-label={`Estado del turno ${appt.code}`}
                    >
                      {STATUS_OPTIONS.map((statusOption) => {
                        const active = appt.status === statusOption;
                        return (
                          <button
                            key={statusOption}
                            type="button"
                            className={`status-btn ${active ? 'is-active' : ''}`}
                            aria-pressed={active}
                            onClick={() => onUpdateStatus(appt.id, statusOption)}
                          >
                            {active && <CheckCircle2 size={13} aria-hidden="true" />}
                            <span>{statusOption}</span>
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      className="btn-link-subtle agenda-pass-btn"
                      onClick={() => onInspectPass(appt)}
                    >
                      Ver Pase de Cita
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
