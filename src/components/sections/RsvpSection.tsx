"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Heart, Send } from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";
import { CornerFiligree, FloralSectionDivider } from "@/components/Ornaments";

type AttendanceStatus = "attending" | "not_attending";

export function RsvpSection() {
  const [guestName, setGuestName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [guestCount, setGuestCount] = useState("2");
  const [attendance, setAttendance] = useState<AttendanceStatus>("attending");
  const [wishes, setWishes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const configuredDigits = WEDDING_CONFIG.rsvp.whatsappNumber.replace(/\D/g, "");

  const buildWhatsAppMessage = () => {
    const statusText =
      attendance === "attending"
        ? `Joyfully Attending (${guestCount} ${Number(guestCount) === 1 ? "Guest" : "Guests"})`
        : "Regretfully Unable to Attend";

    const lines = [
      `Wedding RSVP — ${WEDDING_CONFIG.couple.groomShort} & ${WEDDING_CONFIG.couple.brideShort}`,
      `Date: ${WEDDING_CONFIG.dateDisplay}`,
      `Guest Name: ${guestName.trim()}`,
      `Mobile: ${mobileNumber.trim()}`,
      `Response: ${statusText}`,
    ];
    if (wishes.trim()) {
      lines.push(`Blessings & Wishes: ${wishes.trim()}`);
    }
    return lines.join("\n");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!guestName.trim()) {
      setError("Please enter your name.");
      return;
    }

    const cleanedPhone = mobileNumber.replace(/[^\d+]/g, "");
    if (cleanedPhone.length < 7) {
      setError("Please enter a valid mobile number.");
      return;
    }

    const encodedText = encodeURIComponent(buildWhatsAppMessage());
    const whatsappUrl = configuredDigits
      ? `https://wa.me/${configuredDigits}?text=${encodedText}`
      : `https://wa.me/?text=${encodedText}`;

    setSubmittedUrl(whatsappUrl);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="rsvp" className="relative py-16 sm:py-24 px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="relative mx-auto max-w-3xl rounded-3xl border border-[#C99E46]/55 bg-[#FFFDF8]/95 p-7 sm:p-12 shadow-[0_24px_60px_rgba(74,14,23,0.1)]"
      >
        <CornerFiligree position="top-left" className="absolute left-3 top-3" />
        <CornerFiligree position="top-right" className="absolute right-3 top-3" />
        <CornerFiligree position="bottom-left" className="absolute bottom-3 left-3" />
        <CornerFiligree position="bottom-right" className="absolute bottom-3 right-3" />

        <div className="relative z-10 text-center">
          <span className="font-display text-xs tracking-[0.3em] uppercase text-[#946D22]">
            Kindly Respond
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-[0.08em] text-[#4A0E17]">
            RSVP
          </h2>
          <p className="mt-2 font-serif italic text-lg text-[#5F3D40]">
            We look forward to celebrating this cherished milestone with you.
          </p>
          <FloralSectionDivider variant="gold" className="my-5" />
        </div>

        <form onSubmit={handleSubmit} className="relative z-10 mt-6 space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="rsvp-name"
                className="block font-display text-[11px] tracking-[0.2em] uppercase text-[#4A0E17] mb-1.5"
              >
                Guest Name *
              </label>
              <input
                id="rsvp-name"
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Your full name"
                className="w-full rounded-xl border border-[#C99E46]/50 bg-[#FAF4E8]/75 px-4 py-3 font-serif text-lg text-[#2B1618] placeholder:text-[#8E6F72] focus:border-[#4A0E17] focus:outline-none focus:ring-1 focus:ring-[#4A0E17]"
              />
            </div>

            <div>
              <label
                htmlFor="rsvp-mobile"
                className="block font-display text-[11px] tracking-[0.2em] uppercase text-[#4A0E17] mb-1.5"
              >
                Mobile Number *
              </label>
              <input
                id="rsvp-mobile"
                type="tel"
                required
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                placeholder="Your contact number"
                className="w-full rounded-xl border border-[#C99E46]/50 bg-[#FAF4E8]/75 px-4 py-3 font-serif text-lg text-[#2B1618] placeholder:text-[#8E6F72] focus:border-[#4A0E17] focus:outline-none focus:ring-1 focus:ring-[#4A0E17]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <span className="block font-display text-[11px] tracking-[0.2em] uppercase text-[#4A0E17] mb-1.5">
                Will You Be Attending? *
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setAttendance("attending")}
                  className={`rounded-xl border px-3 py-3 font-display text-xs tracking-[0.14em] uppercase transition ${
                    attendance === "attending"
                      ? "border-[#4A0E17] bg-[#4A0E17] text-[#FAF4E8] shadow-sm"
                      : "border-[#C99E46]/45 bg-[#FAF4E8]/75 text-[#4A0E17] hover:bg-[#F2E6D0]"
                  }`}
                >
                  Attending
                </button>
                <button
                  type="button"
                  onClick={() => setAttendance("not_attending")}
                  className={`rounded-xl border px-3 py-3 font-display text-xs tracking-[0.14em] uppercase transition ${
                    attendance === "not_attending"
                      ? "border-[#4A0E17] bg-[#4A0E17] text-[#FAF4E8] shadow-sm"
                      : "border-[#C99E46]/45 bg-[#FAF4E8]/75 text-[#4A0E17] hover:bg-[#F2E6D0]"
                  }`}
                >
                  Not Attending
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="rsvp-guests"
                className="block font-display text-[11px] tracking-[0.2em] uppercase text-[#4A0E17] mb-1.5"
              >
                Number of Guests
              </label>
              <select
                id="rsvp-guests"
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                disabled={attendance === "not_attending"}
                className="w-full rounded-xl border border-[#C99E46]/50 bg-[#FAF4E8]/75 px-4 py-3 font-serif text-lg text-[#2B1618] disabled:opacity-50 focus:border-[#4A0E17] focus:outline-none focus:ring-1 focus:ring-[#4A0E17]"
              >
                {Array.from(
                  { length: WEDDING_CONFIG.rsvp.maxGuests },
                  (_, idx) => idx + 1
                ).map((num) => (
                  <option key={num} value={String(num)}>
                    {num} {num === 1 ? "Guest" : "Guests"}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="rsvp-wishes"
              className="block font-display text-[11px] tracking-[0.2em] uppercase text-[#4A0E17] mb-1.5"
            >
              Wishes &amp; Blessings (Optional)
            </label>
            <textarea
              id="rsvp-wishes"
              rows={3}
              value={wishes}
              onChange={(e) => setWishes(e.target.value)}
              placeholder="Share a warm blessing or note for the couple..."
              className="w-full rounded-xl border border-[#C99E46]/50 bg-[#FAF4E8]/75 px-4 py-3 font-serif text-lg text-[#2B1618] placeholder:text-[#8E6F72] focus:border-[#4A0E17] focus:outline-none focus:ring-1 focus:ring-[#4A0E17]"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-[#6E1A27]/10 px-4 py-2 font-sans text-sm text-[#6E1A27]">
              {error}
            </p>
          )}

          <div className="pt-2 flex flex-col items-center gap-3">
            <button
              type="submit"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#4A0E17] px-9 py-3.5 font-display text-xs tracking-[0.22em] uppercase text-[#FAF4E8] shadow-lg transition hover:bg-[#6E1A27]"
            >
              <Send className="h-4 w-4 text-[#E7CB83]" />
              Send RSVP via WhatsApp
            </button>

            {!configuredDigits && (
              <p className="text-center font-serif italic text-xs text-[#7A5458]">
                WhatsApp opens with your pre-filled RSVP message ready to send to the family.
              </p>
            )}
          </div>

          {submittedUrl && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 flex flex-col items-center gap-2 rounded-2xl border border-[#385E34]/35 bg-[#385E34]/10 p-4 text-center"
            >
              <p className="inline-flex items-center gap-2 font-serif text-lg font-medium text-[#2E4F2B]">
                <CheckCircle2 className="h-5 w-5" />
                Thank you! Your RSVP message is ready in WhatsApp.
              </p>
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-display text-[11px] tracking-[0.18em] uppercase text-[#4A0E17] underline underline-offset-4"
              >
                <Heart className="h-3.5 w-3.5 text-[#D65A7B]" />
                Open WhatsApp Again
              </a>
            </motion.div>
          )}
        </form>
      </motion.div>
    </section>
  );
}
