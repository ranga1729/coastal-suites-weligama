export const PROPERTY_TIMEZONE = "Asia/Colombo";

const propertyDateFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: PROPERTY_TIMEZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/**
 * Formats a Date as the calendar date in the property's timezone ("YYYY-MM-DD").
 */
export function toPropertyIsoDate(date: Date): string {
  return propertyDateFormatter.format(date);
}
