"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CalendarPlus, MapPin, Navigation } from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";
import { buildGoogleCalendarUrl } from "@/lib/calendar";
import { CornerFiligree, FloralSectionDivider } from "@/components/Ornaments";

export function VenueSection() {
  const { venue, events } = WEDDING_CONFIG;
  const [mapVisible, setMapVisible] = useState(false);

  return (
    <section id="venue" className="relative py-10 sm:py-14 px-4">
      <div className="mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="text-center mb-8"
        >
          <span className="font-display text-xs tracking-[0.3em] uppercase text-[#946D22]">
            Sacred Destination
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-[0.08em] text-[#4A0E17]">
            The Wedding Venue
          </h2>
          <FloralSectionDivider variant="gold" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.48 }}
          className="relative overflow-hidden rounded-3xl border border-[#C99E46]/55 bg-[#FFFDF8]/95 shadow-[0_24px_60px_rgba(74,14,23,0.1)]"
        >
          <CornerFiligree position="top-left" className="absolute left-3 top-3 z-10" />
          <CornerFiligree position="bottom-right" className="absolute bottom-3 right-3 z-10" />

          <div className="flex flex-col">
            {/* Address & Actions */}
            <div className="flex flex-col justify-center p-7 sm:p-9 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#C99E46]/60 bg-[#FAF4E8] text-[#4A0E17]">
                <MapPin className="h-5 w-5 text-[#C99E46]" />
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.08em] text-[#4A0E17]">
                {venue.name}
              </h3>

              <address className="mt-4 not-italic space-y-1 font-serif text-lg sm:text-xl leading-relaxed text-[#5F3D40]">
                {venue.addressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </address>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={venue.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#4A0E17] px-6 py-3 font-display text-xs tracking-[0.2em] uppercase text-[#FAF4E8] shadow-md transition hover:bg-[#6E1A27]"
                >
                  <Navigation className="h-4 w-4 text-[#E7CB83]" />
                  Get Google Maps Directions
                </a>
              </div>

              {/* Quick Calendar Links */}
              <div className="mt-6 pt-5 border-t border-[#C99E46]/25">
                <p className="font-display text-[10px] tracking-[0.22em] uppercase text-[#946D22] mb-2.5">
                  Save the Dates
                </p>
                <div className="flex flex-wrap justify-center gap-2.5">
                  {events.map((ev) => (
                    <a
                      key={ev.id}
                      href={buildGoogleCalendarUrl(ev)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#C99E46]/45 bg-[#FAF4E8] px-3.5 py-1.5 font-sans text-xs text-[#4A0E17] hover:border-[#4A0E17] transition"
                    >
                      <CalendarPlus className="h-3.5 w-3.5 text-[#946D22]" />
                      {ev.title === "RECEPTION" ? "Reception (13 Dec)" : "Muhurtham (14 Dec)"}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Map Frame — deferred until scrolled near viewport for faster initial load */}
            <motion.div
              onViewportEnter={() => setMapVisible(true)}
              viewport={{ once: true, amount: "some" }}
              className="relative min-h-[300px] bg-[#EFE3CE] border-t border-[#C99E46]/35"
            >
              {mapVisible ? (
                <iframe
                  title="Map to Aarav Wedding Hall, Nallampalayam, Coimbatore"
                  src={venue.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full min-h-[300px] border-0"
                />
              ) : (
                <div className="flex h-[300px] items-center justify-center font-serif italic text-sm text-[#7A5458]">
                  Loading map...
                </div>
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
