import { useState, useCallback } from "react";

const API_AVAILABILITY = "/api/availability";

// ─── Arbeitszeiten-Konfiguration ─────────────────────────
interface BusinessHours {
    start: number;
    end: number;
}

const BUSINESS_HOURS: Record<number, BusinessHours | null> = {
    1: { start: 8, end: 18 }, // Montag
    2: { start: 8, end: 18 }, // Dienstag
    3: { start: 8, end: 18 }, // Mittwoch
    4: { start: 8, end: 18 }, // Donnerstag
    5: { start: 8, end: 18 }, // Freitag
    6: { start: 9, end: 14 }, // Samstag
    0: null,                   // Sonntag = geschlossen
};

interface BusySlot {
    start: string;
    end: string;
}

interface TimeSlot {
    start: string;
    end: string;
}

// ─── Hilfsfunktionen ─────────────────────────────────────

function formatDateISO(date: Date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
}

function minutesToTime(minutes: number) {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function calculateFreeSlots(date: Date, busySlots: BusySlot[], durationMinutes: number) {
    const dayOfWeek = date.getDay();
    const hours = BUSINESS_HOURS[dayOfWeek];

    if (!hours) return []; // Geschlossen

    // Date to local YYYY-MM-DD
    const searchDateStr = date.toLocaleDateString('en-CA', { timeZone: 'Europe/Berlin' });

    // Convert busySlots to local time strings
    const bookings = busySlots.map(slot => {
        const s = new Date(slot.start);
        const e = new Date(slot.end);
        return {
            date: s.toLocaleDateString('en-CA', { timeZone: 'Europe/Berlin' }),
            timeStart: s.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Berlin' }),
            timeEnd: e.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Berlin' })
        };
    });

    // Check overlap
    function isSlotBlocked(d: string, slotStart: string, slotEnd: string) {
        return bookings.some(b =>
            b.date === d && slotStart < b.timeEnd && slotEnd > b.timeStart
        );
    }

    const slots: TimeSlot[] = [];
    const endOfDay = hours.end * 60;

    for (let slotMinutes = hours.start * 60; slotMinutes + durationMinutes <= endOfDay; slotMinutes += 60) {
        const startStr = minutesToTime(slotMinutes);
        const endStr = minutesToTime(slotMinutes + durationMinutes);

        if (!isSlotBlocked(searchDateStr, startStr, endStr)) {
            slots.push({
                start: startStr,
                end: endStr
            });
        }
    }

    return slots;
}

// ─── Hook ────────────────────────────────────────────────

export function useAvailability() {
    const [busySlots, setBusySlots] = useState<BusySlot[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [loadedMonths, setLoadedMonths] = useState<string[]>([]); // Format "YYYY-MM"

    const fetchRange = useCallback(async (start: Date, end: Date) => {
        setLoading(true);
        setError(null);
        try {
            const startDate = formatDateISO(start);
            const endDate = formatDateISO(end);

            console.log(`[useAvailability] Fetching range: ${startDate} to ${endDate}`);

            const res = await fetch(API_AVAILABILITY, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ startDate, endDate }),
            });

            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();

            console.log('[useAvailability] Raw API response:', JSON.stringify(data).slice(0, 400));

            // API-Fehler (z.B. Make hat "Accepted" geantwortet)
            if (data?.error) {
                console.warn('[useAvailability] API returned error:', data.error);
                // Trotzdem weitermachen, aber mit 0 Busy-Slots (kein Crash)
            }

            // Busy-Slots extrahieren – IMMER über calendars.busy gehen wie spezifiziert
            const calendars = data.calendars || {};
            const calKey = Object.keys(calendars)[0];
            const newBusy = calendars?.[calKey]?.busy || [];

            console.log(`[useAvailability] Parsed ${newBusy.length} busy slot(s):`, newBusy);

            // Merge busy slots without duplicates (based on start time)
            setBusySlots(prev => {
                const existingStarts = new Set(prev.map(s => s.start));
                const filteredNew = newBusy.filter((nb: BusySlot) => !existingStarts.has(nb.start));
                return [...prev, ...filteredNew].sort((a, b) =>
                    new Date(a.start).getTime() - new Date(b.start).getTime()
                );
            });

            // Mark months as loaded
            const monthsAdded: string[] = [];
            const cur = new Date(start);
            while (cur <= end) {
                const key = `${cur.getFullYear()}-${String(cur.getMonth() + 1).padStart(2, '0')}`;
                if (!monthsAdded.includes(key)) monthsAdded.push(key);
                cur.setMonth(cur.getMonth() + 1);
                cur.setDate(1); // Ensure we hit every month
            }
            setLoadedMonths(prev => Array.from(new Set([...prev, ...monthsAdded])));

            return true;
        } catch (err: any) {
            console.error("Verfügbarkeitsabruf fehlgeschlagen:", err);
            setError(err.message);
            return false;
        } finally {
            setLoading(false);
        }
    }, []);

    const isMonthLoaded = useCallback((year: number, month: number) => {
        const key = `${year}-${String(month + 1).padStart(2, '0')}`;
        return loadedMonths.includes(key);
    }, [loadedMonths]);

    const getFreeSlotsForDate = useCallback(
        (date: Date, durationMinutes = 60) => {
            return calculateFreeSlots(date, busySlots, durationMinutes);
        },
        [busySlots]
    );

    return {
        loading,
        error,
        busySlots,
        fetchRange,
        isMonthLoaded,
        getFreeSlotsForDate,
        formatDateISO,
        BUSINESS_HOURS,
    };
}
