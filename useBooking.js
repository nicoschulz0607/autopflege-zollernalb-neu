// hooks/useBooking.js
// Sendet die Buchung an Make (Szenario 2: Kalender + E-Mail)

import { useState } from "react";

const BOOKING_WEBHOOK_URL =
  "https://hook.eu1.make.com/luweet1h0mg2flbnmid990x67osd8az0";

export function useBooking() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  async function submitBooking({
    service,
    serviceDuration,
    date,
    dateFormatted,
    timeStart,
    timeEnd,
    customerName,
    customerEmail,
    customerPhone,
    message,
  }) {
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch(BOOKING_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          timestamp: new Date().toISOString(),
          service,
          serviceDuration,
          date,
          dateFormatted,
          timeStart,
          timeEnd,
          customerName,
          customerEmail,
          customerPhone: customerPhone || "",
          message: message || "",
        }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      setSubmitted(true);
      return true;
    } catch (err) {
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
