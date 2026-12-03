"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, CalendarPlus, Clock, Sparkles, Sun } from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";
import { buildGoogleCalendarUrl } from "@/lib/calendar";
import { CornerFiligree, FloralSectionDivider } from "@/components/Ornaments";

export function EventsSection() {
  return (
    <section id="events" className="relative py-10 sm:py-14 px-4">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="text-center mb-8 sm:mb-10"
        >
          <span className="font-display text-xs tracking-[0.3em] uppercase text-[#946D22]">
            Auspicious Schedule
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-[0.08em] text-[#4A0E17]">
            Wedding Events
          </h2>
          <FloralSectionDivider variant="gold" />
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {WEDDING_CONFIG.events.map((event, index) => {
            const isReception = event.id === "reception";
            return (
              <motion.article
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.48,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex flex-col justify-between rounded-2xl border border-[#C99E46]/55 bg-[#FFFDF8]/95 p-7 sm:p-10 shadow-[0_20px_50px_rgba(74,14,23,0.09)] transition-shadow hover:shadow-[0_26px_64px_rgba(74,14,23,0.14)]"
              >
                <div
                  className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#C99E46]/25"
                  aria-hidden="true"
                />
                <CornerFiligree position="top-left" className="absolute left-2.5 top-2.5" />
                <CornerFiligree position="top-right" className="absolute right-2.5 top-2.5" />

                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#C99E46]/60 bg-[#FAF4E8] text-[#6E1A27] shadow-sm">
                    {isReception ? (
                      <Sparkles className="h-5 w-5 text-[#C99E46]" />
                    ) : (
                      <Sun className="h-5 w-5 text-[#C99E46]" />
                    )}
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.12em] text-[#4A0E17]">
                    {event.title}
                  </h3>
                  <p className="mt-1 font-script text-2xl text-[#946D22]">
                    {event.subtitle}
                  </p>

                  <div className="my-5 h-[1px] w-24 bg-gradient-to-r from-transparent via-[#C99E46] to-transparent" />

                  <div className="space-y-2.5 font-serif text-lg sm:text-xl text-[#2B1618]">
                    <p className="inline-flex items-center justify-center gap-2 font-semibold text-[#4A0E17]">
                      <Calendar className="h-4 w-4 text-[#C99E46]" />
                      {event.dayDate}
                    </p>
                    <br />
                    <p className="inline-flex items-center justify-center gap-2 text-[#5F3D40]">
                      <Clock className="h-4 w-4 text-[#C99E46]" />
                      {event.timeRange}
                    </p>
                  </div>

                  <p className="mt-5 font-serif italic text-base leading-relaxed text-[#5F3D40]">
                    {event.description}
                  </p>

                  <p className="mt-4 rounded-full bg-[#FAF4E8] px-4 py-1 font-sans text-xs tracking-wide text-[#7A5458] border border-[#C99E46]/30">
                    Attire: {event.attireHint}
                  </p>
                </div>

                <div className="relative z-10 mt-7 flex flex-wrap items-center justify-center gap-3 pt-4 border-t border-[#C99E46]/25">
                  <a
                    href={buildGoogleCalendarUrl(event)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#4A0E17] px-5 py-2.5 font-display text-[10px] tracking-[0.18em] uppercase text-[#FAF4E8] transition hover:bg-[#6E1A27]"
                  >
                    <CalendarPlus className="h-3.5 w-3.5 text-[#E7CB83]" />
                    Google Calendar
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
