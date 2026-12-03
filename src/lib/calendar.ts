import { WEDDING_CONFIG, WeddingEventItem } from "@/config/wedding";

export function buildGoogleCalendarUrl(event: WeddingEventItem): string {
  const title = `${event.title} — ${WEDDING_CONFIG.couple.groomShort} & ${WEDDING_CONFIG.couple.brideShort} Wedding`;
  const details = `${event.subtitle}. ${event.description}`;
  const location = WEDDING_CONFIG.venue.fullAddress;

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${event.isoStart}/${event.isoEnd}`,
    details,
    location,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsFile(event: WeddingEventItem): void {
  const summary = `${event.title} - ${WEDDING_CONFIG.couple.groomShort} & ${WEDDING_CONFIG.couple.brideShort} Wedding`;
  const description = `${event.subtitle}\\n${event.description}`;
  const location = WEDDING_CONFIG.venue.fullAddress;

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Hariharasudhan & Nithya Sree Wedding//EN",
    "BEGIN:VEVENT",
    `UID:${event.id}-20261214@hariharasudhan-nithyasree`,
    `DTSTAMP:20261203T000000Z`,
    `DTSTART:${event.isoStart}`,
    `DTEND:${event.isoEnd}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${event.id}-hariharasudhan-nithyasree.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
