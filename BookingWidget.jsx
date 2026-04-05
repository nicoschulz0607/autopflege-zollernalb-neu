// components/BookingWidget.jsx
// Kompakte Buchungskomponente für Next.js + Tailwind
// Holt einmalig alle Verfügbarkeiten → 3 Credits statt 3 pro Klick

"use client";

import { useState, useMemo } from "react";
import { useAvailability } from "@/hooks/useAvailability";
import { useBooking } from "@/hooks/useBooking";

// ─── Services konfigurieren ──────────────────────────────
// Passe diese an dein Angebot an!
const SERVICES = [
  {
    id: "beratung",
    title: "Erstberatung",
    duration: 30,
    icon: "💬",
    description: "Kostenlose Erstberatung – wir lernen uns kennen.",
  },
  {
    id: "workshop",
    title: "Workshop",
    duration: 60,
    icon: "🛠",
    description: "Intensiver Workshop mit konkretem Ergebnis.",
  },
  {
    id: "coaching",
    title: "1:1 Coaching",
    duration: 120,
    icon: "🎯",
    description: "Persönliches Coaching – individuell auf dich zugeschnitten.",
  },
  {
    id: "detail",
    title: "Komplettes Detail",
    duration: 240,
    icon: "⚡",
    description: "Umfassende 4-Stunden-Session für komplexe Projekte.",
  },
];

// ─── Hilfsfunktionen ─────────────────────────────────────

