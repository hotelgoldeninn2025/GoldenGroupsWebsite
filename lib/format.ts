// Small helpers for phone numbers, WhatsApp links and dates

export const digits = (s: string) => s.replace(/\D/g, "");

/** "+91 87921 48111" -> "tel:+918792148111" */
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

/** WhatsApp wants digits only (country code first, no + or spaces) */
export const waHref = (number: string, text?: string) =>
  `https://wa.me/${digits(number)}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** Today's date as YYYY-MM-DD in the visitor's own time zone */
export function todayISO() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

/** "2026-11-20" -> "20 Nov 2026" */
export function prettyDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** Number of nights between two YYYY-MM-DD dates (0 = same day) */
export function nightsBetween(a: string, b: string) {
  const [y1, m1, d1] = a.split("-").map(Number);
  const [y2, m2, d2] = b.split("-").map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
}
