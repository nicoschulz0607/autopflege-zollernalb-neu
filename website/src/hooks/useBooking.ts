import { useState } from "react";

const API_BOOKING = "/api/booking";

interface BookingData {
    service: string;
    serviceDuration: string;
    date: string;
    dateFormatted: string;
    timeStart: string;
    timeEnd: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    message: string;
}

export function useBooking() {
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function submitBooking(data: BookingData) {
        setSubmitting(true);
        setError(null);

        try {
            const res = await fetch(API_BOOKING, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    timestamp: new Date().toISOString(),
                    ...data,
                }),
            });

            if (!res.ok) throw new Error(`HTTP ${res.status}`);

            setSubmitted(true);
            return true;
        } catch (err: any) {
            console.error("Buchungsfehler:", err);
            setError("Es gab ein Problem bei der Buchung. Bitte versuche es erneut.");
            return false;
        } finally {
            setSubmitting(false);
        }
    }

    function reset() {
        setSubmitted(false);
        setError(null);
    }

    return { submitBooking, submitting, submitted, error, reset };
}
