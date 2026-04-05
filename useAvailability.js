// hooks/useAvailability.js
// Holt EINMALIG beim Laden die Verfügbarkeit für die nächsten 14 Tage
// Nur 3 Make-Credits pro Seitenaufruf statt 3 pro Klick!

import { useState, useEffect, useCallback } from "react";

const AVAILABILITY_WEBHOOK_URL =
  "https://hook.eu1.make.com/oqp2z9slf2xlnqlthtqcngs4krureaoo";

// ─── Arbeitszeiten-Konfiguration ─────────────────────────
const BUSINESS_HOURS = {
  1: { start: 8, end: 18 }, // Montag
  2: { start: 8, end: 18 }, // Dienstag
  3: { start: 8, end: 18 }, // Mittwoch
  4: { start: 8, end: 18 }, // Donnerstag
  5: { start: 8, end: 18 }, // Freitag
  6: { start: 9, end: 14 }, // Samstag
  0: null,                   // Sonntag = geschlossen
};

// ─── Hilfsfunktionen ─────────────────────────────────────

function formatDateISO(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getWorkingDays(count = 14) {
  const days = [];
  const today = new Date();
  let i = 1;
  while (days.length < count) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const dayOfWeek = d.getDay();
    if (BUSINESS_HOURS[dayOfWeek] !== null) {
      days.push(d);
    }
    i++;
  }
  return days;
}

/**
 * Berechnet freie Zeitslots für einen Tag basierend auf:
 * - Den Arbeitszeiten für den Wochentag
 * - Den belegten Zeiten aus Google Calendar
 * - Der gewünschten Dauer des Service
 *
 * @param {Date} date - Der Tag
 * @param {Array} busySlots - Array von { start, end } ISO-Strings
 * @param {number} durationMinutes - Dauer des Services in Minuten
 * @returns {Array} - Freie Zeitslots als { start: "08:00", end: "12:00" }
 */
function calculateFreeSlots(date, busySlots, durationMinutes) {
  const dayOfWeek = date.getDay();
  const hours = BUSINESS_HOURS[dayOfWeek];

  if (!hours) return []; // Geschlossen

  const dateStr = formatDateISO(date);
  const slots = [];

  // Alle belegten Zeiten für diesen Tag sammeln (in Minuten seit Mitternacht)
  const busyRanges = busySlots
    .filter((slot) => {
      const slotDate = slot.start.substring(0, 10);
      return slotDate === dateStr;
    })
    .map((slot) => {
      const startDate = new Date(slot.start);
      const endDate = new Date(slot.end);
      return {
        start: startDate.getHours() * 60 + startDate.getMinutes(),
        end: endDate.getHours() * 60 + endDate.getMinutes(),
      };
    })
    .sort((a, b) => a.start - b.start);

  // Freie Bereiche innerhalb der Arbeitszeiten finden
  let cursor = hours.start * 60; // Start der Arbeitszeit in Minuten
  const endOfDay = hours.end * 60;

  for (const busy of busyRanges) {
    // Gibt es zwischen cursor und dem Busy-Start genug Platz?
    if (busy.start > cursor) {
      const gapMinutes = busy.start - cursor;
      if (gapMinutes >= durationMinutes) {
        // In dieser Lücke können wir Slots generieren (im Stundentakt)
        let slotStart = cursor;
        while (slotStart + durationMinutes <= busy.start) {
          slots.push({
            start: minutesToTime(slotStart),
            end: minutesToTime(slotStart + durationMinutes),
          });
          slotStart += 60; // Nächster Slot eine Stunde später
        }
      }
    }
    // Cursor hinter den Busy-Block setzen
    cursor = Math.max(cursor, busy.end);
  }

  // Rest nach dem letzten Busy-Block bis Feierabend
  if (cursor < endOfDay) {
    let slotStart = cursor;
    while (slotStart + durationMinutes <= endOfDay) {
      slots.push({
        start: minutesToTime(slotStart),
        end: minutesToTime(slotStart + durationMinutes),
      });
      slotStart += 60;
    }
  }

  return slots;
}

function minutesToTime(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

// ─── Hook ────────────────────────────────────────────────

export function useAvailability() {
  const [busySlots, setBusySlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [workingDays] = useState(() => getWorkingDays(14));

  // Einmaliger Abruf beim Mount
  useEffect(() => {
    async function fetchAvailability() {
      try {
        const startDate = formatDateISO(workingDays[0]);
        const endDate = formatDateISO(workingDays[workingDays.length - 1]);

        const res = await fetch(AVAILABILITY_WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ startDate, endDate }),
        });

        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const data = await res.json();

        // Datenstruktur von Google Calendar Free/Busy parsen
        // Kann als Array oder direkt als Objekt kommen
        let busy = [];
        if (Array.isArray(data)) {
          // Make gibt es als Array zurück
          const entry = data[0];
          if (entry?.calendars) {
            const calKey = Object.keys(entry.calendars)[0];
            busy = entry.calendars[calKey]?.busy || [];
          }
        } else if (data?.calendars) {
          const calKey = Object.keys(data.calendars)[0];
          busy = data.calendars[calKey]?.busy || [];
        } else if (data?.busy) {
          busy = data.busy;
        }

        setBusySlots(busy);
      } catch (err) {
        console.error("Verfügbarkeitsabruf fehlgeschlagen:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchAvailability();
  }, [workingDays]);

  // Freie Slots für einen bestimmten Tag + Dauer berechnen
  const getFreeSlotsForDate = useCallback(
    (date, durationMinutes = 60) => {
      return calculateFreeSlots(date, busySlots, durationMinutes);
    },
    [busySlots]
  );

  return {
    loading,
    error,
    workingDays,
    busySlots,
    getFreeSlotsForDate,
    formatDateISO,
    BUSINESS_HOURS,
  };
}
