export function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

export function getGradientFromName(name: string): [string, string] {
  const colors = [
    ["#1E3A5F", "#3B82F6"],
    ["#7C3AED", "#C084FC"],
    ["#BE185D", "#F472B6"],
    ["#B45309", "#FBBF24"],
    ["#047857", "#34D399"],
    ["#0369A1", "#38BDF8"],
    ["#4338CA", "#818CF8"],
    ["#9F1239", "#FB7185"],
    ["#065F46", "#6EE7B7"],
    ["#92400E", "#FCD34D"],
    ["#1E40AF", "#60A5FA"],
    ["#86198F", "#E879F9"],
  ];
  const index = hashString(name) % colors.length;
  return colors[index] as [string, string];
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function generateICS({
  title,
  start,
  end,
  description,
  location,
}: {
  title: string;
  start: Date;
  end: Date;
  description: string;
  location: string;
}): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  const fmt = (d: Date) =>
    `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;

  const uid = `${Date.now()}-${Math.random().toString(36).slice(2)}@flisol.unvime.edu.ar`;

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//FLISoL UNViMe//EN",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART;TZID=America/Argentina/Buenos_Aires:${fmt(start)}`,
    `DTEND;TZID=America/Argentina/Buenos_Aires:${fmt(end)}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description.replace(/\n/g, "\\n")}`,
    `LOCATION:${location}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function downloadICS(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
