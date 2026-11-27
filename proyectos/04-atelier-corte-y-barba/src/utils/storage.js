import {
  REAL_BARBERS,
  buildSeedAppointments,
  timeToMinutes,
} from '../data/atelierData.js';

const STORAGE_KEY = 'atelier_corte_barba_appointments_v1';

export function loadAppointments() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeded = buildSeedAppointments();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      const seeded = buildSeedAppointments();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    }
    return parsed;
  } catch {
    return buildSeedAppointments();
  }
}

export function saveAppointments(appointments) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
  } catch {
    // Storage quota or restricted mode fallback
  }
}

export function resetDemoAppointments() {
  const seeded = buildSeedAppointments();
  saveAppointments(seeded);
  return seeded;
}

export function generateNextCode(appointments) {
  let maxNumber = 203;
  for (const appt of appointments) {
    const match = /^ACB-(\d+)$/.exec(appt.code || '');
    if (match) {
      const num = Number(match[1]);
      if (num > maxNumber) maxNumber = num;
    }
  }
  return `ACB-${maxNumber + 1}`;
}

function rangesOverlap(startA, durationA, startB, durationB) {
  const endA = startA + durationA;
  const endB = startB + durationB;
  return startA < endB && startB < endA;
}

export function isBarberBusyAt(appointments, date, time, duration, barberId) {
  const candidateStart = timeToMinutes(time);
  const effectiveDuration = Math.max(duration || 30, 30);

  return appointments.some((appt) => {
    if (appt.date !== date) return false;
    if (appt.barberId !== barberId) return false;
    const apptStart = timeToMinutes(appt.time);
    return rangesOverlap(candidateStart, effectiveDuration, apptStart, appt.totalDuration || 30);
  });
}

export function getAvailableBarbersForSlot(appointments, date, time, duration) {
  return REAL_BARBERS.filter(
    (barber) => !isBarberBusyAt(appointments, date, time, duration, barber.id)
  );
}

export function isSlotBlocked(appointments, date, time, duration, selectedBarberId) {
  if (selectedBarberId === 'any') {
    return getAvailableBarbersForSlot(appointments, date, time, duration).length === 0;
  }
  return isBarberBusyAt(appointments, date, time, duration, selectedBarberId);
}

export function sortAppointmentsChronologically(appointments) {
  return [...appointments].sort((a, b) => {
    if (a.date !== b.date) return a.date.localeCompare(b.date);
    return timeToMinutes(a.time) - timeToMinutes(b.time);
  });
}