function formatDateShort(date) {
  return date.toLocaleDateString("de-DE", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

function formatDateLong(date) {
  return date.toLocaleDateString("de-DE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatDateISO(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function durationLabel(minutes) {
  if (minutes < 60) return `${minutes} Min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}min` : `${h}h`;
}

// ─── Step Indicator ──────────────────────────────────────

function StepIndicator({ step }) {
  const steps = ["Service", "Termin", "Daten", "Fertig"];
  return (
    <div className="flex items-center justify-center gap-1 mb-10">
      {steps.map((label, i) => (
        <div key={label} className="flex items-center gap-1">
          <div
            className={`
              w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold
              transition-all duration-300
              ${
                i < step
                  ? "bg-emerald-500 text-white"
                  : i === step
                  ? "bg-zinc-900 text-white"
                  : "bg-transparent text-zinc-400 border border-zinc-300"
              }
            `}
          >
            {i < step ? "✓" : i + 1}
          </div>
          {i < steps.length - 1 && (
            <div
              className={`w-8 h-0.5 rounded transition-colors duration-300 ${
                i < step ? "bg-emerald-500" : "bg-zinc-200"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Hauptkomponente ─────────────────────────────────────

export default function BookingWidget() {
  const [step, setStep] = useState(0);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const { loading, error: availError, workingDays, getFreeSlotsForDate } =
    useAvailability();
  const { submitBooking, submitting, submitted, error: bookError, reset } =
    useBooking();

  // Freie Slots für gewähltes Datum + Service berechnen
  const freeSlots = useMemo(() => {
    if (!selectedDate || !selectedService) return [];
    return getFreeSlotsForDate(selectedDate, selectedService.duration);
  }, [selectedDate, selectedService, getFreeSlotsForDate]);

  // Navigation
  const canProceed =
    (step === 0 && selectedService) ||
    (step === 1 && selectedDate && selectedSlot) ||
    (step === 2 && form.name.trim() && form.email.trim());

  async function handleSubmit() {
    const success = await submitBooking({
      service: selectedService.title,
      serviceDuration: durationLabel(selectedService.duration),
      date: formatDateISO(selectedDate),
      dateFormatted: formatDateLong(selectedDate),
      timeStart: selectedSlot.start,
      timeEnd: selectedSlot.end,
      customerName: form.name,
      customerEmail: form.email,
      customerPhone: form.phone,
      message: form.message,
    });
    if (success) setStep(3);
  }

  function handleReset() {
    setStep(0);
    setSelectedService(null);
    setSelectedDate(null);
    setSelectedSlot(null);
    setForm({ name: "", email: "", phone: "", message: "" });
    reset();
  }

  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg shadow-zinc-200/50 border border-zinc-100 p-8 sm:p-10">
        {/* Header */}
        <div className="text-center mb-2">
          <h2 className="text-2xl font-bold text-zinc-900 tracking-tight">
            Termin buchen
          </h2>
          <p className="text-zinc-500 text-sm mt-1">
            Wähle einen Service und finde deinen passenden Termin
          </p>
        </div>

        <StepIndicator step={step} />

        {/* Loading State */}
        {loading && step <= 1 && (
          <div className="text-center py-12">
            <div className="inline-block w-6 h-6 border-2 border-zinc-300 border-t-zinc-900 rounded-full animate-spin" />
            <p className="text-zinc-500 text-sm mt-3">
              Verfügbarkeit wird geladen...
            </p>
          </div>
        )}

        {/* Availability Error */}
        {availError && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm mb-6">
            Verfügbarkeit konnte nicht geladen werden. Bitte lade die Seite neu.
          </div>
        )}

        {/* ── Step 0: Service wählen ── */}
        {step === 0 && !loading && (
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-zinc-900">
              Was möchtest du buchen?
            </h3>
            {SERVICES.map((service) => {
              const isActive = selectedService?.id === service.id;
              return (
                <button
                  key={service.id}
                  onClick={() => {
                    setSelectedService(service);
                    // Slot zurücksetzen wenn Service sich ändert
                    setSelectedSlot(null);
                  }}
                  className={`
                    w-full text-left p-5 rounded-xl border-2 transition-all duration-200
                    ${
                      isActive
                        ? "border-zinc-900 bg-zinc-50 shadow-sm"
                        : "border-zinc-100 hover:border-zinc-300 bg-white"
                    }
                  `}
                >
                  <div className="flex items-start gap-4">
                    <span className="text-2xl mt-0.5">{service.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-zinc-900">
                          {service.title}
                        </span>
                        <span className="text-xs font-semibold text-zinc-500 bg-zinc-100 px-2 py-1 rounded-md">
                          {durationLabel(service.duration)}
                        </span>
                      </div>
                      <p className="text-sm text-zinc-500 mt-1">
                        {service.description}
                      </p>
                    </div>
                    {isActive && (
                      <div className="w-5 h-5 rounded-full bg-zinc-900 flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-white text-xs">✓</span>
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* ── Step 1: Datum & Zeit ── */}
        {step === 1 && !loading && (
          <div>
            <h3 className="text-lg font-bold text-zinc-900 mb-1">
              Wann passt es dir?
            </h3>
            <p className="text-sm text-zinc-500 mb-5">
              {selectedService.icon} {selectedService.title} –{" "}
              {durationLabel(selectedService.duration)}
            </p>

            {/* Datum */}
            <div className="mb-6">
              <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3 block">
                Tag wählen
              </label>
              <div className="flex gap-2 flex-wrap">
                {workingDays.map((day) => {
                  const isActive =
                    selectedDate &&
                    formatDateISO(selectedDate) === formatDateISO(day);
                  return (
                    <button
                      key={formatDateISO(day)}
                      onClick={() => {
                        setSelectedDate(day);
                        setSelectedSlot(null);
                      }}
                      className={`
                        px-3 py-2.5 rounded-lg text-xs font-semibold transition-all duration-200
                        ${
                          isActive
                            ? "bg-zinc-900 text-white shadow-sm"
                            : "bg-zinc-50 text-zinc-600 hover:bg-zinc-100 border border-zinc-200"
                        }
                      `}
                    >
                      {formatDateShort(day)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Zeitslots */}
            {selectedDate && (
              <div>
                <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3 block">
                  Verfügbare Zeiten – {formatDateShort(selectedDate)}
                </label>

                {freeSlots.length === 0 ? (
                  <div className="text-center py-8 bg-zinc-50 rounded-xl border border-dashed border-zinc-200">
                    <p className="text-zinc-500 text-sm">
                      Keine freien Zeiten an diesem Tag für{" "}
                      {durationLabel(selectedService.duration)}.
                    </p>
                    <p className="text-zinc-400 text-xs mt-1">
                      Bitte wähle ein anderes Datum.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {freeSlots.map((slot) => {
                      const isActive =
                        selectedSlot?.start === slot.start &&
                        selectedSlot?.end === slot.end;
                      return (
                        <button
                          key={`${slot.start}-${slot.end}`}
                          onClick={() => setSelectedSlot(slot)}
                          className={`
                            py-3 px-2 rounded-lg text-center transition-all duration-200
                            ${
                              isActive
                                ? "bg-zinc-900 text-white shadow-sm"
                                : "bg-zinc-50 text-zinc-700 hover:bg-zinc-100 border border-zinc-200"
                            }
                          `}
                        >
                          <div className="text-sm font-bold font-mono">
                            {slot.start}
                          </div>
                          <div
                            className={`text-[10px] mt-0.5 ${
                              isActive ? "text-zinc-300" : "text-zinc-400"
                            }`}
                          >
                            bis {slot.end}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ── Step 2: Kontaktdaten ── */}
        {step === 2 && (
          <div>
            <h3 className="text-lg font-bold text-zinc-900 mb-1">
              Deine Kontaktdaten
            </h3>
            <p className="text-sm text-zinc-500 mb-5">
              Damit wir dir eine Bestätigung schicken können.
            </p>

            {/* Zusammenfassung */}
            <div className="bg-zinc-50 rounded-xl p-4 border border-zinc-100 mb-6">
              <div className="text-xs text-zinc-400 mb-1">Deine Auswahl</div>
              <div className="font-bold text-zinc-900">
                {selectedService.icon} {selectedService.title}
              </div>
              <div className="text-sm text-zinc-600 mt-1">
                {formatDateLong(selectedDate)} · {selectedSlot.start} –{" "}
                {selectedSlot.end} Uhr
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-zinc-500 mb-1.5 block">
                  Name *
                </label>
                <input
                  type="text"
                  placeholder="Dein vollständiger Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 text-sm 
                    focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-400
                    transition-all duration-200"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-zinc-500 mb-1.5 block">
                  E-Mail *
                </label>
                <input
                  type="email"
                  placeholder="deine@email.de"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 text-sm 
                    focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-400
                    transition-all duration-200"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-zinc-500 mb-1.5 block">
                  Telefon (optional)
                </label>
                <input
                  type="tel"
                  placeholder="+49 ..."
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 text-sm 
                    focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-400
                    transition-all duration-200"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-zinc-500 mb-1.5 block">
                  Nachricht (optional)
                </label>
                <textarea
                  placeholder="Gibt es etwas, das ich vorab wissen sollte?"
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 text-sm resize-y
                    focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-400
                    transition-all duration-200"
                />
              </div>
            </div>

            {bookError && (
              <div className="mt-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                {bookError}
              </div>
            )}
          </div>
        )}

        {/* ── Step 3: Bestätigung ── */}
        {step === 3 && submitted && (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-5">
              <span className="text-3xl">✅</span>
            </div>
            <h3 className="text-xl font-bold text-zinc-900 mb-2">
              Termin angefragt!
            </h3>
            <p className="text-zinc-600 text-sm leading-relaxed mb-1">
              Danke, {form.name}! Deine Anfrage für{" "}
              <strong>{selectedService.title}</strong> am
            </p>
            <p className="text-zinc-600 text-sm leading-relaxed mb-4">
              <strong>{formatDateLong(selectedDate)}</strong> von{" "}
              <strong>
                {selectedSlot.start} – {selectedSlot.end} Uhr
              </strong>{" "}
              ist eingegangen.
            </p>
            <p className="text-zinc-400 text-xs">
              Du bekommst eine Bestätigung an{" "}
              <strong className="text-zinc-600">{form.email}</strong>.
            </p>
            <button
              onClick={handleReset}
              className="mt-8 px-6 py-3 rounded-xl border border-zinc-200 text-zinc-600 text-sm 
                font-semibold hover:bg-zinc-50 transition-colors duration-200"
            >
              Neuen Termin buchen
            </button>
          </div>
        )}

        {/* ── Navigation ── */}
        {step < 3 && (
          <div className="flex justify-between mt-8">
            {step > 0 ? (
              <button
                onClick={() => setStep(step - 1)}
                className="px-5 py-3 rounded-xl border border-zinc-200 text-zinc-600 text-sm 
                  font-semibold hover:bg-zinc-50 transition-colors duration-200"
              >
                ← Zurück
              </button>
            ) : (
              <div />
            )}
            <button
              onClick={() => (step === 2 ? handleSubmit() : setStep(step + 1))}
              disabled={!canProceed || submitting}
              className={`
                px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200
                ${
                  canProceed && !submitting
                    ? "bg-zinc-900 text-white hover:bg-zinc-800 shadow-sm"
                    : "bg-zinc-100 text-zinc-400 cursor-not-allowed"
                }
              `}
            >
              {submitting
                ? "Wird gesendet..."
                : step === 2
                ? "Termin anfragen"
                : "Weiter →"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
